import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { test } from 'vitest';
import { tempDir } from './helpers/tmp.js';
import { loadConfig } from '../src/config.js';
import { createLogger } from '../src/log.js';
import { buildSite, rootFor } from '../src/site/build.js';
import { pageNumbers } from '../src/site/templates.js';
import { parseItem, serializeItem } from '../src/store.js';
import { syncAccount } from '../src/sync.js';
import {
  chainDate,
  createChain,
  makeAccount,
  makeComment,
  makePost,
} from './helpers/steem.js';

const NOW = new Date('2020-02-01T00:00:00Z');
const VERSION = {
  date: '2020-01-31',
  sha: 'abcdef1234567890abcdef1234567890abcdef12',
  shortSha: 'abcdef1',
};
const OPTIONS = {
  types: ['posts', 'comments'],
  lookbackDays: 7,
  fullSyncIntervalDays: 0,
  batchSize: 100,
};

async function fixture({ postCount = 5, pageSize = 2, site = {} } = {}) {
  const root = await tempDir('site');
  await fs.writeFile(
    path.join(root, 'config.json'),
    JSON.stringify({ accounts: ['alice'], site: { pageSize, ...site } })
  );
  const { config } = await loadConfig({ cwd: root, env: {} });

  const posts = [];
  for (let i = postCount; i >= 1; i--)
    posts.push(
      makePost({
        permlink: `p${i}`,
        created: chainDate(i * 60),
        body: `Post **${i}** by @alice`,
      })
    );
  posts[0].title = 'Newest <script>alert(1)</script> & "quoted"';
  const comments = [
    makeComment({
      permlink: 're-own',
      created: chainDate(9000),
      parentAuthor: 'alice',
      parentPermlink: `p${postCount}`,
      rootTitle: 'Own post',
      body: 'Thanks [link](https://steemit.com/@alice/p1)',
    }),
    makeComment({
      permlink: 're-bob',
      created: chainDate(8000),
      parentAuthor: 'bob',
      parentPermlink: 'bobs-post',
      rootTitle: "Bob's post",
      body: '![Photo](https://example.com/photo.jpg)',
      json_metadata: JSON.stringify({
        tags: ['Blog', 'STEEM', 'art & "design"'],
      }),
    }),
    makeComment({
      permlink: 're-deep',
      created: chainDate(7000),
      parentAuthor: 'carol',
      parentPermlink: 'c1',
      rootAuthor: 'bob',
      rootPermlink: 'bobs-post',
      depth: 2,
    }),
  ];
  const chain = createChain({
    alice: { account: makeAccount('alice'), posts, comments },
  });
  await syncAccount({
    account: 'alice',
    dataDir: config.dataDir,
    client: chain.client,
    options: OPTIONS,
    now: NOW,
  });
  return { root, config, chain };
}

