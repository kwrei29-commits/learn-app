// Avatar upload validation and storage helpers.
// Only raster image formats with verified magic bytes and structure are
// accepted; SVG/HTML/scripts are never stored or served as avatars. Image bytes
// live in the database (works on serverless hosts without a persistent disk)
// and are served through /api/avatars/<uuid>.<ext>.
import crypto from 'node:crypto';

// 4 MB keeps uploads under the 4.5 MB request body limit of serverless functions.
export const MAX_AVATAR_BYTES = 4 * 1024 * 1024;

export const AVATAR_TYPES = {
  jpeg: { ext: 'jpg', mime: 'image/jpeg' },
  png: { ext: 'png', mime: 'image/png' },
  webp: { ext: 'webp', mime: 'image/webp' },
};

const MIME_BY_EXT = {
  jpg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
};

const AVATAR_FILENAME_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(jpg|png|webp)$/;

export const avatarError = (status, code, message) => {
  const error = new Error(message || code);
  error.status = status;
  error.code = code;
  return error;
};

const isPng = (buf) => {
  if (buf.length < 45) return false;
  const signature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  if (!buf.subarray(0, 8).equals(signature)) return false;

  let offset = 8;
  let sawIhdr = false;
  let sawIdat = false;
  let sawIend = false;

  while (offset + 12 <= buf.length) {
    const length = buf.readUInt32BE(offset);
    if (length > 0x7fffffff) return false;
    const type = buf.subarray(offset + 4, offset + 8).toString('ascii');
    const next = offset + 12 + length;
    if (next > buf.length) return false;

    if (!sawIhdr) {
      if (type !== 'IHDR' || length !== 13) return false;
      sawIhdr = true;
    }
    if (type === 'IDAT') sawIdat = true;
    if (type === 'IEND') {
      if (length !== 0 || next !== buf.length) return false;
      sawIend = true;
      offset = next;
      break;
    }
    offset = next;
  }

  return sawIhdr && sawIdat && sawIend && offset === buf.length;
};

// Parse JPEG markers instead of only checking the magic bytes. This rejects
// text/script payloads that merely start with FFD8FF and end with FFD9.
const isJpeg = (buf) => {
  if (buf.length < 128) return false;
  if (!(buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff)) return false;
  if (!(buf[buf.length - 2] === 0xff && buf[buf.length - 1] === 0xd9)) return false;

  let offset = 2;
  let sawSof = false;
  let sawSos = false;

  while (offset < buf.length) {
    if (buf[offset] !== 0xff) return false;
    while (offset < buf.length && buf[offset] === 0xff) offset += 1;
    if (offset >= buf.length) return false;
    const marker = buf[offset];
    offset += 1;

    if (marker === 0xd9) {
      return sawSof && sawSos && offset === buf.length;
    }
    if (marker === 0xd8) return false;
    if ((marker >= 0xd0 && marker <= 0xd7) || marker === 0x01) continue;

    if (offset + 2 > buf.length) return false;
    const length = buf.readUInt16BE(offset);
    if (length < 2 || offset + length > buf.length) return false;

    const isSof = marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc;
    if (isSof) {
      if (length < 8) return false;
      const height = buf.readUInt16BE(offset + 3);
      const width = buf.readUInt16BE(offset + 5);
      const components = buf[offset + 7];
      if (!width || !height || !components) return false;
      sawSof = true;
    }

    offset += length;

    if (marker === 0xda) {
      sawSos = true;
      // Skip entropy-coded data until the next real marker (ignore stuffed 0xFF00
      // and restart markers).
      while (offset < buf.length - 1) {
        if (buf[offset] === 0xff) {
          const next = buf[offset + 1];
          if (next === 0x00 || (next >= 0xd0 && next <= 0xd7)) {
            offset += 2;
            continue;
          }
          break;
        }
        offset += 1;
      }
    }
  }

  return false;
};

