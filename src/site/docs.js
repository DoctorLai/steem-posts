import { Remarkable } from 'remarkable';
import { escapeHtml } from './html.js';

/** Repository documents published as pages, when present next to the config. */
export const DOC_PAGES = Object.freeze([
  {
    file: 'README.md',
    type: 'docs',
    path: 'docs/',
    description:
      'How to archive Steem posts and comments as Markdown and publish them as a static site on GitHub Pages: setup, syncing and configuration.',
    keywords: ['tutorial', 'documentation', 'GitHub Pages', 'Markdown'],
  },
  {
    file: 'PRIVACY.md',
    type: 'privacy',
    path: 'privacy/',
    description:
      'What this archive stores and loads: Google AdSense and Analytics cookies and how to opt out, Disqus comments, local storage and content removal.',
    keywords: ['cookies', 'AdSense', 'Google Analytics', 'opt out'],
  },
]);

// README badges are for GitHub; they would load third-party images here.
const BADGES = /<!-- badges:start -->[\s\S]*?<!-- badges:end -->/g;

/** Heading anchor in GitHub's style, so `#section` links work in both places. */
function headingId(text) {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s_-]/gu, '')
    .replace(/\s/g, '-');
}

/**
 * Renders a trusted repository document. Unlike Steem bodies, it uses standard
 * Markdown line breaks and is not sanitized.
 *
 * @param {string} markdown
 * @param {object} options
 * @param {string} options.root relative path from the page to the site root.
 * @param {typeof DOC_PAGES} options.pages published documents, linked locally.
 * @param {string} options.repoUrl other relative links point here; without it
 *   they are rendered as plain text.
 * @param {string} options.branch
 * @returns {string} HTML
 */
export function renderDoc(markdown, { root, pages, repoUrl, branch }) {
  const md = new Remarkable({ html: true });
  const { rules } = md.renderer;
  const openLink = rules.link_open;
  rules.heading_open = (tokens, i) =>
    `<h${tokens[i].hLevel} id="${escapeHtml(headingId(tokens[i + 1].content))}">`;
  rules.link_open = (tokens, i, ...rest) => {
    const { href } = tokens[i];
    if (/^(?:#|[a-z][a-z0-9+.-]*:)/i.test(href))
      return openLink(tokens, i, ...rest);
    const [file, hash] = href.replace(/^\.\//, '').split('#');
    const page = pages.find((candidate) => candidate.file === file);
    if (!page && !repoUrl) return '<a>';
    const target = page
      ? `${root}${page.path}`
      : `${repoUrl}/blob/${branch}/${file}`;
    return `<a href="${escapeHtml(hash ? `${target}#${hash}` : target)}">`;
  };
  return md.render(markdown.replace(BADGES, ''));
}
