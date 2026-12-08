import fs from 'node:fs/promises';
import path from 'node:path';
import { getAccount, listAccountContent } from './steem/api.js';
import { extractProfile, isoSeconds, toRecord } from './steem/normalize.js';
import {
  ACCOUNT_FILE,
  itemRelativePath,
  readItems,
  readJson,
  serializeItem,
  writeFileIfChanged,
  writeJsonIfChanged,
} from './store.js';
import { silentLogger } from './log.js';

const DAY_MS = 24 * 60 * 60 * 1000;
const PROGRESS_EVERY = 1000;

/**
 * Decides whether a content type needs a full or an incremental sync.
 *
 * A full sync walks the whole history; it is used on first sync, after an
 * interrupted full sync, when forced, and every `fullSyncIntervalDays` (to pick
 * up edits of old posts). Otherwise only recent items are re-fetched.
 *
 * @param {{complete?: boolean, lastFullSync?: string} | undefined} state
 * @param {{force: boolean, fullSyncIntervalDays: number, now: Date}} options
 * @returns {{mode: 'full' | 'incremental', reason: string}}
 */
export function chooseMode(state, { force, fullSyncIntervalDays, now }) {
  if (force) return { mode: 'full', reason: 'requested' };
  if (!state?.complete)
    return {
      mode: 'full',
      reason: state ? 'previous full sync did not finish' : 'first sync',
    };
  if (fullSyncIntervalDays > 0) {
    const last = Date.parse(`${state.lastFullSync}T00:00:00Z`);
    if (
      Number.isNaN(last) ||
      now.getTime() - last >= fullSyncIntervalDays * DAY_MS
    ) {
      return {
        mode: 'full',
        reason: `periodic (every ${fullSyncIntervalDays} days)`,
      };
    }
  }
  return { mode: 'incremental', reason: 'up to date' };
}

/**
 * Oldest creation time an incremental sync re-checks: `lookbackDays` before the
 * newest item stored locally, so recent edits, votes and payouts are refreshed.
 *
 * @param {Iterable<{created: string}>} items local item metadata.
 * @param {number} lookbackDays
 * @returns {string | null} ISO timestamp, or null when nothing is stored yet.
 */
export function incrementalCutoff(items, lookbackDays) {
  let newest = null;
  for (const item of items)
    if (!newest || item.created > newest) newest = item.created;
  if (!newest) return null;
  return isoSeconds(Date.parse(newest) - lookbackDays * DAY_MS);
}

/**
 * Syncs one content type of one account into `<accountDir>/<type>/`.
 *
 * @returns {Promise<{stats: object, state?: object}>} `state` is only set when
 *   a full sync finished.
 */
async function syncType({
  client,
  account,
  type,
  accountDir,
  mode,
  reason,
  options,
  logger,
  now,
}) {
  const local = new Map();
  for (const item of await readItems(accountDir, type, {
    onError: (file, error) =>
      logger.warn(`Ignoring unreadable file ${file}: ${error.message}`),
  })) {
    local.set(item.meta.permlink, {
      file: item.file,
      created: item.meta.created,
    });
  }

  const cutoff =
    mode === 'incremental'
      ? incrementalCutoff(local.values(), options.lookbackDays)
      : null;
  logger.info(
    `@${account} ${type}: ${mode} sync (${reason})${cutoff ? `, re-checking items created since ${cutoff}` : ''}; ${local.size} stored locally`
  );

  const stats = {
    mode,
    fetched: 0,
    added: 0,
    updated: 0,
    unchanged: 0,
    missing: 0,
  };
  const seen = new Set();
  for await (const raw of listAccountContent(client, account, type, {
    batchSize: options.batchSize,
    logger,
  })) {
    let record;
    try {
      record = toRecord(raw, type);
    } catch (error) {
      logger.warn(
        `@${account} ${type}: skipping malformed item "${raw?.permlink}": ${error.message}`
      );
      continue;
    }
    const { meta, body } = record;
    if (cutoff && meta.created < cutoff) break;
    stats.fetched++;
    seen.add(meta.permlink);

    const file = path.join(accountDir, itemRelativePath(type, meta));
    const previous = local.get(meta.permlink);
    let outcome = await writeFileIfChanged(file, serializeItem(meta, body));
    if (previous && previous.file !== file) {
      // The item moved (e.g. deleted and re-created later with the same permlink).
      await fs.rm(previous.file, { force: true });
      outcome = 'updated';
    }
    stats[outcome]++;
    if (stats.fetched % PROGRESS_EVERY === 0) {
      logger.info(
        `@${account} ${type}: ${stats.fetched} fetched (latest ${meta.created})`
      );
    }
  }

  if (mode !== 'full') return { stats };
  for (const permlink of local.keys()) if (!seen.has(permlink)) stats.missing++;
  if (stats.missing) {
    logger.warn(
      `@${account} ${type}: ${stats.missing} stored item(s) are no longer listed on chain (kept)`
    );
  }
  return {
    stats,
    state: { complete: true, lastFullSync: now.toISOString().slice(0, 10) },
  };
}