const read = (config, relative) =>
  fs.readFile(path.join(config.site.outDir, relative), 'utf8');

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
  const { config } = await fixture({
    site: { repoUrl: 'https://github.com/o/r' },
  });
  const result = await buildSite({
    config,
    now: NOW,
    threads: 1,
    version: VERSION,
  });
  assert.equal(result.accounts, 1);
  assert.equal(result.items, 8);

  for (const file of [
    'index.html',
    '404.html',
    'assets/style.css',
    '.nojekyll',
    '@alice/index.html',
    '@alice/posts/index.html',
    '@alice/posts/page/2/index.html',
    '@alice/posts/page/3/index.html',
    '@alice/comments/index.html',
    '@alice/comments/page/2/index.html',
    '@alice/p1/index.html',
    '@alice/re-bob/index.html',
    '@alice/search.json',
    'assets/app.js',
    'lang/en.json',
    'lang/zh-CN.json',
    'lang/zh-TW.json',
  ]) {
    await fs.access(path.join(config.site.outDir, file));
  }
  await assert.rejects(
    fs.access(path.join(config.site.outDir, '@alice/posts/page/4/index.html'))
  );
  await assert.rejects(fs.access(path.join(config.site.outDir, 'sitemap.xml')));
  await assert.rejects(
    fs.access(path.join(config.site.outDir, '@alice/feed.xml'))
  );
  assert.equal(
    (await fs.readdir(path.join(config.site.outDir, 'lang'))).length,
    25
  );

  const home = await read(config, 'index.html');
  assert.doesNotMatch(
    home,
    /doctorlai\.github\.io\/ga\.js|adsbygoogle|googlesyndication/
  );
  assert.match(home, /<html lang="en" dir="ltr">/);
  assert.match(
    home,
    /href=".\/@alice\/posts\/"><span data-i18n="posts">Posts<\/span> <span class="count"><span data-number="5">5<\/span><\/span><\/a>/
  );
  assert.match(
    home,
    /href=".\/@alice\/comments\/"><span data-i18n="comments">Comments<\/span> <span class="count"><span data-number="3">3<\/span><\/span><\/a>/
  );
  assert.match(
    home,
    /<span data-i18n="version">Version:<\/span> 2020-01-31 \(<a href="https:\/\/github.com\/o\/r\/commit\/abcdef1234567890abcdef1234567890abcdef12" rel="noopener">abcdef1<\/a>\)/
  );
  assert.equal((home.match(/<option value="/g) ?? []).length, 25 + 3);
  assert.match(home, /<option value="en" selected>English<\/option>/);
  assert.match(home, /<option value="ar" data-dir="rtl">العربية<\/option>/);
  assert.match(home, /<option value="zh-TW">繁體中文<\/option>/);
  assert.match(
    home,
    /<script type="module" src=".\/assets\/app.js\?v=[0-9a-f]{10}"><\/script>/
  );

  const page2 = await read(config, '@alice/posts/page/2/index.html');
  assert.match(
    page2,
    /<link rel="stylesheet" href="..\/..\/..\/..\/assets\/style.css\?v=[0-9a-f]{10}">/
  );
  assert.match(
    page2,
    /<a class="prev" rel="prev" href="..\/..\/..\/..\/@alice\/posts\/">/
  );
  assert.match(
    page2,
    /<a class="next" rel="next" href="..\/..\/..\/..\/@alice\/posts\/page\/3\/">/
  );
  assert.match(page2, /href="..\/..\/..\/..\/@alice\/p3\/">Title p3<\/a>/);
  assert.match(
    page2,
    /<span data-i18n="pageOf" data-i18n-args="\{&quot;page&quot;:2,&quot;pages&quot;:3\}">Page 2 of 3<\/span>/
  );
  assert.match(
    page2,
    /<div class="search" data-search="..\/..\/..\/..\/@alice\/search.json" data-item-base="..\/..\/..\/..\/@alice\/">/
  );
  assert.match(
    await read(config, '@alice/posts/page/1/index.html'),
    /url=..\/..\//
  );
  assert.match(await read(config, '@alice/index.html'), /url=posts\//);

  const newest = await read(config, '@alice/p5/index.html');
  assert.match(
    newest,
    /<h1 dir="auto">Newest &lt;script&gt;alert\(1\)&lt;\/script&gt; &amp; &quot;quoted&quot;<\/h1>/
  );
  assert.doesNotMatch(newest, /<script>alert/);
  assert.match(
    newest,
    /Post <strong>5<\/strong> by <a href="..\/..\/@alice\/">@alice<\/a>/
  );
  assert.match(
    newest,
    /<a class="next" rel="next" href="..\/..\/@alice\/p4\/">/
  );
  assert.match(newest, /href="https:\/\/steemit.com\/blog\/@alice\/p5"/);
  assert.match(
    newest,
    /href="https:\/\/github.com\/o\/r\/blob\/main\/posts\/alice\/posts\/2020\/01\/p5.md"/
  );
});

test('puts one nonempty description and keyword list in every HTML head', async () => {
  const { config } = await fixture({ site: { description: '   ' } });
  await buildSite({ config, now: NOW, threads: 1 });
  const files = await fs.readdir(config.site.outDir, { recursive: true });
  for (const file of files.filter((file) => file.endsWith('.html'))) {
    const head = (await read(config, file)).match(/<head>([\s\S]*?)<\/head>/);
    assert.ok(head, file);
    for (const name of ['description', 'keywords']) {
      const pattern = new RegExp(
        `<meta name="${name}" content="([^"]*)">`,
        'g'
      );
      const tags = [...head[1].matchAll(pattern)];
      assert.equal(tags.length, 1, `${file}: ${name}`);
      assert.ok(tags[0][1].trim(), `${file}: empty ${name}`);
    }
  }

  const post = await read(config, '@alice/p5/index.html');
  assert.match(post, /<meta name="description" content="Post 5 by @alice">/);
  assert.match(
    post,
    /<meta name="keywords" content="[^"]*alice, Posts, blog, test">/
  );
  const photo = await read(config, '@alice/re-bob/index.html');
  assert.match(
    photo,
    /<meta name="description" content="Re: Bob&#39;s post · @alice">/
  );
  assert.match(
    photo,
    /<meta property="og:description" content="Re: Bob&#39;s post · @alice">/
  );
  assert.match(
    photo,
    /<meta name="keywords" content="Steem, Steem Posts Archive, alice, Comments, blog, art &amp; &quot;design&quot;">/
  );
});

test('shortens long meta descriptions without splitting an emoji or changing the intro', async () => {
  const prefix = 'a'.repeat(158);
  const description = `${prefix}🌐 more text`;
  const { config } = await fixture({ site: { description } });
  await buildSite({ config, now: NOW, threads: 1 });
  const home = await read(config, 'index.html');
  assert.ok(home.includes(`<meta name="description" content="${prefix}…">`));
  assert.ok(home.includes(`<p>${description}</p>`));
});

test('warns about non-array tags without losing the item or its category', async () => {
  const { config } = await fixture();
  const file = path.join(config.dataDir, 'alice/posts/2020/01/p1.md');
  const { meta, body } = parseItem(await fs.readFile(file, 'utf8'));
  await fs.writeFile(file, serializeItem({ ...meta, tags: false }, body));
  const notes = [];
  await buildSite({
    config,
    now: NOW,
    threads: 1,
    baseUrl: 'https://user.github.io/repo',
    logger: createLogger({ write: (line) => notes.push(line) }),
  });
  assert.ok(
    notes.some((line) => line.includes(`Ignoring non-array tags in ${file}`))
  );
  assert.match(
    await read(config, '@alice/p1/index.html'),
    /<meta name="keywords" content="[^"]*alice, Posts, blog">/
  );
});

