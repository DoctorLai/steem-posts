// @vitest-environment jsdom
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { beforeAll, test } from 'vitest';
import { tempDir } from './helpers/tmp.js';
import { applyMessages, init } from '../src/site/assets/app.js';
import { loadConfig } from '../src/config.js';
import { buildSite } from '../src/site/build.js';
import { syncAccount } from '../src/sync.js';
import {
  chainDate,
  createChain,
  makeAccount,
  makePost,
} from './helpers/steem.js';

const ORIGIN = 'https://example.test/repo/';
let outDir;
// The same site with Disqus comments enabled.
let disqusDir;

async function buildFixtureSite(site = {}) {
  const root = await tempDir('dom');
  await fs.writeFile(
    path.join(root, 'config.json'),
    JSON.stringify({ accounts: ['alice'], site: { pageSize: 2, ...site } })
  );
  const { config } = await loadConfig({ cwd: root, env: {} });
  const posts = [];
  for (let i = 5; i >= 1; i--) {
    posts.push(
      makePost({
        permlink: `p${i}`,
        created: chainDate(i * 60),
        tags: ['blog', i % 2 ? 'odd' : 'even'],
      })
    );
  }
  posts[0].title = '<img src=x onerror=alert(1)> Newest';
  const chain = createChain({
    alice: { account: makeAccount('alice'), posts, comments: [] },
  });
  await syncAccount({
    account: 'alice',
    dataDir: config.dataDir,
    client: chain.client,
    options: {
      types: ['posts', 'comments'],
      lookbackDays: 7,
      fullSyncIntervalDays: 0,
      batchSize: 100,
    },
  });
  await buildSite({
    config,
    threads: 1,
    version: { date: '2020-01-31', sha: 'abc1234def', shortSha: 'abc1234' },
  });
  return config.site.outDir;
}

beforeAll(async () => {
  outDir = await buildFixtureSite();
  disqusDir = await buildFixtureSite({
    disqus: 'steem-posts',
    baseUrl: ORIGIN,
  });
});

async function page(relative, query = '', dir = outDir) {
  const file =
    relative === '404.html' ? relative : path.join(relative, 'index.html');
  const html = await fs.readFile(path.join(dir, file), 'utf8');
  return {
    doc: new DOMParser().parseFromString(html, 'text/html'),
    location: { href: `${ORIGIN}${relative}${query}` },
  };
}

function memoryStorage(initial = {}) {
  const data = new Map(Object.entries(initial));
  return {
    data,
    getItem: (key) => (data.has(key) ? data.get(key) : null),
    setItem: (key, value) => data.set(key, String(value)),
  };
}

/** Serves JSON files from the built site and records requested paths. */
function siteFetch(requests = []) {
  return async (url) => {
    const relative = new URL(url).href.slice(ORIGIN.length);
    requests.push(relative);
    return JSON.parse(await fs.readFile(path.join(outDir, relative), 'utf8'));
  };
}

const deps = (overrides) => ({
  storage: memoryStorage(),
  fetchJson: siteFetch(),
  preferred: ['en-US'],
  langBase: new URL('lang/', ORIGIN),
  ...overrides,
});

const text = (doc, selector) => doc.querySelector(selector).textContent;

test('applies the saved language and stores new choices under prefixed keys', async () => {
  const { doc, location } = await page('@alice/posts/page/2/');
  const storage = memoryStorage({ 'steem-posts:lang': 'zh-CN' });
  const { language } = init({ doc, location, ...deps({ storage }) });
  await language.ready;

  assert.equal(doc.documentElement.lang, 'zh-CN');
  assert.equal(text(doc, '.tabs [data-i18n="posts"]'), '文章');
  assert.equal(text(doc, '[data-i18n="pageOf"]'), '第 2 页，共 3 页');
  assert.equal(
    doc.title,
    '文章 · @alice · 第 2 页，共 3 页 · Steem Posts Archive'
  );
  assert.equal(
    doc.head.querySelector('meta[name="description"]').content,
    '文章 · @alice · 第 2 页，共 3 页 · 存档自 Steem 区块链'
  );
  assert.match(
    doc.head.querySelector('meta[name="keywords"]').content,
    /alice, 文章, blog/
  );
  assert.equal(text(doc, '[data-i18n="version"]'), '版本：');
  assert.equal(
    doc.querySelector('.search-input').getAttribute('placeholder'),
    '按标题或标签搜索文章…'
  );
  assert.equal(text(doc, 'option[value="dark"]'), '深色');
  assert.equal(doc.querySelector('[data-lang-select]').value, 'zh-CN');

  const select = doc.querySelector('[data-lang-select]');
  select.value = 'ar';
  select.dispatchEvent(new Event('change'));
  assert.equal(storage.data.get('steem-posts:lang'), 'ar');
  await language.setLanguage('ar');
  assert.equal(doc.documentElement.lang, 'ar');
  assert.equal(doc.documentElement.dir, 'rtl');
  assert.equal(text(doc, '.tabs [data-i18n="posts"]'), 'المنشورات');
  assert.ok(doc.title.includes(text(doc, '[data-i18n="pageOf"]')));
  assert.deepEqual([...storage.data.keys()], ['steem-posts:lang']);
});

