import http from 'node:http';

const pad = (n) => String(n).padStart(2, '0');

/** Chain-style timestamp (UTC, no zone suffix) `minutes` after 2020-01-01. */
export function chainDate(minutes) {
  const d = new Date(Date.UTC(2020, 0, 1) + minutes * 60_000);
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}T${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}`;
}

/** A condenser-API-like root post. */
export function makePost({
  author = 'alice',
  permlink,
  created = '2020-01-01T00:00:00',
  title = `Title ${permlink}`,
  body = `Body of ${permlink}`,
  category = 'blog',
  tags = ['blog', 'test'],
  ...rest
}) {
  return {
    author,
    permlink,
    category,
    title,
    body,
    json_metadata: JSON.stringify({
      tags,
      app: 'steemit/0.2',
      format: 'markdown',
    }),
    created,
    last_update: created,
    depth: 0,
    children: 0,
    parent_author: '',
    parent_permlink: category,
    url: `/${category}/@${author}/${permlink}`,
    root_title: title,
    active_votes: [],
    total_payout_value: '0.000 SBD',
    curator_payout_value: '0.000 SBD',
    pending_payout_value: '0.000 SBD',
    ...rest,
  };
}

/** A condenser-API-like comment replying to `parent`. */
export function makeComment({
  author = 'alice',
  permlink,
  created = '2020-01-01T00:00:00',
  body = `Comment ${permlink}`,
  parentAuthor = 'bob',
  parentPermlink = 'bob-post',
  rootAuthor = parentAuthor,
  rootPermlink = parentPermlink,
  rootTitle = 'Root title',
  category = 'blog',
  depth = 1,
  ...rest
}) {
  return {
    author,
    permlink,
    category,
    title: '',
    body,
    json_metadata: JSON.stringify({ tags: [category], app: 'steemit/0.2' }),
    created,
    last_update: created,
    depth,
    children: 0,
    parent_author: parentAuthor,
    parent_permlink: parentPermlink,
    url: `/${category}/@${rootAuthor}/${rootPermlink}#@${author}/${permlink}`,
    root_title: rootTitle,
    active_votes: [],
    total_payout_value: '0.000 SBD',
    curator_payout_value: '0.000 SBD',
    pending_payout_value: '0.000 SBD',
    ...rest,
  };
}

export function makeAccount(name, profile = {}) {
  return {
    name,
    created: '2018-01-01T00:00:00',
    json_metadata: '',
    posting_json_metadata: JSON.stringify({
      profile: { name: name.toUpperCase(), about: `About ${name}`, ...profile },
    }),
  };
}

class RpcFailure extends Error {
  constructor(code, message) {
    super(message);
    this.code = code;
  }
}

function page(list, start, limit) {
  if (!Number.isInteger(limit) || limit < 1 || limit > 100)
    throw new RpcFailure(-32602, 'Invalid parameters');
  if (!start) return list.slice(0, limit);
  const index = list.findIndex((item) => item.permlink === start);
  return index < 0 ? [] : list.slice(index, index + limit);
}

/**
 * In-memory Steem node emulating the hivemind APIs used by the sync:
 * newest-first listings with inclusive `start_permlink` pagination.
 *
 * `chain.accounts[name] = { account, posts: [...newest first], comments: [...] }`
 */
export function createChain(accounts = {}) {
  const chain = {
    accounts,
    /** Authoritative `author/permlink` → object overrides for get_content. */
    contents: new Map(),
    calls: [],
    handle(method, params) {
      chain.calls.push({ method, params });
      if (method === 'condenser_api.get_accounts') {
        return params[0]
          .map((name) => chain.accounts[name]?.account)
          .filter(Boolean);
      }
      if (method === 'condenser_api.get_discussions_by_author_before_date') {
        const [author, start, , limit] = params;
        return page(chain.accounts[author]?.posts ?? [], start, limit);
      }
      if (method === 'condenser_api.get_discussions_by_comments') {
        const [{ start_author: author, start_permlink: start, limit }] = params;
        return page(chain.accounts[author]?.comments ?? [], start, limit);
      }
      if (method === 'condenser_api.get_content') {
        const [author, permlink] = params;
        const key = `${author}/${permlink}`;
        if (chain.contents.has(key)) return chain.contents.get(key);
        const { posts = [], comments = [] } = chain.accounts[author] ?? {};
        const found = [...posts, ...comments].find(
          (item) => item.permlink === permlink
        );
        // Like steemd, a missing item is an empty discussion object.
        return found ?? { author: '', permlink: '', depth: 0 };
      }
      throw new RpcFailure(-32601, `Method not found: ${method}`);
    },
    /** A client compatible with `createRpcClient()` for direct use. */
    client: {
      call: async (method, params) => chain.handle(method, params),
    },
  };
  return chain;
}

/**
 * Serves a chain over HTTP JSON-RPC. `failures` lets tests inject errors:
 * a function `(request, attempt) => undefined | {status} | {error}`.
 *
 * @returns {Promise<{url: string, close: () => Promise<void>, requests: object[]}>}
 */
export async function serveChain(chain, { failures } = {}) {
  const requests = [];
  const server = http.createServer((req, res) => {
    let raw = '';
    req.on('data', (chunk) => (raw += chunk));
    req.on('end', () => {
      const request = JSON.parse(raw);
      requests.push(request);
      const injected = failures?.(request, requests.length);
      if (injected?.status) {
        res.writeHead(injected.status).end('injected failure');
        return;
      }
      let payload;
      try {
        if (injected?.error) throw new RpcFailure(-32000, injected.error);
        payload = {
          jsonrpc: '2.0',
          id: request.id,
          result: chain.handle(request.method, request.params),
        };
      } catch (error) {
        payload = {
          jsonrpc: '2.0',
          id: request.id,
          error: { code: error.code ?? -32603, message: error.message },
        };
      }
      res
        .writeHead(200, { 'content-type': 'application/json' })
        .end(JSON.stringify(payload));
    });
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  return {
    url: `http://127.0.0.1:${server.address().port}`,
    requests,
    close: () => new Promise((resolve) => server.close(resolve)),
  };
}
