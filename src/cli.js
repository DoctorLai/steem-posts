#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { parseAccountList } from './accounts.js';
import { ConfigError, loadConfig } from './config.js';
import { createLogger } from './log.js';
import { createStaticServer } from './serve.js';
import { buildSite } from './site/build.js';
import { createRpcClient } from './steem/rpc.js';
import { formatSummary, syncAccounts } from './sync.js';

export const HELP = `steem-posts — archive Steem posts & comments and publish them as a static site

Usage:
  steem-posts sync [account...] [options]   Fetch posts/comments from the Steem blockchain
  steem-posts build [options]               Generate the static site from synced data
  steem-posts serve [options]               Preview the generated site locally

Via npm:  npm run sync -- justyy ned   |   npm run build   |   npm run serve

Common options:
  -c, --config <file>      Config file (default: ./config.json)
      --data-dir <dir>     Where synced data lives (default: "dataDir" from config, "posts")
  -q, --quiet              Only print warnings and errors
  -v, --verbose            Print debug output
  -h, --help               Show this help

sync options:
  [account...]             Accounts to sync; overrides "accounts" in the config and
  -a, --account <name>     the STEEM_ACCOUNTS environment variable (repeatable)
      --full               Re-fetch the complete history instead of recent items only
  -t, --type <type>        Only sync "posts" or "comments" (repeatable)
      --node <url>         Steem RPC node to use (repeatable; overrides "nodes")

build options:
  -o, --out <dir>          Output directory (default: "site.outDir" from config, "_site")
      --base-url <url>     Public URL of the site, e.g. https://user.github.io/repo
                           (enables canonical links and sitemap.xml)

serve options:
  -o, --out <dir>          Directory to serve (default: "site.outDir", "_site")
  -p, --port <port>        Port (default: 8080)
      --host <host>        Interface to bind (default: 127.0.0.1)
`;

const OPTIONS = {
  config: { type: 'string', short: 'c' },
  'data-dir': { type: 'string' },
  account: { type: 'string', short: 'a', multiple: true },
  type: { type: 'string', short: 't', multiple: true },
  node: { type: 'string', multiple: true },
  full: { type: 'boolean' },
  out: { type: 'string', short: 'o' },
  'base-url': { type: 'string' },
  port: { type: 'string', short: 'p' },
  host: { type: 'string' },
  quiet: { type: 'boolean', short: 'q' },
  verbose: { type: 'boolean', short: 'v' },
  help: { type: 'boolean', short: 'h' },
};

class UsageError extends Error {}

/**
 * One-line, human readable outcome of a sync (used in commit messages).
 *
 * @param {Array<{account: string, types?: Record<string, object>, error?: Error}>} results
 * @returns {string}
 */
export function summaryLine(results) {
  return results
    .map((result) => {
      if (result.error) return `@${result.account}: failed`;
      const parts = [];
      let updated = 0;
      for (const [type, stats] of Object.entries(result.types)) {
        if (stats.added) parts.push(`+${stats.added} ${type}`);
        updated += stats.updated;
      }
      if (updated) parts.push(`${updated} updated`);
      return `@${result.account}: ${parts.length ? parts.join(', ') : 'no changes'}`;
    })
    .join('; ');
}

function appendGithubFile(file, text) {
  if (!file) return;
  try {
    fs.appendFileSync(file, text);
  } catch {
    // Not fatal: job summaries/outputs are a convenience.
  }
}

async function commandSync({ config, logger, values, env, fetchImpl }) {
  if (config.accounts.length === 0) {
    throw new UsageError(
      'No accounts to sync. Add them to "accounts" in config.json, set STEEM_ACCOUNTS, or pass them: npm run sync -- justyy'
    );
  }
  const client = createRpcClient({
    nodes: config.nodes,
    timeoutMs: config.sync.timeoutMs,
    retries: config.sync.retries,
    logger,
    ...(fetchImpl ? { fetchImpl } : {}),
  });
  logger.info(
    `Syncing ${config.accounts.map((a) => `@${a}`).join(', ')} (${config.sync.types.join(' + ')}) into ${config.dataDir}`
  );
  const results = await syncAccounts({
    accounts: config.accounts,
    dataDir: config.dataDir,
    client,
    options: config.sync,
    force: Boolean(values.full),
    logger,
  });
  const summary = formatSummary(results);
  logger.info(`\n${summary}\n`);
  appendGithubFile(env.GITHUB_STEP_SUMMARY, `## Steem sync\n\n${summary}\n`);
  appendGithubFile(
    env.GITHUB_OUTPUT,
    `summary=${summaryLine(results).replace(/[\r\n]+/g, ' ')}\n`
  );
  return results.some((result) => result.error) ? 1 : 0;
}

