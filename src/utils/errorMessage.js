// Ekstrak pesan error yang selalu aman ditampilkan sebagai teks.
// Menangani ApiError, Error biasa, string, dan object mentah dari API tanpa
// pernah menghasilkan "[object Object]" atau melempar error saat render.
const IGNORED = new Set(['[object Object]', 'object Object']);

const pickString = (value) => {
  if (typeof value !== 'string') return '';
  const text = value.trim();
  if (!text || IGNORED.has(text)) return '';
  return text;
};

export const getErrorMessage = (err, fallback = 'Terjadi kesalahan.') => {
  if (!err) return fallback;
  if (typeof err === 'string') return pickString(err) || fallback;
  if (typeof err !== 'object') return String(err);

  const direct = pickString(err.message);
  if (direct) return direct;

  const data = err.data;
  if (data && typeof data === 'object') {
    const nested = pickString(data.message) || pickString(data.error);
    if (nested) return nested;
  }

  const code = pickString(err.error) || pickString(err.code) || pickString(err.detail);
  if (code) return code;

  return fallback;
};

export default getErrorMessage;