test('publishes the README and privacy policy and links them from every footer', async () => {
  const { config, root } = await fixture({
    site: { repoUrl: 'https://github.com/o/r' },
  });
  await fs.writeFile(
    path.join(root, 'README.md'),
    '# Archive\n\n<!-- badges:start -->\n![B](https://img.example/b.svg)\n<!-- badges:end -->\n\nWrapped\nline by @alice.\n\n## Support & Policies\n\n[Top](#support--policies) [privacy](./PRIVACY.md#ads) [license](LICENSE) [web](https://x.example/)\n'
  );
  await fs.writeFile(path.join(root, 'PRIVACY.md'), '# Privacy\n\n## Ads\n');
  const baseUrl = 'https://user.github.io/repo';
  await buildSite({ config, now: NOW, threads: 1, baseUrl });

  const docs = await read(config, 'docs/index.html');
  assert.match(docs, /<title>Documentation · Steem Posts Archive<\/title>/);
  assert.ok(docs.includes(`<link rel="canonical" href="${baseUrl}/docs/">`));
  assert.doesNotMatch(docs, /img\.example/);
  assert.match(docs, /<p>Wrapped\nline by @alice\.<\/p>/);
  assert.match(docs, /<h2 id="support--policies">/);
  for (const href of [
    '#support--policies',
    '../privacy/#ads',
    'https://github.com/o/r/blob/main/LICENSE',
    'https://x.example/',
  ])
    assert.ok(docs.includes(`<a href="${href}">`), href);

  for (const [file, base] of [
    ['index.html', './'],
    ['@alice/p1/index.html', '../../'],
    ['404.html', '/repo/'],
  ])
    assert.ok(
      (await read(config, file)).includes(
        `<a href="${base}privacy/"><span data-i18n="privacy">Privacy policy</span></a>`
      ),
      file
    );
  const sitemap = await read(config, 'sitemap.xml');
  for (const page of ['docs/', 'privacy/'])
    assert.ok(sitemap.includes(`<loc>${baseUrl}/${page}</loc>`), page);
});

