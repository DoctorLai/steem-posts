import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { loadConfig } from '../src/config.js';
import { buildSite, rootFor } from '../src/site/build.js';
import { pageNumbers } from '../src/site/templates.js';
import { syncAccount } from '../src/sync.js';
import { chainDate, createChain, makeAccount, makeComment, makePost } from './helpers/steem.js';

const NOW = new Date('2020-02-01T00:00:00Z');
const OPTIONS = { types: ['posts', 'comments'], lookbackDays: 7, fullSyncIntervalDays: 0, batchSize: 100 };

async function fixture({ postCount = 5, pageSize = 2, site = {} } = {}) {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'steem-posts-site-'));
  await fs.writeFile(path.join(root, 'config.json'), JSON.stringify({ accounts: ['alice'], site: { pageSize, ...site } }));
  const { config } = await loadConfig({ cwd: root, env: {} });

  const posts = [];
  for (let i = postCount; i >= 1; i--) posts.push(makePost({ permlink: `p${i}`, created: chainDate(i * 60), body: `Post **${i}** by @alice` }));
  posts[0].title = 'Newest <script>alert(1)</script> & "quoted"';
  const comments = [
    makeComment({ permlink: 're-own', created: chainDate(9000), parentAuthor: 'alice', parentPermlink: `p${postCount}`, rootTitle: 'Own post', body: 'Thanks [link](https://steemit.com/@alice/p1)' }),
    makeComment({ permlink: 're-bob', created: chainDate(8000), parentAuthor: 'bob', parentPermlink: 'bobs-post', rootTitle: "Bob's post" }),
    makeComment({ permlink: 're-deep', created: chainDate(7000), parentAuthor: 'carol', parentPermlink: 'c1', rootAuthor: 'bob', rootPermlink: 'bobs-post', depth: 2 }),
  ];
  const chain = createChain({ alice: { account: makeAccount('alice'), posts, comments } });
  await syncAccount({ account: 'alice', dataDir: config.dataDir, client: chain.client, options: OPTIONS, now: NOW });
  return { root, config, chain };
}

const read = (config, relative) => fs.readFile(path.join(config.site.outDir, relative), 'utf8');

test('rootFor and pageNumbers', () => {
  assert.equal(rootFor(''), './');
  assert.equal(rootFor('@a/posts/'), '../../');
  assert.equal(rootFor('@a/posts/page/3/'), '../../../../');
  assert.deepEqual(pageNumbers(1, 1), [1]);
  assert.deepEqual(pageNumbers(1, 10), [1, 2, 3, null, 10]);
  assert.deepEqual(pageNumbers(5, 10), [1, 2, 3, 4, 5, 6, 7, null, 10]);
  assert.deepEqual(pageNumbers(10, 10), [1, null, 8, 9, 10]);
});