test('switched metadata matches static HTML in that language and switches back', async () => {
  const en = await buildFixtureSite({ description: '' });
  const zh = await buildFixtureSite({ description: '', language: 'zh-TW' });
  const metadata = (doc) => [
    doc.title,
    ...Array.from(
      doc.head.querySelectorAll(
        'meta[name="description"], meta[name="keywords"], meta[property="og:title"], meta[property="og:description"]'
      ),
      (tag) => tag.content
    ),
  ];
  for (const relative of [
    '',
    '@alice/posts/page/2/',
    '@alice/comments/',
    '@alice/p5/',
    '404.html',
  ]) {
    const { doc, location } = await page(relative, '', en);
    const original = metadata(doc);
    const translated = metadata((await page(relative, '', zh)).doc);
    const { language } = init({ doc, location, ...deps() });
    await language.setLanguage('zh-TW');
    assert.deepEqual(metadata(doc), translated, relative);
    await language.setLanguage('en');
    assert.deepEqual(metadata(doc), original, relative);
  }
});

test('detects the browser language and skips work when it matches the page', async () => {
  const { doc, location } = await page('@alice/posts/');
  const requests = [];
  const german = init({
    doc,
    location,
    ...deps({ preferred: ['xx', 'de-DE'], fetchJson: siteFetch(requests) }),
  });
  await german.language.ready;
  assert.equal(doc.documentElement.lang, 'de');
  assert.equal(text(doc, '.tabs [data-i18n="posts"]'), 'Beiträge');
  assert.deepEqual(requests, ['lang/de.json']);

  const english = await page('@alice/posts/');
  const none = [];
  const result = init({
    doc: english.doc,
    location: english.location,
    ...deps({ fetchJson: siteFetch(none) }),
  });
  await result.language.ready;
  assert.equal(english.doc.documentElement.lang, 'en');
  assert.deepEqual(none, []);
});

test('ignores stale or failed language responses', async () => {
  const { doc, location } = await page('@alice/posts/');
  const pending = new Map();
  const fetchJson = (url) =>
    new Promise((resolve, reject) =>
      pending.set(url.href, { resolve, reject })
    );
  const { language } = init({ doc, location, ...deps({ fetchJson }) });

  const slow = language.setLanguage('de');
  const fast = language.setLanguage('fr');
  const respond = async (code) =>
    pending
      .get(`${ORIGIN}lang/${code}.json`)
      .resolve(
        JSON.parse(
          await fs.readFile(path.join(outDir, 'lang', `${code}.json`), 'utf8')
        )
      );
  await respond('fr');
  await fast;
  await respond('de');
  await slow;
  assert.equal(doc.documentElement.lang, 'fr');
  assert.equal(text(doc, '.tabs [data-i18n="posts"]'), 'Publications');

  const failing = language.setLanguage('ja');
  pending.get(`${ORIGIN}lang/ja.json`).reject(new Error('offline'));
  await failing;
  assert.equal(doc.documentElement.lang, 'fr');
});

test('remembers the theme under a prefixed key', async () => {
  const { doc, location } = await page('@alice/posts/');
  const storage = memoryStorage({ 'steem-posts:theme': 'dark' });
  init({ doc, location, ...deps({ storage }) });
  const select = doc.querySelector('[data-theme-select]');
  assert.equal(select.value, 'dark');
  assert.equal(doc.documentElement.getAttribute('data-theme'), 'dark');

  select.value = 'auto';
  select.dispatchEvent(new Event('change'));
  assert.equal(doc.documentElement.hasAttribute('data-theme'), false);
  assert.equal(storage.data.get('steem-posts:theme'), 'auto');

  const other = await page('@alice/posts/');
  init({
    doc: other.doc,
    location: other.location,
    ...deps({ storage: memoryStorage({ 'steem-posts:theme': 'neon' }) }),
  });
  assert.equal(other.doc.querySelector('[data-theme-select]').value, 'auto');
});

test('searches posts, renders untrusted titles as text, and restores the listing', async () => {
  const { doc, location } = await page('@alice/posts/page/2/');
  const { search } = init({ doc, location, ...deps() });
  const input = doc.querySelector('.search-input');
  const output = doc.querySelector('[data-search-results]');
  const listing = doc.querySelector('[data-listing]');

  input.value = 'title p3';
  await search.run();
  assert.equal(output.hidden, false);
  assert.equal(listing.hidden, true);
  assert.equal(output.querySelector('.page-info').textContent, 'Results: 1');
  const link = output.querySelector('a');
  assert.equal(link.href, `${ORIGIN}@alice/p3/`);
  assert.equal(link.textContent, 'Title p3');

  input.value = 'newest';
  await search.run();
  assert.equal(output.querySelector('img'), null);
  assert.equal(
    output.querySelector('a').textContent,
    '<img src=x onerror=alert(1)> Newest'
  );

  input.value = 'odd blog';
  await search.run();
  assert.equal(output.querySelectorAll('li').length, 3);

  input.value = 'nothing-matches';
  await search.run();
  assert.equal(output.textContent, 'No matching posts.');

  input.value = '';
  await search.run();
  assert.equal(output.hidden, true);
  assert.equal(listing.hidden, false);
});

