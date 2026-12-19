import { createVercelHandler } from '../../server/vercel.js';

export default createVercelHandler({
  resolvePath: (rawPathname, query) => {
    const match = rawPathname.match(/^\/api\/avatars\/([^/]+)$/);
    if (match) return rawPathname;
    const file = typeof query.file === 'string' ? query.file : '';
    return `/api/avatars/${encodeURIComponent(file)}`;
  },
});
