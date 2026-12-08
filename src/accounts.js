/**
 * Steem account name helpers.
 *
 * Mirrors `is_valid_account_name` from the Steem protocol: 3-16 characters,
 * dot-separated labels of at least 3 characters, each starting with a letter,
 * ending with a letter or digit and containing only `a-z`, `0-9` and `-`.
 */

const LABEL = '[a-z][a-z0-9-]+[a-z0-9]';
const ACCOUNT_RE = new RegExp(`^(?=.{3,16}$)${LABEL}(?:\\.${LABEL})*$`);

/**
 * @param {string} name
 * @returns {boolean} true when `name` is a syntactically valid Steem account name.
 */
export function isValidAccountName(name) {
  return typeof name === 'string' && ACCOUNT_RE.test(name);
}

/**
 * Normalizes user input such as `@JustYY` into `justyy` and validates it.
 *
 * @param {string} input
 * @returns {string} the normalized account name.
 * @throws {Error} when the name is not a valid Steem account name.
 */
export function normalizeAccount(input) {
  const name = String(input ?? '')
    .trim()
    .replace(/^@/, '')
    .toLowerCase();
  if (!isValidAccountName(name)) {
    throw new Error(`Invalid Steem account name: "${input}"`);
  }
  return name;
}

/**
 * Parses a list of accounts from an array or a comma/whitespace separated string,
 * normalizing and de-duplicating while preserving order.
 *
 * @param {string | string[] | undefined | null} value
 * @returns {string[]}
 */
export function parseAccountList(value) {
  if (value == null) return [];
  const parts = Array.isArray(value) ? value : String(value).split(/[\s,]+/);
  const result = [];
  for (const part of parts) {
    if (String(part).trim() === '') continue;
    const name = normalizeAccount(part);
    if (!result.includes(name)) result.push(name);
  }
  return result;
}
