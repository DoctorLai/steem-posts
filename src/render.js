/**
 * Renders Steem post bodies (Markdown, HTML, or a mix) to safe HTML.
 *
 * The pipeline mirrors Steemit's condenser so archived posts look like the
 * originals:
 *   1. Bodies wrapped in `<html>…</html>` (or starting with `<p>`) are treated
 *      as raw HTML; everything else goes through Remarkable with inline HTML
 *      enabled and single newlines rendered as line breaks.
 *   2. A DOM pass turns bare image URLs into images, other URLs into links,
 *      `@account` into profile links and `#tag` into tag links; it rewrites
 *      links that point at archived content to the local archive, resolves
 *      relative links against the Steem front-end and decorates images.
 *   3. `sanitize-html` applies a strict whitelist as the final security gate.
 *
 * Image URLs are preserved as-is (hot-linked), never downloaded.
 */
import { randomBytes } from 'node:crypto';
import { Remarkable } from 'remarkable';
import sanitizeHtml from 'sanitize-html';
import { parseDocument } from 'htmlparser2';
import { Element, Text } from 'domhandler';
import renderDom from 'dom-serializer';
import { isValidAccountName } from './accounts.js';

/**
 * Placeholder prefix for links to local archive pages. Rendered bodies are
 * shared by pages at different depths, so each page substitutes its own
 * relative root (see `withRoot`). Random per process so content cannot forge it.
 */
export const ROOT_TOKEN = `__steem_posts_root_${randomBytes(6).toString('hex')}__/`;

/**
 * @param {string} html rendered body containing `ROOT_TOKEN` placeholders.
 * @param {string} root relative path from the current page to the site root, e.g. `../../`.
 * @returns {string}
 */
export function withRoot(html, root) {
  if (!root)
    throw new Error(
      'withRoot: root must be a non-empty relative prefix such as "./"'
    );
  return html.replaceAll(ROOT_TOKEN, root);
}

const markdown = new Remarkable({
  html: true,
  breaks: true,
  typographer: false,
});

// CJK text and full-width punctuation often follow URLs without a space, so
// they terminate a bare URL.
const NOT_URL = `\\s"<>\\[\\]()\\u2000-\\u206f\\u3000-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uff00-\\uffef`;
const URL_CHAR = `[^${NOT_URL}]`;
const URL_CHAR_END = `[^${NOT_URL}.,'!?:;]`;
const URL_PATTERN = `https?:\\/\\/[-a-z0-9._]*[-a-z0-9](?::\\d{2,5})?(?:[/?#](?:${URL_CHAR}*${URL_CHAR_END})?)?`;
const MENTION_PATTERN = `(?<![a-z0-9_!#$%&*@＠/])[@＠]([a-z][a-z0-9.-]*[a-z0-9])`;
const HASHTAG_PATTERN = `(?<!\\S)#([a-z0-9][a-z0-9-]*)`;
const TOKEN_RE = new RegExp(
  `(${URL_PATTERN})|${MENTION_PATTERN}|${HASHTAG_PATTERN}`,
  'gi'
);

const IMAGE_PATH_RE = /\.(?:avif|bmp|gif|ico|jpe?g|png|svg|tiff?|webp)$/i;
const IMAGE_HOSTS = new Set([
  'steemitimages.com',
  'cdn.steemitimages.com',
  'images.hive.blog',
  'i.imgur.com',
]);

/** Elements whose text must never be linkified. */
const NO_LINKIFY = new Set([
  'a',
  'code',
  'pre',
  'script',
  'style',
  'textarea',
  'iframe',
  'svg',
  'math',
  'title',
  'noscript',
]);
/** Elements whose text is not part of the readable excerpt. */
const NO_TEXT = new Set([
  'script',
  'style',
  'textarea',
  'iframe',
  'svg',
  'math',
  'title',
  'noscript',
  'template',
]);
const BLOCK = new Set([
  'address',
  'article',
  'aside',
  'blockquote',
  'br',
  'center',
  'dd',
  'details',
  'div',
  'dl',
  'dt',
  'figcaption',
  'figure',
  'footer',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'header',
  'hr',
  'img',
  'li',
  'ol',
  'p',
  'pre',
  'section',
  'summary',
  'table',
  'td',
  'th',
  'tr',
  'ul',
]);

