import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getAccount, listAccountContent } from '../src/steem/api.js';
import { chainDate, createChain, makeAccount, makeComment, makePost } from './helpers/steem.js';

function posts(count, author = 'alice') {
  return Array.from({ length: count }, (_, i) => makePost({ author, permlink: `p${count - i}`, created: chainDate(count - i) }));
}

async function collect(iterator) {
  const items = [];
  for await (const item of iterator) items.push(item);
  return items;
}

test('walks inclusive hivemind pagination without duplicates or gaps', async () => {
  for (const count of [0, 1, 9, 10, 11, 25]) {
    const chain = createChain({ alice: { account: makeAccount('alice'), posts: posts(count), comments: [] } });
    const items = await collect(listAccountContent(chain.client, 'alice', 'posts', { batchSize: 10 }));
    assert.deepEqual(items.map((item) => item.permlink), posts(count).map((item) => item.permlink), `count=${count}`);
  }
});

test('lists comments and skips items that do not belong to the account', async () => {
  const comments = [
    makeComment({ permlink: 'c3', created: chainDate(3) }),
    makeComment({ author: 'mallory', permlink: 'c2', created: chainDate(2) }),
    makeComment({ permlink: 'c1', created: chainDate(1) }),
  ];
  const chain = createChain({ alice: { account: makeAccount('alice'), posts: [], comments } });
  const items = await collect(listAccountContent(chain.client, 'alice', 'comments', { batchSize: 2 }));
  assert.deepEqual(items.map((item) => item.permlink), ['c3', 'c1']);
  assert.equal(chain.calls[0].method, 'condenser_api.get_discussions_by_comments');
});

test('re-anchors on an earlier item when the page anchor vanishes', async () => {
  const chain = createChain({ alice: { account: makeAccount('alice'), posts: posts(7), comments: [] } });
  const original = chain.handle;
  chain.handle = (method, params) => {
    if (params[1] === 'p4') return []; // p4 was deleted between two requests
    return original(method, params);
  };
  const items = await collect(listAccountContent(chain.client, 'alice', 'posts', { batchSize: 4 }));
  assert.deepEqual(items.map((item) => item.permlink), ['p7', 'p6', 'p5', 'p4', 'p3', 'p2', 'p1']);
});

test('stops fetching when the consumer breaks early', async () => {
  const chain = createChain({ alice: { account: makeAccount('alice'), posts: posts(50), comments: [] } });
  for await (const item of listAccountContent(chain.client, 'alice', 'posts', { batchSize: 10 })) {
    if (item.permlink === 'p45') break;
  }
  assert.equal(chain.calls.length, 1);
});

test('validates arguments and fetches accounts', async () => {
  const chain = createChain({ alice: { account: makeAccount('alice'), posts: [], comments: [] } });
  await assert.rejects(collect(listAccountContent(chain.client, 'alice', 'votes')), /Unknown content type/);
  await assert.rejects(collect(listAccountContent(chain.client, 'alice', 'posts', { batchSize: 101 })), /batchSize/);
  assert.equal((await getAccount(chain.client, 'alice')).name, 'alice');
  assert.equal(await getAccount(chain.client, 'nobody'), null);
});
