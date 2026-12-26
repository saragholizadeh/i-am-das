import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join } from 'node:path';

// A small web server for the click tests. It works like GitHub Pages: the app can be in a subfolder,
// and an unknown address shows the page 404.html.
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const OUT = join(import.meta.dirname, '../../out');
const TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.woff2': 'font/woff2',
};

createServer(async (request, response) => {
  const { pathname } = new URL(request.url!, 'http://127.0.0.1');
  const name = pathname.endsWith('/') ? `${pathname}index.html` : pathname;
  try {
    if (!name.startsWith(`${BASE}/`)) throw new Error('This address is not in the subfolder of the app.');
    const file = await readFile(join(OUT, name.slice(BASE.length)));
    response.writeHead(200, { 'Content-Type': TYPES[extname(name)] ?? 'application/octet-stream' }).end(file);
  } catch {
    const page = await readFile(join(OUT, '404.html'));
    response.writeHead(404, { 'Content-Type': TYPES['.html'] }).end(page);
  }
}).listen(4173, '127.0.0.1');
