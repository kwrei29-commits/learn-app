// Connect middleware used by Vite dev/preview servers.
import { handleApi } from './api.js';

export const createApiMiddleware = () => (req, res, next) => {
  const rawUrl = req.url || '';
  if (!rawUrl.startsWith('/api')) return next();

  let url;
  try {
    url = new URL(rawUrl, 'http://localhost');
  } catch {
    return next();
  }

  Promise.resolve(handleApi(req, res, url)).catch((error) => {
    console.error('[LearnHub API middleware]', error);
    if (!res.headersSent) {
      res.statusCode = 500;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.end(JSON.stringify({ error: 'server_error' }));
    } else {
      try { res.end(); } catch { /* ignore */ }
    }
  });
};
