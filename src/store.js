import { createHash } from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { dump, load, CORE_SCHEMA } from 'js-yaml';
import { isValidAccountName } from './accounts.js';

/** Name of the per-account metadata/state file inside `<dataDir>/<account>/`. */
export const ACCOUNT_FILE = 'account.json';

const SAFE_SLUG = /^[a-z0-9][a-z0-9_.-]{0,149}$/;
const WINDOWS_RESERVED = [
  'con',
  'prn',
  'aux',
  'nul',
  ...[1, 2, 3, 4, 5, 6, 7, 8, 9].flatMap((n) => [`com${n}`, `lpt${n}`]),
];

/**
 * Slugs that would collide with site routes (`/@account/posts/`, ...) or
 * that are unsafe as file names on some platforms.
 */
export const RESERVED_SLUGS = new Set([
  'posts',
  'comments',
  'page',
  'index',
  'assets',
  'feed',
  'rss',
  'sitemap',
  'search',
  'tags',
  ...WINDOWS_RESERVED,
]);

/**
 * Maps a permlink to a file/URL-safe slug.
 *
 * Typical permlinks (lowercase letters, digits, `-`, `_`, `.`) are used as-is.
 * Anything else (uppercase, unicode, `/`, reserved names, very long values)
 * becomes a sanitized prefix plus a short hash of the original permlink, which
 * keeps slugs unique and deterministic. The real permlink is always kept in
 * the front matter.
 *
 * @param {string} permlink
 * @returns {string}
 */
export function slugFor(permlink) {
  const value = String(permlink);
  if (
    SAFE_SLUG.test(value) &&
    !value.endsWith('.') &&
    !RESERVED_SLUGS.has(value.split('.')[0])
  ) {
    return value;
  }
  const base = value
    .normalize('NFKD')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 100)
    .replace(/-+$/, '');
  const hash = createHash('sha256').update(value).digest('hex').slice(0, 8);
  return `${base || 'item'}-${hash}`;
}

/**
 * Relative path of an item file inside the account directory, sharded by the
 * creation month to keep directories small: `posts/2024/05/<slug>.md`.
 *
 * @param {'posts' | 'comments'} type
 * @param {{permlink: string, created: string}} meta
 * @returns {string}
 */
export function itemRelativePath(type, meta) {
  const [year, month] = String(meta.created).split('-');
  if (!/^\d{4}$/.test(year) || !/^\d{2}$/.test(month)) {
    throw new Error(`Cannot derive a path from created="${meta.created}"`);
  }
  return path.join(type, year, month, `${slugFor(meta.permlink)}.md`);
}

/**
 * Serializes an item as Markdown with YAML front matter. The body is written
 * verbatim between a blank line and a trailing newline so it round-trips
 * exactly through `parseItem`.
 *
 * @param {Record<string, any>} meta
 * @param {string} body
 * @returns {string}
 */
export function serializeItem(meta, body) {
  const frontMatter = dump(meta, { lineWidth: -1, noRefs: true, flowLevel: 1 });
  return `---\n${frontMatter}---\n\n${body}\n`;
}

/**
 * Parses a file produced by `serializeItem`.
 *
 * @param {string} text
 * @returns {{meta: Record<string, any>, body: string}}
 */
export function parseItem(text) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/.exec(text);
  if (!match) throw new Error('Missing YAML front matter');
  const meta = load(match[1], { schema: CORE_SCHEMA });
  if (!meta || typeof meta !== 'object' || Array.isArray(meta))
    throw new Error('Front matter is not a mapping');
  let body = text.slice(match[0].length);
  body = body.replace(/^\r?\n/, '').replace(/\r?\n$/, '');
  return { meta, body };
}

/**
 * Writes `content` to `file` atomically, but only when it differs from what is
 * already on disk (keeps git history free of no-op rewrites).
 *
 * @param {string} file
 * @param {string} content
 * @returns {Promise<'added' | 'updated' | 'unchanged'>}
 */
export async function writeFileIfChanged(file, content) {
  let previous = null;
  try {
    previous = await fs.readFile(file, 'utf8');
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
  if (previous === content) return 'unchanged';
  await fs.mkdir(path.dirname(file), { recursive: true });
  const temp = `${file}.${process.pid}.${Date.now()}.tmp`;
  await fs.writeFile(temp, content, 'utf8');
  await fs.rename(temp, file);
  return previous === null ? 'added' : 'updated';
}

/**
 * Writes JSON (2-space indent, trailing newline) when it changed.
 *
 * @param {string} file
 * @param {unknown} value
 */
export function writeJsonIfChanged(file, value) {
  return writeFileIfChanged(file, `${JSON.stringify(value, null, 2)}\n`);
}

/**
 * @param {string} file
 * @returns {Promise<any | null>} parsed JSON, or null when the file is missing.
 */
export async function readJson(file) {
  try {
    return JSON.parse(await fs.readFile(file, 'utf8'));
  } catch (error) {
    if (error.code === 'ENOENT') return null;
    throw new Error(`Cannot read ${file}: ${error.message}`, { cause: error });
  }
}

/**
 * Runs `fn` over `items` with bounded concurrency, preserving result order.
 *
 * @template T, R
 * @param {T[]} items
 * @param {number} limit
 * @param {(item: T, index: number) => Promise<R>} fn
 * @returns {Promise<R[]>}
 */
export async function mapLimit(items, limit, fn) {
  const results = new Array(items.length);
  let next = 0;
  const worker = async () => {
    while (next < items.length) {
      const index = next++;
      results[index] = await fn(items[index], index);
    }
  };
  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, worker)
  );
  return results;
}

/**
 * Reads every item file below `<dataDir>/<account>/<type>/`.
 *
 * @param {string} accountDir
 * @param {'posts' | 'comments'} type
 * @param {{onError?: (file: string, error: Error) => void}} [options]
 * @returns {Promise<Array<{file: string, meta: Record<string, any>, body: string}>>}
 */
export async function readItems(accountDir, type, { onError } = {}) {
  const dir = path.join(accountDir, type);
  let entries;
  try {
    entries = await fs.readdir(dir, { recursive: true });
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }
  const files = entries
    .filter((entry) => entry.endsWith('.md'))
    .sort()
    .map((entry) => path.join(dir, entry));
  const items = await mapLimit(files, 64, async (file) => {
    try {
      const { meta, body } = parseItem(await fs.readFile(file, 'utf8'));
      if (
        typeof meta.permlink !== 'string' ||
        typeof meta.created !== 'string'
      ) {
        throw new Error('front matter lacks "permlink" or "created"');
      }
      return { file, meta, body };
    } catch (error) {
      if (onError) onError(file, error);
      else throw new Error(`${file}: ${error.message}`, { cause: error });
      return null;
    }
  });
  return items.filter(Boolean);
}

/**
 * Lists account directories in `dataDir` (sub-directories named like valid
 * Steem accounts).
 *
 * @param {string} dataDir
 * @returns {Promise<string[]>} sorted account names.
 */
export async function listAccounts(dataDir) {
  let entries;
  try {
    entries = await fs.readdir(dataDir, { withFileTypes: true });
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }
  return entries
    .filter((entry) => entry.isDirectory() && isValidAccountName(entry.name))
    .map((entry) => entry.name)
    .sort();
}
