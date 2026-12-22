import { html, raw } from './html.js';
import { formatMessage } from './lang/index.js';
import { documentTitle, keywordTerms, localizedHead } from './assets/app.js';
import { excerpt, withRoot } from '../render.js';

/** Prefix of every localStorage key used by the site (see assets/app.js). */
export const STORAGE_PREFIX = 'steem-posts:';

const DESCRIPTION_LIMIT = 160;

// Runs before first paint: marks JS support and applies a saved theme so the
// page does not flash in the wrong colors. Contains no user data.
const BOOT_SCRIPT = `document.documentElement.classList.add('js');try{var t=localStorage.getItem('${STORAGE_PREFIX}theme');if(t==='light'||t==='dark')document.documentElement.setAttribute('data-theme',t)}catch(e){}`;

/** @param {string} iso */
export const formatDate = (iso) => String(iso).slice(0, 10);
/** @param {string} iso */
export const formatDateTime = (iso) =>
  `${String(iso).slice(0, 10)} ${String(iso).slice(11, 16)} UTC`;

/**
 * @param {unknown} value
 * @returns {string} the URL when it is an absolute http(s) URL, otherwise ''.
 */
export function safeUrl(value) {
  try {
    const url = new URL(String(value ?? ''));
    return url.protocol === 'http:' || url.protocol === 'https:'
      ? url.href
      : '';
  } catch {
    return '';
  }
}

