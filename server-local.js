import http from 'http';
import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf',
  '.woff2': 'font/woff2'
};

const COMPRESSIBLE = new Set(['.html', '.css', '.js', '.json', '.svg']);
const PORT = Number(process.env.PORT || 3000);

const server = http.createServer((req, res) => {
  const parsedUrl = new URL(req.url, `http://${req.headers.host}`);
  let relPath = decodeURIComponent(parsedUrl.pathname);
  if (relPath === '/') relPath = '/index.html';

  const filePath = path.normalize(path.join(__dirname, relPath));
  if (!filePath.startsWith(__dirname)) {
    res.writeHead(403);
    return res.end('Forbidden');
  }

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(err.code === 'ENOENT' ? 404 : 500, { 'Content-Type': 'text/html; charset=utf-8' });
      return res.end(err.code === 'ENOENT' ? '<h1>404 Not Found</h1>' : 'Server Error');
    }
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME[ext] || 'application/octet-stream';
    const cacheHeader = ['.html', '.css', '.js'].includes(ext) ? 'no-cache' : 'public, max-age=31536000, immutable';
    const acceptsGzip = String(req.headers['accept-encoding'] || '').includes('gzip');

    if (acceptsGzip && COMPRESSIBLE.has(ext) && content.length > 1024) {
      const gz = zlib.gzipSync(content, { level: 6 });
      res.writeHead(200, {
        'Content-Type': contentType,
        'Content-Encoding': 'gzip',
        'Content-Length': gz.length,
        'Cache-Control': cacheHeader
      });
      return res.end(gz);
    }

    res.writeHead(200, {
      'Content-Type': contentType,
      'Content-Length': content.length,
      'Cache-Control': cacheHeader
    });
    res.end(content);
  });
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Static Portfolio server running at http://127.0.0.1:${PORT}`);
});
