import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { test } from 'vitest';
import { tempDir } from './helpers/tmp.js';
import { ConfigError, DEFAULT_NODES, loadConfig } from '../src/config.js';

test('uses defaults when there is no config file', async () => {
  const cwd = await tempDir('config');
  const { config, configFile } = await loadConfig({ cwd, env: {} });
  assert.equal(configFile, null);
  assert.deepEqual(config.accounts, []);
  assert.deepEqual(config.nodes, [...DEFAULT_NODES]);
  assert.deepEqual(config.sync.types, ['posts', 'comments']);
  assert.equal(config.dataDir, path.join(cwd, 'posts'));
  assert.equal(config.site.outDir, path.join(cwd, '_site'));
});

test('applies file < environment < overrides precedence and resolves paths against the config file', async () => {
  const dir = await tempDir('config');
  const file = path.join(dir, 'custom.json');
  await fs.writeFile(
    file,
    JSON.stringify({
      accounts: ['alice'],
      dataDir: 'data',
      nodes: ['https://a.example/'],
      sync: { lookbackDays: 3 },
      site: { pageSize: 5 },
    })
  );
  const { config } = await loadConfig({
    configPath: file,
    cwd: os.tmpdir(),
    env: {
      STEEM_ACCOUNTS: 'bob, carol',
      STEEM_NODES: 'https://b.example https://c.example',
    },
    overrides: { sync: { types: ['comments'] } },
  });
  assert.deepEqual(config.accounts, ['bob', 'carol']);
  assert.deepEqual(config.nodes, ['https://b.example', 'https://c.example']);
  assert.equal(config.dataDir, path.join(dir, 'data'));
  assert.equal(config.sync.lookbackDays, 3);
  assert.deepEqual(config.sync.types, ['comments']);
  assert.equal(config.site.pageSize, 5);

  const overridden = await loadConfig({
    configPath: file,
    env: { STEEM_ACCOUNTS: 'bob' },
    overrides: { accounts: ['dave'] },
  });
  assert.deepEqual(overridden.config.accounts, ['dave']);
});

test('derives the repository URL from GitHub Actions environment variables', async () => {
  const { config } = await loadConfig({
    cwd: await tempDir('config'),
    env: {
      GITHUB_REPOSITORY: 'owner/repo',
      GITHUB_SERVER_URL: 'https://github.com',
    },
  });
  assert.equal(config.site.repoUrl, 'https://github.com/owner/repo');
});

test('loads AdSense settings and preserves the client ID when ads are disabled', async () => {
  const cwd = await tempDir('config');
  await fs.writeFile(
    path.join(cwd, 'config.json'),
    JSON.stringify({
      site: {
        adsenseEnabled: true,
        adsenseClient: ' ca-pub-5311181282559050 ',
      },
    })
  );
  const { config, warnings } = await loadConfig({ cwd, env: {} });
  assert.deepEqual(warnings, []);
  assert.equal(config.site.adsenseEnabled, true);
  assert.equal(config.site.adsenseClient, 'ca-pub-5311181282559050');

  const disabled = await loadConfig({
    cwd,
    env: {},
    overrides: { site: { adsenseEnabled: false } },
  });
  assert.equal(disabled.config.site.adsenseEnabled, false);
  assert.equal(disabled.config.site.adsenseClient, config.site.adsenseClient);
});

test('rejects invalid AdSense settings', async () => {
  const cwd = await tempDir('config');
  for (const [site, expected] of [
    [{ adsenseEnabled: 'false' }, /"site\.adsenseEnabled" must be a boolean/],
    [{ adsenseEnabled: null }, /"site\.adsenseEnabled" must be a boolean/],
    [{ adsenseEnabled: true }, /"site\.adsenseClient"/],
    [
      { adsenseEnabled: true, adsenseClient: ['ca-pub-1234567890123456'] },
      /"site\.adsenseClient" must be a string/,
    ],
    [{ adsenseClient: 'ca-pub-123' }, /"site\.adsenseClient"/],
    [
      { adsenseClient: 'ca-pub-5311181282559050&other=1' },
      /"site\.adsenseClient"/,
    ],
  ]) {
    await assert.rejects(
      loadConfig({ cwd, env: {}, overrides: { site } }),
      expected
    );
  }
});

test('reports invalid values and unknown keys clearly', async () => {
  const dir = await tempDir('config');
  const file = path.join(dir, 'config.json');
  const write = (value) =>
    fs.writeFile(
      file,
      typeof value === 'string' ? value : JSON.stringify(value)
    );

  await write('{ not json');
  await assert.rejects(
    loadConfig({ cwd: dir, env: {} }),
    (error) =>
      error instanceof ConfigError && /Invalid JSON/.test(error.message)
  );
  await write({ accounts: ['Bad Name!'] });
  await assert.rejects(
    loadConfig({ cwd: dir, env: {} }),
    /Invalid Steem account name/
  );
  await write({ nodes: ['ftp://x'] });
  await assert.rejects(
    loadConfig({ cwd: dir, env: {} }),
    /Invalid RPC node URL/
  );
  await write({ sync: { types: ['votes'] } });
  await assert.rejects(loadConfig({ cwd: dir, env: {} }), /sync\.types/);
  await write({ sync: { batchSize: 500 } });
  await assert.rejects(loadConfig({ cwd: dir, env: {} }), /sync\.batchSize/);
  await write({ site: { language: 'klingon' } });
  await assert.rejects(
    loadConfig({ cwd: dir, env: {} }),
    /"site\.language" must be one of en, zh-CN, zh-TW/
  );
  await write({ site: { language: 'zh-TW' } });
  assert.equal(
    (await loadConfig({ cwd: dir, env: {} })).config.site.language,
    'zh-TW'
  );
  await write({ site: { googleAnalyticsEnabled: 'false' } });
  await assert.rejects(
    loadConfig({ cwd: dir, env: {} }),
    /"site\.googleAnalyticsEnabled" must be a boolean/
  );
  await write({ site: { disqus: 'https://steem-posts.disqus.com' } });
  await assert.rejects(
    loadConfig({ cwd: dir, env: {} }),
    /"site\.disqus" must be a Disqus shortname/
  );
  await write({ site: { disqus: ' Steem-Posts ' } });
  assert.equal(
    (await loadConfig({ cwd: dir, env: {} })).config.site.disqus,
    'steem-posts'
  );
  await assert.rejects(
    loadConfig({ configPath: path.join(dir, 'missing.json'), env: {} }),
    /Cannot read config file/
  );

  await write({ acounts: ['typo'], site: { titel: 'x' } });
  const { warnings } = await loadConfig({ cwd: dir, env: {} });
  assert.equal(warnings.length, 2);
  assert.match(warnings[0], /"acounts"/);
  assert.match(warnings[1], /"site\.titel"/);
});
