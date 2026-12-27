# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).
The project is not published as a package, so versions are dates
(`YEAR.MONTH.DAY`); the site footer shows the exact deployed commit, e.g.
`Version: 2026-12-08 (7712d43)`.

## [Unreleased]

### Added

- **Disqus comments** (`site.disqus`): a comment thread on every post and
  comment page, identified by `@author/permlink`, that loads as it approaches
  the viewport and reloads when the light/dark theme changes, plus comment counts
  on the posts and comments listings. Threads are only added when the public
  site URL is known.
- **Google AdSense toggle** (`site.adsenseEnabled` + `site.adsenseClient`):
  when enabled, the AdSense loader is added once inside `<head>` on every HTML
  page (home, listings, item pages, redirects and 404); when disabled, it is
  not included.
- **Google Analytics** (`site.googleAnalyticsEnabled`): the included config
  loads the shared `doctorlai.github.io/ga.js` script on every HTML page.
  Configs that omit the setting leave Analytics off.
- Every HTML page now includes `description` and `keywords` meta tags.
  Posts and comments without readable body text use the title and author
  for the description.
- **Documentation and privacy pages:** the build publishes `README.md` as
  `/docs/` and `PRIVACY.md` as `/privacy/`, links them in every page footer
  and lists them in `sitemap.xml`.
- `config.json` now also syncs the `ryan-lai` account.

### Changed

- The daily sync now runs at 19:17 UTC.
- `sync.lookbackDays` now defaults to 14 (was 7), and `config.json` uses 14.
  Incremental syncs re-check posts and comments from the last two weeks. This
  covers the 7-day payout window and one week after it, so later votes and
  replies are also picked up.
- RPC nodes that serve the post and comment listing APIs are tried first. On
  2026-12-10, `api.justyy.com`, `api.steemyy.com` and `steemd.steemworld.org`
  answered account and content lookups but returned errors for listings, so
  they moved to the end of `config.json` and the built-in defaults.
- Privacy docs now describe AdSense as an optional third-party advertising
  integration and clarify consent responsibilities for site owners. They
  also cover advertising cookies and how to opt out of personalized ads.
- The README folds its activity and language badges by default.

### Fixed

- The language switcher now updates translated text in the page title, meta
  description, keywords and Open Graph tags as well as the visible UI.
- Replaced the broken DeepWiki badge in the README with a text link.
- HTML comments nested inside other comment markers are removed completely
  instead of showing part of the hidden text (CodeQL alert 1).
- Sync deduplicates by author and permlink. If a node repeats a full page or
  the sync cannot recover a vanished page anchor, it reports failure instead
  of treating partial history as complete.
- AdSense rejects non-string client IDs instead of coercing arrays to strings.
- Pages stages the site in the directory it uploads even when `site.outDir`
  points elsewhere for local builds.
- Daily sync no longer pushes to protected `main`. It creates or updates one
  PR from `automation/steem-sync`, skips unchanged data and deploys only after
  the PR is merged. Later runs reuse the branch and PR instead of creating
  duplicates.

### Security

- Third-party GitHub Actions are pinned to full commit SHAs. The sync workflow
  no longer keeps its token in `.git/config` while `npm ci` and the sync run.

## [2026.12.8] - 2026-12-08

A rewrite of the project as a sync service plus a static site generator.

### Added

- **Sync service** (`npm run sync`): archives every post and comment of one or
  more Steem accounts into `posts/<account>/{posts,comments}/YYYY/MM/<permlink>.md`
  (YAML front matter + the verbatim Markdown/HTML body). The first run walks the
  full history; later runs are incremental with a look-back window, and a full
  re-sync runs periodically (`sync.fullSyncIntervalDays`). Requests fail over
  across RPC nodes with retries and timeouts, interrupted full syncs are
  redone, items that hivemind lists with stale metadata (for example a reply
  reported with depth 0) are re-read from the chain, and files are only
  rewritten when they change.
- **Static site** (`npm run build`): `/@<account>/posts` and
  `/@<account>/comments` with pagination, one page per post/comment, and a
  landing page listing all archived accounts. Bodies are rendered like Steemit
  (Markdown with inline HTML, `<html>` bodies, bare image URLs, `@mentions`,
  `#tags`), sanitized, with images hot-linked and links between archived posts
  kept inside the archive. Rendering runs in worker threads.
- **25 languages** for the site UI, including Simplified (`zh-CN`) and
  Traditional (`zh-TW`) Chinese, with browser-language detection, a language
  picker, right-to-left support for Arabic, Persian and Hebrew, and
  `site.language` to choose the language pages are rendered in.
- **Theme picker** (auto / light / dark); links are yellow in dark mode.
- **Instant search** over an account's posts (title, tags, permlink), with
  shareable `?q=` links.
- **Atom feed** per account and `sitemap.xml` when the public URL is known.
- **Version in the footer**: commit date and short hash of the deployed build.
- Preferences are stored in `localStorage` under `steem-posts:`-prefixed keys.
- `npm run serve` / `npm run preview`: a local server that behaves like GitHub
  Pages.
- GitHub Actions: `ci.yaml` (format, lint, tests on Node 22 and 24, build),
  `coverage.yaml` (coverage report comment on pull requests), `deploy.yaml`
  (GitHub Pages from `main`), `sync.yaml` (daily, configurable sync that
  commits new data and redeploys) and `languages.yaml` (JavaScript share badge
  published to the `badges` branch).
- Tooling: Vitest with 80% coverage thresholds, Prettier, ESLint, and the
  `format`, `lint`, `test`, `coverage`, `build`, `check`, `ci`, `preview` and
  `clean` npm scripts.
- Project documentation and community files: `LICENSE` (MIT), `CONTRIBUTING.md`,
  `SECURITY.md`, `SUPPORT.md`, `PRIVACY.md`, `CODE_OF_CONDUCT.md`, this
  changelog, issue and pull request templates, Dependabot, `.editorconfig`.

### Changed

- **Breaking:** the data layout, configuration (`config.json` instead of
  `config/default.json`) and commands changed completely. Existing
  `posts/@author/…` files from 1.0.0 are not migrated; run a sync to recreate
  the archive.

### Removed

- The SQL index (`posts/index.sql`), the PM2 configuration and the
  `maxPostsPerAuthor` limit of 1.0.0.

## [1.0.0] - 2026-04-04

### Added

- Initial backup script: fetched recent blog posts of configured authors into
  Markdown files with per-author indexes and an SQL import script.

[Unreleased]: https://github.com/DoctorLai/steem-posts/compare/main...HEAD
[2026.12.8]: https://github.com/DoctorLai/steem-posts/pull/2
[1.0.0]: https://github.com/DoctorLai/steem-posts/pull/1
