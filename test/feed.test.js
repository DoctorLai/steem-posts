import assert from 'node:assert/strict';
import { test } from 'vitest';
import { atomFeed, FEED_SIZE, xmlText } from '../src/site/feed.js';

test('xmlText escapes markup and drops characters XML cannot carry', () => {
  assert.equal(
    xmlText('a\u0001b\u0008<c> & "d" \'e\''),
    'ab&lt;c&gt; &amp; &quot;d&quot; &apos;e&apos;'
  );
  assert.equal(xmlText('tab\tnew\nline 😀 中文'), 'tab\tnew\nline 😀 中文');
  assert.equal(xmlText(undefined), '');
});

test('atomFeed keeps the newest posts and stays valid without entries', () => {
  const site = { title: 'Archive', baseUrl: 'https://x.example/archive/' };
  const items = Array.from({ length: FEED_SIZE + 5 }, (_, i) => ({
    slug: `p${i}`,
    html: '<p>x</p>',
    excerpt: '',
    meta: {
      permlink: `p${i}`,
      title: '',
      created: `2020-01-${String(30 - i).padStart(2, '0')}T00:00:00Z`,
      tags: [],
    },
  }));
  const feed = atomFeed({ site, account: { name: 'alice' }, items });
  assert.equal((feed.match(/<entry>/g) ?? []).length, FEED_SIZE);
  assert.match(feed, /<title>p0<\/title>/);
  assert.match(feed, /<updated>2020-01-30T00:00:00Z<\/updated>/);
  assert.match(feed, /<id>https:\/\/x.example\/archive\/@alice\/p0\/<\/id>/);
  assert.doesNotMatch(feed, /<summary>/);

  const empty = atomFeed({
    site,
    account: { name: 'bob', profile: { name: 'Bob & Co' } },
    items: [],
  });
  assert.match(empty, /<updated>1970-01-01T00:00:00Z<\/updated>/);
  assert.match(empty, /<author><name>Bob &amp; Co<\/name>/);
  assert.doesNotMatch(empty, /<entry>/);
});