const isWebp = (buf) => {
  if (buf.length < 20) return false;
  if (buf.subarray(0, 4).toString('ascii') !== 'RIFF') return false;
  if (buf.subarray(8, 12).toString('ascii') !== 'WEBP') return false;
  const riffSize = buf.readUInt32LE(4);
  if (riffSize + 8 !== buf.length) return false;

  let offset = 12;
  let sawImageChunk = false;
  while (offset + 8 <= buf.length) {
    const type = buf.subarray(offset, offset + 4).toString('ascii');
    const size = buf.readUInt32LE(offset + 4);
    const next = offset + 8 + size + (size % 2);
    if (next > buf.length) return false;
    if (type === 'VP8 ' || type === 'VP8L' || type === 'ANMF') sawImageChunk = true;
    offset = next;
  }
  return sawImageChunk && offset === buf.length;
};

// Identify the real file type from its bytes instead of trusting filename/MIME.
export const detectAvatarType = (buf) => {
  if (!Buffer.isBuffer(buf) || buf.length === 0) return null;
  if (isPng(buf)) return AVATAR_TYPES.png;
  if (isJpeg(buf)) return AVATAR_TYPES.jpeg;
  if (isWebp(buf)) return AVATAR_TYPES.webp;
  return null;
};

// Read the raw request body with a hard size limit (4 MB).
export const readAvatarBody = (req) => new Promise((resolve, reject) => {
  const tooLarge = () => avatarError(413, 'file_too_large', 'Ukuran file terlalu besar. Maksimal 4 MB.');

  const declared = Number(req.headers?.['content-length']);
  if (Number.isFinite(declared) && declared > MAX_AVATAR_BYTES) {
    req.resume();
    reject(tooLarge());
    return;
  }

  let size = 0;
  let done = false;
  const chunks = [];

  const finish = (error, value) => {
    if (done) return;
    done = true;
    if (error) reject(error);
    else resolve(value);
  };

  req.on('data', (chunk) => {
    if (done) return;
    size += chunk.length;
    if (size > MAX_AVATAR_BYTES) {
      finish(tooLarge());
      req.resume();
      return;
    }
    chunks.push(chunk);
  });
  req.on('end', () => {
    if (done) return;
    finish(null, Buffer.concat(chunks, size));
  });
  req.on('error', (error) => finish(error));
  req.on('aborted', () => finish(avatarError(400, 'upload_aborted', 'Upload dibatalkan sebelum selesai.')));
});

export const avatarFilenameFromUrl = (url) => {
  if (typeof url !== 'string' || !url.startsWith('/api/avatars/')) return null;
  const filename = url.slice('/api/avatars/'.length);
  return AVATAR_FILENAME_RE.test(filename) ? filename : null;
};

const toBytes = (value) => {
  if (value instanceof Uint8Array) return Buffer.from(value.buffer, value.byteOffset, value.byteLength);
  if (value instanceof ArrayBuffer) return Buffer.from(value);
  return null;
};

// Store the new image, point the account at it, and drop the previous image
// in one transaction so no orphan rows are left behind.
export const saveAvatar = async (db, userId, buffer, ext, previousUrl) => {
  const filename = `${crypto.randomUUID()}.${ext}`;
  const url = `/api/avatars/${filename}`;
  const mime = MIME_BY_EXT[ext] || 'application/octet-stream';
  const now = Date.now();
  const bytes = new Uint8Array(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  const oldId = avatarFilenameFromUrl(previousUrl);

  await db.transaction(async (tx) => {
    await tx.run(
      'INSERT INTO avatars (id, user_id, mime, size, bytes, created_at) VALUES (?, ?, ?, ?, ?, ?)',
      [filename, userId, mime, buffer.length, bytes, now]
    );
    await tx.run('UPDATE users SET avatar_url = ?, updated_at = ? WHERE id = ?', [url, now, userId]);
    if (oldId && oldId !== filename) {
      await tx.run('DELETE FROM avatars WHERE id = ?', [oldId]);
    }
  });

  return { filename, url };
};

export const getAvatarRecord = async (db, filename) => {
  if (typeof filename !== 'string' || !AVATAR_FILENAME_RE.test(filename)) return null;
  const row = await db.get('SELECT id, mime, size, bytes FROM avatars WHERE id = ?', [filename]);
  if (!row) return null;
  const bytes = toBytes(row.bytes);
  if (!bytes || bytes.length === 0) return null;
  const ext = filename.slice(filename.lastIndexOf('.') + 1);
  return {
    mime: row.mime || MIME_BY_EXT[ext] || 'application/octet-stream',
    size: bytes.length,
    bytes,
  };
};
