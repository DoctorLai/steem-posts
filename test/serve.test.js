import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { afterAll, beforeAll, test } from 'vitest';
import { createStaticServer } from '../src/serve.js';

let server;
let base;

beforeAll(async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'steem-posts-serve-'));
  await fs.mkdir(path.join(dir, '@alice', 'posts'), { recursive: true });
  await fs.writeFile(path.join(dir, 'index.html'), 'home');
  await fs.writeFile(path.join(dir, '404.html'), 'custom 404');
  await fs.writeFile(path.join(dir, 'about.html'), 'about');
  await fs.writeFile(
    path.join(dir, '@alice', 'posts', 'index.html'),
    'alice posts'
  );
  server = createStaticServer(dir);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});

afterAll(() => new Promise((resolve) => server.close(resolve)));

const get = (url, init) =>
  fetch(`${base}${url}`, { redirect: 'manual', ...init });

test('serves directories like GitHub Pages', async () => {
  const redirect = await get('/@alice/posts?x=1');
  assert.equal(redirect.status, 301);
  assert.equal(redirect.headers.get('location'), '/@alice/posts/?x=1');

  const page = await get('/@alice/posts/');
  assert.equal(page.status, 200);
  assert.equal(page.headers.get('content-type'), 'text/html; charset=utf-8');
  assert.equal(await page.text(), 'alice posts');
  assert.equal(await (await get('/%40alice/posts/')).text(), 'alice posts');
  assert.equal(await (await get('/about')).text(), 'about');
});

test('returns the custom 404 page, blocks traversal and odd methods', async () => {
  const missing = await get('/nope/');
  assert.equal(missing.status, 404);
  assert.equal(await missing.text(), 'custom 404');
  assert.equal((await get('/%2e%2e/%2e%2e/etc/passwd')).status, 404);
  assert.equal((await get('/..%2f..%2fetc%2fpasswd')).status, 403);
  assert.equal((await get('/', { method: 'POST' })).status, 405);
  const head = await get('/', { method: 'HEAD' });
  assert.equal(head.status, 200);
  assert.equal(head.headers.get('content-length'), '4');
});
