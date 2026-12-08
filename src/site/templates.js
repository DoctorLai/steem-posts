import { html, raw } from './html.js';
import { withRoot } from '../render.js';

const NUMBER = new Intl.NumberFormat('en-US');
const TYPE_LABELS = { posts: 'Posts', comments: 'Comments' };

/** @param {string} iso */
export const formatDate = (iso) => String(iso).slice(0, 10);
/** @param {string} iso */
export const formatDateTime = (iso) => `${String(iso).slice(0, 10)} ${String(iso).slice(11, 16)} UTC`;
/** @param {number} value */
export const formatNumber = (value) => NUMBER.format(value);

/**
 * @param {unknown} value
 * @returns {string} the URL when it is an absolute http(s) URL, otherwise ''.
 */
export function safeUrl(value) {
  try {
    const url = new URL(String(value ?? ''));
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.href : '';
  } catch {
    return '';
  }
}

/** Site-root-relative path of an account listing page. */
export function listPath(account, type, page = 1) {
  return page <= 1 ? `@${account}/${type}/` : `@${account}/${type}/page/${page}/`;
}

/** Site-root-relative path of a post or comment page. */
export function itemPath(account, slug) {
  return `@${account}/${slug}/`;
}

/**
 * Page numbers to show in a pager: first, last and a window around the
 * current page; `null` marks a gap.
 *
 * @param {number} current
 * @param {number} total
 * @param {number} [radius]
 * @returns {Array<number | null>}
 */
export function pageNumbers(current, total, radius = 2) {
  const pages = new Set([1, total]);
  for (let page = current - radius; page <= current + radius; page++) {
    if (page >= 1 && page <= total) pages.add(page);
  }
  const result = [];
  let previous = 0;
  for (const page of [...pages].sort((a, b) => a - b)) {
    if (page - previous === 2) result.push(previous + 1);
    else if (page - previous > 2) result.push(null);
    result.push(page);
    previous = page;
  }
  return result;
}

/**
 * Wraps page content in the common HTML document.
 *
 * @param {object} ctx page context: `{site, root, assetVersion, builtAt, path}`.
 * @param {{title: string, description?: string, image?: string, content: unknown, robots?: string}} page
 */
export function layout(ctx, { title, description = '', image = '', content, robots = '' }) {
  const { site } = ctx;
  const fullTitle = title === site.title ? title : `${title} · ${site.title}`;
  const canonical = site.baseUrl && ctx.path !== null ? `${site.baseUrl}/${ctx.path}` : '';
  return html`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${fullTitle}</title>
${description ? html`<meta name="description" content="${description}">\n` : ''}${robots ? html`<meta name="robots" content="${robots}">\n` : ''}<meta name="generator" content="steem-posts">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${site.title}">
<meta property="og:title" content="${title}">
${description ? html`<meta property="og:description" content="${description}">\n` : ''}${safeUrl(image) ? html`<meta property="og:image" content="${safeUrl(image)}">\n` : ''}${canonical ? html`<link rel="canonical" href="${canonical}">\n` : ''}<link rel="icon" href="data:,">
<link rel="stylesheet" href="${ctx.root}assets/style.css?v=${ctx.assetVersion}">
</head>
<body>
<header class="site-header"><div class="container"><a class="brand" href="${ctx.root}">${site.title}</a></div></header>
<main class="container">
${content}
</main>
<footer class="site-footer"><div class="container">
<p>Archived from the <a href="https://steem.com/" rel="noopener">Steem</a> blockchain · built ${ctx.builtAt}${
    site.repoUrl ? html` · <a href="${site.repoUrl}" rel="noopener">source</a>` : ''
  }</p>
</div></footer>
</body>
</html>
`;
}

/** Avatar image for an account (profile image, or the Steemit avatar service). */
export function avatarUrl(account) {
  return safeUrl(account.profile?.profile_image) || `https://steemitimages.com/u/${account.name}/avatar/small`;
}

