# steem-posts

Steem posts backup utility in Node.js.

It fetches blog posts for one or more configured Steem authors and writes:

- Markdown files per post at:
  - `posts/@author_name/YYYY/MM/DD-permlink.md`
- Author index files:
  - `posts/@author_name/index.md` (posts grouped by year, newest year first)
- SQL import script:
  - `posts/index.sql`

This layout is ready to publish to GitHub Pages for static backup browsing.

## Requirements

- Node.js 18+

## Configuration

Edit `config/default.json`:

```json
{
  "rpcUrl": "https://api.steemit.com",
  "authors": ["author_name1", "author_name2"],
  "outputDir": "posts",
  "maxPostsPerAuthor": 100
}
```

You can also override config path with:

- `STEEM_POSTS_CONFIG=/path/to/config.json`

## Run

```bash
npm run sync
```

## PM2

`ecosystem.config.cjs` is included. Example:

```bash
pm2 start ecosystem.config.cjs
```

The default schedule in the config restarts hourly (`cron_restart: "0 * * * *"`).

## SQL schema

`posts/index.sql` contains:

- `CREATE TABLE IF NOT EXISTS steem_posts (...)`
- one `INSERT` statement per fetched post with:
  - `author`
  - `permlink`
  - `title`
  - `tags`
  - `datetime_utc`
  - `category`
  - `url`
