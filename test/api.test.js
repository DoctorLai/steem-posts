import assert from 'node:assert/strict';
import { test } from 'vitest';
import {
  getAccount,
  getContent,
  listAccountContent,
} from '../src/steem/api.js';
import {
  chainDate,
  createChain,
  makeAccount,
  makeComment,
  makePost,
} from './helpers/steem.js';

function posts(count, author = 'alice') {
  return Array.from({ length: count }, (_, i) =>
    makePost({
      author,
      permlink: `p${count - i}`,
      created: chainDate(count - i),
    })
  );
}

async function collect(iterator) {
  const items = [];
  for await (const item of iterator) items.push(item);
  return items;
}

test('walks inclusive hivemind pagination without duplicates or gaps', async () => {
  for (const count of [0, 1, 9, 10, 11, 25]) {
    const chain = createChain({
      alice: {
        account: makeAccount('alice'),
        posts: posts(count),
        comments: [],
      },
    });
    const items = await collect(
      listAccountContent(chain.client, 'alice', 'posts', { batchSize: 10 })
    );
    assert.deepEqual(
      items.map((item) => item.permlink),
      posts(count).map((item) => item.permlink),
      `count=${count}`
    );
  }
});

test('a foreign comment does not hide an account comment with the same permlink', async () => {
  const comments = [
    makeComment({ author: 'bob', permlink: 'c3', created: chainDate(4) }),
    makeComment({ permlink: 'c3', created: chainDate(3) }),
    makeComment({ permlink: 'c2', created: chainDate(2) }),
    makeComment({ permlink: 'c1', created: chainDate(1) }),
  ];
  const chain = createChain({
    alice: { account: makeAccount('alice'), posts: [], comments },
  });
  const items = await collect(
    listAccountContent(chain.client, 'alice', 'comments', { batchSize: 3 })
  );
  assert.deepEqual(
    items.map((item) => `${item.author}/${item.permlink}`),
    ['alice/c3', 'alice/c2', 'alice/c1']
  );
  assert.equal(
    chain.calls[0].method,
    'condenser_api.get_discussions_by_comments'
  );
});

test('re-anchors on an earlier item when the page anchor vanishes', async () => {
  const chain = createChain({
    alice: { account: makeAccount('alice'), posts: posts(7), comments: [] },
  });
  const original = chain.handle;
  chain.handle = (method, params) => {
    if (params[1] === 'p4') return []; // p4 was deleted between two requests
    return original(method, params);
  };
  const items = await collect(
    listAccountContent(chain.client, 'alice', 'posts', { batchSize: 4 })
  );
  assert.deepEqual(
    items.map((item) => item.permlink),
    ['p7', 'p6', 'p5', 'p4', 'p3', 'p2', 'p1']
  );
});

test('rejects incomplete listings when the node repeats a full page or cannot resume', async () => {
  const first = posts(8);
  for (const [next, expected] of [
    [first, /pagination did not advance/],
    [[], /could not resume pagination/],
  ]) {
    const client = {
      call: async (_method, [, start]) => (start ? next : first),
    };
    await assert.rejects(
      collect(listAccountContent(client, 'alice', 'posts', { batchSize: 8 })),
      expected
    );
  }
});

test('replaces stale listing rows with the chain copy, or skips them', async () => {
  // Real case: hivemind listed a reply of @justyy with depth 0 and no parent.
  const stale = makeComment({
    permlink: 're-stale',
    created: chainDate(3),
    depth: 0,
    parentAuthor: '',
  });
  const notAComment = makeComment({
    permlink: 'actually-a-post',
    created: chainDate(2),
    depth: 0,
  });
  const chain = createChain({
    alice: {
      account: makeAccount('alice'),
      posts: [],
      comments: [
        stale,
        notAComment,
        makeComment({ permlink: 'ok', created: chainDate(1) }),
      ],
    },
  });
  chain.contents.set(
    'alice/re-stale',
    makeComment({
      permlink: 're-stale',
      created: chainDate(3),
      depth: 1,
      parentAuthor: 'guy',
    })
  );
  const warnings = [];
  const logger = {
    info() {},
    debug() {},
    error() {},
    warn: (m) => warnings.push(m),
  };
  const items = await collect(
    listAccountContent(chain.client, 'alice', 'comments', { logger })
  );
  assert.deepEqual(
    items.map((item) => [item.permlink, item.depth, item.parent_author]),
    [
      ['re-stale', 1, 'guy'],
      ['ok', 1, 'bob'],
    ]
  );
  assert.match(warnings.join('\n'), /not a comment: actually-a-post/);
});

test('stops fetching when the consumer breaks early', async () => {
  const chain = createChain({
    alice: { account: makeAccount('alice'), posts: posts(50), comments: [] },
  });
  for await (const item of listAccountContent(chain.client, 'alice', 'posts', {
    batchSize: 10,
  })) {
    if (item.permlink === 'p45') break;
  }
  assert.equal(chain.calls.length, 1);
});

test('validates arguments and fetches accounts', async () => {
  const chain = createChain({
    alice: { account: makeAccount('alice'), posts: [], comments: [] },
  });
  await assert.rejects(
    collect(listAccountContent(chain.client, 'alice', 'votes')),
    /Unknown content type/
  );
  await assert.rejects(
    collect(
      listAccountContent(chain.client, 'alice', 'posts', { batchSize: 101 })
    ),
    /batchSize/
  );
  assert.equal((await getAccount(chain.client, 'alice')).name, 'alice');
  assert.equal(await getAccount(chain.client, 'nobody'), null);
});

test('getContent returns null for missing or mismatched content', async () => {
  const chain = createChain({
    alice: {
      account: makeAccount('alice'),
      posts: [makePost({ permlink: 'p1' })],
      comments: [],
    },
  });
  assert.equal((await getContent(chain.client, 'alice', 'p1')).permlink, 'p1');
  assert.equal(await getContent(chain.client, 'alice', 'missing'), null);
  assert.equal(
    await getContent({ call: async () => null }, 'alice', 'p1'),
    null
  );
});
