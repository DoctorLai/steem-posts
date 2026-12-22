/**
 * Client-side enhancements for the generated archive. Every page works without
 * JavaScript; this module adds:
 *   - a language switcher (25 languages, browser-language detection, RTL),
 *   - a light / dark / auto theme switcher,
 *   - instant search over an account's posts (with `?q=` deep links),
 *   - the Disqus comment thread, loaded when it scrolls into view.
 * Preferences are stored in localStorage under keys prefixed with
 * `steem-posts:` so they never collide with other apps on the same origin.
 */

export const APP_NAME = 'steem-posts';
export const STORAGE_PREFIX = `${APP_NAME}:`;
export const THEMES = Object.freeze(['auto', 'light', 'dark']);
const MAX_RESULTS = 100;
const SEARCH_DELAY_MS = 120;
const KEYWORD_LIMIT = 12;

/** @param {string} name */
export function storageKey(name) {
  return `${STORAGE_PREFIX}${name}`;
}

/**
 * @param {Storage | null | undefined} storage
 * @param {string} name setting name without prefix, e.g. `lang`.
 * @returns {string | null}
 */
export function readSetting(storage, name) {
  try {
    return storage ? storage.getItem(storageKey(name)) : null;
  } catch {
    return null;
  }
}

/**
 * @param {Storage | null | undefined} storage
 * @param {string} name
 * @param {string} value
 */
export function writeSetting(storage, name, value) {
  try {
    storage?.setItem(storageKey(name), value);
  } catch {
    // Storage can be unavailable (private browsing, disabled cookies).
  }
}

/**
 * Maps a locale such as `en-US`, `zh-Hant-HK` or `pt-BR` to a supported code
 * (same rules as `src/site/lang/index.js`).
 *
 * @param {string | null | undefined} preferred
 * @param {string[]} supported
 * @returns {string | null}
 */
export function resolveLanguage(preferred, supported) {
  if (!preferred) return null;
  const lower = String(preferred).trim().toLowerCase().replaceAll('_', '-');
  const exact = supported.find((code) => code.toLowerCase() === lower);
  if (exact) return exact;
  if (lower === 'zh' || lower.startsWith('zh-')) {
    const code = /^zh-(?:tw|hk|mo|hant)\b/.test(lower) ? 'zh-TW' : 'zh-CN';
    return supported.includes(code) ? code : null;
  }
  const base = lower.split('-')[0];
  return supported.find((code) => code.toLowerCase() === base) ?? null;
}

/**
 * Chooses the language to show: the saved choice, then the browser languages,
 * then the language the page was rendered in.
 *
 * @param {{stored?: string | null, preferred?: readonly string[], supported: string[], fallback: string}} options
 * @returns {string}
 */
export function pickLanguage({ stored, preferred = [], supported, fallback }) {
  for (const candidate of [stored, ...preferred]) {
    const code = resolveLanguage(candidate, supported);
    if (code) return code;
  }
  return fallback;
}

/** Languages written right to left (same as `dir` in src/site/lang/index.js). */
export const RTL_LANGUAGES = Object.freeze(['ar', 'fa', 'he']);

/**
 * Fills `{placeholders}`; numbers are formatted for `locale`. In right-to-left
 * languages values are wrapped in Unicode isolates to keep their own order.
 *
 * @param {string} template
 * @param {Record<string, string | number>} [args]
 * @param {string} [locale]
 * @returns {string}
 */
export function formatMessage(template, args = {}, locale = 'en') {
  const rtl = RTL_LANGUAGES.includes(String(locale).split('-')[0]);
  return String(template).replace(/\{(\w+)\}/g, (match, name) => {
    if (!Object.hasOwn(args, name)) return match;
    const value = args[name];
    const text =
      typeof value === 'number'
        ? new Intl.NumberFormat(locale).format(value)
        : String(value);
    return rtl ? `\u2068${text}\u2069` : text;
  });
}