test('re-renders visible search results after a language switch', async () => {
  const { doc, location } = await page('@alice/posts/');
  const { search, language } = init({ doc, location, ...deps() });
  doc.querySelector('.search-input').value = 'title p3';
  await search.run();
  const summary = () =>
    doc.querySelector('[data-search-results] .page-info').textContent;
  assert.equal(summary(), 'Results: 1');
  await language.setLanguage('zh-CN');
  assert.equal(summary(), '结果：1');
});

test('runs the search from a ?q= link', async () => {
  const { doc, location } = await page('@alice/posts/', '?q=p4');
  const { search } = init({ doc, location, ...deps() });
  await search.ready;
  assert.equal(doc.querySelector('.search-input').value, 'p4');
  assert.equal(
    doc.querySelector('[data-search-results] a').textContent,
    'Title p4'
  );
});

test('applyMessages tolerates malformed markup', () => {
  const doc = new DOMParser().parseFromString(
    '<p><span data-i18n="pageOf" data-i18n-args="{oops">x</span><span data-i18n="missing">keep</span><span data-number="abc">n</span></p>',
    'text/html'
  );
  applyMessages(doc, { pageOf: 'Page {page}' }, 'en');
  assert.equal(doc.body.textContent, 'Page {page}keepn');
});

/** An IntersectionObserver stand-in whose intersections the test triggers. */
function fakeIntersections() {
  const observers = [];
  class FakeIntersectionObserver {
    constructor(callback, options) {
      Object.assign(this, { callback, options, targets: [], active: true });
      observers.push(this);
    }
    observe(target) {
      this.targets.push(target);
    }
    disconnect() {
      this.active = false;
    }
    fire(isIntersecting) {
      this.callback(this.targets.map((target) => ({ target, isIntersecting })));
    }
  }
  return { observers, IntersectionObserver: FakeIntersectionObserver };
}

const embedScripts = (doc) => [
  ...doc.querySelectorAll('script[src$="disqus.com/embed.js"]'),
];

test('loads the Disqus thread once it scrolls into view', async () => {
  const { doc, location } = await page('@alice/p5/', '', disqusDir);
  const { observers, IntersectionObserver } = fakeIntersections();
  const win = { IntersectionObserver };
  const { comments } = init({ doc, location, win, ...deps() });

  const [observer] = observers;
  assert.deepEqual(observer.targets, [doc.getElementById('disqus_thread')]);
  observer.fire(false);
  assert.equal(comments.loaded, false);
  assert.equal(embedScripts(doc).length, 0);

  observer.fire(true);
  assert.equal(observer.active, false);
  const [script] = embedScripts(doc);
  assert.equal(script.src, 'https://steem-posts.disqus.com/embed.js');
  assert.match(script.getAttribute('data-timestamp'), /^\d+$/);
  comments.load();
  assert.equal(embedScripts(doc).length, 1);

  const disqus = { page: {} };
  win.disqus_config.call(disqus);
  assert.deepEqual(disqus.page, {
    url: `${ORIGIN}@alice/p5/`,
    identifier: '@alice/p5',
    title: '<img src=x onerror=alert(1)> Newest',
  });
});

test('reloads a loaded Disqus thread when the colors change', async () => {
  const { doc, location } = await page('@alice/p5/', '', disqusDir);
  const { observers, IntersectionObserver } = fakeIntersections();
  const resets = [];
  const schemeListeners = [];
  const win = {
    IntersectionObserver,
    DISQUS: { reset: (options) => resets.push(options) },
    matchMedia: () => ({
      addEventListener: (type, listener) => schemeListeners.push(listener),
    }),
  };
  init({ doc, location, win, ...deps() });
  const select = doc.querySelector('[data-theme-select]');
  const pick = (theme) => {
    select.value = theme;
    select.dispatchEvent(new Event('change'));
  };

  pick('dark');
  assert.equal(resets.length, 0, 'nothing to reload before Disqus loads');
  observers[0].fire(true);
  pick('light');
  assert.equal(resets.length, 1);
  assert.equal(resets[0].reload, true);
  assert.equal(resets[0].config, win.disqus_config);

  schemeListeners.forEach((listener) => listener());
  assert.equal(resets.length, 1, 'an explicit theme ignores the OS setting');
  pick('auto');
  schemeListeners.forEach((listener) => listener());
  assert.equal(resets.length, 3);
});

test('keeps Disqus comment counts when the language changes', async () => {
  const { doc, location } = await page('@alice/posts/', '', disqusDir);
  const { language, comments } = init({ doc, location, ...deps() });
  assert.equal(comments, null);
  const [counted, pending] = doc.querySelectorAll('a.disqus-count');
  // What Disqus' count.js does with each link.
  counted.innerHTML = '3 Comments';
  await language.setLanguage('zh-CN');
  assert.equal(counted.textContent, '3 Comments');
  assert.equal(pending.textContent, '讨论');
});
