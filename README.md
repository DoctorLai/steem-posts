# steem-posts

<!-- badges:start -->

[![CI](https://github.com/DoctorLai/steem-posts/actions/workflows/ci.yaml/badge.svg)](https://github.com/DoctorLai/steem-posts/actions/workflows/ci.yaml)
[![Deploy to GitHub Pages](https://github.com/DoctorLai/steem-posts/actions/workflows/deploy.yaml/badge.svg)](https://github.com/DoctorLai/steem-posts/actions/workflows/deploy.yaml)
[![Sync Steem posts](https://github.com/DoctorLai/steem-posts/actions/workflows/sync.yaml/badge.svg)](https://github.com/DoctorLai/steem-posts/actions/workflows/sync.yaml)
[![Code style: Prettier](https://img.shields.io/badge/code_style-prettier-ff69b4.svg)](https://github.com/prettier/prettier)
[![License: MIT](https://img.shields.io/github/license/DoctorLai/steem-posts)](./LICENSE)
![Version](https://img.shields.io/github/package-json/v/DoctorLai/steem-posts)
![Node.js](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2FDoctorLai%2Fsteem-posts%2Fmain%2Fpackage.json&query=%24.engines.node&label=node&logo=node.js&logoColor=white&color=5FA04E)
[![i18n: 25 languages](https://img.shields.io/badge/i18n-25_languages-blue)](./src/site/lang)
[![Privacy policy](https://img.shields.io/badge/privacy-policy-blue)](./PRIVACY.md)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](./CONTRIBUTING.md)
[Ask DeepWiki](https://deepwiki.com/DoctorLai/steem-posts)

<details>
<summary>Repository activity and languages</summary>

![JavaScript](https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/DoctorLai/steem-posts/badges/javascript.json)
![Top language](https://img.shields.io/github/languages/top/DoctorLai/steem-posts)
![Last commit](https://img.shields.io/github/last-commit/DoctorLai/steem-posts)
![Commit activity](https://img.shields.io/github/commit-activity/m/DoctorLai/steem-posts)
![Repo size](https://img.shields.io/github/repo-size/DoctorLai/steem-posts)
[![Open issues](https://img.shields.io/github/issues/DoctorLai/steem-posts)](https://github.com/DoctorLai/steem-posts/issues)
[![Open PRs](https://img.shields.io/github/issues-pr/DoctorLai/steem-posts)](https://github.com/DoctorLai/steem-posts/pulls)
[![Stars](https://img.shields.io/github/stars/DoctorLai/steem-posts?style=social)](https://github.com/DoctorLai/steem-posts/stargazers)
[![Forks](https://img.shields.io/github/forks/DoctorLai/steem-posts?style=social)](https://github.com/DoctorLai/steem-posts/network/members)
[![Watchers](https://img.shields.io/github/watchers/DoctorLai/steem-posts?style=social)](https://github.com/DoctorLai/steem-posts/watchers)

</details>

<!-- badges:end -->

Archive the **posts and comments** of any Steem accounts into this repository,
and publish them as a fast, paginated, multilingual **static website** on
GitHub Pages — with archive updates proposed automatically every day.

**Live archive:** <https://doctorlai.github.io/steem-posts/@justyy/posts> ·
<https://doctorlai.github.io/steem-posts/@justyy/comments>

**Documentation:** <https://doctorlai.github.io/steem-posts/docs/>

## Features

- **🔄 Complete sync** — every post and comment an account has written, all the
  way back to 2016, stored as Markdown files with YAML front matter in
  `posts/<account>/posts/…` and `posts/<account>/comments/…`. Later runs are
  incremental and only touch what changed.
- **📝 Faithful rendering** — Markdown and HTML bodies look the way Steemit shows
  them; images keep their original URLs (nothing is downloaded); everything is
  sanitized.
- **📚 Paginated pages** — `/@<account>/posts`, `/@<account>/comments` and one
  page per post/comment, with links between archived posts kept in the archive.
- **🔍 Instant search** over an account's posts by title or tag, with shareable
  `?q=` links.
- **🌍 25 languages** for the site UI — including Simplified Chinese (简体中文) and
  Traditional Chinese (繁體中文) — with browser-language detection and
  right-to-left (RTL) support.
- **🌗 Light / dark / auto theme** that remembers your choice (links turn yellow
  in dark mode).
- **📡 Atom feed** per account and a `sitemap.xml`.
- **💬 Comments with Disqus** on every post and comment page, plus comment
  counts on the listings (optional, `site.disqus`).
- **🏷️ Version in the footer** — `Version: 2026-12-08 (7712d43)`: the date and
  commit of the deployed build.
- **🤖 Automated updates** — GitHub Actions test pull requests and pushes to
  `main`, sync daily, and deploy archive updates after the sync PR merges.
- **🔒 Privacy** — language and theme preferences stay in your browser;
  optional Disqus, Google Analytics and AdSense use third-party services (see
  [PRIVACY.md](PRIVACY.md)).

```text
 Steem RPC nodes ──npm run sync──▶ posts/<account>/{posts,comments}/YYYY/MM/<permlink>.md
                                               │  (committed to git)
                                     npm run build
                                               ▼
                        _site/  (static HTML) ──GitHub Actions──▶ GitHub Pages
```

## Quick Start

The CLI requires **Node.js 22.12 or newer**. For the test suite, see
[development requirements](CONTRIBUTING.md#getting-started).

```bash
npm ci --omit=dev              # install the CLI dependencies
npm run sync -- justyy         # sync one or more accounts: npm run sync -- justyy ned
npm run build                  # generate the static site into _site/
npm run serve                  # preview at http://127.0.0.1:8080/
```

Open <http://127.0.0.1:8080/@justyy/posts>. `npm run preview` runs `build` +
`serve`; `npm start` runs `sync` + `build` + `serve` for the accounts in
`config.json`.

## Publish on GitHub Pages with a Daily Sync

One-time setup:

1. **Enable Pages:** _Settings → Pages → Build and deployment → Source:_
   **GitHub Actions**.
2. **Choose the accounts:** edit `"accounts"` in [`config.json`](config.json),
   **or** set the repository variable `STEEM_ACCOUNTS` (e.g. `justyy, ned`) under
   _Settings → Secrets and variables → Actions → Variables_. The variable wins
   over the file.
3. **Allow sync PRs:** under _Settings → Actions → General → Workflow
   permissions_, enable **Allow GitHub Actions to create and approve pull
   requests**.
4. **Run the first sync:** _Actions → Sync Steem posts → Run workflow_. The first
   run downloads the full history (a minute or two for ~16,000 posts and
   comments) and opens a pull request. Review and merge it to deploy the site.
5. Visit `https://<user>.github.io/<repo>/@<account>/posts`.

From then on, the **Sync Steem posts** workflow runs every day and proposes only
what changed in a pull request. Later runs update the same open PR; no PR is
created when the archive matches `main`. Every push to `main` (including a
merged sync PR) rebuilds and redeploys the site.

> The workflows request the permissions they need (`contents: write` +
> `pull-requests: write` for sync PRs, `pages: write` + `id-token: write` for
> deploying). If your organization forces read-only workflow tokens, allow write access under
> _Settings → Actions → General → Workflow permissions_.

### Protected main branch

The sync workflow never pushes directly to `main`. It creates or updates one PR
from **`automation/steem-sync`** to **`main`**, so branch protection and rulesets
still apply. Scheduled and manual runs are serialized to avoid competing
updates. If the changes have already reached `main`, the workflow closes an
unnecessary sync PR and removes its branch.

By default, it uses `GITHUB_TOKEN`. When the workflow opens or updates the PR,
GitHub creates its CI and coverage runs in an **approval-required** state.
A collaborator with write access can select **Approve workflows to run** on
the PR. To run the checks without that approval, configure **`SYNC_TOKEN`**
(see [GitHub's workflow trigger rules](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/trigger-a-workflow)):

1. Create a fine-grained personal access token with
   **Contents: Read and write** and **Pull requests: Read and write** access to
   this repository. It does **not** need permission to bypass protection.
2. Save it as the repository secret **`SYNC_TOKEN`** (_Settings → Secrets and
   variables → Actions_).

If you use a GitHub App instead, generate an installation token in each run;
[installation tokens expire after one hour](https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/generating-an-installation-access-token-for-a-github-app).
Deployment runs after the PR is merged
into `main`. The JavaScript badge never touches `main` — it is published to the
separate `badges` branch.

## Syncing

```bash
npm run sync                                  # accounts from config.json / STEEM_ACCOUNTS
npm run sync -- justyy ned                    # these accounts only (overrides the config)
npm run sync -- justyy --type posts           # only posts (or --type comments)
npm run sync -- justyy --full                 # re-fetch the whole history
npm run sync -- justyy --node https://api.steemit.com   # use specific RPC node(s)
```

| Option                                 | Meaning                                                                                    |
| -------------------------------------- | ------------------------------------------------------------------------------------------ |
| `[account...]`, `-a, --account <name>` | Accounts to sync (repeatable, `@` optional). Overrides `STEEM_ACCOUNTS` and `config.json`. |
| `--full`                               | Walk the complete history instead of only recent items.                                    |
| `-t, --type <posts\|comments>`         | Limit to one content type (repeatable).                                                    |
| `--node <url>`                         | RPC node(s) to use (repeatable). Overrides `STEEM_NODES` and `config.json`.                |
| `--data-dir <dir>`                     | Where to store data (default `posts`).                                                     |
| `-c, --config <file>`                  | Config file (default `./config.json`, or `$STEEM_POSTS_CONFIG`).                           |
| `-q, --quiet` / `-v, --verbose`        | Less / more logging.                                                                       |

**Which accounts are synced?** Command-line accounts → the `STEEM_ACCOUNTS`
environment variable (comma/space separated) → `"accounts"` in `config.json`.

**Full vs. incremental.** The first sync of an account walks its entire
history (newest first). Later syncs are _incremental_: they fetch new items and
re-check everything created within `sync.lookbackDays` (default 14) of the newest
stored item, which picks up edits, votes, replies and payouts of recent posts.
Steem pays out 7 days after creation, so the 14-day window also catches votes
and replies in the week after payout.
Every `sync.fullSyncIntervalDays` (default 7) a full sync runs automatically to
catch edits of old posts. If a full sync is interrupted, the next run does a
full sync again, keeping what was already saved. Files are only rewritten when
their content changes, so commits stay small.

**Reliability.** Requests go to the configured RPC nodes in order, sticking to
a healthy node and failing over (with retries and backoff) on errors, timeouts
or bad responses. Items that the hivemind index reports with the wrong depth
are re-read from the chain. If a node repeats a full page or pagination cannot
resume after an item disappears, the account sync fails rather than marking
partial history complete. The other accounts are still synced and the command
exits with code 1.

Posts and comments that disappear from the chain (deleted) are **kept** in the
archive. To remove an account, take it out of `accounts` and `STEEM_ACCOUNTS`
if set, delete its folder from the data directory, then rebuild and redeploy.
Deleting just the folder lets the next sync recreate it.

### Data layout

```text
posts/
└── justyy/
    ├── account.json                      # profile + sync state
    ├── posts/2026/12/<permlink>.md       # root posts, by creation month
    └── comments/2026/12/<permlink>.md    # comments and replies
```

Each file is Markdown with YAML front matter. The body is stored **verbatim** —
Steem bodies may be Markdown, HTML, or a mix of both — and image URLs are left
untouched:

```markdown
---
type: post
author: justyy
permlink: steem-load-balancer-major-fix-and-re-design
title: 'Steem Load Balancer: Major Fix and Re-design'
category: steem
tags: [steem, steemyy, dev]
created: '2026-12-08T08:16:09Z'
updated: '2026-12-08T08:16:09Z'
url: /steem/@justyy/steem-load-balancer-major-fix-and-re-design
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQm…/image.png
children: 3
votes: 25
payout: 12.96
---

I've prompted AI to fix a major flaw in the steem load balancer node …
```

Comments additionally record `parent_author`, `parent_permlink`, `root_author`,
`root_permlink`, `root_title` and `depth`. `children`, `votes` and `payout`
(SBD, pending or paid) are a snapshot from the last time the item was synced.
Permlinks that are not safe as file names or URLs (upper case, unicode,
reserved words such as `posts`) are stored under a sanitized name with a short
hash; the real permlink is always in the front matter.

## The Static Site

`npm run build` turns everything under `posts/` into `_site/` — **every**
account folder found there gets pages, so synced data shows up without further
configuration.

| URL                      | Page                                                                              |
| ------------------------ | --------------------------------------------------------------------------------- |
| `/`                      | All archived accounts                                                             |
| `/@<account>/posts`      | Posts, newest first, `site.pageSize` per page (`…/posts/page/2/`, …), with search |
| `/@<account>/comments`   | Comments with their context (reply to whom, on which post)                        |
| `/@<account>/<permlink>` | A single post or comment, like `https://steemit.com/@<account>/<permlink>`        |
| `/@<account>/feed.xml`   | Atom feed of the latest 20 posts (when the public URL is known)                   |

`README.md` and `PRIVACY.md` next to the config file are published as `/docs/`
and `/privacy/` and linked in the footer of every page. If you publish your own
archive, review `PRIVACY.md` so that it describes your site.

- **Rendering** follows Steemit: Markdown with inline HTML, single line breaks
  kept, `<html>…</html>` bodies as raw HTML, bare image URLs shown as images,
  plain URLs, `@mentions` and `#tags` linked. Everything is sanitized (no
  scripts, event handlers or styles; embeds only from known video/audio hosts).
- **Links** between archived posts (e.g. to `https://steemit.com/@justyy/…`)
  point to the archive; other links go to the original front-end
  (`site.frontend`).
- **Languages:** the build writes one HTML file per page in `site.language`
  (default `en`). **View Page Source** shows that file. To publish Chinese UI
  text in the source, set `site.language` to `zh-CN` or `zh-TW`, rebuild and
  redeploy. Switching languages in the browser updates the live page, not
  the file or URL. Inspect the result in **Developer Tools → Elements**.
  Visitors can choose from 25 languages and the browser remembers the choice.
  Translations live in [`src/site/lang/`](src/site/lang) — see
  [Adding a Translation](CONTRIBUTING.md#adding-a-translation).
- **Search** runs in the browser over a small index of the account's posts
  (`/@<account>/search.json`), loaded on first use.
- **Page metadata:** every HTML `<head>` includes a description (up to 160
  characters) and up to 12 distinct keywords. The home page's meta description
  uses `site.description` or a translated archive label if blank. Listings
  identify the account and include the page number after the first page.
  Posts and comments use a plain-text excerpt or, if no text is available,
  the title and author. Keywords include account names, categories and tags
  where available. The language switcher updates translated labels in the
  title, description, keywords and Open Graph tags. It does not translate
  the configured site title or description, posts, comments or author tags.
- **Comments** come from [Disqus](https://disqus.com/) when `site.disqus` is
  set to your Disqus shortname (this archive uses `steem-posts`). Every post
  and comment page gets its own thread, identified by `@<author>/<permlink>`,
  which loads as it approaches the viewport and follows the light/dark theme;
  listing pages show each item's comment count. Threads need the public URL,
  so they are only added when it is known (`site.baseUrl` or `--base-url`,
  which the deploy workflow sets). To preview threads locally, set `site.baseUrl`
  before `npm run preview`, or run `npm run build -- --base-url <public URL>`
  followed by `npm run serve`. Running `preview` would rebuild the site.
- **Google Analytics** uses the [shared script](https://doctorlai.github.io/ga.js)
  for `doctorlai.github.io`. The included config loads it once in the `<head>`
  of every HTML page, independently of AdSense. To omit it, set
  `site.googleAnalyticsEnabled` to `false`, rebuild and redeploy.
- **Ads** use Google AdSense Auto ads when `site.adsenseEnabled` is `true`
  and `site.adsenseClient` is your `ca-pub-` client ID. The loader is added
  once inside `<head>` on every HTML page, including the home page, listings,
  posts and comments. The included config enables client
  `ca-pub-5311181282559050`; set `site.adsenseEnabled` to `false` and rebuild
  and redeploy to turn it off without removing the client ID. Configs that
  omit these settings do not load AdSense. Enable Auto ads for the site in
  AdSense as well; loading the script does not make every page eligible for
  ads. [Google's publisher policy](https://support.google.com/publisherpolicies/answer/11112688)
  excludes error and navigation-only pages. Review Google's approval and
  consent requirements before serving ads; this
  switch does not implement a consent manager. See [PRIVACY.md](PRIVACY.md).
- **Preferences** (language, theme) are stored in `localStorage` under the
  `steem-posts:` prefix — see [PRIVACY.md](PRIVACY.md).
- All links are relative, so the site works under any base path. `--base-url`
  (set automatically on GitHub Pages) adds canonical links, feeds,
  `sitemap.xml` and the Disqus threads.
- Pages work without JavaScript; the language, theme and search controls
  appear when it is available.
- Rendering uses all CPU cores (up to 8): the ~33,000 items in this repository
  build in under a minute.

## Automation (GitHub Actions)

| Workflow                                             | When                                          | What                                                         |
| ---------------------------------------------------- | --------------------------------------------- | ------------------------------------------------------------ |
| [`ci.yaml`](.github/workflows/ci.yaml)               | PRs, pushes to `main`, or manually            | format check, lint, tests on Node 22 & 24, build             |
| [`coverage.yaml`](.github/workflows/coverage.yaml)   | pull requests and pushes to `main`            | tests with coverage (min. 80%); comments on same-repo PRs    |
| [`deploy.yaml`](.github/workflows/deploy.yaml)       | pushes to `main`, reusable calls, or manually | build the site with the Pages URL and deploy to GitHub Pages |
| [`sync.yaml`](.github/workflows/sync.yaml)           | daily at 19:17 UTC, or manually               | sync and create or update one PR with archive changes        |
| [`languages.yaml`](.github/workflows/languages.yaml) | pushes to `main`, weekly, or manually         | publish the JavaScript share badge to the `badges` branch    |

- **Change the schedule** by editing the `cron` line in
  [`sync.yaml`](.github/workflows/sync.yaml) (UTC), e.g. `'0 */6 * * *'` (every
  6 hours) or `'17 19 * * 1'` (Monday at 19:17). To pause syncing, disable the workflow in
  the Actions tab.
- **Manual runs** (_Actions → Sync Steem posts → Run workflow_) accept an
  `accounts` list and a `full` checkbox.
- **Repository variables** (optional): `STEEM_ACCOUNTS` overrides the accounts,
  `STEEM_NODES` overrides the RPC nodes. **Secret** (optional): `SYNC_TOKEN`
  lets sync PR checks run without approval (see [Protected main branch](#protected-main-branch)).
- Sync commits are authored by `github-actions[bot]` with a summary such as
  `sync: @justyy: +1 posts, +3 comments, 2 updated`; the run's job summary shows
  a table.
- GitHub disables scheduled workflows in public repositories after 60 days
  without activity. The periodic full sync records its date in `account.json`,
  so the sync PR changes at least weekly, and merging it adds a commit to
  `main`. If the schedule ever gets disabled, re-enable it in the Actions tab.

### Running the sync elsewhere

The sync is a plain CLI. To match the Actions schedule on a server set to UTC:

```cron
17 19 * * *  cd /srv/steem-posts && npm run sync --silent && git add -A posts && git commit -qm "sync" && git push -q
```

## Configuration Reference

All keys of [`config.json`](config.json) are optional.

| Key                               | Default                 | Description                                                                                        |
| --------------------------------- | ----------------------- | -------------------------------------------------------------------------------------------------- |
| `accounts`                        | `[]`                    | Accounts to sync.                                                                                  |
| `dataDir`                         | `"posts"`               | Data directory (relative to the config file).                                                      |
| `nodes`                           | public Steem nodes      | RPC endpoints, tried in order with failover.                                                       |
| `sync.types`                      | `["posts", "comments"]` | Content types to sync.                                                                             |
| `sync.lookbackDays`               | `14`                    | Incremental syncs re-check items created this many days before the newest stored item.             |
| `sync.fullSyncIntervalDays`       | `7`                     | Run a full sync automatically after this many days (`0` = never).                                  |
| `sync.batchSize`                  | `100`                   | Items per API request (2–100).                                                                     |
| `sync.timeoutMs`                  | `30000`                 | Per-request timeout.                                                                               |
| `sync.retries`                    | `3`                     | Extra attempts after every node was tried once.                                                    |
| `site.title` / `site.description` |                         | Title for page titles and keywords; description for the home page and redirect metadata.           |
| `site.outDir`                     | `"_site"`               | Local build output. The Pages workflow stages its artifact in `_site` via `--out`.                 |
| `site.pageSize`                   | `20`                    | Posts/comments per listing page.                                                                   |
| `site.language`                   | `"en"`                  | Language the pages are rendered in (visitors can switch). One of the 25 codes in `src/site/lang/`. |
| `site.baseUrl`                    | `""`                    | Public URL (set automatically on GitHub Pages via `--base-url`).                                   |
| `site.frontend`                   | `"https://steemit.com"` | Front-end used for external links (`@mentions`, `#tags`, "View on …").                             |
| `site.repoUrl`                    | auto on GitHub Actions  | Repository URL for "Markdown source" and version links.                                            |
| `site.branch`                     | `"main"`                | Branch used in "Markdown source" links.                                                            |
| `site.disqus`                     | `""`                    | Disqus shortname for comments (e.g. `"steem-posts"`); empty turns comments off.                    |
| `site.googleAnalyticsEnabled`     | `false`                 | Load the shared Google Analytics script for `doctorlai.github.io` on every HTML page.              |
| `site.adsenseEnabled`             | `false`                 | Load Google AdSense on every HTML page. Set `false` and rebuild/redeploy to disable ads.           |
| `site.adsenseClient`              | `""`                    | AdSense client ID (`ca-pub-` followed by 16 digits); required when ads are enabled.                |

Environment variables: `STEEM_ACCOUNTS`, `STEEM_NODES`, `STEEM_POSTS_CONFIG`
(config path).

## Development

```bash
npm ci          # include the development dependencies
npm run check   # everything CI checks: format, lint, tests with coverage (≥ 80%), build
npm test        # tests only (Vitest; no network needed)
npm run format:fix && npm run lint:fix   # fix formatting and lint issues
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for all scripts, the project structure,
testing conventions and how to add a translation.

## Troubleshooting

- **Requests fail or time out** — public nodes come and go. Add or reorder
  `nodes` in `config.json`, set `STEEM_NODES`, or pass `--node`.
- **"GitHub Pages is not enabled" warning** in the deploy job — set _Settings →
  Pages → Source_ to **GitHub Actions**, then re-run _Actions → Deploy to GitHub
  Pages_.
- **Required checks are waiting on a sync PR** — see
  [Protected main branch](#protected-main-branch).
- **An edited old post is not updated** — it will be picked up by the next
  periodic full sync, or run `npm run sync -- <account> --full` (or the
  workflow with _full_ checked).
- **The JavaScript badge shows "invalid"** — the `badges` branch is created by
  the first run of the **Language Badge** workflow on `main`.

## Contributing, Support & Policies

- [CONTRIBUTING.md](CONTRIBUTING.md) — how to contribute
- [SUPPORT.md](SUPPORT.md) — getting help
- [SECURITY.md](SECURITY.md) — reporting vulnerabilities
- [PRIVACY.md](PRIVACY.md) — what the site stores and loads
- [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) — community standards
- [CHANGELOG.md](CHANGELOG.md) — release history

## License

[MIT](LICENSE) © DoctorLai
