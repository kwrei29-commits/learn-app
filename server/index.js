// Standalone production server: serves the built Vite app + the LearnHub API.
// Usage: npm run build && npm start   (PORT defaults to 4173)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { handleApi } from './api.js';

const serverDir = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.join(serverDir, '..');
const distDir = path.join(projectRoot, 'dist');
const port = Number(process.env.PORT) || 4173;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.mp3': 'audio/mpeg',
  '.webmanifest': 'application/manifest+json',
  '.txt': 'text/plain; charset=utf-8',
};

const sendJson = (res, status, data) => {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(data));
};

const serveFile = (res, filePath) => {
  const ext = path.extname(filePath).toLowerCase();
  res.statusCode = 200;
  res.setHeader('Content-Type', MIME[ext] || 'application/octet-stream');
  fs.createReadStream(filePath).pipe(res);
};

const server = http.createServer(async (req, res) => {
  const started = Date.now();
  let url;
  try {
    url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  } catch {
    sendJson(res, 400, { error: 'bad_request' });
    return;
  }

  if (url.pathname === '/api' || url.pathname.startsWith('/api/')) {
    try {
      await handleApi(req, res, url);
    } catch (error) {
      console.error('[LearnHub server] API error:', JSON.stringify({
        method: req.method,
        path: url.pathname,
        message: error?.message || String(error),
        stack: error?.stack,
      }));
      if (!res.headersSent) sendJson(res, 500, { error: 'server_error' });
      else res.end();
    } finally {
      const ms = Date.now() - started;
      if (ms > 500 || res.statusCode >= 400) {
        console.log(`[LearnHub API] ${req.method} ${url.pathname} ${res.statusCode} ${ms}ms`);
      }
    }
    return;
  }

  if (!fs.existsSync(distDir)) {
    sendJson(res, 503, { error: 'build_missing', message: 'Jalankan "npm run build" terlebih dahulu.' });
    return;
  }

  const safePath = path.normalize(decodeURIComponent(url.pathname)).replace(/^([/\\])+/, '');
  const filePath = path.join(distDir, safePath);
  if (!filePath.startsWith(distDir)) {
    res.statusCode = 403;
    res.end('Forbidden');
    return;
  }

  if (safePath && fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    serveFile(res, filePath);
    return;
  }

  // SPA fallback
  serveFile(res, path.join(distDir, 'index.html'));
});

server.listen(port, () => {
  console.log(`LearnHub production server running at http://localhost:${port}`);
});
