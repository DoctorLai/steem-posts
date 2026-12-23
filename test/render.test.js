import assert from 'node:assert/strict';
import { test } from 'vitest';
import {
  createLinkResolver,
  excerpt,
  isImageUrl,
  renderBody,
  ROOT_TOKEN,
  withRoot,
} from '../src/render.js';
import { createChunkRenderer } from '../src/site/render-pool.js';

const resolveLocal = createLinkResolver({
  frontend: 'https://steemit.com',
  accounts: new Set(['alice']),
  items: new Map([
    ['alice/hello', 'hello'],
    ['alice/re-1', 're-1'],
  ]),
});
const render = (body) => {
  const result = renderBody(body, { resolveLocal });
  return { ...result, html: withRoot(result.html, '../../') };
};

test('renders Markdown like Steemit: inline HTML, single newlines as line breaks', () => {
  const { html, text } = render(
    '# Title\n\nline one\nline two **bold**\n\n<center>![pic](https://x.example/a.png)</center>'
  );
  assert.match(html, /<h1>Title<\/h1>/);
  assert.match(html, /line one<br \/>\nline two <strong>bold<\/strong>/);
  assert.match(
    html,
    /<center><img src="https:\/\/x.example\/a.png" alt="pic"[^>]*loading="lazy"[^>]*referrerpolicy="no-referrer"/
  );
  assert.equal(text, 'Title line one line two bold');
});

test('treats <html>-wrapped bodies as raw HTML (no Markdown processing)', () => {
  const { html } = render(
    '<html>\n<p>Hello *not italic* <b>bold</b></p>\n\n    <p>indented, not code</p>\n</html>'
  );
  assert.match(html, /<p>Hello \*not italic\* <b>bold<\/b><\/p>/);
  assert.match(html, /<p>indented, not code<\/p>/);
  assert.doesNotMatch(html, /<pre>|<code>/);
});

test('turns bare URLs into images or links, but not inside links or code', () => {
  const { html, images } = render(
    'Look https://cdn.steemitimages.com/DQmX/photo and https://example.com/page.\n\n`https://x.example/a.png` <a href="https://e.example">https://e.example/b.png</a>\n\n详见https://justyy.com/archives/1。谢谢'
  );
  assert.match(html, /<img src="https:\/\/cdn.steemitimages.com\/DQmX\/photo"/);
  assert.match(
    html,
    /<a href="https:\/\/example.com\/page" rel="nofollow noopener noreferrer">https:\/\/example.com\/page<\/a>\./
  );
  assert.match(html, /<code>https:\/\/x.example\/a.png<\/code>/);
  assert.match(
    html,
    /<a href="https:\/\/e.example\/" rel="nofollow noopener noreferrer">https:\/\/e.example\/b.png<\/a>/
  );
  assert.match(
    html,
    /详见<a href="https:\/\/justyy.com\/archives\/1"[^>]*>https:\/\/justyy.com\/archives\/1<\/a>。谢谢/
  );
  assert.deepEqual(images, ['https://cdn.steemitimages.com/DQmX/photo']);
});

test('links @mentions and #tags, locally when the account is archived', () => {
  const { html } = render(
    'Hi @alice, @Bob-1 and @ab. Mail foo@bar.com #steem #123'
  );
  assert.match(html, /<a href="..\/..\/@alice\/">@alice<\/a>/);
  assert.match(
    html,
    /<a href="https:\/\/steemit.com\/@bob-1" rel="nofollow noopener noreferrer">@Bob-1<\/a>/
  );
  assert.match(html, /and @ab\./);
  assert.match(html, /foo@bar.com/);
  assert.match(
    html,
    /<a href="https:\/\/steemit.com\/trending\/steem"[^>]*>#steem<\/a> #123/
  );
});

test('rewrites Steemit links to archived content and resolves relative links', () => {
  const { html } = render(
    '[a](https://steemit.com/cn/@alice/hello) [b](/@alice/hello) [c](https://steemit.com/@bob/x) [d](/trending/life) [e](#top) [f](https://steemit.com/blog/@bob/root#@alice/re-1) [g](https://steemit.com/@alice/comments)'
  );
  assert.match(html, /<a href="..\/..\/@alice\/hello\/">a<\/a>/);
  assert.match(html, /<a href="..\/..\/@alice\/hello\/">b<\/a>/);
  assert.match(
    html,
    /<a href="https:\/\/steemit.com\/@bob\/x" rel="nofollow noopener noreferrer">c<\/a>/
  );
  assert.match(
    html,
    /<a href="https:\/\/steemit.com\/trending\/life" rel="nofollow noopener noreferrer">d<\/a>/
  );
  assert.match(html, /<a href="#top">e<\/a>/);
  assert.match(html, /<a href="..\/..\/@alice\/re-1\/">f<\/a>/);
  assert.match(html, /<a href="..\/..\/@alice\/comments\/">g<\/a>/);
});

