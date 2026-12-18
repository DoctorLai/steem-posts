import fs from 'node:fs/promises';
import path from 'node:path';
import { parseAccountList } from './accounts.js';
import {
  DEFAULT_LANGUAGE,
  LANGUAGES,
  isSupportedLanguage,
} from './site/lang/index.js';

/** Content types that can be synced, in display order. */
export const CONTENT_TYPES = Object.freeze(['posts', 'comments']);

/**
 * Public Steem RPC nodes tried in order (with failover) when none are
 * configured. Nodes that also serve the post and comment listing APIs come
 * first; the last two only answered account and content lookups when checked.
 */
export const DEFAULT_NODES = Object.freeze([
  'https://api.steemit.com',
  'https://api.steem.fans',
  'https://api2.justyy.com',
  'https://api3.justyy.com',
  'https://steem.justyy.com',
  'https://api.steemyy.com',
  'https://api2.steemyy.com',
  'https://steem.senior.workers.dev',
  'https://steemd.steemworld.org',
  'https://api.justyy.com',
]);

export const DEFAULT_CONFIG_FILE = 'config.json';

const DEFAULTS = Object.freeze({
  accounts: [],
  dataDir: 'posts',
  nodes: DEFAULT_NODES,
  sync: Object.freeze({
    types: CONTENT_TYPES,
    lookbackDays: 14,
    fullSyncIntervalDays: 7,
    batchSize: 100,
    timeoutMs: 30000,
    retries: 3,
  }),
  site: Object.freeze({
    title: 'Steem Posts Archive',
    description: 'A static archive of Steem blockchain posts and comments.',
    outDir: '_site',
    pageSize: 20,
    baseUrl: '',
    frontend: 'https://steemit.com',
    repoUrl: '',
    branch: 'main',
    language: DEFAULT_LANGUAGE,
    disqus: '',
    googleAnalyticsEnabled: false,
    adsenseEnabled: false,
    adsenseClient: '',
  }),
});

// Disqus shortnames become a host name (`<shortname>.disqus.com`).
const DISQUS_SHORTNAME = /^[a-z0-9](?:[a-z0-9-]{0,62}[a-z0-9])?$/;
const ADSENSE_CLIENT = /^ca-pub-\d{16}$/;

const KNOWN_KEYS = {
  root: ['$schema', 'accounts', 'dataDir', 'nodes', 'sync', 'site'],
  sync: Object.keys(DEFAULTS.sync),
  site: Object.keys(DEFAULTS.site),
};

export class ConfigError extends Error {
  constructor(message) {
    super(message);
    this.name = 'ConfigError';
  }
}

/**
 * Loads, merges and validates the configuration.
 *
 * Precedence (lowest to highest): built-in defaults, the JSON config file,
 * environment variables (`STEEM_ACCOUNTS`, `STEEM_NODES`), then `overrides`
 * (typically parsed CLI flags). Relative paths are resolved against the
 * directory of the config file (or `cwd` when no file is used).
 *
 * @param {object} [options]
 * @param {string} [options.configPath] explicit config file; must exist when given.
 * @param {string} [options.cwd] working directory used to locate `config.json`.
 * @param {Record<string, string | undefined>} [options.env] environment variables.
 * @param {object} [options.overrides] partial config applied last (same shape as the file).
 * @returns {Promise<{config: object, warnings: string[], configFile: string | null}>}
 */
