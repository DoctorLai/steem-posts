import assert from 'node:assert/strict';
import { test } from 'vitest';
import {
  isValidAccountName,
  normalizeAccount,
  parseAccountList,
} from '../src/accounts.js';

test('validates Steem account names like the protocol does', () => {
  for (const name of [
    'justyy',
    'abc',
    'a-b-c',
    'steem.dao',
    'ned',
    'a12',
    'abcdefghijklmnop',
  ]) {
    assert.ok(isValidAccountName(name), name);
  }
  for (const name of [
    'ab',
    'abcdefghijklmnopq',
    '1abc',
    'abc-',
    'Abc',
    'ab.cde',
    'abc..def',
    'a_b',
    '',
    'abc.de',
  ]) {
    assert.ok(!isValidAccountName(name), name);
  }
});

test('normalizes @-prefixed, mixed-case input and rejects invalid names', () => {
  assert.equal(normalizeAccount(' @JustYY '), 'justyy');
  assert.throws(
    () => normalizeAccount('bad!name'),
    /Invalid Steem account name/
  );
});

test('parses comma/space separated lists, de-duplicating in order', () => {
  assert.deepEqual(parseAccountList('justyy, @ned  justyy\nsteemit'), [
    'justyy',
    'ned',
    'steemit',
  ]);
  assert.deepEqual(parseAccountList(['@a-b-c', 'a-b-c']), ['a-b-c']);
  assert.deepEqual(parseAccountList(undefined), []);
  assert.deepEqual(parseAccountList(''), []);
});