/** Site-root-relative path of an account listing page. */
export function listPath(account, type, page = 1) {
  return page <= 1
    ? `@${account}/${type}/`
    : `@${account}/${type}/page/${page}/`;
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

/** A translated message as plain text (for attributes and titles). */
function msg(ctx, key, args) {
  return formatMessage(ctx.messages[key] ?? key, args, ctx.lang);
}

/**
 * A translated message the client script can re-translate at runtime.
 *
 * @returns {import('./html.js').SafeHtml}
 */
export function t(ctx, key, args) {
  const text = msg(ctx, key, args);
  return args
    ? html`<span data-i18n="${key}" data-i18n-args="${JSON.stringify(args)}">${text}</span>`
    : html`<span data-i18n="${key}">${text}</span>`;
}

/** A number formatted for the page language (re-formatted on language switch). */
function num(ctx, value) {
  const number = Number.isFinite(Number(value)) ? Number(value) : 0;
  return html`<span data-number="${number}">${new Intl.NumberFormat(ctx.lang).format(number)}</span>`;
}

function joinParts(parts) {
  return parts.filter(Boolean).map((part, i) => (i ? html` · ${part}` : part));
}

function controls(ctx) {
  return html`<div class="controls">
<label class="control"><span class="control-icon" aria-hidden="true">🌐</span><span class="sr-only">${t(ctx, 'language')}</span>
<select data-lang-select>
${ctx.languages.map(
  (language) =>
    html`<option value="${language.code}"${language.dir === 'rtl' ? raw(' data-dir="rtl"') : ''}${language.code === ctx.lang ? raw(' selected') : ''}>${language.name}</option>\n`
)}</select></label>
<label class="control"><span class="control-icon" aria-hidden="true">◐</span><span class="sr-only">${t(ctx, 'theme')}</span>
<select data-theme-select>
<option value="auto" data-i18n="themeAuto">${msg(ctx, 'themeAuto')}</option>
<option value="light" data-i18n="themeLight">${msg(ctx, 'themeLight')}</option>
<option value="dark" data-i18n="themeDark">${msg(ctx, 'themeDark')}</option>
</select></label>
</div>`;
}

function versionInfo(ctx) {
  const { version, site } = ctx;
  if (!version) return '';
  let commit = '';
  if (version.shortSha) {
    commit = site.repoUrl
      ? html` (<a href="${site.repoUrl}/commit/${version.sha}" rel="noopener">${version.shortSha}</a>)`
      : html` (${version.shortSha})`;
  }
  return html`<span class="version">${t(ctx, 'version')} ${version.date}${commit}</span>`;
}

function googleScripts(site) {
  return [
    site.googleAnalyticsEnabled &&
      html`<script async src="https://doctorlai.github.io/ga.js"></script>\n`,
    site.adsenseEnabled &&
      html`<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${site.adsenseClient}" crossorigin="anonymous"></script>\n`,
  ];
}

function seoTags(
  ctx,
  description = ctx.site.description,
  keywords = localizedHead(ctx.site.title).keywords
) {
  // Preserve non-breaking thousands separators in localized page numbers.
  const text =
    description?.trim().replace(/[ \t\r\n\f]+/g, ' ') ||
    msg(ctx, 'archivedFrom');
  const summary =
    text.length > DESCRIPTION_LIMIT
      ? excerpt(text, DESCRIPTION_LIMIT - 1)
      : text;
  return html`<meta name="description" content="${summary}">
<meta name="keywords" content="${keywords}">
<meta property="og:description" content="${summary}">`;
}

/**
 * Wraps page content in the common HTML document.
 *
 * @param {object} ctx page context: `{site, root, lang, dir, messages,
 *   languages, assetVersion, builtAt, version, path, feeds, disqus,
 *   docPages, localItemPath}`.
 * @param {{title?: string, description?: string, keywords?: string[],
 *   i18n?: {type: string, account?: string, page?: number, pages?: number, fallback?: boolean},
 *   image?: string, content: unknown, robots?: string, head?: unknown, foot?: unknown}} page
 */
export function layout(
  ctx,
  {
    title,
    description,
    keywords = [],
    i18n,
    image = '',
    content,
    robots = '',
    head = '',
    foot = '',
  }
) {
  const { site } = ctx;
  const data = { ...i18n, keywords: keywordTerms(keywords) };
  const localized = localizedHead(site.title, data, ctx.messages, ctx.lang);
  title ??= localized.title;
  const canonical =
    site.baseUrl && ctx.path !== null ? `${site.baseUrl}/${ctx.path}` : '';
  return html`<!doctype html>
<html lang="${ctx.lang}" dir="${ctx.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${documentTitle(title, site.title)}</title>
${seoTags(ctx, description ?? localized.description, localized.keywords)}
${robots ? html`<meta name="robots" content="${robots}">\n` : ''}<meta name="generator" content="steem-posts">
<meta name="color-scheme" content="light dark">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${site.title}" data-i18n-head="${JSON.stringify(data)}">
<meta property="og:title" content="${title}">
${safeUrl(image) ? html`<meta property="og:image" content="${safeUrl(image)}">\n` : ''}${canonical ? html`<link rel="canonical" href="${canonical}">\n` : ''}<link rel="icon" href="data:,">
<script>${raw(BOOT_SCRIPT)}</script>
<link rel="stylesheet" href="${ctx.root}assets/style.css?v=${ctx.assetVersion}">
<script type="module" src="${ctx.root}assets/app.js?v=${ctx.assetVersion}"></script>
${googleScripts(site)}${head}</head>
<body>
<header class="site-header"><div class="container header-inner">
<a class="brand" href="${ctx.root}">${site.title}</a>
${controls(ctx)}
</div></header>
<main class="container">
${content}
</main>
<footer class="site-footer"><div class="container">
<p>${joinParts([
    t(ctx, 'archivedFrom'),
    t(ctx, 'built', { date: ctx.builtAt }),
    versionInfo(ctx),
    site.repoUrl
      ? html`<a href="${site.repoUrl}" rel="noopener">${t(ctx, 'sourceCode')}</a>`
      : '',
    ...ctx.docPages.map(
      ({ type, path }) => html`<a href="${ctx.root}${path}">${t(ctx, type)}</a>`
    ),
  ])}</p>
</div></footer>
${foot}</body>
</html>
`;
}

/** Avatar image for an account (profile image, or the Steemit avatar service). */
export function avatarUrl(account) {
  return (
    safeUrl(account.profile?.profile_image) ||
    `https://steemitimages.com/u/${account.name}/avatar/small`
  );
}

function feedLink(ctx, account) {
  return ctx.feeds
    ? html`<link rel="alternate" type="application/atom+xml" title="@${account.name}" href="${ctx.root}@${account.name}/feed.xml">\n`
    : '';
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
  const host = new URL(ctx.site.frontend).hostname;
  return html`<section class="account">
<img class="avatar" src="${avatarUrl(account)}" alt="" width="64" height="64" loading="lazy" referrerpolicy="no-referrer">
<div class="account-info">
<h1 dir="auto">${profile.name || account.name} <span class="handle"><bdi>@${account.name}</bdi></span></h1>
${profile.about ? html`<p class="about" dir="auto">${profile.about}</p>` : ''}
<p class="meta">${joinParts([
    profile.location ? html`<span>${profile.location}</span>` : '',
    website
      ? html`<a href="${website}" rel="nofollow noopener noreferrer">${website.replace(/^https?:\/\//, '').replace(/\/$/, '')}</a>`
      : '',
    account.created
      ? t(ctx, 'joined', { date: account.created.slice(0, 7) })
      : '',
    html`<a href="${ctx.site.frontend}/@${account.name}" rel="noopener">${t(ctx, 'onSite', { account: `@${account.name}`, site: host })}</a>`,
    ctx.feeds
      ? html`<a href="${ctx.root}@${account.name}/feed.xml" type="application/atom+xml">${t(ctx, 'feed')}</a>`
      : '',
  ])}</p>
</div>
</section>
<nav class="tabs">
${['posts', 'comments'].map(
  (type) =>
    html`<a href="${ctx.root}${listPath(account.name, type)}"${type === activeType ? raw(' class="active" aria-current="page"') : ''}>${t(ctx, type)} <span class="count">${num(ctx, account.counts[type] ?? 0)}</span></a>\n`
)}</nav>`;
}

function stats(ctx, meta, extra = '') {
  const parts = [
    html`<span title="${msg(ctx, 'replies')}" data-i18n-attr="title:replies">💬 ${num(ctx, meta.children ?? 0)}</span>`,
    html`<span title="${msg(ctx, 'votes')}" data-i18n-attr="title:votes">▲ ${num(ctx, meta.votes ?? 0)}</span>`,
  ];
  if (meta.payout) {
    parts.push(
      html`<span title="${msg(ctx, 'payout')}" data-i18n-attr="title:payout">$${Number(meta.payout).toFixed(2)}</span>`
    );
  }
  parts.push(extra);
  return html`<p class="stats">${joinParts(parts)}</p>`;
}

/** Disqus thread identifier of an item; stable even if the site moves. */
function disqusIdentifier(meta) {
  return `@${meta.author}/${meta.permlink}`;
}

/**
 * Link to an item's comment thread. Disqus' count.js replaces its content
 * with the number of comments (so the label must not be re-translated later).
 */
function disqusCountLink(ctx, href, meta) {
  if (!ctx.disqus) return '';
  return html`<a class="disqus-count" href="${href}#disqus_thread" data-disqus-identifier="${disqusIdentifier(meta)}"><span data-i18n="discussion">${msg(ctx, 'discussion')}</span></a>`;
}

/** Comment thread at the end of a post or comment page. */
function disqusThread(ctx, meta, title) {
  if (!ctx.disqus) return '';
  return html`
<section class="discussion" aria-labelledby="discussion-title">
<h2 id="discussion-title">${t(ctx, 'discussion')}</h2>
<div id="disqus_thread" data-disqus="${ctx.disqus}" data-disqus-url="${ctx.site.baseUrl}/${ctx.path}" data-disqus-identifier="${disqusIdentifier(meta)}" data-disqus-title="${title}"></div>
<noscript><p>${msg(ctx, 'disqusNoscript')}</p></noscript>
</section>`;
}

/** Absolute front-end URL for a chain path such as `/blog/@a/p`. */
function frontendUrl(ctx, chainPath) {
  const value = String(chainPath);
  return `${ctx.site.frontend}${value.startsWith('/') ? '' : '/'}${value}`;
}

/**
 * Link to content by `author/permlink`: local archive page when archived,
 * otherwise the Steem front-end.
 */
function contentHref(ctx, author, permlink, fallbackPath) {
  const local = ctx.localItemPath(author, permlink);
  if (local) return { href: `${ctx.root}${local}`, external: false };
  return {
    href: frontendUrl(ctx, fallbackPath ?? `/@${author}/${permlink}`),
    external: true,
  };
}

function anchor({ href, external }, label) {
  return external
    ? html`<a href="${href}" rel="nofollow noopener">${label}</a>`
    : html`<a href="${href}">${label}</a>`;
}

function rootLink(ctx, meta) {
  if (!meta.root_author || !meta.root_permlink) return '';
  const target = contentHref(
    ctx,
    meta.root_author,
    meta.root_permlink,
    meta.url ? meta.url.split('#')[0] : undefined
  );
  return anchor(
    target,
    meta.root_title ||
      html`<bdi>@${meta.root_author}/${meta.root_permlink}</bdi>`
  );
}

function parentLink(ctx, meta) {
  return anchor(
    contentHref(ctx, meta.parent_author, meta.parent_permlink),
    html`<bdi>@${meta.parent_author}</bdi>`
  );
}

function replyContext(ctx, meta) {
  return html`${t(ctx, 'replyTo')} ${parentLink(ctx, meta)}${
    meta.root_permlink ? html` · ${t(ctx, 'post')} ${rootLink(ctx, meta)}` : ''
  }`;
}

/** Summary card for the posts listing. */
export function postCard(ctx, item) {
  const href = `${ctx.root}${itemPath(item.meta.author, item.slug)}`;
  const thumb = safeUrl(item.image);
  return html`<article class="card post-card">
${thumb ? html`<a class="thumb" href="${href}" tabindex="-1" aria-hidden="true"><img src="${thumb}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer"></a>\n` : ''}<div class="card-body">
<h2 dir="auto"><a href="${href}">${item.meta.title || item.meta.permlink}</a></h2>
<p class="meta"><time datetime="${item.meta.created}">${formatDate(item.meta.created)}</time>${item.meta.category ? html` · <bdi>#${item.meta.category}</bdi>` : ''}</p>
${item.excerpt ? html`<p class="excerpt" dir="auto">${item.excerpt}</p>\n` : ''}${stats(ctx, item.meta, disqusCountLink(ctx, href, item.meta))}
</div>
</article>`;
}

/** Full comment card for the comments listing. */
export function commentCard(ctx, item) {
  const { meta } = item;
  const href = `${ctx.root}${itemPath(meta.author, item.slug)}`;
  return html`<article class="card comment-card">
<p class="meta"><a href="${href}"><time datetime="${meta.created}">${formatDateTime(meta.created)}</time></a> · ${replyContext(ctx, meta)}</p>
<div class="markdown-body" dir="auto">${raw(withRoot(item.html, ctx.root))}</div>
${stats(ctx, meta, disqusCountLink(ctx, href, meta))}
</article>`;
}

/**
 * Pager for listing pages (newest first, so "Newer" is the previous page).
 *
 * @param {object} ctx
 * @param {{account: string, type: string, page: number, pages: number}} info
 */
export function pagination(ctx, { account, type, page, pages }) {
  const href = (n) => `${ctx.root}${listPath(account, type, n)}`;
  const newer = html`‹ ${t(ctx, 'newer')}`;
  const older = html`${t(ctx, 'older')} ›`;
  const links =
    pages > 1
      ? html`<nav class="pagination" aria-label="${msg(ctx, 'pagination')}" data-i18n-attr="aria-label:pagination">
${page > 1 ? html`<a class="prev" rel="prev" href="${href(page - 1)}">${newer}</a>` : html`<span class="prev disabled">${newer}</span>`}
${pageNumbers(page, pages).map((n) =>
  n === null
    ? html`<span class="gap">…</span>`
    : n === page
      ? html`<span class="current" aria-current="page">${n}</span>`
      : html`<a href="${href(n)}">${n}</a>`
)}
${page < pages ? html`<a class="next" rel="next" href="${href(page + 1)}">${older}</a>` : html`<span class="next disabled">${older}</span>`}
</nav>`
      : '';
  return html`${links}
<p class="page-info">${t(ctx, 'pageOf', { page, pages })}</p>`;
}

function searchBox(ctx, account) {
  const placeholder = msg(ctx, 'searchPlaceholder');
  return html`<div class="search" data-search="${ctx.root}@${account.name}/search.json" data-item-base="${ctx.root}@${account.name}/">
<input type="search" class="search-input" placeholder="${placeholder}" aria-label="${placeholder}" data-i18n-attr="placeholder:searchPlaceholder;aria-label:searchPlaceholder" autocomplete="off" spellcheck="false">
<div class="search-results" hidden data-search-results data-msg-results="${ctx.messages.searchResults}" data-msg-none="${ctx.messages.searchNone}" data-i18n-attr="data-msg-results:searchResults;data-msg-none:searchNone"></div>
</div>`;
}

/** A page of the posts or comments listing. */
export function listingPage(ctx, { account, type, items, page, pages, total }) {
  const cards = items.length
    ? items.map((item) =>
        type === 'posts' ? postCard(ctx, item) : commentCard(ctx, item)
      )
    : html`<p class="empty">${t(ctx, type === 'posts' ? 'noPosts' : 'noComments')}</p>`;
  return layout(ctx, {
    i18n: { type, account: account.name, page, pages },
    keywords: items.map((item) => item.meta.category),
    image: avatarUrl(account),
    head: feedLink(ctx, account),
    content: html`${accountHeader(ctx, account, type)}
${type === 'posts' && total > 0 ? searchBox(ctx, account) : ''}
<section class="listing ${type}" data-listing>
${cards}
${pagination(ctx, { account: account.name, type, page, pages })}
</section>`,
    // Fills in the comment counts of the cards' discussion links.
    foot:
      ctx.disqus && items.length
        ? html`<script id="dsq-count-scr" src="https://${ctx.disqus}.disqus.com/count.js" async></script>\n`
        : '',
  });
}

/** The page of a single post or comment. */
export function itemPage(
  ctx,
  { account, item, type, newer, older, sourcePath }
) {
  const { meta } = item;
  const isPost = type === 'posts';
  const title = isPost
    ? meta.title || meta.permlink
    : `Re: ${meta.root_title || meta.parent_permlink || meta.permlink}`;
  const external = frontendUrl(
    ctx,
    meta.url || `/@${meta.author}/${meta.permlink}`
  );
  const edited = meta.updated && meta.updated !== meta.created;
  const host = new URL(ctx.site.frontend).hostname;
  const neighbor = (other, rel, label) =>
    other
      ? html`<a class="${rel}" rel="${rel}" href="${ctx.root}${itemPath(other.meta.author, other.slug)}">${label}<span class="nav-title" dir="auto">${
          isPost
            ? other.meta.title || other.meta.permlink
            : formatDateTime(other.meta.created)
        }</span></a>`
      : html`<span class="${rel}"></span>`;

  return layout(ctx, {
    title,
    description: item.excerpt || `${title} · @${meta.author}`,
    i18n: { type, account: meta.author },
    keywords: [meta.category, ...(meta.tags ?? [])],
    image: item.image,
    head: isPost ? feedLink(ctx, account) : '',
    content: html`<nav class="breadcrumbs"><a href="${ctx.root}">${t(ctx, 'home')}</a> › <a href="${ctx.root}@${account.name}/"><bdi>@${account.name}</bdi></a> › <a href="${ctx.root}${listPath(account.name, type)}">${t(ctx, type)}</a></nav>
<article class="item ${isPost ? 'post' : 'comment'}">
<header>
<h1 dir="auto">${title}</h1>
<p class="meta">${joinParts([
      html`${t(ctx, 'author')} <a href="${ctx.root}@${account.name}/"><bdi>@${meta.author}</bdi></a>`,
      html`<time datetime="${meta.created}">${formatDateTime(meta.created)}</time>`,
      edited
        ? html`${t(ctx, 'edited')} <time datetime="${meta.updated}">${formatDateTime(meta.updated)}</time>`
        : '',
      meta.category ? html`<bdi>#${meta.category}</bdi>` : '',
    ])}</p>
${isPost ? '' : html`<p class="context">${replyContext(ctx, meta)}</p>\n`}</header>
<div class="markdown-body" dir="auto">${raw(withRoot(item.html, ctx.root))}</div>
<footer>
${meta.tags?.length ? html`<p class="tags">${meta.tags.map((tag) => html`<a href="${ctx.site.frontend}/trending/${encodeURIComponent(tag)}" rel="nofollow noopener"><bdi>#${tag}</bdi></a> `)}</p>\n` : ''}${stats(ctx, meta)}
<p class="links">${joinParts([
      html`<a href="${external}" rel="noopener">${t(ctx, 'viewOn', { site: host })}</a>`,
      ctx.site.repoUrl && sourcePath
        ? html`<a href="${ctx.site.repoUrl}/blob/${ctx.site.branch}/${sourcePath}" rel="noopener">${t(ctx, 'markdownSource')}</a>`
        : '',
      meta.app ? html`${t(ctx, 'app')} ${meta.app}` : '',
    ])}</p>
</footer>
</article>
<nav class="item-nav">
${neighbor(newer, 'prev', html`‹ ${t(ctx, 'newer')}`)}
${neighbor(older, 'next', html`${t(ctx, 'older')} ›`)}
</nav>${disqusThread(ctx, meta, title)}`,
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
<h2 dir="auto"><a href="${ctx.root}${listPath(account.name, 'posts')}">${account.profile?.name || account.name}</a> <span class="handle"><bdi>@${account.name}</bdi></span></h2>
<p class="meta">${joinParts([
    html`<a href="${ctx.root}${listPath(account.name, 'posts')}">${t(ctx, 'posts')} <span class="count">${num(ctx, account.counts.posts)}</span></a>`,
    html`<a href="${ctx.root}${listPath(account.name, 'comments')}">${t(ctx, 'comments')} <span class="count">${num(ctx, account.counts.comments)}</span></a>`,
    account.latest
      ? t(ctx, 'lastActive', { date: formatDate(account.latest) })
      : '',
  ])}</p>
</div>
</li>
`
)}</ul>`
    : html`<p class="empty">${t(ctx, 'nothingSynced')}</p>`;
  return layout(ctx, {
    title: ctx.site.title,
    i18n: { type: 'home', fallback: !ctx.site.description?.trim() },
    keywords: accounts.map((account) => account.name),
    content: html`<section class="intro">
