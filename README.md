# steem-posts

Archive the **posts and comments** of any Steem accounts into this repository, and
publish them as a fast, paginated **static website** on GitHub Pages.

- **Sync service** – fetches everything an account has written from the Steem
  blockchain (all the way back to 2016) and stores each post/comment as a Markdown
  file with YAML front matter: `posts/<account>/posts/…` and `posts/<account>/comments/…`.
  Later runs are incremental and only touch what changed.
- **Static site** – `/@<account>/posts` and `/@<account>/comments` with pagination, a
  page per post/comment, and Markdown + HTML rendered the way Steemit renders it.
  Images are hot-linked (their URLs are kept as they are, nothing is downloaded).
- **Automation** – GitHub Actions run the tests on every push/PR, sync the accounts
  **daily** (configurable), commit the new data and redeploy the site automatically.

With this repository's settings the archive is served at
`https://doctorlai.github.io/steem-posts/@justyy/posts` and
`https://doctorlai.github.io/steem-posts/@justyy/comments`.

```text
 Steem RPC nodes ──npm run sync──▶ posts/<account>/{posts,comments}/YYYY/MM/<permlink>.md
                                               │  (committed to git)
                                     npm run build
                                               ▼
                        _site/  (static HTML) ──GitHub Actions──▶ GitHub Pages
```

---

## Quick start (on your machine)

Requires **Node.js 22.12 or newer**.

```bash
npm ci                         # install dependencies
npm run sync -- justyy         # sync one or more accounts: npm run sync -- justyy ned
npm run build                  # generate the static site into _site/
npm run serve                  # preview at http://127.0.0.1:8080/
```

Open <http://127.0.0.1:8080/@justyy/posts>. `npm start` runs sync, build and serve in one go
(for the accounts listed in `config.json`).

## Publish on GitHub Pages with a daily sync (one-time setup)

1. **Enable Pages:** *Settings → Pages → Build and deployment → Source:* **GitHub Actions**.
2. **Choose the accounts:** edit `"accounts"` in [`config.json`](config.json) and push, **or**
   set a repository variable `STEEM_ACCOUNTS` (e.g. `justyy, ned`) under
   *Settings → Secrets and variables → Actions → Variables*. The variable wins over the file.
3. **Run the first sync:** *Actions → Sync Steem posts → Run workflow*. The first run
   downloads the full history (a minute or two for ~16,000 posts and comments), commits it
   and deploys the site.
4. Visit `https://<user>.github.io/<repo>/@<account>/posts`.

After that, the **Sync Steem posts** workflow runs every day, commits only what changed and
redeploys. Pushing to `main` (code, config or data) also rebuilds and redeploys the site.

> The workflows request the permissions they need (`contents: write` for committing,
> `pages: write` + `id-token: write` for deploying). If your organization forces read-only
> workflow tokens, allow write access under *Settings → Actions → General → Workflow
> permissions*.

## Syncing

```bash
npm run sync                                  # accounts from config.json / STEEM_ACCOUNTS
npm run sync -- justyy ned                    # these accounts only (overrides the config)
npm run sync -- justyy --type posts           # only posts (or --type comments)
npm run sync -- justyy --full                 # re-fetch the whole history
npm run sync -- justyy --node https://api.steemit.com   # use specific RPC node(s)
```

| Option | Meaning |
|---|---|
| `[account...]`, `-a, --account <name>` | Accounts to sync (repeatable, `@` optional). Overrides `STEEM_ACCOUNTS` and `config.json`. |
| `--full` | Walk the complete history instead of only recent items. |
| `-t, --type <posts\|comments>` | Limit to one content type (repeatable). |
| `--node <url>` | RPC node(s) to use (repeatable). Overrides `STEEM_NODES` and `config.json`. |
| `--data-dir <dir>` | Where to store data (default `posts`). |
| `-c, --config <file>` | Config file (default `./config.json`, or `$STEEM_POSTS_CONFIG`). |
| `-q, --quiet` / `-v, --verbose` | Less / more logging. |

**Which accounts are synced?** Command-line accounts → the `STEEM_ACCOUNTS` environment
variable (comma/space separated) → `"accounts"` in `config.json`.

**Full vs. incremental.** The first sync of an account walks its entire history (newest
first). Later syncs are *incremental*: they fetch new items and re-check everything created
within `sync.lookbackDays` (default 7) of the newest stored item, which picks up edits,
votes, replies and payouts of recent posts. Every `sync.fullSyncIntervalDays` (default 7) a
full sync runs automatically to catch edits of old posts. If a full sync is interrupted,
the next run does a full sync again, keeping what was already saved. Files are only
rewritten when their content changes, so commits stay small.

**Failover.** Requests go to the configured RPC nodes in order, sticking to a healthy node
and failing over (with retries and backoff) on errors, timeouts or bad responses. If one
account fails (e.g. it does not exist), the others are still synced and the command exits
with code 1.

Posts and comments that disappear from the chain (deleted) are **kept** in the archive.
To remove an account from the site, delete its folder under `posts/`.

### Data layout

```text
posts/
└── justyy/
    ├── account.json                      # profile + sync state
    ├── posts/2026/12/<permlink>.md       # root posts, by creation month
    └── comments/2026/12/<permlink>.md    # comments and replies
```

Each file is Markdown with YAML front matter. The body is stored **verbatim** – Steem
bodies may be Markdown, HTML, or a mix of both – and image URLs are left untouched:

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
`root_permlink`, `root_title` and `depth`. `children`, `votes` and `payout` (SBD, pending
or paid) are a snapshot from the last time the item was synced. Permlinks that are not safe
as file names or URLs (upper case, unicode, reserved words such as `posts`) are stored under
a sanitized name with a short hash; the real permlink is always in the front matter.