export async function loadConfig({
  configPath,
  cwd = process.cwd(),
  env = process.env,
  overrides = {},
} = {}) {
  const explicit = configPath || env.STEEM_POSTS_CONFIG;
  const configFile = path.resolve(cwd, explicit || DEFAULT_CONFIG_FILE);
  let fileConfig = {};
  let usedFile = null;
  try {
    const raw = await fs.readFile(configFile, 'utf8');
    usedFile = configFile;
    try {
      fileConfig = JSON.parse(raw);
    } catch (error) {
      throw new ConfigError(`Invalid JSON in ${configFile}: ${error.message}`);
    }
    if (!isPlainObject(fileConfig))
      throw new ConfigError(`${configFile} must contain a JSON object`);
  } catch (error) {
    if (error.code !== 'ENOENT' || explicit) {
      if (error instanceof ConfigError) throw error;
      throw new ConfigError(
        `Cannot read config file ${configFile}: ${error.message}`
      );
    }
  }

  const warnings = unknownKeyWarnings(fileConfig, usedFile);
  const envConfig = {};
  if (env.STEEM_ACCOUNTS?.trim()) envConfig.accounts = env.STEEM_ACCOUNTS;
  if (env.STEEM_NODES?.trim()) envConfig.nodes = env.STEEM_NODES;

  const merged = mergeConfig(DEFAULTS, fileConfig, envConfig, overrides);
  const baseDir = usedFile ? path.dirname(usedFile) : path.resolve(cwd);
  const config = validateConfig(merged, { baseDir, env });
  return { config, warnings, configFile: usedFile };
}

function mergeConfig(...layers) {
  const result = { sync: {}, site: {} };
  for (const layer of layers) {
    if (!layer) continue;
    for (const [key, value] of Object.entries(layer)) {
      if (value === undefined) continue;
      if (key === 'sync' || key === 'site') {
        if (!isPlainObject(value))
          throw new ConfigError(`"${key}" must be an object`);
        for (const [k, v] of Object.entries(value))
          if (v !== undefined) result[key][k] = v;
      } else {
        result[key] = value;
      }
    }
  }
  return result;
}

