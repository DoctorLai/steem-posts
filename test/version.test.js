import assert from 'node:assert/strict';
import { test } from 'vitest';
import { getVersionInfo } from '../src/version.js';

const NOW = new Date('2026-12-08T10:00:00Z');
const SHA = '7712d43c0ffee0000000000000000000000000aa';

test('reads the commit and its date from git', () => {
  const calls = [];
  const git = (args) => {
    calls.push(args.join(' '));
    return args[0] === 'rev-parse' ? `${SHA}\n` : '2026-12-07\n';
  };
  assert.deepEqual(getVersionInfo({ git, env: {}, now: NOW }), {
    date: '2026-12-07',
    sha: SHA,
    shortSha: '7712d43',
    label: '2026-12-07 (7712d43)',
  });
  assert.deepEqual(calls, ['rev-parse HEAD', `show -s --format=%cs ${SHA}`]);
});

test('falls back to GITHUB_SHA and the build date without git', () => {
  const git = () => {
    throw new Error('not a git repository');
  };
  assert.equal(
    getVersionInfo({ git, env: { GITHUB_SHA: SHA }, now: NOW }).label,
    '2026-12-08 (7712d43)'
  );
  assert.deepEqual(getVersionInfo({ git, env: {}, now: NOW }), {
    date: '2026-12-08',
    sha: '',
    shortSha: '',
    label: '2026-12-08',
  });
  assert.equal(
    getVersionInfo({
      git: () => 'garbage',
      env: { GITHUB_SHA: 'nope' },
      now: NOW,
    }).label,
    '2026-12-08'
  );
});

test('describes this repository checkout', () => {
  const info = getVersionInfo();
  assert.match(info.date, /^\d{4}-\d{2}-\d{2}$/);
  if (info.sha) assert.match(info.label, /^\d{4}-\d{2}-\d{2} \([0-9a-f]{7}\)$/);
});