test('builds paginated listings, item pages and the landing page', async () => {
  const { config } = await fixture({ site: { repoUrl: 'https://github.com/o/r' } });
  const result = await buildSite({ config, now: NOW, threads: 1 });
  assert.equal(result.accounts, 1);
  assert.equal(result.items, 8);

  for (const file of ['index.html', '404.html', 'assets/style.css', '.nojekyll', '@alice/index.html', '@alice/posts/index.html', '@alice/posts/page/2/index.html', '@alice/posts/page/3/index.html', '@alice/comments/index.html', '@alice/comments/page/2/index.html', '@alice/p1/index.html', '@alice/re-bob/index.html']) {
    await fs.access(path.join(config.site.outDir, file));
  }
  await assert.rejects(fs.access(path.join(config.site.outDir, '@alice/posts/page/4/index.html')));
  await assert.rejects(fs.access(path.join(config.site.outDir, 'sitemap.xml')));

  const home = await read(config, 'index.html');
  assert.match(home, /href=".\/@alice\/posts\/">5 posts<\/a>/);
  assert.match(home, /href=".\/@alice\/comments\/">3 comments<\/a>/);

  const page2 = await read(config, '@alice/posts/page/2/index.html');
  assert.match(page2, /<link rel="stylesheet" href="..\/..\/..\/..\/assets\/style.css\?v=[0-9a-f]{10}">/);
  assert.match(page2, /<a class="prev" rel="prev" href="..\/..\/..\/..\/@alice\/posts\/">/);
  assert.match(page2, /<a class="next" rel="next" href="..\/..\/..\/..\/@alice\/posts\/page\/3\/">/);
  assert.match(page2, /href="..\/..\/..\/..\/@alice\/p3\/">Title p3<\/a>/);
  assert.match(page2, /Page 2 of 3 · 5 posts/);
  assert.match(await read(config, '@alice/posts/page/1/index.html'), /url=..\/..\//);
  assert.match(await read(config, '@alice/index.html'), /url=posts\//);

  const newest = await read(config, '@alice/p5/index.html');
  assert.match(newest, /<h1>Newest &lt;script&gt;alert\(1\)&lt;\/script&gt; &amp; &quot;quoted&quot;<\/h1>/);
  assert.doesNotMatch(newest, /<script>/);
  assert.match(newest, /Post <strong>5<\/strong> by <a href="..\/..\/@alice\/">@alice<\/a>/);
  assert.match(newest, /<a class="next" rel="next" href="..\/..\/@alice\/p4\/">/);
  assert.match(newest, /href="https:\/\/steemit.com\/blog\/@alice\/p5"/);
  assert.match(newest, /href="https:\/\/github.com\/o\/r\/blob\/main\/posts\/alice\/posts\/2020\/01\/p5.md"/);
});

test('comment pages link their context locally when archived, externally otherwise', async () => {
  const { config } = await fixture();
  await buildSite({ config, now: NOW, threads: 1 });
  const own = await read(config, '@alice/re-own/index.html');
  assert.match(own, /<h1>Re: Own post<\/h1>/);
  assert.match(own, /In reply to <a href="..\/..\/@alice\/p5\/">@alice<\/a> · on <a href="..\/..\/@alice\/p5\/">Own post<\/a>/);
  assert.match(own, /Thanks <a href="..\/..\/@alice\/p1\/">link<\/a>/);

  const deep = await read(config, '@alice/re-deep/index.html');
  assert.match(deep, /In reply to <a href="https:\/\/steemit.com\/@carol\/c1" rel="nofollow noopener">@carol<\/a>/);
  assert.match(deep, /on <a href="https:\/\/steemit.com\/blog\/@bob\/bobs-post" rel="nofollow noopener">Root title<\/a>/);

  const listing = await read(config, '@alice/comments/index.html');
  assert.match(listing, /replied to <a href="https:\/\/steemit.com\/@bob\/bobs-post" rel="nofollow noopener">@bob<\/a> in <a href="https:\/\/steemit.com\/blog\/@bob\/bobs-post" rel="nofollow noopener">Bob&#39;s post<\/a>/);
  assert.match(listing, /<div class="markdown-body"><p>Thanks <a href="..\/..\/@alice\/p1\/">link<\/a><\/p><\/div>/);
});

test('emits canonical links and a sitemap when the public URL is known', async () => {
  const { config } = await fixture();
  await buildSite({ config, now: NOW, threads: 1, baseUrl: 'https://user.github.io/repo/' });
  const sitemap = await read(config, 'sitemap.xml');
  assert.match(sitemap, /<loc>https:\/\/user.github.io\/repo\/@alice\/p1\/<\/loc><lastmod>2020-01-01<\/lastmod>/);
  assert.match(await read(config, '@alice/p1/index.html'), /<link rel="canonical" href="https:\/\/user.github.io\/repo\/@alice\/p1\/">/);
  assert.match(await read(config, '404.html'), /href="\/repo\/assets\/style.css/);
});

test('shows every synced account folder, even when it is not configured', async () => {
  const { config } = await fixture();
  const chain = createChain({ bob: { account: makeAccount('bob'), posts: [makePost({ author: 'bob', permlink: 'b1' })], comments: [] } });
  await syncAccount({ account: 'bob', dataDir: config.dataDir, client: chain.client, options: OPTIONS, now: NOW });
  await buildSite({ config, now: NOW, threads: 1 });
  assert.match(await read(config, 'index.html'), /@bob/);
  assert.match(await read(config, '@bob/posts/index.html'), /Title b1/);
});

test('refuses to delete directories it did not generate', async () => {
  const { config, root } = await fixture();
  const outDir = path.join(root, 'precious');
  await fs.mkdir(outDir);
  await fs.writeFile(path.join(outDir, 'keep.txt'), 'important');
  await assert.rejects(buildSite({ config, outDir, now: NOW, threads: 1 }), /not empty and was not generated/);
  await assert.rejects(buildSite({ config, outDir: root, now: NOW, threads: 1 }), /Refusing to use/);
  assert.equal(await fs.readFile(path.join(outDir, 'keep.txt'), 'utf8'), 'important');

  await buildSite({ config, now: NOW, threads: 1 });
  await buildSite({ config, now: NOW, threads: 1 });
});

test('parallel rendering produces exactly the same site as sequential rendering', async () => {
  const { config, root } = await fixture({ postCount: 150, pageSize: 20 });
  const sequential = path.join(root, 'seq');
  const parallel = path.join(root, 'par');
  await buildSite({ config, outDir: sequential, now: NOW, threads: 1 });
  await buildSite({ config, outDir: parallel, now: NOW, threads: 3 });
  const files = (await fs.readdir(sequential, { recursive: true })).sort();
  assert.deepEqual((await fs.readdir(parallel, { recursive: true })).sort(), files);
  for (const file of files) {
    const a = path.join(sequential, file);
    if ((await fs.stat(a)).isFile()) assert.equal(await fs.readFile(path.join(parallel, file), 'utf8'), await fs.readFile(a, 'utf8'), file);
  }
});