test('controls Google Analytics and AdSense independently in every HTML page head', async () => {
  const client = 'ca-pub-1234567890123456';
  const analytics =
    '<script async src="https://doctorlai.github.io/ga.js"></script>';
  const adsense = `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}" crossorigin="anonymous"></script>`;
  for (const [googleAnalyticsEnabled, adsenseEnabled] of [
    [true, true],
    [true, false],
    [false, true],
    [false, false],
  ]) {
    const { config } = await fixture({
      site: { googleAnalyticsEnabled, adsenseEnabled, adsenseClient: client },
    });
    await buildSite({ config, now: NOW, threads: 1, version: VERSION });
    const files = await fs.readdir(config.site.outDir, { recursive: true });
    for (const file of files.filter((file) => file.endsWith('.html'))) {
      const page = await read(config, file);
      const head = page.match(/<head>([\s\S]*?)<\/head>/);
      assert.ok(head, `${file} has a head`);
      if (googleAnalyticsEnabled) {
        assert.ok(
          head[1].includes(analytics),
          `${file}: Analytics is in the head`
        );
        assert.equal(
          (page.match(/doctorlai\.github\.io\/ga\.js/g) ?? []).length,
          1,
          `${file}: Analytics loads once`
        );
      } else {
        assert.doesNotMatch(page, /doctorlai\.github\.io\/ga\.js/, file);
      }
      if (adsenseEnabled) {
        assert.ok(head[1].includes(adsense), `${file}: AdSense is in the head`);
        assert.equal(
          (page.match(/adsbygoogle\.js/g) ?? []).length,
          1,
          `${file}: AdSense loads once`
        );
      } else {
        assert.doesNotMatch(page, /adsbygoogle|googlesyndication/, file);
      }
    }
  }
});

test('comment pages link their context locally when archived, externally otherwise', async () => {
  const { config } = await fixture();
  await buildSite({ config, now: NOW, threads: 1 });
  const own = await read(config, '@alice/re-own/index.html');
  assert.match(own, /<h1 dir="auto">Re: Own post<\/h1>/);
  assert.match(
    own,
    /<span data-i18n="replyTo">Reply to:<\/span> <a href="..\/..\/@alice\/p5\/"><bdi>@alice<\/bdi><\/a> · <span data-i18n="post">Post:<\/span> <a href="..\/..\/@alice\/p5\/">Own post<\/a>/
  );
  assert.match(own, /Thanks <a href="..\/..\/@alice\/p1\/">link<\/a>/);

  const deep = await read(config, '@alice/re-deep/index.html');
  assert.match(
    deep,
    /Reply to:<\/span> <a href="https:\/\/steemit.com\/@carol\/c1" rel="nofollow noopener"><bdi>@carol<\/bdi><\/a>/
  );
  assert.match(
    deep,
    /Post:<\/span> <a href="https:\/\/steemit.com\/blog\/@bob\/bobs-post" rel="nofollow noopener">Root title<\/a>/
  );

  const listing = await read(config, '@alice/comments/index.html');
  assert.match(
    listing,
    /Reply to:<\/span> <a href="https:\/\/steemit.com\/@bob\/bobs-post" rel="nofollow noopener"><bdi>@bob<\/bdi><\/a> · <span data-i18n="post">Post:<\/span> <a href="https:\/\/steemit.com\/blog\/@bob\/bobs-post" rel="nofollow noopener">Bob&#39;s post<\/a>/
  );
  assert.match(
    listing,
    /<div class="markdown-body" dir="auto"><p>Thanks <a href="..\/..\/@alice\/p1\/">link<\/a><\/p><\/div>/
  );
});