const IFRAME_HOSTS = [
  'www.youtube.com',
  'youtube.com',
  'www.youtube-nocookie.com',
  'player.vimeo.com',
  'w.soundcloud.com',
  '3speak.tv',
  'play.3speak.tv',
  'emb.d.tube',
  'open.spotify.com',
  'player.twitch.tv',
  'www.dailymotion.com',
  'player.bilibili.com',
];

const ALIGN_CLASSES = [
  'text-left',
  'text-right',
  'text-center',
  'text-justify',
];
const ALIGN_STYLE_RE =
  /(?:^|;)\s*text-align\s*:\s*(left|right|center|justify)\s*(?:!important\s*)?(?:;|$)/i;

// `style` attributes are never passed through: the DOM pass turns
// `text-align` into one of ALIGN_CLASSES (cheaper and safer than CSS parsing).
const SANITIZE_OPTIONS = {
  allowedTags: [
    'a',
    'abbr',
    'b',
    'blockquote',
    'br',
    'caption',
    'center',
    'code',
    'dd',
    'del',
    'details',
    'div',
    'dl',
    'dt',
    'em',
    'figcaption',
    'figure',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'iframe',
    'img',
    'ins',
    'kbd',
    'li',
    'mark',
    'ol',
    'p',
    'pre',
    'q',
    's',
    'small',
    'span',
    'strike',
    'strong',
    'sub',
    'summary',
    'sup',
    'table',
    'tbody',
    'td',
    'tfoot',
    'th',
    'thead',
    'tr',
    'u',
    'ul',
  ],
  allowedAttributes: {
    a: ['href', 'title', 'rel'],
    img: [
      'src',
      'alt',
      'title',
      'width',
      'height',
      'loading',
      'decoding',
      'referrerpolicy',
    ],
    iframe: [
      'src',
      'width',
      'height',
      'frameborder',
      'allow',
      'allowfullscreen',
      'loading',
      'title',
    ],
    div: ['class'],
    p: ['class'],
    td: ['class', 'colspan', 'rowspan'],
    th: ['class', 'colspan', 'rowspan'],
    ol: ['start', 'type'],
    blockquote: ['cite'],
  },
  allowedClasses: {
    div: [
      'pull-left',
      'pull-right',
      'text-rtl',
      'videoWrapper',
      'phishy',
      ...ALIGN_CLASSES,
    ],
    p: ALIGN_CLASSES,
    td: ALIGN_CLASSES,
    th: ALIGN_CLASSES,
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: { img: ['http', 'https'], iframe: ['https'] },
  allowProtocolRelative: false,
  allowedIframeHostnames: IFRAME_HOSTS,
  allowIframeRelativeUrls: false,
  nonTextTags: [
    'script',
    'style',
    'textarea',
    'option',
    'noscript',
    'title',
    'template',
  ],
};

/**
 * @param {string} url
 * @returns {boolean} whether a bare URL should be displayed as an image.
 */
export function isImageUrl(url) {
  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    return false;
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return false;
  if (IMAGE_PATH_RE.test(parsed.pathname)) return true;
  if (/\/ipfs\/[a-z0-9]{40,}/i.test(parsed.pathname)) return true;
  return (
    IMAGE_HOSTS.has(parsed.hostname.toLowerCase()) && parsed.pathname.length > 1
  );
}

/**
 * Builds the function used to map Steem URLs onto local archive pages.
 *
 * @param {object} options
 * @param {string} options.frontend Steem front-end base URL (e.g. https://steemit.com).
 * @param {Set<string>} [options.accounts] archived account names.
 * @param {Map<string, string>} [options.items] `author/permlink` → local slug.
 * @returns {(url: URL) => string | null} local href (with `ROOT_TOKEN`), or null.
 */
export function createLinkResolver({
  frontend,
  accounts = new Set(),
  items = new Map(),
}) {
  const hosts = new Set([
    'steemit.com',
    'www.steemit.com',
    new URL(frontend).hostname.toLowerCase(),
  ]);
  const itemHref = (author, permlink) => {
    const slug = items.get(`${author}/${permlink}`);
    return slug ? `${ROOT_TOKEN}@${author}/${slug}/` : null;
  };
  return (url) => {
    if (!hosts.has(url.hostname.toLowerCase())) return null;
    let path;
    let hash;
    try {
      path = decodeURIComponent(url.pathname);
      hash = decodeURIComponent(url.hash);
    } catch {
      return null;
    }
    const comment = /^#@([a-z0-9.-]+)\/(.+)$/.exec(hash);
    if (comment && itemHref(comment[1], comment[2]))
      return itemHref(comment[1], comment[2]);
    const match = /^\/(?:[^/@]+\/)?@([a-z0-9.-]+)(?:\/([^/]+))?\/?$/.exec(path);
    if (!match || !accounts.has(match[1])) return null;
    const [, author, rest] = match;
    if (!rest) return `${ROOT_TOKEN}@${author}/`;
    if (rest === 'posts' || rest === 'blog')
      return `${ROOT_TOKEN}@${author}/posts/`;
    if (rest === 'comments') return `${ROOT_TOKEN}@${author}/comments/`;
    return itemHref(author, rest);
  };
}

function prepare(body) {
  const text = String(body ?? '');
  const trimmed = text.trim();
  const wrapped = /^<html>([\s\S]*)<\/html>$/i.exec(trimmed);
  const isHtml = Boolean(wrapped) || /^<p>[\s\S]*<\/p>/i.test(trimmed);
  let source = wrapped ? wrapped[1] : text;
  let previous;
  // Removing a comment can join the text around it into another comment.
  do {
    previous = source;
    source = source.replace(/<!--[\s\S]*?-->/g, '');
  } while (source !== previous);
  source = source.replace(/<!--/g, '&lt;!--');
  return isHtml ? source : markdown.render(source);
}

function replaceNode(node, replacements) {
  const parent = node.parent;
  const index = parent.children.indexOf(node);
  parent.children.splice(index, 1, ...replacements);
  for (const child of replacements) child.parent = parent;
  for (
    let i = Math.max(0, index - 1);
    i < Math.min(parent.children.length, index + replacements.length + 1);
    i++
  ) {
    parent.children[i].prev = parent.children[i - 1] ?? null;
    parent.children[i].next = parent.children[i + 1] ?? null;
  }
}

function link(href, label, external) {
  return new Element(
    'a',
    external ? { href, rel: 'nofollow noopener noreferrer' } : { href },
    [new Text(label)]
  );
}

function image(src) {
  return new Element('img', {
    src,
    alt: '',
    loading: 'lazy',
    decoding: 'async',
    referrerpolicy: 'no-referrer',
  });
}

function linkifyText(node, ctx) {
  const text = node.data;
  TOKEN_RE.lastIndex = 0;
  if (!TOKEN_RE.test(text)) return;
  TOKEN_RE.lastIndex = 0;

  const output = [];
  let last = 0;
  for (const match of text.matchAll(TOKEN_RE)) {
    const [whole, url, mention, hashtag] = match;
    let replacement = null;
    if (url) {
      if (isImageUrl(url)) {
        replacement = image(url);
        ctx.images.push(url);
      } else {
        const parsed = URL.parse(url);
        const local = parsed && ctx.resolveLocal(parsed);
        if (parsed)
          replacement = local
            ? link(local, url, false)
            : link(parsed.href, url, true);
      }
    } else if (mention) {
      const account = mention.toLowerCase();
      if (isValidAccountName(account)) {
        const local = ctx.resolveLocal(new URL(`/@${account}`, ctx.frontend));
        replacement = local
          ? link(local, whole, false)
          : link(`${ctx.frontend}/@${account}`, whole, true);
      }
    } else if (hashtag && !/^\d+$/.test(hashtag)) {
      replacement = link(
        `${ctx.frontend}/trending/${hashtag.toLowerCase()}`,
        whole,
        true
      );
    }
    if (!replacement) continue;
    if (match.index > last)
      output.push(new Text(text.slice(last, match.index)));
    output.push(replacement);
    last = match.index + whole.length;
  }
  if (output.length === 0) return;
  if (last < text.length) output.push(new Text(text.slice(last)));
  replaceNode(node, output);
}

function rewriteHref(href, ctx) {
  const value = href.trim();
  if (value === '' || value.startsWith('#')) return value;
  if (/^mailto:/i.test(value)) return value;
  let url;
  try {
    url = new URL(value, `${ctx.frontend}/`);
  } catch {
    return null;
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return null;
  return ctx.resolveLocal(url) ?? url.href;
}

function transformElement(node, ctx) {
  const name = node.name.toLowerCase();
  if (node.attribs.style !== undefined) {
    const align = ALIGN_STYLE_RE.exec(node.attribs.style);
    delete node.attribs.style;
    if (align) {
      const alignClass = `text-${align[1].toLowerCase()}`;
      node.attribs.class = node.attribs.class
        ? `${node.attribs.class} ${alignClass}`
        : alignClass;
    }
  }
  if (name === 'a' && node.attribs.href !== undefined) {
    const href = rewriteHref(node.attribs.href, ctx);
    if (href === null) {
      delete node.attribs.href;
    } else {
      node.attribs.href = href;
      if (/^https?:/i.test(href))
        node.attribs.rel = 'nofollow noopener noreferrer';
      else delete node.attribs.rel;
    }
  } else if (name === 'img') {
    const src = httpUrl(node.attribs.src);
    if (!src) {
      replaceNode(node, []);
      return false;
    }
    node.attribs.src = src;
    node.attribs.loading = 'lazy';
    node.attribs.decoding = 'async';
    node.attribs.referrerpolicy = 'no-referrer';
    ctx.images.push(src);
  } else if (name === 'iframe') {
    const src = httpUrl(node.attribs.src);
    const url = src && new URL(src);
    if (url && IFRAME_HOSTS.includes(url.hostname.toLowerCase())) {
      url.protocol = 'https:';
      node.attribs.src = url.href;
      node.attribs.loading = 'lazy';
    } else {
      // Embeds from unknown hosts are shown as plain links instead of empty frames.
      replaceNode(
        node,
        src ? [new Element('p', {}, [link(src, src, true)])] : []
      );
      return false;
    }
  }
  return true;
}

function httpUrl(value) {
  try {
    const url = new URL(String(value ?? '').trim());
    return url.protocol === 'http:' || url.protocol === 'https:'
      ? url.href
      : null;
  } catch {
    return null;
  }
}

function walk(parent, ctx, linkify) {
  for (const node of [...parent.children]) {
    if (node.type === 'text') {
      if (linkify) linkifyText(node, ctx);
    } else if (
      node.type === 'tag' ||
      node.type === 'script' ||
      node.type === 'style'
    ) {
      if (!transformElement(node, ctx)) continue;
      walk(node, ctx, linkify && !NO_LINKIFY.has(node.name.toLowerCase()));
    } else if (node.children) {
      walk(node, ctx, linkify);
    }
  }
}

function collectText(parent, state) {
  for (const node of parent.children) {
    if (state.text.length >= state.limit) return;
    if (node.type === 'text') {
      state.text += node.data;
    } else if (
      node.children &&
      !(node.name && NO_TEXT.has(node.name.toLowerCase()))
    ) {
      const block = node.name && BLOCK.has(node.name.toLowerCase());
      if (block) state.text += ' ';
      collectText(node, state);
      if (block) state.text += ' ';
    }
  }
}

/**
 * Renders a post/comment body.
 *
 * @param {string} body raw Steem body (Markdown and/or HTML).
 * @param {object} [options]
 * @param {string} [options.frontend] base URL for @mentions, #tags and relative links.
 * @param {(url: URL) => string | null} [options.resolveLocal] maps URLs to local archive pages.
 * @param {number} [options.textLimit] maximum length of the collected plain text.
 * @returns {{html: string, text: string, images: string[]}} sanitized HTML (may contain
 *   `ROOT_TOKEN`), whitespace-collapsed plain text, and image URLs in order.
 */
export function renderBody(
  body,
  {
    frontend = 'https://steemit.com',
    resolveLocal = () => null,
    textLimit = 1000,
  } = {}
) {
  const ctx = {
    frontend: frontend.replace(/\/+$/, ''),
    resolveLocal,
    images: [],
  };
  const document = parseDocument(prepare(body));
  walk(document, ctx, true);
  const state = { text: '', limit: textLimit * 2 };
  collectText(document, state);
  const html = sanitizeHtml(
    renderDom(document, { encodeEntities: 'utf8' }),
    SANITIZE_OPTIONS
  ).trim();
  const text = state.text.replace(/\s+/g, ' ').trim().slice(0, textLimit);
  return { html, text, images: ctx.images };
}

/**
 * Truncates plain text at a word boundary.
 *
 * @param {string} text
 * @param {number} max
 * @returns {string}
 */
export function excerpt(text, max = 200) {
  if (text.length <= max) return text;
  // A UTF-16 cut can leave half of a character at the end of the snippet.
  const cut = text.slice(0, max).replace(/[\uD800-\uDBFF]$/u, '');
  const space = cut.lastIndexOf(' ');
  return `${(space > max * 0.6 ? cut.slice(0, space) : cut).replace(/[\s.,;:!?-]+$/, '')}…`;
}