export function keywordTerms(values) {
  const terms = new Map();
  for (const value of values) {
    if (typeof value !== 'string') continue;
    const term = value.replace(/[\s,]+/g, ' ').trim();
    const key = term.toLowerCase();
    if (term && !terms.has(key)) terms.set(key, term);
    if (terms.size === KEYWORD_LIMIT) break;
  }
  return [...terms.values()];
}

export function documentTitle(title, siteTitle) {
  return title === siteTitle ? title : `${title} · ${siteTitle}`;
}

// Shared with the static templates. Only translate UI labels, never the
// original title, excerpt, account names or tags supplied by authors.
export function localizedHead(siteTitle, data = {}, messages, locale) {
  const { type, account, page, pages, keywords = [] } = data;
  const terms = ['Steem', siteTitle];
  let title;
  let description;
  if (type === 'home') {
    terms.push(messages.posts, messages.comments);
    if (data.fallback) description = messages.archivedFrom;
  } else if (type === 'notFound') {
    title = messages.notFound;
    description = messages.notFoundText;
  } else if (type === 'docs' || type === 'privacy') {
    title = messages[type];
  } else if (account) {
    terms.push(account, messages[type]);
    if (page) {
      title = `${messages[type]} · @${account}`;
      if (page > 1)
        title += ` · ${formatMessage(messages.pageOf, { page, pages }, locale)}`;
      description = `${title} · ${messages.archivedFrom}`;
    }
  }
  return {
    title,
    description,
    keywords: keywordTerms([...terms, ...keywords]).join(', '),
  };
}

function applyHeadMessages(root, messages, locale) {
  const site = root.querySelector('meta[data-i18n-head]');
  if (!site) return;
  const data = JSON.parse(site.dataset.i18nHead);
  const { title, description, keywords } = localizedHead(
    site.content,
    data,
    messages,
    locale
  );
  root.querySelector('meta[name="keywords"]').content = keywords;
  if (title) {
    root.querySelector('title').textContent = documentTitle(
      title,
      site.content
    );
    root.querySelector('meta[property="og:title"]').content = title;
  }
  if (description) {
    root.querySelector('meta[name="description"]').content = description;
    root.querySelector('meta[property="og:description"]').content = description;
  }
}

/**
 * Translates every element marked by the site templates:
 * `data-i18n-head` (page metadata), `data-i18n` (text),
 * `data-i18n-attr="attr:key;…"` (attributes) and `data-number` (numbers).
 *
 * @param {ParentNode} root
 * @param {Record<string, string>} messages
 * @param {string} locale
 */
export function applyMessages(root, messages, locale) {
  applyHeadMessages(root, messages, locale);
  for (const element of root.querySelectorAll('[data-i18n]')) {
    const template = messages[element.dataset.i18n];
    if (typeof template !== 'string') continue;
    let args;
    try {
      args = element.dataset.i18nArgs
        ? JSON.parse(element.dataset.i18nArgs)
        : {};
    } catch {
      args = {};
    }
    element.textContent = formatMessage(template, args, locale);
  }
  for (const element of root.querySelectorAll('[data-i18n-attr]')) {
    for (const pair of element.dataset.i18nAttr.split(';')) {
      const [attribute, key] = pair.split(':').map((part) => part.trim());
      if (attribute && typeof messages[key] === 'string') {
        element.setAttribute(attribute, messages[key]);
      }
    }
  }
  for (const element of root.querySelectorAll('[data-number]')) {
    const value = Number(element.dataset.number);
    if (Number.isFinite(value)) {
      element.textContent = new Intl.NumberFormat(locale).format(value);
    }
  }
}

/**
 * Finds posts whose title, tags or permlink contain every search term.
 *
 * @param {Array<[string, string, string, string[]]>} index `[title, slug, date, tags]`.
 * @param {string} query
 * @param {number} [limit] maximum number of results returned.
 * @returns {{total: number, results: Array<[string, string, string, string[]]>}}
 */
export function searchPosts(index, query, limit = MAX_RESULTS) {
  const terms = String(query).toLowerCase().split(/\s+/).filter(Boolean);
  const results = [];
  let total = 0;
  if (!terms.length) return { total, results };
  for (const entry of index) {
    const [title, slug, , tags = []] = entry;
    const haystack = `${title} ${tags.join(' ')} ${slug}`.toLowerCase();
    if (terms.every((term) => haystack.includes(term))) {
      total++;
      if (results.length < limit) results.push(entry);
    }
  }
  return { total, results };
}

