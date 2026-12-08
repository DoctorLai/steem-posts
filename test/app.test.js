import assert from 'node:assert/strict';
import { test } from 'vitest';
import {
  formatMessage,
  pickLanguage,
  readSetting,
  resolveLanguage,
  RTL_LANGUAGES,
  searchPosts,
  STORAGE_PREFIX,
  storageKey,
  writeSetting,
} from '../src/site/assets/app.js';
import {
  formatMessage as formatOnServer,
  LANGUAGES,
  resolveLanguage as resolveOnServer,
} from '../src/site/lang/index.js';
import { STORAGE_PREFIX as TEMPLATE_PREFIX } from '../src/site/templates.js';

const SUPPORTED = LANGUAGES.map((language) => language.code);

function memoryStorage(initial = {}) {
  const data = new Map(Object.entries(initial));
  return {
    data,
    getItem: (key) => (data.has(key) ? data.get(key) : null),
    setItem: (key, value) => data.set(key, String(value)),
  };
}

test('prefixes every localStorage key with the app name', () => {
  assert.equal(STORAGE_PREFIX, 'steem-posts:');
  assert.equal(TEMPLATE_PREFIX, STORAGE_PREFIX);
  assert.equal(storageKey('lang'), 'steem-posts:lang');

  const storage = memoryStorage();
  writeSetting(storage, 'theme', 'dark');
  assert.deepEqual([...storage.data.keys()], ['steem-posts:theme']);
  assert.equal(readSetting(storage, 'theme'), 'dark');
  assert.equal(readSetting(storage, 'lang'), null);

  const broken = {
    getItem() {
      throw new Error('denied');
    },
    setItem() {
      throw new Error('denied');
    },
  };
  assert.equal(readSetting(broken, 'theme'), null);
  assert.doesNotThrow(() => writeSetting(broken, 'theme', 'dark'));
  assert.equal(readSetting(null, 'theme'), null);
});

test('client language resolution matches the build-time rules', () => {
  const inputs = [
    'en-US',
    'zh',
    'zh-HK',
    'zh-Hant-TW',
    'zh-Hans-CN',
    'pt-BR',
    'sv-SE',
    'el',
    'xx',
  ];
  for (const input of inputs) {
    assert.equal(
      resolveLanguage(input, SUPPORTED),
      resolveOnServer(input, null),
      input
    );
  }
  assert.equal(resolveLanguage('', SUPPORTED), null);
});

test('pickLanguage prefers the saved choice, then the browser, then the page', () => {
  const pick = (stored, preferred) =>
    pickLanguage({ stored, preferred, supported: SUPPORTED, fallback: 'en' });
  assert.equal(pick('ja', ['de-DE']), 'ja');
  assert.equal(pick(null, ['xx', 'de-DE']), 'de');
  assert.equal(pick('bogus', ['xx']), 'en');
  assert.equal(pick(undefined, undefined), 'en');
});

test('formatMessage mirrors the build-time formatter', () => {
  for (const locale of ['en', 'de', 'ar', 'he', 'fa', 'zh-CN']) {
    assert.equal(
      formatMessage('{a}: {n}', { a: '@x', n: 1234.5 }, locale),
      formatOnServer('{a}: {n}', { a: '@x', n: 1234.5 }, locale),
      locale
    );
  }
  assert.equal(
    formatMessage('Results: {count}', { count: 12345 }, 'fr'),
    `Results: ${new Intl.NumberFormat('fr').format(12345)}`
  );
  assert.equal(formatMessage('{a} {b}', { a: 'x' }), 'x {b}');
});

test('searchPosts matches all terms against titles, tags and permlinks', () => {
  const index = [
    [
      'Steem Load Balancer',
      'steem-load-balancer',
      '2026-12-08',
      ['steem', 'dev'],
    ],
    ['Teaching Kids Programming', 'teaching-kids-1', '2026-12-07', ['python']],
    ['带娃刷题第666天', '666', '2026-12-06', ['cn', 'leetcode']],
    ['Another Steem post', 'p2', '2026-12-05', ['blog']],
  ];
  assert.deepEqual(
    searchPosts(index, 'steem').results.map((entry) => entry[1]),
    ['steem-load-balancer', 'p2']
  );
  assert.equal(searchPosts(index, 'STEEM dev').total, 1);
  assert.equal(searchPosts(index, 'python').results[0][1], 'teaching-kids-1');
  assert.equal(searchPosts(index, '666').results[0][0], '带娃刷题第666天');
  assert.equal(searchPosts(index, 'leetcode 刷题').total, 1);
  assert.deepEqual(searchPosts(index, '   '), { total: 0, results: [] });

  const limited = searchPosts(index, 'e', 2);
  assert.equal(limited.results.length, 2);
  assert.equal(limited.total, 4);
});

test('client RTL languages match the language metadata', () => {
  assert.deepEqual(
    [...RTL_LANGUAGES].sort(),
    LANGUAGES.filter((language) => language.dir === 'rtl')
      .map((language) => language.code)
      .sort()
  );
});
