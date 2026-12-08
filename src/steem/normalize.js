/**
 * Converts raw condenser API objects into the stable records stored on disk.
 *
 * Only fields that are useful for an archive are kept, in a fixed order, so
 * files stay readable and diffs stay small. The body is kept verbatim: Steem
 * bodies may be Markdown, HTML, or a mix of both.
 */

const MAX_TAGS = 30;

/**
 * Normalizes a chain timestamp ("2016-08-20T18:36:21", implicitly UTC) to
 * "2016-08-20T18:36:21Z". Values that already carry a zone are converted.
 *
 * @param {string} value
 * @returns {string}
 */
export function chainTime(value) {
  const text = String(value ?? '').trim();
  const hasZone = /(?:Z|[+-]\d{2}:?\d{2})$/i.test(text);
  const date = new Date(hasZone ? text : `${text}Z`);
  if (Number.isNaN(date.getTime()))
    throw new Error(`Invalid chain timestamp: "${value}"`);
  return isoSeconds(date);
}

/**
 * @param {Date | number} date
 * @returns {string} ISO-8601 UTC timestamp without milliseconds.
 */
export function isoSeconds(date) {
  return new Date(date).toISOString().replace(/\.\d{3}Z$/, 'Z');
}

/**
 * Parses `json_metadata`, which is a JSON string (condenser API), an object
 * (bridge API), sometimes double-encoded, and sometimes invalid.
 *
 * @param {unknown} value
 * @returns {Record<string, any>}
 */
export function parseJsonMetadata(value) {
  let current = value;
  for (let i = 0; i < 2 && typeof current === 'string'; i++) {
    try {
      current = JSON.parse(current);
    } catch {
      return {};
    }
  }
  return current && typeof current === 'object' && !Array.isArray(current)
    ? current
    : {};
}

/**
 * @param {unknown} value an asset string such as "1.234 SBD".
 * @returns {number}
 */
export function parseAsset(value) {
  const amount = Number.parseFloat(
    String(value ?? '')
      .trim()
      .split(/\s+/)[0]
  );
  return Number.isFinite(amount) ? amount : 0;
}

/**
 * Parses a hivemind content URL such as
 * "/blog/@root/root-permlink#@author/permlink".
 *
 * @param {unknown} url
 * @returns {{category: string, author: string, permlink: string} | null} the root post.
 */
