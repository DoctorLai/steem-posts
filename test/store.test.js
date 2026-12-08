import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { test } from 'vitest';
import {
  itemRelativePath,
  parseItem,
  readItems,
  serializeItem,
  slugFor,
  writeFileIfChanged,
} from '../src/store.js';

test('slugFor keeps ordinary permlinks and hashes anything risky', () => {
  for (const permlink of [
    'hello-world',
    '666',
    're-alice-post-20200101t000000z',
    'tppwo4',
    'a_b.c',
  ]) {
    assert.equal(slugFor(permlink), permlink);
  }
  const risky = [
    'posts',
    'comments',
    'page',
    'con',
    'Hello-World',
    '--daily-update',
    '测试',
    'a/b',
    'x.',
    '.hidden',
    'x'.repeat(200),
  ];
  const slugs = risky.map(slugFor);
  for (const [i, slug] of slugs.entries()) {
    assert.match(
      slug,
      /^[a-z0-9][a-z0-9-]*-[0-9a-f]{8}$/,
      `${risky[i]} -> ${slug}`
    );
    assert.ok(slug.length <= 110);
  }
  assert.equal(new Set(slugs).size, slugs.length);
  assert.equal(slugFor('--daily-update'), slugFor('--daily-update'));
  assert.notEqual(slugFor('Hello-World'), slugFor('hello-world'));
});

test('itemRelativePath shards by creation month', () => {
  assert.equal(
    itemRelativePath('posts', {
      permlink: 'p',
      created: '2019-03-04T05:06:07Z',
    }),
    path.join('posts', '2019', '03', 'p.md')
  );
  assert.throws(
    () => itemRelativePath('posts', { permlink: 'p', created: 'bad' }),
    /Cannot derive a path/
  );
});

test('front matter round-trips tricky metadata and bodies exactly', () => {
  const meta = {
    type: 'post',
    permlink: '666',
    title: 'yes: "no" # --- \n second line',
    tags: ['a,b', 'no', '中文'],
    created: '2020-01-01T00:00:00Z',
    payout: 1.5,
  };
  const bodies = [
    '',
    '\n\nleading and trailing\n\n',
    '---\nnot front matter\n---',
    'crlf\r\nline\r\n',
    '<html><p>x</p></html>',
  ];
  for (const body of bodies) {
    const text = serializeItem(meta, body);
    assert.ok(text.startsWith('---\n'));
    const parsed = parseItem(text);
    assert.deepEqual(parsed.meta, meta);
    assert.equal(parsed.body, body);
  }
  assert.throws(
    () => parseItem('no front matter'),
    /Missing YAML front matter/
  );
});

test('writeFileIfChanged reports added/updated/unchanged and leaves no temp files', async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'steem-posts-store-'));
  const file = path.join(dir, 'a', 'b.md');
  assert.equal(await writeFileIfChanged(file, 'one'), 'added');
  assert.equal(await writeFileIfChanged(file, 'one'), 'unchanged');
  assert.equal(await writeFileIfChanged(file, 'two'), 'updated');
  assert.equal(await fs.readFile(file, 'utf8'), 'two');
  assert.deepEqual(await fs.readdir(path.dirname(file)), ['b.md']);
});

test('readItems reads nested item files and reports unreadable ones', async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'steem-posts-read-'));
  const good = serializeItem(
    { permlink: 'p1', created: '2020-01-01T00:00:00Z' },
    'body'
  );
  await writeFileIfChanged(
    path.join(dir, 'posts', '2020', '01', 'p1.md'),
    good
  );
  await writeFileIfChanged(
    path.join(dir, 'posts', '2020', '01', 'broken.md'),
    'oops'
  );
  await writeFileIfChanged(
    path.join(dir, 'posts', '2020', '01', 'notes.txt'),
    'ignored'
  );

  const errors = [];
  const items = await readItems(dir, 'posts', {
    onError: (file) => errors.push(path.basename(file)),
  });
  assert.deepEqual(
    items.map((item) => item.meta.permlink),
    ['p1']
  );
  assert.equal(items[0].body, 'body');
  assert.deepEqual(errors, ['broken.md']);
  await assert.rejects(readItems(dir, 'posts'), /broken\.md/);
  assert.deepEqual(await readItems(dir, 'comments'), []);
});
