import fs from 'node:fs/promises';
import path from 'node:path';

const CONFIG_PATH = process.env.STEEM_POSTS_CONFIG || path.join(process.cwd(), 'config', 'default.json');

async function loadConfig() {
  const raw = await fs.readFile(CONFIG_PATH, 'utf8');
  const config = JSON.parse(raw);

  if (!config?.authors?.length) {
    throw new Error('Config must include at least one author in "authors".');
  }

  return {
    rpcUrl: config.rpcUrl || 'https://api.steemit.com',
    authors: config.authors,
    outputDir: config.outputDir || 'posts',
    maxPostsPerAuthor: Number(config.maxPostsPerAuthor || 100)
  };
}

async function rpcCall(rpcUrl, method, params) {
  const body = {
    id: 1,
    jsonrpc: '2.0',
    method,
    params
  };

  const response = await fetch(rpcUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });

  if (!response.ok) {
    throw new Error(`RPC call failed with HTTP ${response.status}`);
  }

  const json = await response.json();

  if (json.error) {
    throw new Error(`RPC error: ${JSON.stringify(json.error)}`);
  }

  return json.result;
}

function normalizeDate(created) {
  const date = new Date(created.endsWith('Z') ? created : `${created}Z`);
  const year = String(date.getUTCFullYear());
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  const iso = date.toISOString();
  return { year, month, day, iso };
}

function parseTags(jsonMetadata) {
  if (!jsonMetadata) return [];
  try {
    const metadata = JSON.parse(jsonMetadata);
    if (Array.isArray(metadata?.tags)) {
      return metadata.tags.filter(Boolean);
    }
  } catch {
    return [];
  }
  return [];
}

function escapeSql(value) {
  return String(value ?? '').replaceAll("'", "''");
}

function buildMarkdown(post) {
  const tags = parseTags(post.json_metadata);
  const normalized = normalizeDate(post.created);

  return [
    `# ${post.title || post.permlink}`,
    '',
    `- Author: @${post.author}`,
    `- Permlink: ${post.permlink}`,
    `- Datetime (UTC): ${normalized.iso}`,
    `- Tags: ${tags.length ? tags.join(', ') : 'N/A'}`,
    '',
    '---',
    '',
    post.body || ''
  ].join('\n');
}

function buildSqlInsert(post) {
  const tags = parseTags(post.json_metadata).join(',');
  const normalized = normalizeDate(post.created);

  return `INSERT INTO steem_posts (author, permlink, title, tags, datetime_utc, category, url) VALUES ('${escapeSql(post.author)}', '${escapeSql(post.permlink)}', '${escapeSql(post.title)}', '${escapeSql(tags)}', '${escapeSql(normalized.iso)}', '${escapeSql(post.category || '')}', '${escapeSql(post.url || '')}');`;
}

async function fetchPostsForAuthor(rpcUrl, author, limit) {
  const posts = [];
  let startPermlink = '';

  while (posts.length < limit) {
    const batch = await rpcCall(rpcUrl, 'condenser_api.get_discussions_by_blog', [{
      tag: author,
      limit: Math.min(100, limit - posts.length),
      start_author: author,
      start_permlink: startPermlink
    }]);

    if (!batch.length) break;

    const filtered = startPermlink
      ? batch.filter((post) => post.permlink !== startPermlink)
      : batch;

    if (!filtered.length) break;

    posts.push(...filtered);
    startPermlink = filtered[filtered.length - 1].permlink;

    if (filtered.length < 2) break;
  }

  return posts;
}

async function writeAuthorIndexes(authorRoot, author, posts) {
  const grouped = new Map();

  for (const post of posts) {
    const { year, month, day } = normalizeDate(post.created);
    const yearKey = year;
    const link = `./${year}/${month}/${day}-${post.permlink}.md`;

    if (!grouped.has(yearKey)) {
      grouped.set(yearKey, []);
    }

    grouped.get(yearKey).push({
      title: post.title || post.permlink,
      created: normalizeDate(post.created).iso,
      link
    });
  }

  const years = [...grouped.keys()].sort((a, b) => Number(b) - Number(a));
  const lines = [`# @${author} posts`, ''];

  for (const year of years) {
    lines.push(`## ${year}`);

    const yearPosts = grouped.get(year).sort((a, b) => b.created.localeCompare(a.created));

    for (const post of yearPosts) {
      lines.push(`- ${post.created} - [${post.title}](${post.link})`);
    }

    lines.push('');
  }

  await fs.writeFile(path.join(authorRoot, 'index.md'), lines.join('\n'), 'utf8');
}

async function main() {
  const config = await loadConfig();
  await fs.mkdir(config.outputDir, { recursive: true });

  const sqlLines = [
    'CREATE TABLE IF NOT EXISTS steem_posts (',
    '  id INTEGER PRIMARY KEY AUTOINCREMENT,',
    '  author TEXT NOT NULL,',
    '  permlink TEXT NOT NULL,',
    '  title TEXT NOT NULL,',
    '  tags TEXT,',
    '  datetime_utc TEXT NOT NULL,',
    '  category TEXT,',
    '  url TEXT,',
    '  UNIQUE(author, permlink)',
    ');',
    ''
  ];

  for (const author of config.authors) {
    const posts = await fetchPostsForAuthor(config.rpcUrl, author, config.maxPostsPerAuthor);
    const authorDir = path.join(config.outputDir, `@${author}`);
    await fs.mkdir(authorDir, { recursive: true });

    for (const post of posts) {
      const { year, month, day } = normalizeDate(post.created);
      const yearDir = path.join(authorDir, year, month);
      await fs.mkdir(yearDir, { recursive: true });

      const filename = `${day}-${post.permlink}.md`;
      const filepath = path.join(yearDir, filename);

      await fs.writeFile(filepath, buildMarkdown(post), 'utf8');
      sqlLines.push(buildSqlInsert(post));
    }

    await writeAuthorIndexes(authorDir, author, posts);
    console.log(`@${author}: wrote ${posts.length} posts`);
  }

  const sqlFile = path.join(config.outputDir, 'index.sql');
  await fs.writeFile(sqlFile, sqlLines.join('\n'), 'utf8');

  console.log(`SQL index written to ${sqlFile}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