test('emits canonical links and a sitemap when the public URL is known', async () => {
  const { config } = await fixture();
  await buildSite({
    config,
    now: NOW,
    threads: 1,
    baseUrl: 'https://user.github.io/repo/',
  });
  const sitemap = await read(config, 'sitemap.xml');
  assert.match(
    sitemap,
    /<loc>https:\/\/user.github.io\/repo\/@alice\/p1\/<\/loc><lastmod>2020-01-01<\/lastmod>/
  );
  assert.match(
    await read(config, '@alice/p1/index.html'),
    /<link rel="canonical" href="https:\/\/user.github.io\/repo\/@alice\/p1\/">/
  );
  assert.match(
    await read(config, '404.html'),
    /href="\/repo\/assets\/style.css/
  );
});

test('adds Disqus threads and comment counts once the public URL is known', async () => {
  const { config } = await fixture({ site: { disqus: 'steem-posts' } });
  const notes = [];
  await buildSite({
    config,
    now: NOW,
    threads: 1,
    logger: createLogger({ write: (line) => notes.push(line) }),
  });
  assert.ok(notes.some((line) => /Disqus comments are left out/.test(line)));
  for (const page of ['@alice/p5/', '@alice/posts/', '@alice/comments/'])
    assert.doesNotMatch(await read(config, `${page}index.html`), /disqus/i);

  await buildSite({
    config,
    now: NOW,
    threads: 1,
    baseUrl: 'https://user.github.io/repo',
  });
  const post = await read(config, '@alice/p5/index.html');
  assert.match(
    post,
    /<div id="disqus_thread" data-disqus="steem-posts" data-disqus-url="https:\/\/user.github.io\/repo\/@alice\/p5\/" data-disqus-identifier="@alice\/p5" data-disqus-title="Newest &lt;script&gt;alert\(1\)&lt;\/script&gt; &amp; &quot;quoted&quot;"><\/div>\n<noscript><p>Please enable JavaScript to view the comments powered by Disqus.<\/p><\/noscript>/
  );
  assert.match(
    await read(config, '@alice/re-bob/index.html'),
    /data-disqus-url="https:\/\/user.github.io\/repo\/@alice\/re-bob\/" data-disqus-identifier="@alice\/re-bob" data-disqus-title="Re: Bob&#39;s post"/
  );
  assert.doesNotMatch(post, /count\.js/);

  for (const [listing, first] of [
    ['posts', 'p5'],
    ['comments', 're-own'],
  ]) {
    const html = await read(config, `@alice/${listing}/index.html`);
    assert.match(
      html,
      new RegExp(
        `<a class="disqus-count" href="../../@alice/${first}/#disqus_thread" data-disqus-identifier="@alice/${first}"><span data-i18n="discussion">Discussion</span></a>`
      )
    );
    assert.match(
      html,
      /<script id="dsq-count-scr" src="https:\/\/steem-posts.disqus.com\/count.js" async><\/script>\n<\/body>/
    );
  }
  assert.doesNotMatch(await read(config, 'index.html'), /disqus/i);
});

test('shows every synced account folder, even when it is not configured', async () => {
  const { config } = await fixture();
  const chain = createChain({
    bob: {
      account: makeAccount('bob'),
      posts: [makePost({ author: 'bob', permlink: 'b1' })],
      comments: [],
    },
  });
  await syncAccount({
    account: 'bob',
    dataDir: config.dataDir,
    client: chain.client,
    options: OPTIONS,
    now: NOW,
  });
  await buildSite({ config, now: NOW, threads: 1 });
  assert.match(await read(config, 'index.html'), /@bob/);
  assert.match(await read(config, '@bob/posts/index.html'), /Title b1/);
});