export function parseContentUrl(url) {
  const match = /^\/([^/#]*)\/@([^/#]+)\/([^#]+)(?:#.*)?$/.exec(
    String(url ?? '')
  );
  return match
    ? { category: match[1], author: match[2], permlink: match[3] }
    : null;
}

function cleanString(value, maxLength) {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

function normalizeTags(...sources) {
  const tags = [];
  for (const source of sources) {
    const list = Array.isArray(source)
      ? source
      : typeof source === 'string'
        ? source.split(/[\s,]+/)
        : [];
    for (const tag of list) {
      if (typeof tag !== 'string') continue;
      const clean = tag.trim().replace(/^#+/, '').slice(0, 64);
      if (clean && !tags.includes(clean)) tags.push(clean);
      if (tags.length >= MAX_TAGS) return tags;
    }
  }
  return tags;
}

function normalizeApp(app) {
  if (typeof app === 'string') return cleanString(app, 64);
  if (app && typeof app === 'object' && typeof app.name === 'string') {
    return cleanString(
      typeof app.version === 'string' ? `${app.name}/${app.version}` : app.name,
      64
    );
  }
  return '';
}

function firstImage(image) {
  const list = Array.isArray(image) ? image : [image];
  const url = list.find(
    (item) => typeof item === 'string' && /^https?:\/\/\S+$/i.test(item.trim())
  );
  return url ? url.trim().slice(0, 2048) : '';
}

function roundAmount(value) {
  return Math.round(value * 1000) / 1000;
}

/** Copies entries whose value is not empty (unless listed in `keep`), preserving order. */
function compact(entries, keep = []) {
  const result = {};
  for (const [key, value] of entries) {
    if (!keep.includes(key)) {
      if (value === undefined || value === null || value === '') continue;
      if (Array.isArray(value) && value.length === 0) continue;
    }
    result[key] = value;
  }
  return result;
}

/**
 * Builds the on-disk record for a post or comment.
 *
 * @param {Record<string, any>} raw condenser API discussion object.
 * @param {'posts' | 'comments'} type
 * @returns {{meta: Record<string, any>, body: string}}
 */
export function toRecord(raw, type) {
  if (
    !raw ||
    typeof raw.author !== 'string' ||
    typeof raw.permlink !== 'string'
  ) {
    throw new Error('Invalid discussion object: missing author/permlink');
  }
  const metadata = parseJsonMetadata(raw.json_metadata);
  const created = chainTime(raw.created);
  const updatedRaw = raw.last_update || raw.updated;
  const updated = updatedRaw ? chainTime(updatedRaw) : created;
  const category = cleanString(raw.category, 256);
  const payout = roundAmount(
    parseAsset(raw.total_payout_value) +
      parseAsset(raw.curator_payout_value) +
      parseAsset(raw.pending_payout_value)
  );
  const stats = [
    [
      'children',
      Number.isFinite(Number(raw.children)) ? Number(raw.children) : 0,
    ],
    ['votes', Array.isArray(raw.active_votes) ? raw.active_votes.length : 0],
    ['payout', payout],
  ];
  const body = typeof raw.body === 'string' ? raw.body : '';

  if (type === 'posts') {
    const meta = compact(
      [
        ['type', 'post'],
        ['author', raw.author],
        ['permlink', raw.permlink],
        ['title', typeof raw.title === 'string' ? raw.title : ''],
        ['category', category],
        ['tags', normalizeTags([category], metadata.tags)],
        ['created', created],
        ['updated', updated],
        [
          'url',
          cleanString(raw.url, 1024) ||
            `/${category}/@${raw.author}/${raw.permlink}`,
        ],
        ['app', normalizeApp(metadata.app)],
        ['format', cleanString(metadata.format, 32)],
        ['image', firstImage(metadata.image)],
        ...stats,
      ],
      ['title']
    );
    return { meta, body };
  }

  if (type === 'comments') {
    const depth = Number(raw.depth) || 1;
    let root = parseContentUrl(raw.url);
    if (!root && depth === 1)
      root = {
        category,
        author: raw.parent_author,
        permlink: raw.parent_permlink,
      };
    const meta = compact([
      ['type', 'comment'],
      ['author', raw.author],
      ['permlink', raw.permlink],
      ['title', typeof raw.title === 'string' ? raw.title.trim() : ''],
      ['parent_author', raw.parent_author],
      ['parent_permlink', raw.parent_permlink],
      ['root_author', root?.author],
      ['root_permlink', root?.permlink],
      ['root_title', typeof raw.root_title === 'string' ? raw.root_title : ''],
      ['depth', depth],
      ['category', category],
      ['tags', normalizeTags(metadata.tags)],
      ['created', created],
      ['updated', updated],
      ['url', cleanString(raw.url, 1024)],
      ['app', normalizeApp(metadata.app)],
      ['format', cleanString(metadata.format, 32)],
      ...stats,
    ]);
    return { meta, body };
  }

  throw new Error(`Unknown content type "${type}"`);
}

/**
 * Extracts public profile information from an on-chain account object.
 * `posting_json_metadata` is preferred because modern front-ends write there.
 *
 * @param {Record<string, any>} account
 * @returns {{created: string, profile: Record<string, string>}}
 */
export function extractProfile(account) {
  const posting = parseJsonMetadata(account?.posting_json_metadata).profile;
  const legacy = parseJsonMetadata(account?.json_metadata).profile;
  const source =
    posting && typeof posting === 'object' && Object.keys(posting).length
      ? posting
      : legacy || {};
  const url = (value) =>
    typeof value === 'string' && /^https?:\/\/\S+$/i.test(value.trim())
      ? value.trim().slice(0, 2048)
      : '';
  const profile = compact([
    ['name', cleanString(source.name, 64)],
    ['about', cleanString(source.about, 512)],
    ['location', cleanString(source.location, 64)],
    ['website', url(source.website)],
    ['profile_image', url(source.profile_image)],
    ['cover_image', url(source.cover_image)],
  ]);
  let created;
  try {
    created = account?.created ? chainTime(account.created) : '';
  } catch {
    created = '';
  }
  return { created, profile };
}
