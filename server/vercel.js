// Adapter that exposes the shared LearnHub API router as Vercel Functions.
// Vercel's file-system routing maps each file under api/ to one endpoint, so
// each endpoint file declares its canonical /api/... path through this helper.
import { handleApi } from './api.js';

const getRawPathname = (req) => {
  const raw = req.url || '/';
  const q = raw.indexOf('?');
  const pathname = q >= 0 ? raw.slice(0, q) : raw;
  return pathname.startsWith('/') ? pathname : `/${pathname}`;
};

export const createVercelHandler = ({ route, resolvePath } = {}) => async (req, res) => {
  let pathname = route || '/api/health';
  if (typeof resolvePath === 'function') {
    const resolved = resolvePath(getRawPathname(req), req.query || {});
    if (resolved) pathname = resolved;
  }

  let url;
  try {
    url = new URL(pathname, 'http://localhost');
  } catch {
    res.statusCode = 400;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');
    res.end(JSON.stringify({ error: 'bad_request' }));
    return;
  }

  await handleApi(req, res, url);
};
