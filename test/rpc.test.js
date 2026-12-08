import assert from 'node:assert/strict';
import { test } from 'vitest';
import { createRpcClient, RpcError } from '../src/steem/rpc.js';

const noSleep = async () => {};

function jsonResponse(body, status = 200) {
  return new Response(typeof body === 'string' ? body : JSON.stringify(body), {
    status,
  });
}

test('fails over to the next node on HTTP, JSON and JSON-RPC errors, then sticks to the healthy node', async () => {
  const hits = [];
  const fetchImpl = async (url, init) => {
    const { id } = JSON.parse(init.body);
    hits.push(url);
    if (url === 'https://a') return jsonResponse('bad gateway', 502);
    if (url === 'https://b') return jsonResponse('<html>not json</html>');
    if (url === 'https://c')
      return jsonResponse({
        jsonrpc: '2.0',
        id,
        error: { code: -32603, message: 'Internal Error' },
      });
    return jsonResponse({ jsonrpc: '2.0', id, result: ['ok'] });
  };
  const delays = [];
  const client = createRpcClient({
    nodes: ['https://a', 'https://b', 'https://c', 'https://d'],
    fetchImpl,
    sleep: async (ms) => delays.push(ms),
    backoffMs: 10,
  });
  assert.deepEqual(await client.call('m', []), ['ok']);
  assert.deepEqual(hits, ['https://a', 'https://b', 'https://c', 'https://d']);
  assert.deepEqual(delays, [10, 10, 10]);
  assert.equal(client.node, 'https://d');

  await client.call('m', []);
  assert.equal(hits.at(-1), 'https://d');
});

test('times out slow nodes', async () => {
  // AbortSignal.timeout() timers are unref'd; a real request holds a socket open.
  const keepAlive = setInterval(() => {}, 1000);
  const fetchImpl = (url, init) =>
    new Promise((resolve, reject) => {
      if (url === 'https://slow') {
        init.signal.addEventListener('abort', () => reject(init.signal.reason));
        return;
      }
      resolve(
        jsonResponse({
          jsonrpc: '2.0',
          id: JSON.parse(init.body).id,
          result: 42,
        })
      );
    });
  try {
    const client = createRpcClient({
      nodes: ['https://slow', 'https://fast'],
      fetchImpl,
      sleep: noSleep,
      timeoutMs: 100,
    });
    assert.equal(await client.call('m'), 42);
  } finally {
    clearInterval(keepAlive);
  }
});

test('gives up after trying every node plus the configured retries', async () => {
  let attempts = 0;
  const fetchImpl = async () => {
    attempts++;
    throw new TypeError('fetch failed');
  };
  const client = createRpcClient({
    nodes: ['https://a', 'https://b'],
    retries: 2,
    fetchImpl,
    sleep: noSleep,
  });
  await assert.rejects(
    client.call('condenser_api.get_accounts', [[]]),
    (error) => {
      assert.ok(error instanceof RpcError);
      assert.match(
        error.message,
        /condenser_api\.get_accounts failed after 4 attempt\(s\).*fetch failed/
      );
      return true;
    }
  );
  assert.equal(attempts, 4);
});

test('requires at least one node', () => {
  assert.throws(() => createRpcClient({ nodes: [] }), /at least one RPC node/);
});