test('refuses to delete directories it did not generate', async () => {
  const { config, root } = await fixture();
  const outDir = path.join(root, 'precious');
  await fs.mkdir(outDir);
  await fs.writeFile(path.join(outDir, 'keep.txt'), 'important');
  await assert.rejects(
    buildSite({ config, outDir, now: NOW, threads: 1 }),
    /not empty and was not generated/
  );
  await assert.rejects(
    buildSite({ config, outDir: root, now: NOW, threads: 1 }),
    /Refusing to use/
  );
  assert.equal(
    await fs.readFile(path.join(outDir, 'keep.txt'), 'utf8'),
    'important'
  );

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
  assert.deepEqual(
    (await fs.readdir(parallel, { recursive: true })).sort(),
    files
  );
  for (const file of files) {
    const a = path.join(sequential, file);
    if ((await fs.stat(a)).isFile())
      assert.equal(
        await fs.readFile(path.join(parallel, file), 'utf8'),
        await fs.readFile(a, 'utf8'),
        file
      );
  }
});

test('publishes a search index and, with a public URL, Atom feeds', async () => {
  const { config } = await fixture();
  await buildSite({
    config,
    now: NOW,
    threads: 1,
    baseUrl: 'https://user.github.io/repo',
  });

  const index = JSON.parse(await read(config, '@alice/search.json'));
  assert.equal(index.length, 5);
  assert.deepEqual(index[1], [
    'Title p4',
    'p4',
    '2020-01-01',
    ['blog', 'test'],
  ]);
  assert.equal(index[0][0], 'Newest <script>alert(1)</script> & "quoted"');

  const feed = await read(config, '@alice/feed.xml');
  assert.match(feed, /^<\?xml version="1.0" encoding="utf-8"\?>/);
  assert.match(
    feed,
    /<link rel="self" type="application\/atom\+xml" href="https:\/\/user.github.io\/repo\/@alice\/feed.xml"\/>/
  );
  assert.match(
    feed,
    /<title>Newest &lt;script&gt;alert\(1\)&lt;\/script&gt; &amp; &quot;quoted&quot;<\/title>/
  );
  assert.equal((feed.match(/<entry>/g) ?? []).length, 5);
  assert.match(
    feed,
    /<content type="html">&lt;p&gt;Post &lt;strong&gt;5&lt;\/strong&gt; by &lt;a href=&quot;https:\/\/user.github.io\/repo\/@alice\/&quot;&gt;@alice&lt;\/a&gt;&lt;\/p&gt;<\/content>/
  );
  assert.doesNotMatch(feed, /__steem_posts_root_/);

  const listing = await read(config, '@alice/posts/index.html');
  assert.match(
    listing,
    /<link rel="alternate" type="application\/atom\+xml" title="@alice" href="..\/..\/@alice\/feed.xml">/
  );
  assert.match(
    listing,
    /<a href="..\/..\/@alice\/feed.xml" type="application\/atom\+xml"><span data-i18n="feed">Atom feed<\/span><\/a>/
  );
});

test('renders the UI in the configured language, right-to-left when needed', async () => {
  const { config } = await fixture({ site: { language: 'zh-CN' } });
  await buildSite({ config, now: NOW, threads: 1, version: VERSION });
  const page2 = await read(config, '@alice/posts/page/2/index.html');
  assert.match(page2, /<html lang="zh-CN" dir="ltr">/);
  assert.match(
    page2,
    /<meta name="description" content="文章 · @alice · 第 2 页，共 3 页/
  );
  assert.match(page2, /<meta name="keywords" content="[^"]*alice, 文章/);
  assert.match(page2, /<span data-i18n="posts">文章<\/span>/);
  assert.match(page2, />第 2 页，共 3 页<\/span>/);
  assert.match(page2, /<option value="zh-CN" selected>简体中文<\/option>/);
  assert.match(page2, /placeholder="按标题或标签搜索文章…"/);

  const rtl = await fixture({ site: { language: 'ar' } });
  await buildSite({
    config: rtl.config,
    now: NOW,
    threads: 1,
    version: VERSION,
  });
  const home = await read(rtl.config, 'index.html');
  assert.match(home, /<html lang="ar" dir="rtl">/);
  assert.match(home, /<span data-i18n="version">الإصدار:<\/span> 2020-01-31/);
});
