import { createReadStream } from 'node:fs';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
};

async function stat(file) {
  try {
    return await fs.stat(file);
  } catch {
    return null;
  }
}

/**
 * Creates an HTTP server that serves `dir` the way GitHub Pages does:
 * `/foo` redirects to `/foo/` when `foo/index.html` exists, `/foo` falls back
 * to `foo.html`, and unknown paths get `404.html` with status 404.
 *
 * @param {string} dir directory to serve.
 * @returns {http.Server}
 */
export function createStaticServer(dir) {
  const root = path.resolve(dir);
  return http.createServer(async (req, res) => {
    try {
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        res.writeHead(405, { allow: 'GET, HEAD' }).end();
        return;
      }
      const url = new URL(req.url, 'http://localhost');
      let pathname;
      try {
        pathname = decodeURIComponent(url.pathname);
      } catch {
        res.writeHead(400).end('Bad request');
        return;
      }
      const target = path.resolve(root, `.${pathname}`);
      if (target !== root && !target.startsWith(root + path.sep)) {
        res.writeHead(403).end('Forbidden');
        return;
      }

      let file = target;
      let info = await stat(file);
      if (info?.isDirectory()) {
        if (!pathname.endsWith('/')) {
          res
            .writeHead(301, { location: `${url.pathname}/${url.search}` })
            .end();
          return;
        }
        file = path.join(target, 'index.html');
        info = await stat(file);
      } else if (!info && !pathname.endsWith('/')) {
        file = `${target}.html`;
        info = await stat(file);
      }

      let status = 200;
      if (!info?.isFile()) {
        status = 404;
        file = path.join(root, '404.html');
        info = await stat(file);
        if (!info?.isFile()) {
          res
            .writeHead(404, { 'content-type': TYPES['.txt'] })
            .end('Not found');
          return;
        }
      }
      res.writeHead(status, {
        'content-type':
          TYPES[path.extname(file).toLowerCase()] ?? 'application/octet-stream',
        'content-length': info.size,
        'cache-control': 'no-cache',
      });
      if (req.method === 'HEAD') {
        res.end();
        return;
      }
      createReadStream(file)
        .on('error', () => res.destroy())
        .pipe(res);
    } catch (error) {
      if (!res.headersSent)
        res.writeHead(500).end(String(error?.message ?? error));
      else res.destroy();
    }
  });
}
