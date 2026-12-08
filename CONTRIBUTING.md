# Contributing to steem-posts

Thanks for your interest in improving steem-posts! Bug reports, translations,
documentation fixes and new features are all welcome.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [Testing](#testing)
- [Adding a Translation](#adding-a-translation)
- [Changing the Data Format](#changing-the-data-format)
- [Commit & Pull Request Guidelines](#commit--pull-request-guidelines)

## Code of Conduct

This project follows the [Contributor Covenant](./CODE_OF_CONDUCT.md). By
participating you agree to uphold it.

## Getting Started

You need **Node.js 22.12 or newer** (`.nvmrc` pins the major version).

```bash
# 1. Fork and clone the repository
git clone https://github.com/<you>/steem-posts.git
cd steem-posts

# 2. Install dependencies
nvm use        # optional, picks the Node.js version from .nvmrc
npm ci

# 3. Sync a small account and preview the site
npm run sync -- <account>
npm run preview          # build + serve at http://127.0.0.1:8080/
```

Synced data goes to `posts/`. Avoid committing large test syncs to your pull
request — the archive data on `main` is maintained by the sync workflow.

## Development Workflow

1. Create a branch: `git checkout -b feat/my-change`.
2. Make your change, with tests where it makes sense.
3. Run `npm run check` — the same checks as CI (format, lint, coverage, build).
4. Update `README.md` / `CHANGELOG.md` if users will notice the change.
5. Open a pull request and fill in the template.

## Available Scripts

| Command              | What it does                                                                          |
| -------------------- | ------------------------------------------------------------------------------------- |
| `npm run sync`       | Sync posts/comments from the Steem blockchain into `posts/`                           |
| `npm run build`      | Generate the static site into `_site/`                                                |
| `npm run serve`      | Serve `_site/` locally like GitHub Pages                                              |
| `npm run preview`    | `build` + `serve`                                                                     |
| `npm start`          | `sync` + `build` + `serve`                                                            |
| `npm test`           | Run the test suite once (Vitest)                                                      |
| `npm run test:watch` | Run the tests in watch mode                                                           |
| `npm run coverage`   | Run the tests with coverage; fails below 80% (lines, statements, functions, branches) |
| `npm run lint`       | ESLint                                                                                |
| `npm run lint:fix`   | ESLint with automatic fixes                                                           |
| `npm run format`     | Check formatting with Prettier                                                        |
| `npm run format:fix` | Format all files with Prettier                                                        |
| `npm run check`      | `format` + `lint` + `coverage` + `build` (what CI enforces)                           |
| `npm run ci`         | Alias for `npm run check`                                                             |
| `npm run clean`      | Remove `_site/` and `coverage/`                                                       |

## Project Structure

| Path                 | Purpose                                                                 |
| -------------------- | ----------------------------------------------------------------------- |
| `src/cli.js`         | Command-line interface (`sync`, `build`, `serve`)                       |
| `src/config.js`      | Loads and validates `config.json`, environment variables and flags      |
| `src/steem/`         | JSON-RPC client with failover, paginated listings, normalization        |
| `src/sync.js`        | Full / incremental sync orchestration and sync state                    |
| `src/store.js`       | File layout, YAML front matter, safe file names, atomic writes          |
| `src/render.js`      | Steem-flavoured Markdown/HTML rendering and sanitization                |
| `src/site/`          | Static site generator: `build.js`, `templates.js`, feeds, render pool   |
| `src/site/assets/`   | `style.css` and the client script `app.js` (language, theme, search)    |
| `src/site/lang/`     | UI translations (`<code>.json`) and language helpers (`index.js`)       |
| `src/serve.js`       | Local static server                                                     |
| `src/version.js`     | Version shown in the site footer (commit date + hash)                   |
| `test/`              | Vitest suites; `test/helpers/steem.js` emulates a Steem (hivemind) node |
| `.github/workflows/` | CI, coverage, deployment, daily sync and badge workflows                |

## Testing

- Tests use [Vitest](https://vitest.dev/) with `node:assert`. They never touch
  the network: `test/helpers/steem.js` provides an in-memory Steem node (also
  servable over HTTP) that reproduces hivemind's pagination quirks.
- `*.dom.test.js` files run in [jsdom](https://github.com/jsdom/jsdom) and test
  the client script against real generated pages.
- `npm run coverage` enforces at least **80%** line, statement, function and
  branch coverage (configured in `vitest.config.js`). Pull requests get a
  coverage report comment from the **Test Coverage** workflow.
- Prefer tests that would fail without your change; avoid testing constants or
  framework behavior.

## Adding a Translation

The site UI is translated into 25 languages. Each language is a flat JSON file
in `src/site/lang/` with exactly the same keys as `en.json`.

1. Copy `src/site/lang/en.json` to `src/site/lang/<code>.json` (use a BCP 47
   code such as `ko` or `zh-TW`) and translate the values. Keep
   `{placeholders}` such as `{page}` or `{site}` unchanged.
2. Add the language to `LANGUAGES` in `src/site/lang/index.js` with its native
   name and text direction (`'rtl'` for right-to-left scripts). If it is
   right-to-left, also add it to `RTL_LANGUAGES` in `src/site/assets/app.js`.
3. Run `npm test`. The translation tests check that every file has the same
   keys and placeholders as English.

To fix a translation, edit the value in the language's JSON file. To add a new
UI string, add the key to **every** language file.

## Changing the Data Format

The archive in `posts/` is long-lived data. Changing how files are named
(`slugFor`), where they live (`itemRelativePath`) or the front matter fields
can duplicate or orphan existing files. If you need such a change, describe the
migration in your pull request and the changelog.

## Commit & Pull Request Guidelines

- Use clear, imperative commit messages; prefixes such as `feat:`, `fix:`,
  `docs:`, `test:`, `refactor:` and `chore:` are encouraged.
- Keep pull requests focused on one change.
- Make sure `npm run check` passes and update the documentation and
  `CHANGELOG.md` (under **Unreleased**) when relevant.
