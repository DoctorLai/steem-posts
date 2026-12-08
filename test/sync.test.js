import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { test } from 'vitest';
import { tempDir } from './helpers/tmp.js';
import { readItems, readJson } from '../src/store.js';
import {
  chooseMode,
  formatSummary,
  incrementalCutoff,
  syncAccount,
  syncAccounts,
} from '../src/sync.js';
import {
  chainDate,
  createChain,
  makeAccount,
  makeComment,
  makePost,
} from './helpers/steem.js';

const HOURS_12 = 720;
const OPTIONS = {
  types: ['posts', 'comments'],
  lookbackDays: 1,
  fullSyncIntervalDays: 0,
  batchSize: 3,
};
const NOW = new Date('2020-02-01T00:00:00Z');

function setup({ postCount = 10, commentCount = 4 } = {}) {
  const posts = [];
  for (let i = postCount; i >= 1; i--)
    posts.push(
      makePost({ permlink: `p${i}`, created: chainDate(i * HOURS_12) })
    );
  const comments = [];
  for (let i = commentCount; i >= 1; i--)
    comments.push(
      makeComment({ permlink: `c${i}`, created: chainDate(i * HOURS_12 + 1) })
    );
  return createChain({
    alice: { account: makeAccount('alice'), posts, comments },
  });
}

const run = (chain, dataDir, extra = {}) =>
  syncAccount({
    account: 'alice',
    dataDir,
    client: chain.client,
    options: OPTIONS,
    now: NOW,
    ...extra,
  });

async function bodies(dataDir, type = 'posts') {
  const items = await readItems(path.join(dataDir, 'alice'), type);
  return Object.fromEntries(
    items.map((item) => [item.meta.permlink, item.body])
  );
}

test('chooseMode and incrementalCutoff', () => {
  const now = new Date('2020-01-10T00:00:00Z');
  assert.equal(
    chooseMode(undefined, { force: false, fullSyncIntervalDays: 7, now }).mode,
    'full'
  );
  assert.equal(
    chooseMode(
      { complete: false },
      { force: false, fullSyncIntervalDays: 7, now }
    ).mode,
    'full'
  );
  assert.equal(
    chooseMode(
      { complete: true, lastFullSync: '2020-01-05' },
      { force: false, fullSyncIntervalDays: 7, now }
    ).mode,
    'incremental'
  );
  assert.equal(
    chooseMode(
      { complete: true, lastFullSync: '2020-01-03' },
      { force: false, fullSyncIntervalDays: 7, now }
    ).mode,
    'full'
  );
  assert.equal(
    chooseMode(
      { complete: true, lastFullSync: '2000-01-01' },
      { force: false, fullSyncIntervalDays: 0, now }
    ).mode,
    'incremental'
  );
  assert.equal(
    chooseMode(
      { complete: true, lastFullSync: '2020-01-09' },
      { force: true, fullSyncIntervalDays: 0, now }
    ).mode,
    'full'
  );

  assert.equal(incrementalCutoff([], 7), null);
  assert.equal(
    incrementalCutoff(
      [
        { created: '2020-01-02T00:00:00Z' },
        { created: '2020-01-09T12:00:00Z' },
      ],
      2
    ),
    '2020-01-07T12:00:00Z'
  );
});

test('first run is a full sync that writes every item, the profile and the sync state', async () => {
  const chain = setup();
  const dataDir = await tempDir('sync');
  const result = await run(chain, dataDir);
  assert.deepEqual(result.types.posts, {
    mode: 'full',
    fetched: 10,
    added: 10,
    updated: 0,
    unchanged: 0,
    missing: 0,
  });
  assert.equal(result.types.comments.added, 4);

  const file = path.join(dataDir, 'alice', 'posts', '2020', '01', 'p1.md');
  assert.match(
    await fs.readFile(file, 'utf8'),
    /^---\ntype: post\nauthor: alice\npermlink: p1\n/
  );
  const state = await readJson(path.join(dataDir, 'alice', 'account.json'));
  assert.equal(state.profile.name, 'ALICE');
  assert.deepEqual(state.sync.posts, {
    complete: true,
    lastFullSync: '2020-02-01',
  });
  assert.deepEqual(state.sync.comments, {
    complete: true,
    lastFullSync: '2020-02-01',
  });
});

test('incremental runs only re-check the lookback window and pick up new and edited items', async () => {
  const chain = setup();
  const dataDir = await tempDir('sync');
  await run(chain, dataDir);

  chain.calls.length = 0;
  const quiet = await run(chain, dataDir);
  // Newest post p10 is at +5 days; the 1-day window re-checks p10, p9 and p8 only.
  assert.deepEqual(quiet.types.posts, {
    mode: 'incremental',
    fetched: 3,
    added: 0,
    updated: 0,
    unchanged: 3,
    missing: 0,
  });
  assert.equal(
    chain.calls.filter((call) => call.method.endsWith('author_before_date'))
      .length,
    2
  );

  const { posts } = chain.accounts.alice;
  posts.unshift(
    makePost({ permlink: 'p11', created: chainDate(11 * HOURS_12) })
  );
  posts.find((post) => post.permlink === 'p9').body = 'edited p9';
  posts.find((post) => post.permlink === 'p2').body =
    'edited p2 (outside the window)';
  const changed = await run(chain, dataDir);
  assert.deepEqual(changed.types.posts, {
    mode: 'incremental',
    fetched: 4,
    added: 1,
    updated: 1,
    unchanged: 2,
    missing: 0,
  });
  let stored = await bodies(dataDir);
  assert.equal(stored.p9, 'edited p9');
  assert.equal(stored.p2, 'Body of p2');

  const full = await run(chain, dataDir, { force: true });
  assert.equal(full.types.posts.mode, 'full');
  assert.equal(full.types.posts.updated, 1);
  stored = await bodies(dataDir);
  assert.equal(stored.p2, 'edited p2 (outside the window)');
});

