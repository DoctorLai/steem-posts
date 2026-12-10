# Security Policy

## Supported Versions

This project is deployed from the `main` branch and uses date-based versions
(see [CHANGELOG.md](./CHANGELOG.md)). Only the latest version on `main` receives
security fixes.

| Version             | Supported |
| ------------------- | --------- |
| Latest `main`       | ✅        |
| Older commits / 1.x | ❌        |

## Reporting a Vulnerability

**Please do not report security vulnerabilities through public GitHub issues.**

Instead, use GitHub's private vulnerability reporting:

1. Go to the [Security tab](https://github.com/DoctorLai/steem-posts/security)
   of this repository.
2. Click **"Report a vulnerability"** and provide the details.

Please include:

- A description of the vulnerability and its impact.
- Steps to reproduce (a minimal proof of concept is ideal, e.g. the body of a
  Steem post that triggers it).
- Any known mitigations or workarounds.

We aim to acknowledge reports within a few days and will keep you informed of
the progress toward a fix.

## Scope & Notes

steem-posts has two parts, and the most relevant classes of issues are:

- **The generated website** renders untrusted content written by anyone on the
  Steem blockchain. Bodies are converted from Markdown/HTML and then passed
  through [`sanitize-html`](https://github.com/apostrophecms/sanitize-html)
  with a strict allowlist: no scripts, event handlers, `style` attributes,
  forms or `javascript:`/`data:` URLs; embeds are limited to known video and
  audio hosts. Titles, profile fields and search results are always inserted
  as escaped text. Cross-site scripting through post content, titles, tags or
  profile metadata is in scope.
- **Comments** are provided by Disqus through its official embed and count
  scripts. Vulnerabilities in Disqus itself should be reported to Disqus; how
  the archive embeds it (for example a post title reaching the thread's
  configuration) is in scope.
- **The sync service** only reads public data from public Steem RPC nodes. It
  never needs keys or passwords — do not put private keys in `config.json` or in
  repository secrets for this project. Malformed or hostile RPC responses
  (e.g. path traversal through permlinks, which are mapped to safe file names)
  are in scope.

The GitHub Actions workflows request only the permissions they need:
`ci.yaml` only reads the repository, `coverage.yaml` can also comment on pull
requests, `sync.yaml` and `languages.yaml` have `contents: write` to commit
synced data to the `automation/steem-sync` branch and to publish the badge to
the `badges` branch. `sync.yaml` also has `pull-requests: write` to create or
update its PR without bypassing protection on `main`. `deploy.yaml` has the
`pages: write` and `id-token: write` permissions that GitHub Pages deployments
require, and runs after changes are merged into `main`. Third-party actions
are pinned to full commit SHAs, and the sync job doesn't keep its token in
`.git/config` while `npm ci` and the sync run. Dependencies and pinned actions
are kept up to date by Dependabot.
