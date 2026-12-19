import { createVercelHandler } from '../../../server/vercel.js';

export default createVercelHandler({
  resolvePath: (rawPathname, query) => {
    const match = rawPathname.match(/^\/api\/achievements\/([^/]+)\/claim$/);
    if (match) return rawPathname;
    const id = typeof query.id === 'string' ? query.id : '';
    return `/api/achievements/${encodeURIComponent(id)}/claim`;
  },
});