async function commandBuild({ config, logger, values }) {
  const result = await buildSite({
    config,
    baseUrl: values['base-url'] ?? config.site.baseUrl,
    logger,
  });
  if (result.accounts === 0)
    logger.warn(
      `No synced accounts found in ${config.dataDir}; the site only has a landing page.`
    );
  return 0;
}

async function commandServe({ config, logger, values }) {
  const dir = config.site.outDir;
  if (!fs.existsSync(path.join(dir, 'index.html'))) {
    throw new UsageError(
      `Nothing to serve in ${dir}. Run "npm run build" first.`
    );
  }
  const port = Number(values.port ?? 8080);
  if (!Number.isInteger(port) || port < 0 || port > 65535)
    throw new UsageError(`Invalid port: ${values.port}`);
  const host = values.host ?? '127.0.0.1';
  const server = createStaticServer(dir);
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, host, resolve);
  });
  const address = server.address();
  const shownHost = host === '0.0.0.0' || host === '::' ? 'localhost' : host;
  logger.info(
    `Serving ${dir} at http://${shownHost}:${address.port}/ (Ctrl+C to stop)`
  );
  return { code: 0, server };
}

/**
 * Runs the CLI.
 *
 * @param {string[]} argv arguments without `node` and the script path.
 * @param {object} [io]
 * @param {Record<string, string | undefined>} [io.env]
 * @param {string} [io.cwd]
 * @param {(line: string) => void} [io.write] log sink (default stderr).
 * @param {(line: string) => void} [io.print] stdout sink for help text.
 * @param {typeof fetch} [io.fetchImpl] fetch override (tests).
 * @returns {Promise<{code: number, server?: import('node:http').Server}>}
 */
export async function run(
  argv,
  {
    env = process.env,
    cwd = process.cwd(),
    write,
    print = (text) => process.stdout.write(text),
    fetchImpl,
  } = {}
) {
  let parsed;
  try {
    parsed = parseArgs({
      args: argv,
      options: OPTIONS,
      allowPositionals: true,
      strict: true,
    });
  } catch (error) {
    (write ?? ((line) => process.stderr.write(`${line}\n`)))(
      `${error.message}\n\n${HELP}`
    );
    return { code: 2 };
  }
  const { values, positionals } = parsed;
  const [command, ...rest] = positionals;
  if (values.help || !command || command === 'help') {
    print(HELP);
    return { code: values.help || command === 'help' ? 0 : 2 };
  }

  const logger = createLogger({
    level: values.quiet ? 'warn' : values.verbose ? 'debug' : 'info',
    ...(write ? { write } : {}),
  });
  try {
    if (!['sync', 'build', 'serve'].includes(command))
      throw new UsageError(`Unknown command "${command}"`);
    if (rest.length && command !== 'sync')
      throw new UsageError(`Unexpected argument(s): ${rest.join(' ')}`);

    const overrides = { sync: {}, site: {} };
    let accounts;
    try {
      accounts = parseAccountList([...rest, ...(values.account ?? [])]);
    } catch (error) {
      throw new UsageError(error.message);
    }
    if (accounts.length) overrides.accounts = accounts;
    if (values['data-dir'])
      overrides.dataDir = path.resolve(cwd, values['data-dir']);
    if (values.node) overrides.nodes = values.node;
    if (values.type) overrides.sync.types = values.type;
    if (values.out) overrides.site.outDir = path.resolve(cwd, values.out);
    if (values['base-url'] !== undefined)
      overrides.site.baseUrl = values['base-url'];

    const { config, warnings } = await loadConfig({
      configPath: values.config,
      cwd,
      env,
      overrides,
    });
    for (const warning of warnings) logger.warn(warning);

    const context = { config, logger, values, env, fetchImpl };
    if (command === 'sync') return { code: await commandSync(context) };
    if (command === 'build') return { code: await commandBuild(context) };
    return await commandServe(context);
  } catch (error) {
    logger.error(error.message);
    if (values.verbose && error.stack) logger.debug(error.stack);
    return {
      code: error instanceof UsageError || error instanceof ConfigError ? 2 : 1,
    };
  }
}

const isMain = (() => {
  try {
    return (
      process.argv[1] &&
      fs.realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)
    );
  } catch {
    return false;
  }
})();

if (isMain) {
  const { code, server } = await run(process.argv.slice(2));
  if (!server) process.exitCode = code;
}