/**
 * Account banner with profile details and Posts/Comments tabs.
 *
 * @param {object} ctx
 * @param {{name: string, profile: object, created?: string, counts: Record<string, number>}} account
 * @param {'posts' | 'comments' | null} activeType
 */
export function accountHeader(ctx, account, activeType) {
  const { profile = {} } = account;
  const website = safeUrl(profile.website);
  return html`<section class="account">
<img class="avatar" src="${avatarUrl(account)}" alt="" width="64" height="64" loading="lazy" referrerpolicy="no-referrer">
<div class="account-info">
<h1>${profile.name || account.name} <span class="handle">@${account.name}</span></h1>
${profile.about ? html`<p class="about">${profile.about}</p>` : ''}
<p class="meta">${[
    profile.location ? html`<span>${profile.location}</span>` : '',
    website ? html`<a href="${website}" rel="nofollow noopener noreferrer">${website.replace(/^https?:\/\//, '').replace(/\/$/, '')}</a>` : '',
    account.created ? html`<span>joined ${account.created.slice(0, 7)}</span>` : '',
    html`<a href="${ctx.site.frontend}/@${account.name}" rel="noopener">@${account.name} on ${new URL(ctx.site.frontend).hostname}</a>`,
  ]
    .filter(Boolean)
    .map((part, i) => (i ? html` · ${part}` : part))}</p>
</div>
</section>
<nav class="tabs" aria-label="Content type">
${['posts', 'comments'].map(
  (type) =>
    html`<a href="${ctx.root}${listPath(account.name, type)}"${type === activeType ? raw(' class="active" aria-current="page"') : ''}>${TYPE_LABELS[type]} <span class="count">${formatNumber(account.counts[type] ?? 0)}</span></a>\n`,
)}</nav>`;
}

function stats(meta) {
  const parts = [];
  parts.push(html`<span title="Replies">💬 ${formatNumber(meta.children ?? 0)}</span>`);
  parts.push(html`<span title="Votes">▲ ${formatNumber(meta.votes ?? 0)}</span>`);
  if (meta.payout) parts.push(html`<span title="Payout (SBD)">$${Number(meta.payout).toFixed(2)}</span>`);
  return html`<p class="stats">${parts.map((part, i) => (i ? html` · ${part}` : part))}</p>`;
}

/**
 * Link to content by `author/permlink`: local archive page when archived,
 * otherwise the Steem front-end.
 */
function contentHref(ctx, author, permlink, fallbackPath) {
  const local = ctx.localItemPath(author, permlink);
  if (local) return { href: `${ctx.root}${local}`, external: false };
  return { href: frontendUrl(ctx, fallbackPath ?? `/@${author}/${permlink}`), external: true };
}

/** Absolute front-end URL for a chain path such as `/blog/@a/p`. */
function frontendUrl(ctx, chainPath) {
  const value = String(chainPath);
  return `${ctx.site.frontend}${value.startsWith('/') ? '' : '/'}${value}`;
}

function anchor({ href, external }, label) {
  return external ? html`<a href="${href}" rel="nofollow noopener">${label}</a>` : html`<a href="${href}">${label}</a>`;
}

function rootLink(ctx, meta) {
  if (!meta.root_author || !meta.root_permlink) return '';
  const target = contentHref(ctx, meta.root_author, meta.root_permlink, meta.url ? meta.url.split('#')[0] : undefined);
  return anchor(target, meta.root_title || `@${meta.root_author}/${meta.root_permlink}`);
}

function parentLink(ctx, meta) {
  return anchor(contentHref(ctx, meta.parent_author, meta.parent_permlink), `@${meta.parent_author}`);
}

/** Summary card for the posts listing. */
export function postCard(ctx, item) {
  const href = `${ctx.root}${itemPath(item.meta.author, item.slug)}`;
  const thumb = safeUrl(item.image);
  return html`<article class="card post-card">
${thumb ? html`<a class="thumb" href="${href}" tabindex="-1" aria-hidden="true"><img src="${thumb}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer"></a>\n` : ''}<div class="card-body">
<h2><a href="${href}">${item.meta.title || item.meta.permlink}</a></h2>
<p class="meta"><time datetime="${item.meta.created}">${formatDate(item.meta.created)}</time>${item.meta.category ? html` · #${item.meta.category}` : ''}</p>
${item.excerpt ? html`<p class="excerpt">${item.excerpt}</p>\n` : ''}${stats(item.meta)}
</div>
</article>`;
}

/** Full comment card for the comments listing. */
export function commentCard(ctx, item) {
  const { meta } = item;
  const href = `${ctx.root}${itemPath(meta.author, item.slug)}`;
  return html`<article class="card comment-card">
<p class="meta"><a href="${href}"><time datetime="${meta.created}">${formatDateTime(meta.created)}</time></a> · replied to ${parentLink(ctx, meta)}${
    meta.root_title || meta.root_permlink ? html` in ${rootLink(ctx, meta)}` : ''
  }</p>
<div class="markdown-body">${raw(withRoot(item.html, ctx.root))}</div>
${stats(meta)}
</article>`;
}

/**
 * Pager for listing pages (newest first, so "Newer" is the previous page).
 *
 * @param {object} ctx
 * @param {{account: string, type: string, page: number, pages: number, total: number}} info
 */
export function pagination(ctx, { account, type, page, pages, total }) {
  const href = (n) => `${ctx.root}${listPath(account, type, n)}`;
  const label = type === 'posts' ? 'posts' : 'comments';
  const links =
    pages > 1
      ? html`<nav class="pagination" aria-label="Pagination">
${page > 1 ? html`<a class="prev" rel="prev" href="${href(page - 1)}">‹ Newer</a>` : html`<span class="prev disabled">‹ Newer</span>`}
${pageNumbers(page, pages).map((n) =>
  n === null
    ? html`<span class="gap">…</span>`
    : n === page
      ? html`<span class="current" aria-current="page">${n}</span>`
      : html`<a href="${href(n)}">${n}</a>`,
)}
${page < pages ? html`<a class="next" rel="next" href="${href(page + 1)}">Older ›</a>` : html`<span class="next disabled">Older ›</span>`}
</nav>`
      : '';
  return html`${links}
<p class="page-info">Page ${formatNumber(page)} of ${formatNumber(pages)} · ${formatNumber(total)} ${label}</p>`;
}

/** A page of the posts or comments listing. */
export function listingPage(ctx, { account, type, items, page, pages, total }) {
  const cards = items.length
    ? items.map((item) => (type === 'posts' ? postCard(ctx, item) : commentCard(ctx, item)))
    : html`<p class="empty">No ${type} archived yet.</p>`;
  const title = `${TYPE_LABELS[type]} by @${account.name}${page > 1 ? ` (page ${page})` : ''}`;
  return layout(ctx, {
    title,
    description: `${TYPE_LABELS[type]} by @${account.name} archived from the Steem blockchain.`,
    image: avatarUrl(account),
    content: html`${accountHeader(ctx, account, type)}
<section class="listing ${type}">
${cards}
</section>
${pagination(ctx, { account: account.name, type, page, pages, total })}`,
  });
}

/** The page of a single post or comment. */
export function itemPage(ctx, { account, item, type, newer, older, sourcePath }) {
  const { meta } = item;
  const isPost = type === 'posts';
  const title = isPost ? meta.title || meta.permlink : `Re: ${meta.root_title || meta.parent_permlink}`;
  const external = frontendUrl(ctx, meta.url || `/@${meta.author}/${meta.permlink}`);
  const edited = meta.updated && meta.updated !== meta.created;
  const neighbor = (other, rel, text) =>
    other
      ? html`<a class="${rel}" rel="${rel}" href="${ctx.root}${itemPath(other.meta.author, other.slug)}">${text}<span>${
          isPost ? other.meta.title || other.meta.permlink : formatDateTime(other.meta.created)
        }</span></a>`
      : html`<span class="${rel}"></span>`;

  return layout(ctx, {
    title,
    description: item.excerpt,
    image: item.image,
    content: html`<nav class="breadcrumbs"><a href="${ctx.root}">Home</a> › <a href="${ctx.root}@${account.name}/">@${account.name}</a> › <a href="${ctx.root}${listPath(account.name, type)}">${TYPE_LABELS[type]}</a></nav>
<article class="item ${isPost ? 'post' : 'comment'}">
<header>
<h1>${title}</h1>
<p class="meta">by <a href="${ctx.root}@${account.name}/">@${meta.author}</a> · <time datetime="${meta.created}">${formatDateTime(meta.created)}</time>${
      edited ? html` · edited <time datetime="${meta.updated}">${formatDateTime(meta.updated)}</time>` : ''
    }${meta.category ? html` · #${meta.category}` : ''}</p>
${
  isPost
    ? ''
    : html`<p class="context">In reply to ${parentLink(ctx, meta)}${meta.root_permlink ? html` · on ${rootLink(ctx, meta)}` : ''}</p>\n`
}</header>
<div class="markdown-body">${raw(withRoot(item.html, ctx.root))}</div>
<footer>
${meta.tags?.length ? html`<p class="tags">${meta.tags.map((tag) => html`<a href="${ctx.site.frontend}/trending/${encodeURIComponent(tag)}" rel="nofollow noopener">#${tag}</a> `)}</p>\n` : ''}${stats(meta)}
<p class="links"><a href="${external}" rel="noopener">View on ${new URL(ctx.site.frontend).hostname}</a>${
      ctx.site.repoUrl && sourcePath
        ? html` · <a href="${ctx.site.repoUrl}/blob/${ctx.site.branch}/${sourcePath}" rel="noopener">Markdown source</a>`
        : ''
    }${meta.app ? html` · posted with ${meta.app}` : ''}</p>
</footer>
</article>
<nav class="item-nav" aria-label="More ${type}">
${neighbor(newer, 'prev', '‹ Newer ')}
${neighbor(older, 'next', 'Older › ')}
</nav>`,
  });
}

/** Landing page listing all archived accounts. */
export function homePage(ctx, accounts) {
  const list = accounts.length
    ? html`<ul class="account-list">
${accounts.map(
  (account) => html`<li class="card account-card">
<img class="avatar" src="${avatarUrl(account)}" alt="" width="48" height="48" loading="lazy" referrerpolicy="no-referrer">
<div>
<h2><a href="${ctx.root}${listPath(account.name, 'posts')}">${account.profile?.name || account.name}</a> <span class="handle">@${account.name}</span></h2>
<p class="meta"><a href="${ctx.root}${listPath(account.name, 'posts')}">${formatNumber(account.counts.posts)} posts</a> · <a href="${ctx.root}${listPath(account.name, 'comments')}">${formatNumber(account.counts.comments)} comments</a>${
    account.latest ? html` · last active ${formatDate(account.latest)}` : ''
  }</p>
</div>
</li>
`,
)}</ul>`
    : html`<p class="empty">Nothing has been synced yet. Add accounts to <code>config.json</code> and run <code>npm run sync</code>.</p>`;
  return layout(ctx, {
    title: ctx.site.title,
    description: ctx.site.description,
    content: html`<section class="intro">
<h1>${ctx.site.title}</h1>
${ctx.site.description ? html`<p>${ctx.site.description}</p>` : ''}
</section>
${list}`,
  });
}

/** Redirect page (used for `/@account/` and `/@account/<type>/page/1/`). */
export function redirectPage(ctx, target) {
  return html`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Redirecting…</title>
<meta http-equiv="refresh" content="0; url=${target}">
<meta name="robots" content="noindex">
<link rel="canonical" href="${target}">
</head>
<body><p><a href="${target}">Continue</a></p></body>
</html>
`;
}

/** 404 page; served by GitHub Pages for any missing path, so links use `ctx.root` as an absolute base. */
export function notFoundPage(ctx) {
  return layout(ctx, {
    title: 'Page not found',
    robots: 'noindex',
    content: html`<section class="intro">
<h1>Page not found</h1>
<p>The page you are looking for is not in this archive. <a href="${ctx.root}">Back to the archive</a>.</p>
</section>`,
  });
}
