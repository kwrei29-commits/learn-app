import { createVercelHandler } from '../server/vercel.js';

// Single Vercel Function for all social endpoints (friends, duels,
// notifications, presence and user search). vercel.json rewrites those paths
// here and forwards the original path in the __path query parameter, so the
// shared router in server/api.js can handle them exactly like in local dev.
const toQueryString = (query) => {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query || {})) {
    if (key === '__path') continue;
    if (typeof value === 'string') params.append(key, value);
    else if (Array.isArray(value)) {
      for (const item of value) if (typeof item === 'string') params.append(key, item);
    }
  }
  const qs = params.toString();
  return qs ? `?${qs}` : '';
};

export default createVercelHandler({
  resolvePath: (rawPathname, query) => {
    const forwarded = typeof query?.__path === 'string' && query.__path ? query.__path : rawPathname;
    return `${forwarded}${toQueryString(query)}`;
  },
});