## The static site

`npm run build` turns everything under `posts/` into `_site/` – **every** account folder
found there gets pages, so synced data shows up without further configuration.

| URL | Page |
|---|---|
| `/` | All archived accounts |
| `/@<account>/posts` | Posts, newest first, `site.pageSize` per page (`…/posts/page/2/`, …) |
| `/@<account>/comments` | Comments with their context (reply to whom, on which post) |
| `/@<account>/<permlink>` | A single post or comment, like `https://steemit.com/@<account>/<permlink>` |

- Bodies are rendered like Steemit: Markdown with inline HTML, single line breaks kept,
  `<html>…</html>` bodies as raw HTML, bare image URLs shown as images, plain URLs,
  `@mentions` and `#tags` linked. Everything is sanitized (no scripts, event handlers or
  styles; embeds only from known video/audio hosts).
- Links between archived posts (e.g. to `https://steemit.com/@justyy/…`) point to the
  archive; other links go to the original front-end (`site.frontend`).
- All links are relative, so the site works under any base path. `--base-url` (set
  automatically on GitHub Pages) adds canonical links and a `sitemap.xml`.
- Rendering uses all CPU cores (up to 8); ~16,000 items build in well under a minute.

## Automation (GitHub Actions)

| Workflow | When | What |
|---|---|---|
| [`ci.yml`](.github/workflows/ci.yml) | every push and pull request | lint, tests (Node 22 & 24), build the site; on `main` also deploy |
| [`sync.yml`](.github/workflows/sync.yml) | daily at 03:17 UTC, or manually | sync, commit `posts/` changes, deploy |
| [`pages.yml`](.github/workflows/pages.yml) | called by the two above, or manually | build with the Pages base URL and deploy |

- **Change the schedule** by editing the `cron` line in
  [`sync.yml`](.github/workflows/sync.yml) (UTC), e.g. `'0 */6 * * *'` (every 6 hours) or
  `'17 3 * * 1'` (weekly). To pause syncing, disable the workflow in the Actions tab.
- **Manual runs** (*Actions → Sync Steem posts → Run workflow*) accept an `accounts` list
  and a `full` checkbox.
- **Repository variables** (optional): `STEEM_ACCOUNTS` overrides the accounts,
  `STEEM_NODES` overrides the RPC nodes.
- Commits are authored by `github-actions[bot]` with a summary such as
  `sync: @justyy: +1 posts, +3 comments, 2 updated`; the run's job summary shows a table.
- GitHub disables scheduled workflows in public repositories after 60 days without
  activity. The periodic full sync records its date in `account.json`, which normally
  produces a commit at least weekly; if the schedule ever gets disabled, re-enable it in the
  Actions tab.

### Running the sync elsewhere

The sync is a plain CLI, so any scheduler works, e.g. a crontab entry on your own server:

```cron
17 3 * * *  cd /srv/steem-posts && npm run sync --silent && git add -A posts && git commit -qm "sync" && git push -q
```

## Configuration reference

All keys of [`config.json`](config.json) are optional.

| Key | Default | Description |
|---|---|---|
| `accounts` | `[]` | Accounts to sync. |
| `dataDir` | `"posts"` | Data directory (relative to the config file). |
| `nodes` | public Steem nodes | RPC endpoints, tried in order with failover. |
| `sync.types` | `["posts", "comments"]` | Content types to sync. |
| `sync.lookbackDays` | `7` | Incremental syncs re-check items created this many days before the newest stored item. |
| `sync.fullSyncIntervalDays` | `7` | Run a full sync automatically after this many days (`0` = never). |
| `sync.batchSize` | `100` | Items per API request (2–100). |
| `sync.timeoutMs` | `30000` | Per-request timeout. |
| `sync.retries` | `3` | Extra attempts after every node was tried once. |
| `site.title` / `site.description` | | Shown on the landing page and in page titles. |
| `site.outDir` | `"_site"` | Build output directory. |
| `site.pageSize` | `20` | Posts/comments per listing page. |
| `site.baseUrl` | `""` | Public URL (set automatically on GitHub Pages via `--base-url`). |
| `site.frontend` | `"https://steemit.com"` | Front-end used for external links (`@mentions`, `#tags`, "View on …"). |
| `site.repoUrl` | auto on GitHub Actions | Repository URL for "Markdown source" links. |
| `site.branch` | `"main"` | Branch used in "Markdown source" links. |

Environment variables: `STEEM_ACCOUNTS`, `STEEM_NODES`, `STEEM_POSTS_CONFIG` (config path).

## Development

```bash
npm test        # unit + end-to-end tests (mock Steem node, no network needed)
npm run lint    # ESLint
```

| Path | Purpose |
|---|---|
| `src/cli.js` | `sync`, `build`, `serve` commands |
| `src/sync.js`, `src/steem/` | RPC client with failover, paginated listing, normalization |
| `src/store.js` | file layout, front matter, safe file names |
| `src/render.js` | Steem-flavoured Markdown/HTML rendering and sanitization |
| `src/site/` | static site generator, templates, CSS |
| `test/` | `node:test` suites; `test/helpers/steem.js` emulates a hivemind node |

## Troubleshooting

- **Requests fail or time out** – public nodes come and go. Add or reorder `nodes` in
  `config.json`, set `STEEM_NODES`, or pass `--node`.
- **"GitHub Pages is not enabled" warning** in the deploy job – set *Settings → Pages →
  Source* to **GitHub Actions**, then re-run *Actions → Deploy site*.
- **An edited old post is not updated** – it will be picked up by the next periodic full
  sync, or run `npm run sync -- <account> --full` (or the workflow with *full* checked).
