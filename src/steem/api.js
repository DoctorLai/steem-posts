import { silentLogger } from '../log.js';

/** Maximum page size accepted by the hivemind listing APIs. */
export const MAX_BATCH_SIZE = 100;

const MAX_START_FALLBACKS = 5;

/**
 * Listing APIs served by hivemind. Both return the author's content newest
 * first (by internal id) and paginate *inclusively*: the item named by
 * `start_permlink` is returned again as the first element of the next page.
 */
const LISTINGS = {
  posts: {
    // Root posts by the author, without reblogs. `before_date` is ignored by
    // hivemind; the epoch value also means "no limit" on legacy steemd nodes.
    method: 'condenser_api.get_discussions_by_author_before_date',
    params: (account, start, limit) => [
      account,
      start,
      '1970-01-01T00:00:00',
      limit,
    ],
    accepts: (item) => Number(item.depth) === 0,
  },
  comments: {
    method: 'condenser_api.get_discussions_by_comments',
    params: (account, start, limit) => [
      { start_author: account, start_permlink: start, limit },
    ],
    accepts: (item) => Number(item.depth) > 0,
  },
};

/**
 * Iterates over all posts or comments authored by `account`, newest first.
 *
 * Handles inclusive pagination, de-duplicates items, skips anything not
 * authored by the account, re-checks items whose type looks wrong against the
 * chain (hivemind can serve stale rows), and recovers when the page anchor
 * disappears between requests (e.g. the item was deleted) by re-anchoring on
 * an earlier item. Stop early simply by breaking out of the `for await` loop.
 *
 * @param {{call: Function}} client RPC client from `createRpcClient`.
 * @param {string} account
 * @param {'posts' | 'comments'} type
 * @param {{batchSize?: number, logger?: object}} [options]
 * @returns {AsyncGenerator<object>} raw condenser API discussion objects.
 */
export async function* listAccountContent(
  client,
  account,
  type,
  { batchSize = MAX_BATCH_SIZE, logger = silentLogger } = {}
) {
  const listing = LISTINGS[type];
  if (!listing) throw new Error(`Unknown content type "${type}"`);
  if (
    !Number.isInteger(batchSize) ||
    batchSize < 2 ||
    batchSize > MAX_BATCH_SIZE
  ) {
    throw new Error(
      `batchSize must be an integer between 2 and ${MAX_BATCH_SIZE}`
    );
  }

  const seen = new Set();
  let start = '';
  let previousPage = [];
  let fallbacks = 0;

  while (true) {
    const page = await client.call(
      listing.method,
      listing.params(account, start, batchSize)
    );
    if (!Array.isArray(page)) {
      throw new Error(
        `${listing.method} returned an unexpected response for @${account}`
      );
    }

    if (page.length === 0 && start) {
      const index = previousPage.findIndex((item) => item?.permlink === start);
      const earlier = index > 0 ? previousPage[index - 1] : undefined;
      if (!earlier?.permlink || fallbacks >= MAX_START_FALLBACKS)
        throw new Error(
          `@${account} ${type}: could not resume pagination after page anchor "${start}" vanished`
        );
      fallbacks++;
      logger.warn(
        `@${account} ${type}: page anchor "${start}" vanished, resuming from "${earlier.permlink}"`
      );
      start = earlier.permlink;
      continue;
    }

    let fresh = 0;
    for (const item of page) {
      if (!item || typeof item.permlink !== 'string') continue;
      const key = `${item.author}/${item.permlink}`;
      if (seen.has(key)) continue;
      seen.add(key);
      fresh++;
      if (item.author !== account) {
        logger.warn(
          `@${account} ${type}: skipping item by another author @${item.author}/${item.permlink}`
        );
        continue;
      }
      if (listing.accepts(item)) {
        yield item;
        continue;
      }
      // Hivemind occasionally serves stale rows (e.g. a reply with depth 0 and
      // no parent); the chain's own copy is authoritative.
      const verified = await getContent(client, account, item.permlink);
      if (verified && listing.accepts(verified)) {
        logger.debug(
          `@${account} ${type}: using the chain copy of inconsistent item ${item.permlink}`
        );
        yield verified;
      } else {
        logger.warn(
          `@${account} ${type}: skipping item that is not a ${type === 'posts' ? 'post' : 'comment'}: ${item.permlink}`
        );
      }
    }

    if (page.length < batchSize) return;
    const next = page.at(-1)?.permlink;
    if (!fresh || typeof next !== 'string' || !next)
      throw new Error(
        `@${account} ${type}: pagination did not advance from "${start}"`
      );
    previousPage = page;
    fallbacks = 0;
    start = next;
  }
}

/**
 * Fetches a single post or comment from the chain.
 *
 * @param {{call: Function}} client
 * @param {string} author
 * @param {string} permlink
 * @returns {Promise<object | null>} the discussion, or null when it does not exist.
 */
export async function getContent(client, author, permlink) {
  const result = await client.call('condenser_api.get_content', [
    author,
    permlink,
  ]);
  return result &&
    typeof result === 'object' &&
    result.author === author &&
    result.permlink === permlink
    ? result
    : null;
}

/**
 * Fetches the on-chain account object.
 *
 * @param {{call: Function}} client
 * @param {string} account
 * @returns {Promise<object | null>} the account, or null when it does not exist.
 */
export async function getAccount(client, account) {
  const result = await client.call('condenser_api.get_accounts', [[account]]);
  if (!Array.isArray(result))
    throw new Error(
      `condenser_api.get_accounts returned an unexpected response`
    );
  return result.find((item) => item?.name === account) ?? null;
}