test('an interrupted first sync keeps partial data and is redone in full next time', async () => {
  const chain = setup();
  const dataDir = await tempDir('sync');
  const original = chain.handle;
  let listCalls = 0;
  chain.handle = (method, params) => {
    if (method.endsWith('author_before_date') && ++listCalls === 2)
      throw new Error('node went away');
    return original(method, params);
  };
  await assert.rejects(run(chain, dataDir), /node went away/);
  assert.equal(Object.keys(await bodies(dataDir)).length, 3);
  assert.equal(
    await readJson(path.join(dataDir, 'alice', 'account.json')),
    null
  );

  chain.handle = original;
  const retry = await run(chain, dataDir);
  assert.equal(retry.types.posts.mode, 'full');
  assert.deepEqual(
    [retry.types.posts.added, retry.types.posts.unchanged],
    [7, 3]
  );
});

test('an interrupted full sync is redone next time, even right after a completed one', async () => {
  const chain = setup();
  const dataDir = await tempDir('sync');
  const stateFile = path.join(dataDir, 'alice', 'account.json');
  await run(chain, dataDir);

  const original = chain.handle;
  let listCalls = 0;
  chain.handle = (method, params) => {
    if (method.endsWith('author_before_date') && ++listCalls === 2)
      throw new Error('node went away');
    return original(method, params);
  };
  await assert.rejects(run(chain, dataDir, { force: true }), /node went away/);
  assert.equal((await readJson(stateFile)).sync.posts.complete, false);

  chain.handle = original;
  const retry = await run(chain, dataDir);
  assert.deepEqual(
    [retry.types.posts.mode, retry.types.comments.mode],
    ['full', 'incremental']
  );
  assert.equal((await readJson(stateFile)).sync.posts.complete, true);
});

test('periodic full syncs follow fullSyncIntervalDays', async () => {
  const chain = setup();
  const dataDir = await tempDir('sync');
  const options = { ...OPTIONS, fullSyncIntervalDays: 7 };
  await run(chain, dataDir, { options });
  assert.equal(
    (
      await run(chain, dataDir, {
        options,
        now: new Date('2020-02-07T00:00:00Z'),
      })
    ).types.posts.mode,
    'incremental'
  );
  assert.equal(
    (
      await run(chain, dataDir, {
        options,
        now: new Date('2020-02-08T00:00:00Z'),
      })
    ).types.posts.mode,
    'full'
  );
});

test('keeps items that disappeared from chain and moves items whose creation date changed', async () => {
  const chain = setup();
  const dataDir = await tempDir('sync');
  await run(chain, dataDir);

  const { posts } = chain.accounts.alice;
  posts.splice(
    posts.findIndex((post) => post.permlink === 'p3'),
    1
  );
  const recreated = posts.findIndex((post) => post.permlink === 'p1');
  posts.splice(recreated, 1);
  posts.unshift(
    makePost({
      permlink: 'p1',
      created: '2020-03-15T00:00:00',
      body: 'recreated',
    })
  );

  const result = await run(chain, dataDir, { force: true });
  assert.equal(result.types.posts.missing, 1);
  assert.equal(result.types.posts.updated, 1);
  const stored = await bodies(dataDir);
  assert.equal(stored.p3, 'Body of p3');
  assert.equal(stored.p1, 'recreated');
  await assert.rejects(
    fs.access(path.join(dataDir, 'alice', 'posts', '2020', '01', 'p1.md'))
  );
  await fs.access(path.join(dataDir, 'alice', 'posts', '2020', '03', 'p1.md'));
});

test('skips malformed items from the node instead of aborting the account', async () => {
  const chain = setup({ postCount: 3, commentCount: 0 });
  chain.accounts.alice.posts[1].created = 'not-a-date';
  const dataDir = await tempDir('sync');
  const warnings = [];
  const logger = {
    info() {},
    debug() {},
    error() {},
    warn: (message) => warnings.push(message),
  };
  const result = await run(chain, dataDir, { logger });
  assert.equal(result.types.posts.added, 2);
  assert.deepEqual(Object.keys(await bodies(dataDir)).sort(), ['p1', 'p3']);
  assert.match(
    warnings.join('\n'),
    /skipping malformed item "p2": Invalid chain timestamp/
  );
});

test('syncAccounts isolates failures per account and summarizes results', async () => {
  const chain = setup();
  const dataDir = await tempDir('sync');
  const results = await syncAccounts({
    accounts: ['ghost', 'alice'],
    dataDir,
    client: chain.client,
    options: OPTIONS,
    now: NOW,
  });
  assert.match(results[0].error.message, /@ghost does not exist/);
  assert.equal(results[1].types.posts.added, 10);
  const summary = formatSummary(results);
  assert.match(
    summary,
    /\| @alice \| posts \| full \| 10 \| 10 \| 0 \| 0 \| 0 \|/
  );
  assert.match(summary, /@ghost: Account @ghost does not exist/);
});