/**
 * @param {Document} doc
 * @param {string} theme one of THEMES.
 */
export function applyTheme(doc, theme) {
  if (theme === 'light' || theme === 'dark') {
    doc.documentElement.setAttribute('data-theme', theme);
  } else {
    doc.documentElement.removeAttribute('data-theme');
  }
}

function initTheme(doc, storage, { win, onChange = () => {} } = {}) {
  const select = doc.querySelector('[data-theme-select]');
  if (!select) return;
  const saved = readSetting(storage, 'theme');
  const theme = THEMES.includes(saved) ? saved : 'auto';
  select.value = theme;
  applyTheme(doc, theme);
  select.addEventListener('change', () => {
    writeSetting(storage, 'theme', select.value);
    applyTheme(doc, select.value);
    onChange();
  });
  // In "auto" mode the colors follow the operating system's setting.
  win
    ?.matchMedia?.('(prefers-color-scheme: dark)')
    ?.addEventListener?.('change', () => {
      if (select.value === 'auto') onChange();
    });
}

/** Disqus shortnames are host names: `<shortname>.disqus.com`. */
const DISQUS_SHORTNAME = /^[a-z0-9](?:[a-z0-9-]{0,62}[a-z0-9])?$/;
// Start loading the comments shortly before they scroll into view.
const DISQUS_ROOT_MARGIN = '600px 0px';

/**
 * Loads the Disqus thread of a post or comment page when it is about to
 * scroll into view (immediately where IntersectionObserver is unavailable).
 * The thread's URL, identifier and title come from data attributes that the
 * site generator writes on `#disqus_thread`.
 *
 * @returns {{load: () => void, readonly loaded: boolean, refresh: () => void} | null}
 */
function initComments(doc, { win }) {
  const thread = doc.getElementById('disqus_thread');
  const shortname = thread?.dataset.disqus ?? '';
  if (!thread || !DISQUS_SHORTNAME.test(shortname)) return null;
  const { disqusUrl, disqusIdentifier, disqusTitle } = thread.dataset;
  // Disqus calls this with `this` bound to its configuration object.
  const config = function () {
    this.page.url = disqusUrl;
    this.page.identifier = disqusIdentifier;
    this.page.title = disqusTitle;
  };
  win.disqus_config = config;

  let loaded = false;
  const load = () => {
    if (loaded) return;
    loaded = true;
    const script = doc.createElement('script');
    script.src = `https://${shortname}.disqus.com/embed.js`;
    script.setAttribute('data-timestamp', String(Date.now()));
    script.async = true;
    (doc.head || doc.body).appendChild(script);
  };
  if (typeof win.IntersectionObserver === 'function') {
    const observer = new win.IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        load();
      },
      { rootMargin: DISQUS_ROOT_MARGIN }
    );
    observer.observe(thread);
  } else {
    load();
  }
  return {
    load,
    get loaded() {
      return loaded;
    },
    // Disqus picks light or dark text when it loads; reload it so that it
    // stays readable after the theme changes.
    refresh() {
      if (loaded && typeof win.DISQUS?.reset === 'function')
        win.DISQUS.reset({ reload: true, config });
    },
  };
}

