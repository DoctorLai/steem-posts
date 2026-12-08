import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { test } from 'vitest';
import { run } from '../src/cli.js';
import {
  chainDate,
  createChain,
  makeAccount,
  makeComment,
  makePost,
  serveChain,
} from './helpers/steem.js';

function capture() {
  const lines = [];
  return {
    lines,
    write: (line) => lines.push(line),
    print: (text) => lines.push(text),
    text: () => lines.join('\n'),
  };
}

function chainFixture() {
  return createChain({
    alice: {
      account: makeAccount('alice'),
      posts: [
        makePost({ permlink: 'second', created: chainDate(20) }),
        makePost({ permlink: 'first', created: chainDate(10) }),
      ],
      comments: [makeComment({ permlink: 're-x', created: chainDate(30) })],
    },
    bob: {
      account: makeAccount('bob'),
      posts: [makePost({ author: 'bob', permlink: 'b1' })],
      comments: [],
    },
  });
}

test('sync and build end-to-end over JSON-RPC, failing over from a dead node', async () => {
  const node = await serveChain(chainFixture());
  const cwd = await fs.mkdtemp(path.join(os.tmpdir(), 'steem-posts-cli-'));
  const summaryFile = path.join(cwd, 'summary.md');
  const outputFile = path.join(cwd, 'output.txt');
  try {
    const io = capture();
    const env = { GITHUB_STEP_SUMMARY: summaryFile, GITHUB_OUTPUT: outputFile };
    const sync = await run(
      [
        'sync',
        '@Alice',
        '-a',
        'bob',
        '--node',
        'http://127.0.0.1:9',
        '--node',
        node.url,
      ],
      { cwd, env, ...io }
    );
    assert.equal(sync.code, 0, io.text());
    await fs.access(
      path.join(cwd, 'posts', 'alice', 'posts', '2020', '01', 'first.md')
    );
    await fs.access(
      path.join(cwd, 'posts', 'alice', 'comments', '2020', '01', 're-x.md')
    );
    await fs.access(
      path.join(cwd, 'posts', 'bob', 'posts', '2020', '01', 'b1.md')
    );
    assert.match(
      io.text(),
      /127\.0\.0\.1:9/,
      'the dead node is reported before failing over'
    );
    assert.match(
      await fs.readFile(summaryFile, 'utf8'),
      /## Steem sync[\s\S]*\| @alice \| posts \| full \| 2 \| 2 \|/
    );
    assert.equal(
      await fs.readFile(outputFile, 'utf8'),
      'summary=@alice: +2 posts, +1 comments; @bob: +1 posts\n'
    );

    const again = await run(['sync', 'alice', '--node', node.url, '-q'], {
      cwd,
      env: { GITHUB_OUTPUT: outputFile },
      ...capture(),
    });
    assert.equal(again.code, 0);
    assert.match(
      await fs.readFile(outputFile, 'utf8'),
      /summary=@alice: no changes\n$/
    );

    const build = await run(
      ['build', '--out', 'public', '--base-url', 'https://u.github.io/r', '-q'],
      { cwd, env: {}, ...capture() }
    );
    assert.equal(build.code, 0);
    assert.match(
      await fs.readFile(
        path.join(cwd, 'public', '@alice', 'posts', 'index.html'),
        'utf8'
      ),
      /Title second[\s\S]*Title first/
    );
    await fs.access(path.join(cwd, 'public', '@bob', 'b1', 'index.html'));
    await fs.access(path.join(cwd, 'public', 'sitemap.xml'));
  } finally {
    await node.close();
  }
});

test('reports a missing account with exit code 1 while syncing the others', async () => {
  const node = await serveChain(chainFixture());
  const cwd = await fs.mkdtemp(path.join(os.tmpdir(), 'steem-posts-cli-'));
  try {
    const io = capture();
    const result = await run(
      ['sync', 'ghost', 'bob', '--node', node.url, '--type', 'posts'],
      { cwd, env: {}, ...io }
    );
    assert.equal(result.code, 1);
    assert.match(io.text(), /@ghost: Account @ghost does not exist/);
    await fs.access(
      path.join(cwd, 'posts', 'bob', 'posts', '2020', '01', 'b1.md')
    );
    await assert.rejects(fs.access(path.join(cwd, 'posts', 'bob', 'comments')));
  } finally {
    await node.close();
  }
});

test('usage errors exit with code 2 and helpful messages', async () => {
  const cwd = await fs.mkdtemp(path.join(os.tmpdir(), 'steem-posts-cli-'));
  const cases = [
    [[], /Usage:/],
    [['frobnicate'], /Unknown command "frobnicate"/],
    [['sync'], /No accounts to sync/],
    [['sync', 'not_valid!'], /Invalid Steem account name/],
    [['build', 'extra'], /Unexpected argument/],
    [['sync', '--bogus'], /Unknown option '--bogus'/],
    [['serve', '--out', 'nothing-here'], /Run "npm run build" first/],
  ];
  for (const [argv, pattern] of cases) {
    const io = capture();
    const { code } = await run(argv, { cwd, env: {}, ...io });
    assert.equal(code, 2, argv.join(' '));
    assert.match(io.text(), pattern, argv.join(' '));
  }
  const help = capture();
  assert.equal((await run(['--help'], { cwd, env: {}, ...help })).code, 0);
  assert.match(help.text(), /steem-posts sync \[account\.\.\.\]/);
});

test('serve previews the built site', async () => {
  const cwd = await fs.mkdtemp(path.join(os.tmpdir(), 'steem-posts-cli-'));
  assert.equal(
    (await run(['build', '-q'], { cwd, env: {}, ...capture() })).code,
    0
  );
  const io = capture();
  const { code, server } = await run(['serve', '--port', '0'], {
    cwd,
    env: {},
    ...io,
  });
  try {
    assert.equal(code, 0);
    const { port } = server.address();
    assert.match(io.text(), new RegExp(`at http://127\\.0\\.0\\.1:${port}/`));
    const response = await fetch(`http://127.0.0.1:${port}/`);
    assert.equal(response.status, 200);
    assert.match(await response.text(), /<title>Steem Posts Archive<\/title>/);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
  const bad = capture();
  assert.equal(
    (await run(['serve', '--port', 'x'], { cwd, env: {}, ...bad })).code,
    2
  );
  assert.match(bad.text(), /Invalid port/);
});
