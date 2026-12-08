import { withRoot } from '../render.js';

/** Number of most recent posts included in each account feed. */
export const FEED_SIZE = 20;

// Characters that are not allowed anywhere in an XML 1.0 document.
const INVALID_XML_CHARS =
  // eslint-disable-next-line no-control-regex
  /[^\x09\x0A\x0D\x20-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}]/gu;

/**
 * Escapes text for XML and removes characters XML cannot represent.
 *
 * @param {unknown} value
 * @returns {string}
 */
export function xmlText(value) {
  return String(value ?? '')
    .replace(INVALID_XML_CHARS, '')
    .replace(
      /[<>&'"]/g,
      (char) =>
        ({
          '<': '&lt;',
          '>': '&gt;',
          '&': '&amp;',
          "'": '&apos;',
          '"': '&quot;',
        })[char]
    );
}

/**
 * Builds an Atom feed with the latest posts of an account. All links are
 * absolute, so this requires the public base URL of the site.
 *
 * @param {object} params
 * @param {{title: string, baseUrl: string}} params.site
 * @param {{name: string, profile?: object}} params.account
 * @param {Array<{meta: object, slug: string, html: string, excerpt: string}>} params.items
 *   rendered posts, newest first.
 * @param {number} [params.limit]
 * @returns {string}
 */
export function atomFeed({ site, account, items, limit = FEED_SIZE }) {
  const base = `${site.baseUrl.replace(/\/+$/, '')}/`;
  const accountUrl = `${base}@${account.name}/`;
  const entries = items.slice(0, limit);
  const updated =
    entries
      .map((item) => item.meta.updated || item.meta.created)
      .sort()
      .at(-1) ?? '1970-01-01T00:00:00Z';
  const author = account.profile?.name || account.name;

  const body = entries.map((item) => {
    const url = `${accountUrl}${item.slug}/`;
    const categories = (item.meta.tags ?? [])
      .map((tag) => `    <category term="${xmlText(tag)}"/>`)
      .join('\n');
    return [
      '  <entry>',
      `    <title>${xmlText(item.meta.title || item.meta.permlink)}</title>`,
      `    <id>${xmlText(url)}</id>`,
      `    <link rel="alternate" type="text/html" href="${xmlText(url)}"/>`,
      `    <published>${xmlText(item.meta.created)}</published>`,
      `    <updated>${xmlText(item.meta.updated || item.meta.created)}</updated>`,
      categories,
      item.excerpt ? `    <summary>${xmlText(item.excerpt)}</summary>` : '',
      `    <content type="html">${xmlText(withRoot(item.html, base))}</content>`,
      '  </entry>',
    ]
      .filter(Boolean)
      .join('\n');
  });

  return [
    '<?xml version="1.0" encoding="utf-8"?>',
    '<feed xmlns="http://www.w3.org/2005/Atom">',
    `  <title>${xmlText(`@${account.name} · ${site.title}`)}</title>`,
    `  <id>${xmlText(accountUrl)}</id>`,
    `  <link rel="self" type="application/atom+xml" href="${xmlText(`${accountUrl}feed.xml`)}"/>`,
    `  <link rel="alternate" type="text/html" href="${xmlText(`${accountUrl}posts/`)}"/>`,
    `  <updated>${xmlText(updated)}</updated>`,
    `  <author><name>${xmlText(author)}</name><uri>${xmlText(accountUrl)}</uri></author>`,
    '  <generator uri="https://github.com/DoctorLai/steem-posts">steem-posts</generator>',
    ...body,
    '</feed>',
    '',
  ].join('\n');
}