test('sanitizes dangerous markup', () => {
  const { html } = render(
    [
      '<script>alert(1)</script><img src=x onerror="alert(2)"><img src="data:image/png;base64,AAAA">',
      '<a href="javascript:alert(3)">js</a> <a href="https://ok.example" onclick="alert(4)">ok</a>',
      '<div class="pull-left evil" style="position:fixed;text-align:center">d</div><p style="color:red">p</p>',
      '<iframe src="https://evil.example/x"></iframe><iframe src="http://www.youtube.com/embed/abc"></iframe>',
      '<svg onload="alert(5)"><circle /></svg><form action="https://evil.example"><input></form><style>body{}</style>',
      '[x](javascript:alert(6)) ![y](javascript:alert(7)) <a href="vbscript:x">v</a>',
    ].join('\n\n')
  );
  assert.doesNotMatch(
    html,
    /<script|<svg|<form|<input|<style|\son\w+=|(?:href|src)="\s*(?:javascript|vbscript|data):|style=|position:fixed|color:red|class="[^"]*evil/i
  );
  assert.match(html, /<a>js<\/a>/);
  assert.match(
    html,
    /\[x\]\(javascript:alert\(6\)\)/,
    'unsafe Markdown links stay inert text'
  );
  assert.match(html, /<div class="pull-left text-center">d<\/div>/);
  assert.match(
    html,
    /<a href="https:\/\/evil.example\/x" rel="nofollow noopener noreferrer">https:\/\/evil.example\/x<\/a>/
  );
  assert.match(
    html,
    /<iframe src="https:\/\/www.youtube.com\/embed\/abc" loading="lazy"><\/iframe>/
  );
});

test('drops HTML comments without swallowing the rest of the post', () => {
  const { html } = render('a <!-- hidden --> b\n\nc <!-- unclosed\n\nd');
  assert.doesNotMatch(html, /hidden/);
  assert.match(html, /c &lt;!-- unclosed/);
  assert.match(html, /<p>d<\/p>/);
  assert.equal(
    render('a <!<!-- x -->-- hidden --> b').html,
    render('a <!-- hidden --> b').html
  );
});

test('ROOT_TOKEN placeholders are substituted per page', () => {
  const { html } = renderBody('@alice', { resolveLocal });
  assert.ok(html.includes(ROOT_TOKEN));
  assert.match(withRoot(html, './'), /href=".\/@alice\/"/);
  assert.throws(() => withRoot(html, ''), /non-empty/);
});

test('isImageUrl and excerpt helpers', () => {
  assert.ok(isImageUrl('https://x.example/a.JPG?size=2'));
  assert.ok(
    isImageUrl(
      'https://ipfs.io/ipfs/QmXoypizjW3WknFiJnKLwHCnL72vedxjQkDDP1mXWo6uco'
    )
  );
  assert.ok(!isImageUrl('https://x.example/page.html'));
  assert.ok(!isImageUrl('ftp://x.example/a.png'));
  assert.equal(excerpt('short', 10), 'short');
  assert.equal(excerpt('one two three four five six', 15), 'one two three…');
});

test('chunk renderer output can use another thread placeholder', () => {
  const options = {
    frontend: 'https://steemit.com',
    accounts: ['alice'],
    slugs: [['alice/hello', 'hello']],
    textLimit: 100,
  };
  const [local] = createChunkRenderer(options)(['[x](/@alice/hello)']);
  assert.ok(local.html.includes(`${ROOT_TOKEN}@alice/hello/`));
  const [remote] = createChunkRenderer({ ...options, rootToken: 'OTHER/' })([
    '[x](/@alice/hello)',
  ]);
  assert.match(remote.html, /href="OTHER\/@alice\/hello\/"/);
  assert.equal(remote.text, 'x');
});
