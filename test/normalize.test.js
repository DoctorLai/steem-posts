import assert from 'node:assert/strict';
import { test } from 'vitest';
import {
  chainTime,
  extractProfile,
  parseContentUrl,
  parseJsonMetadata,
  toRecord,
} from '../src/steem/normalize.js';
import { makeComment, makePost } from './helpers/steem.js';

test('chainTime treats chain timestamps as UTC', () => {
  assert.equal(chainTime('2016-08-20T18:36:21'), '2016-08-20T18:36:21Z');
  assert.equal(chainTime('2016-08-20T18:36:21Z'), '2016-08-20T18:36:21Z');
  assert.equal(chainTime('2016-08-20T20:36:21+02:00'), '2016-08-20T18:36:21Z');
  assert.throws(() => chainTime('not a date'), /Invalid chain timestamp/);
});

test('parseJsonMetadata tolerates objects, double encoding and garbage', () => {
  assert.deepEqual(parseJsonMetadata('{"tags":["a"]}'), { tags: ['a'] });
  assert.deepEqual(parseJsonMetadata({ tags: ['a'] }), { tags: ['a'] });
  assert.deepEqual(parseJsonMetadata(JSON.stringify('{"app":"x"}')), {
    app: 'x',
  });
  assert.deepEqual(parseJsonMetadata('{broken'), {});
  assert.deepEqual(parseJsonMetadata('[1,2]'), {});
  assert.deepEqual(parseJsonMetadata(null), {});
});

test('parseContentUrl extracts the root post of a comment', () => {
  assert.deepEqual(parseContentUrl('/blog/@root/root-post#@alice/re-1'), {
    category: 'blog',
    author: 'root',
    permlink: 'root-post',
  });
  assert.equal(parseContentUrl(''), null);
});

test('toRecord builds stable post metadata and keeps the body verbatim', () => {
  const raw = makePost({
    permlink: 'hello',
    created: '2021-05-06T07:08:09',
    last_update: '2021-05-07T00:00:00',
    category: 'life',
    title: 'Hello: "world"',
    body: '<center>![x](https://x.com/a.png)</center>\n\n# Hi\r\n',
    json_metadata: JSON.stringify({
      tags: ['#life', 'photo', 'life', 7],
      app: { name: 'peakd', version: '1.0' },
      format: 'markdown',
      image: ['javascript:x', ' https://img.example/1.jpg '],
    }),
    children: 3,
    active_votes: [{}, {}],
    total_payout_value: '1.100 SBD',
    curator_payout_value: '0.200 SBD',
  });
  const { meta, body } = toRecord(raw, 'posts');
  assert.deepEqual(Object.keys(meta), [
    'type',
    'author',
    'permlink',
    'title',
    'category',
    'tags',
    'created',
    'updated',
    'url',
    'app',
    'format',
    'image',
    'children',
    'votes',
    'payout',
  ]);
  assert.equal(meta.type, 'post');
  assert.deepEqual(meta.tags, ['life', 'photo']);
  assert.equal(meta.created, '2021-05-06T07:08:09Z');
  assert.equal(meta.updated, '2021-05-07T00:00:00Z');
  assert.equal(meta.app, 'peakd/1.0');
  assert.equal(meta.image, 'https://img.example/1.jpg');
  assert.equal(meta.payout, 1.3);
  assert.equal(meta.votes, 2);
  assert.equal(body, raw.body);

  const untitled = toRecord(
    makePost({ permlink: 'x', title: '', json_metadata: 'garbage' }),
    'posts'
  ).meta;
  assert.equal(untitled.title, '');
  assert.equal(Object.keys(untitled).indexOf('title'), 3);
});

test('toRecord derives parent and root context for comments', () => {
  const { meta } = toRecord(
    makeComment({
      permlink: 're-1',
      parentAuthor: 'bob',
      parentPermlink: 'c1',
      rootAuthor: 'carol',
      rootPermlink: 'root',
      rootTitle: 'Root',
      depth: 2,
    }),
    'comments'
  );
  assert.equal(meta.type, 'comment');
  assert.equal(meta.title, undefined);
  assert.equal(meta.parent_author, 'bob');
  assert.equal(meta.root_author, 'carol');
  assert.equal(meta.root_permlink, 'root');
  assert.equal(meta.root_title, 'Root');
  assert.equal(meta.depth, 2);
  assert.equal(meta.url, '/blog/@carol/root#@alice/re-1');

  const noUrl = toRecord(
    makeComment({
      permlink: 're-2',
      url: '',
      depth: 1,
      parentAuthor: 'bob',
      parentPermlink: 'p',
    }),
    'comments'
  ).meta;
  assert.equal(noUrl.root_author, 'bob');
  assert.equal(noUrl.root_permlink, 'p');
});

test('extractProfile prefers posting_json_metadata and drops unsafe URLs', () => {
  const { created, profile } = extractProfile({
    created: '2016-08-20T18:36:21',
    json_metadata: JSON.stringify({ profile: { name: 'Legacy' } }),
    posting_json_metadata: JSON.stringify({
      profile: {
        name: 'Current',
        profile_image: 'javascript:alert(1)',
        website: 'https://x.example',
      },
    }),
  });
  assert.equal(created, '2016-08-20T18:36:21Z');
  assert.deepEqual(profile, { name: 'Current', website: 'https://x.example' });
  assert.deepEqual(
    extractProfile({
      json_metadata: JSON.stringify({ profile: { about: 'Old' } }),
    }).profile,
    { about: 'Old' }
  );
});
