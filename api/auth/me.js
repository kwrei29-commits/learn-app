import { createVercelHandler } from '../../server/vercel.js';

// File ini melayani /api/auth/me dan /api/auth/password (lewat rewrite di
// vercel.json) supaya jumlah Vercel Function tetap di batas paket Hobby.
export default createVercelHandler({
  resolvePath: (rawPathname, query) => {
    const forwarded = typeof query?.__path === 'string' ? query.__path : '';
    return forwarded || '/api/auth/me';
  },
});