function validateConfig(raw, { baseDir, env }) {
  let accounts;
  try {
    accounts = parseAccountList(raw.accounts);
  } catch (error) {
    throw new ConfigError(error.message);
  }

  const nodes = (
    Array.isArray(raw.nodes)
      ? raw.nodes
      : String(raw.nodes ?? '').split(/[\s,]+/)
  )
    .map((node) => String(node).trim().replace(/\/+$/, ''))
    .filter(Boolean);
  if (nodes.length === 0)
    throw new ConfigError(
      'At least one Steem RPC node must be configured in "nodes"'
    );
  for (const node of nodes) {
    if (!isHttpUrl(node))
      throw new ConfigError(`Invalid RPC node URL: "${node}"`);
  }

  const types = [
    ...new Set(
      Array.isArray(raw.sync.types)
        ? raw.sync.types
        : String(raw.sync.types).split(/[\s,]+/)
    ),
  ];
  if (
    types.length === 0 ||
    types.some((type) => !CONTENT_TYPES.includes(type))
  ) {
    throw new ConfigError(
      `"sync.types" must be a non-empty subset of ${JSON.stringify(CONTENT_TYPES)}`
    );
  }

  const sync = {
    types: CONTENT_TYPES.filter((type) => types.includes(type)),
    lookbackDays: integer(raw.sync.lookbackDays, 'sync.lookbackDays', 0, 3650),
    fullSyncIntervalDays: integer(
      raw.sync.fullSyncIntervalDays,
      'sync.fullSyncIntervalDays',
      0,
      3650
    ),
    batchSize: integer(raw.sync.batchSize, 'sync.batchSize', 2, 100),
    timeoutMs: integer(raw.sync.timeoutMs, 'sync.timeoutMs', 1000, 600000),
    retries: integer(raw.sync.retries, 'sync.retries', 0, 20),
  };

  const frontend = String(raw.site.frontend || DEFAULTS.site.frontend).replace(
    /\/+$/,
    ''
  );
  if (!isHttpUrl(frontend))
    throw new ConfigError(
      `"site.frontend" must be an http(s) URL, got "${frontend}"`
    );
  const baseUrl = String(raw.site.baseUrl ?? '')
    .trim()
    .replace(/\/+$/, '');
  if (baseUrl && !isHttpUrl(baseUrl))
    throw new ConfigError(
      `"site.baseUrl" must be an http(s) URL, got "${baseUrl}"`
    );
  let repoUrl = String(raw.site.repoUrl ?? '')
    .trim()
    .replace(/\/+$/, '');
  if (!repoUrl && env.GITHUB_REPOSITORY) {
    repoUrl = `${(env.GITHUB_SERVER_URL || 'https://github.com').replace(/\/+$/, '')}/${env.GITHUB_REPOSITORY}`;
  }
  if (repoUrl && !isHttpUrl(repoUrl))
    throw new ConfigError(
      `"site.repoUrl" must be an http(s) URL, got "${repoUrl}"`
    );
  const language = String(raw.site.language || DEFAULT_LANGUAGE);
  if (!isSupportedLanguage(language)) {
    throw new ConfigError(
      `"site.language" must be one of ${LANGUAGES.map((l) => l.code).join(', ')}, got "${language}"`
    );
  }
  const disqus = String(raw.site.disqus ?? '')
    .trim()
    .toLowerCase();
  if (disqus && !DISQUS_SHORTNAME.test(disqus))
    throw new ConfigError(
      `"site.disqus" must be a Disqus shortname (letters, digits and hyphens), got "${raw.site.disqus}"`
    );
  const { googleAnalyticsEnabled, adsenseEnabled } = raw.site;
  if (typeof googleAnalyticsEnabled !== 'boolean')
    throw new ConfigError('"site.googleAnalyticsEnabled" must be a boolean');
  if (typeof adsenseEnabled !== 'boolean')
    throw new ConfigError('"site.adsenseEnabled" must be a boolean');
  const clientId = raw.site.adsenseClient ?? '';
  if (typeof clientId !== 'string')
    throw new ConfigError('"site.adsenseClient" must be a string');
  const adsenseClient = clientId.trim();
  if ((adsenseEnabled || adsenseClient) && !ADSENSE_CLIENT.test(adsenseClient))
    throw new ConfigError(
      `"site.adsenseClient" must be an AdSense client ID like "ca-pub-1234567890123456", got "${raw.site.adsenseClient}"`
    );

  const site = {
    title: String(raw.site.title ?? DEFAULTS.site.title),
    description: String(raw.site.description ?? ''),
    outDir: path.resolve(
      baseDir,
      String(raw.site.outDir || DEFAULTS.site.outDir)
    ),
    pageSize: integer(raw.site.pageSize, 'site.pageSize', 1, 1000),
    baseUrl,
    frontend,
    repoUrl,
    branch: String(raw.site.branch || DEFAULTS.site.branch),
    language,
    disqus,
    googleAnalyticsEnabled,
    adsenseEnabled,
    adsenseClient,
  };

  return {
    rootDir: baseDir,
    accounts,
    dataDir: path.resolve(baseDir, String(raw.dataDir || DEFAULTS.dataDir)),
    nodes,
    sync,
    site,
  };
}

function unknownKeyWarnings(fileConfig, file) {
  const warnings = [];
  const check = (obj, allowed, prefix) => {
    if (!isPlainObject(obj)) return;
    for (const key of Object.keys(obj)) {
      if (!allowed.includes(key))
        warnings.push(
          `Unknown config key "${prefix}${key}" in ${file} (ignored)`
        );
    }
  };
  check(fileConfig, KNOWN_KEYS.root, '');
  check(fileConfig.sync, KNOWN_KEYS.sync, 'sync.');
  check(fileConfig.site, KNOWN_KEYS.site, 'site.');
  return warnings;
}

function integer(value, name, min, max) {
  const number =
    typeof value === 'string' && value.trim() !== '' ? Number(value) : value;
  if (!Number.isInteger(number) || number < min || number > max) {
    throw new ConfigError(
      `"${name}" must be an integer between ${min} and ${max}, got ${JSON.stringify(value)}`
    );
  }
  return number;
}

function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function isHttpUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}
