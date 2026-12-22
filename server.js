// Транскорп ЕООД — фирмен уебсайт. Статичен сървър без външни пакети.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(fileURLToPath(new URL('.', import.meta.url)), 'public');
const port = Number(process.env.PORT || 3000);

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
};

// Чисти адреси: /privacy, /en, /en/privacy
const routes = {
  '/': 'index.html',
  '/en': 'en/index.html',
  '/en/': 'en/index.html',
  '/privacy': 'privacy.html',
  '/privacy/': 'privacy.html',
  '/en/privacy': 'en/privacy.html',
  '/en/privacy/': 'en/privacy.html',
};

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    let path = decodeURIComponent(url.pathname);
    if (routes[path]) path = '/' + routes[path];
    const file = normalize(join(root, path));
    if (!file.startsWith(root)) throw new Error('bad path');
    const data = await readFile(file);
    const type = types[extname(file)] || 'application/octet-stream';
    const cache = extname(file) === '.html' ? 'no-cache' : 'public, max-age=86400';
    res.writeHead(200, {
      'Content-Type': type,
      'Cache-Control': cache,
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
    });
    res.end(req.method === 'HEAD' ? undefined : data);
  } catch {
    try {
      const data = await readFile(join(root, '404.html'));
      res.writeHead(404, { 'Content-Type': types['.html'] });
      res.end(data);
    } catch {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('404');
    }
  }
});

server.listen(port, () => console.log(`Transcorp website: http://localhost:${port}`));