<h1>${ctx.site.title}</h1>
${ctx.site.description ? html`<p>${ctx.site.description}</p>` : ''}
</section>
${list}`,
  });
}

/**
 * A repository document such as the README. Its text is always English.
 *
 * @param {object} ctx
 * @param {{type: string, description: string, keywords: string[]}} page entry of `DOC_PAGES`.
 * @param {string} body trusted HTML from `renderDoc`.
 */
export function docPage(ctx, { type, description, keywords }, body) {
  return layout(ctx, {
    i18n: { type },
    description,
    keywords,
    content: html`<article class="markdown-body" lang="en" dir="ltr">
${raw(body)}</article>`,
  });
}

/** Redirect page (used for `/@account/` and `/@account/<type>/page/1/`). */
export function redirectPage(ctx, target) {
  return html`<!doctype html>
<html lang="${ctx.lang}">
<head>
<meta charset="utf-8">
<title>Redirecting…</title>
${seoTags(ctx)}
<meta http-equiv="refresh" content="0; url=${target}">
<meta name="robots" content="noindex">
<link rel="canonical" href="${target}">
${googleScripts(ctx.site)}</head>
<body><p><a href="${target}">${target}</a></p></body>
</html>
`;
}

/** 404 page; served by GitHub Pages for any missing path, so links use `ctx.root` as an absolute base. */
export function notFoundPage(ctx) {
  return layout(ctx, {
    i18n: { type: 'notFound' },
    robots: 'noindex',
    content: html`<section class="intro">
<h1>${t(ctx, 'notFound')}</h1>
<p>${t(ctx, 'notFoundText')} <a href="${ctx.root}">${t(ctx, 'backHome')}</a></p>
</section>`,
  });
}
