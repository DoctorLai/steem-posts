import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'vitest';
import {
  DEFAULT_LANGUAGE,
  formatMessage,
  getDirection,
  isSupportedLanguage,
  LANG_DIR,
  LANGUAGES,
  loadMessages,
  resolveLanguage,
} from '../src/site/lang/index.js';

const readLocale = (code) =>
  JSON.parse(fs.readFileSync(path.join(LANG_DIR, `${code}.json`), 'utf8'));
const placeholders = (text) => (text.match(/\{\w+\}/g) ?? []).sort();

test('ships 25 languages, including Simplified and Traditional Chinese', () => {
  const codes = LANGUAGES.map((language) => language.code);
  assert.equal(codes.length, 25);
  assert.equal(new Set(codes).size, 25);
  for (const code of ['en', 'zh-CN', 'zh-TW', 'ar', 'he', 'fa']) {
    assert.ok(codes.includes(code), code);
  }
  const files = fs
    .readdirSync(LANG_DIR)
    .filter((file) => file.endsWith('.json'))
    .map((file) => file.replace(/\.json$/, ''))
    .sort();
  assert.deepEqual(files, [...codes].sort());
});

test('every translation has exactly the English keys and placeholders', () => {
  const english = readLocale(DEFAULT_LANGUAGE);
  const keys = Object.keys(english).sort();
  for (const { code } of LANGUAGES) {
    const messages = readLocale(code);
    assert.deepEqual(Object.keys(messages).sort(), keys, code);
    for (const key of keys) {
      assert.equal(typeof messages[key], 'string', `${code}.${key}`);
      assert.ok(messages[key].trim(), `${code}.${key} is empty`);
      assert.deepEqual(
        placeholders(messages[key]),
        placeholders(english[key]),
        `${code}.${key} placeholders`
      );
    }
  }
});

test('resolveLanguage maps browser locales to supported languages', () => {
  const cases = {
    en: 'en',
    'en-US': 'en',
    'EN-gb': 'en',
    'pt-BR': 'pt',
    'fr-CA': 'fr',
    zh: 'zh-CN',
    'zh-CN': 'zh-CN',
    'zh-SG': 'zh-CN',
    'zh-Hans-HK': 'zh-CN',
    'zh-TW': 'zh-TW',
    'zh-HK': 'zh-TW',
    'zh-MO': 'zh-TW',
    'zh-Hant': 'zh-TW',
    zh_TW: 'zh-TW',
    'he-IL': 'he',
  };
  for (const [input, expected] of Object.entries(cases)) {
    assert.equal(resolveLanguage(input), expected, input);
  }
  assert.equal(resolveLanguage('xx-YY'), DEFAULT_LANGUAGE);
  assert.equal(resolveLanguage('xx', null), null);
  assert.equal(resolveLanguage(undefined, 'de'), 'de');
});

test('language metadata, directions and messages', () => {
  assert.ok(isSupportedLanguage('zh-TW'));
  assert.ok(!isSupportedLanguage('zh'));
  for (const code of ['ar', 'he', 'fa'])
    assert.equal(getDirection(code), 'rtl');
  assert.equal(getDirection('ja'), 'ltr');
  assert.equal(getDirection('unknown'), 'ltr');
  assert.equal(loadMessages('de').posts, 'Beiträge');
  assert.equal(loadMessages('de'), loadMessages('de'));
  assert.throws(() => loadMessages('xx'), /Unsupported language/);
});

test('formatMessage fills placeholders and formats numbers per locale', () => {
  assert.equal(
    formatMessage('Page {page} of {pages}', { page: 2, pages: 1234 }, 'de'),
    'Page 2 of 1.234'
  );
  assert.equal(formatMessage('{site} {missing}', { site: 'x' }), 'x {missing}');
  assert.equal(formatMessage('No args'), 'No args');
  assert.equal(
    formatMessage('Joined: {date}', { date: '2016-08' }, 'ar'),
    'Joined: \u20682016-08\u2069'
  );
});