function initLanguage(
  doc,
  { storage, fetchJson, preferred, langBase, onChange = () => {} }
) {
  const select = doc.querySelector('[data-lang-select]');
  if (!select) return { ready: Promise.resolve() };
  const options = [...select.options];
  const supported = options.map((option) => option.value);
  const rendered = doc.documentElement.lang;
  let request = 0;

  async function setLanguage(code) {
    const id = ++request;
    let messages;
    try {
      messages = await fetchJson(new URL(`${code}.json`, langBase));
    } catch {
      return;
    }
    // Ignore responses that arrive after a newer selection.
    if (id !== request || !messages || typeof messages !== 'object') return;
    applyMessages(doc, messages, code);
    const option = options.find((candidate) => candidate.value === code);
    doc.documentElement.lang = code;
    doc.documentElement.dir = option?.dataset.dir === 'rtl' ? 'rtl' : 'ltr';
    select.value = code;
    await onChange(code);
  }

  const target = pickLanguage({
    stored: readSetting(storage, 'lang'),
    preferred,
    supported,
    fallback: rendered,
  });
  select.value = target;
  select.addEventListener('change', () => {
    writeSetting(storage, 'lang', select.value);
    setLanguage(select.value);
  });
  return {
    ready: target === rendered ? Promise.resolve() : setLanguage(target),
    setLanguage,
  };
}

function renderResults(doc, output, { total, results, itemBase }) {
  const summary = doc.createElement('p');
  summary.className = 'page-info';
  summary.textContent = total
    ? formatMessage(
        output.dataset.msgResults,
        { count: total },
        doc.documentElement.lang
      )
    : output.dataset.msgNone;
  const children = [summary];
  if (results.length) {
    const list = doc.createElement('ul');
    list.className = 'search-list';
    for (const [title, slug, date] of results) {
      const item = doc.createElement('li');
      const link = doc.createElement('a');
      link.href = new URL(`${encodeURIComponent(slug)}/`, itemBase).href;
      link.textContent = title;
      link.dir = 'auto';
      const time = doc.createElement('time');
      time.dateTime = date;
      time.textContent = date;
      item.append(link, ' ', time);
      list.append(item);
    }
    children.push(list);
  }
  output.replaceChildren(...children);
}

function initSearch(doc, { fetchJson, location }) {
  const container = doc.querySelector('[data-search]');
  if (!container) return null;
  const input = container.querySelector('input');
  const output = container.querySelector('[data-search-results]');
  const listing = doc.querySelector('[data-listing]');
  const indexUrl = new URL(container.dataset.search, location.href);
  const itemBase = new URL(container.dataset.itemBase, location.href);
  let index = null;
  let loading = null;
  let timer;

  const load = () => {
    loading ??= fetchJson(indexUrl).then(
      (data) => {
        index = Array.isArray(data) ? data : [];
      },
      () => {
        loading = null;
      }
    );
    return loading;
  };

  async function run() {
    const query = input.value.trim();
    if (!query) {
      output.hidden = true;
      output.replaceChildren();
      if (listing) listing.hidden = false;
      return;
    }
    await load();
    if (!index || input.value.trim() !== query) return;
    renderResults(doc, output, { ...searchPosts(index, query), itemBase });
    output.hidden = false;
    if (listing) listing.hidden = true;
  }

  input.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(run, SEARCH_DELAY_MS);
  });
  input.addEventListener('focus', load, { once: true });

  const initial = new URL(location.href).searchParams.get('q');
  if (initial) input.value = initial;
  return { run, ready: initial ? run() : Promise.resolve() };
}

async function fetchJsonDefault(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`HTTP ${response.status} for ${url}`);
  return response.json();
}

function browserStorage() {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

/**
 * Wires up the page. Dependencies are injectable for tests.
 *
 * @returns {{language: {ready: Promise<void>}, search: {ready: Promise<void>, run: () => Promise<void>} | null, comments: {load: () => void, readonly loaded: boolean, refresh: () => void} | null}}
 */
export function init({
  doc = document,
  win = window,
  storage = browserStorage(),
  fetchJson = fetchJsonDefault,
  preferred = navigator.languages?.length
    ? navigator.languages
    : [navigator.language],
  location = window.location,
  langBase = new URL('../lang/', import.meta.url),
} = {}) {
  const comments = initComments(doc, { win });
  initTheme(doc, storage, { win, onChange: () => comments?.refresh() });
  const search = initSearch(doc, { fetchJson, location });
  const language = initLanguage(doc, {
    storage,
    fetchJson,
    preferred,
    langBase,
    // Re-render visible search results in the new language.
    onChange: () => search?.run(),
  });
  return { language, search, comments };
}

if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  init();
}