/**
 * Syncs the posts and/or comments of a single account.
 *
 * Writes items to `<dataDir>/<account>/<type>/YYYY/MM/<slug>.md` and profile
 * plus sync state to `<dataDir>/<account>/account.json`. State is saved after
 * each content type, so an interrupted run keeps completed work, and a full
 * sync is marked as unfinished before it starts, so an interrupted one is redone.
 *
 * @param {object} params
 * @param {string} params.account
 * @param {string} params.dataDir
 * @param {{call: Function}} params.client
 * @param {{types: string[], lookbackDays: number, fullSyncIntervalDays: number, batchSize: number}} params.options
 * @param {boolean} [params.force] force a full sync.
 * @param {object} [params.logger]
 * @param {Date} [params.now]
 * @returns {Promise<{account: string, types: Record<string, object>}>}
 */
export async function syncAccount({
  account,
  dataDir,
  client,
  options,
  force = false,
  logger = silentLogger,
  now = new Date(),
}) {
  const accountDir = path.join(dataDir, account);
  const stateFile = path.join(accountDir, ACCOUNT_FILE);
  const previous = (await readJson(stateFile)) ?? {};

  const chainAccount = await getAccount(client, account);
  if (!chainAccount)
    throw new Error(
      `Account @${account} does not exist on the Steem blockchain`
    );
  const { created, profile } = extractProfile(chainAccount);
  const next = { account, created, profile, sync: { ...previous.sync } };

  const result = { account, types: {} };
  for (const type of options.types) {
    const state = previous.sync?.[type];
    const { mode, reason } = chooseMode(state, {
      force,
      fullSyncIntervalDays: options.fullSyncIntervalDays,
      now,
    });
    if (mode === 'full' && state?.complete) {
      // Without this, a forced full sync that fails part-way would leave the
      // recent `lastFullSync` in place and the next run would be incremental.
      next.sync[type] = { ...state, complete: false };
      await writeJsonIfChanged(stateFile, next);
    }
    const { stats, state: finished } = await syncType({
      client,
      account,
      type,
      accountDir,
      mode,
      reason,
      options,
      logger,
      now,
    });
    result.types[type] = stats;
    if (finished) next.sync[type] = finished;
    await writeJsonIfChanged(stateFile, next);
  }
  return result;
}

/**
 * Syncs several accounts sequentially. A failing account is reported and does
 * not stop the others.
 *
 * @param {object} params
 * @param {string[]} params.accounts
 * @param {string} params.dataDir
 * @param {{call: Function}} params.client
 * @param {object} params.options sync options (see `syncAccount`).
 * @param {boolean} [params.force]
 * @param {object} [params.logger]
 * @param {Date} [params.now]
 * @returns {Promise<Array<{account: string, types?: Record<string, object>, error?: Error}>>}
 */
export async function syncAccounts({
  accounts,
  logger = silentLogger,
  ...rest
}) {
  const results = [];
  for (const account of accounts) {
    try {
      results.push(await syncAccount({ account, logger, ...rest }));
    } catch (error) {
      logger.error(`@${account}: ${error.message}`);
      results.push({ account, error });
    }
  }
  return results;
}

/**
 * Renders a Markdown summary table of sync results (used for logs and the
 * GitHub Actions job summary).
 *
 * @param {Array<{account: string, types?: Record<string, object>, error?: Error}>} results
 * @returns {string}
 */
export function formatSummary(results) {
  const lines = [
    '| Account | Type | Mode | Fetched | Added | Updated | Unchanged | Not on chain |',
    '|---|---|---|---:|---:|---:|---:|---:|',
  ];
  for (const result of results) {
    if (result.error) {
      lines.push(`| @${result.account} | – | **failed** | – | – | – | – | – |`);
      continue;
    }
    for (const [type, s] of Object.entries(result.types)) {
      lines.push(
        `| @${result.account} | ${type} | ${s.mode} | ${s.fetched} | ${s.added} | ${s.updated} | ${s.unchanged} | ${s.missing} |`
      );
    }
  }
  const failures = results.filter((result) => result.error);
  if (failures.length) {
    lines.push(
      '',
      ...failures.map(
        (result) => `- @${result.account}: ${result.error.message}`
      )
    );
  }
  return lines.join('\n');
}
