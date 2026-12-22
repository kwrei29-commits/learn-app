import { createVercelHandler } from '../server/vercel.js';

// Vercel's file-system routing maps each file under api/ to one endpoint. A
// single catch-all function keeps us within the Hobby plan's 12-function limit
// while exposing every social endpoint (friends, duels, notifications,
// presence, user search) that the shared router in server/api.js already
// handles.
const toQueryString = (query) => {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query || {})) {
    if (key === 'path') continue; // catch-all segments, not a real query param
    if (typeof value === 'string') params.append(key, value);
    else if (Array.isArray(value)) {
      for (const item of value) if (typeof item === 'string') params.append(key, item);
    }
  }
  const qs = params.toString();
  return qs ? `?${qs}` : '';
};

export default createVercelHandler({
  resolvePath: (rawPathname, query) => `${rawPathname}${toQueryString(query)}`,
});
