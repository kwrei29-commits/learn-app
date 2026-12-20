// Small fetch wrapper for the LearnHub API (same-origin).
export class ApiError extends Error {
  constructor(message, status = 0, data = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

const request = async (path, { method = 'GET', body } = {}) => {
  let response;
  try {
    response = await fetch(path, {
      method,
      credentials: 'same-origin',
      headers: {
        Accept: 'application/json',
        ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError('Tidak dapat terhubung ke server LearnHub. Periksa koneksi internetmu.', 0, null);
  }

  let data = null;
  try {
    const text = await response.text();
    if (text) data = JSON.parse(text);
  } catch {
    data = null;
  }

  if (!response.ok) {
    const message = data?.message || data?.error || `Permintaan gagal (${response.status}).`;
    throw new ApiError(message, response.status, data);
  }

  return data;
};

// Binary upload helper (avatar images). Uses raw image bytes, not base64 JSON.
const uploadRequest = async (path, file) => {
  let response;
  try {
    response = await fetch(path, {
      method: 'POST',
      credentials: 'same-origin',
      headers: {
        Accept: 'application/json',
        'Content-Type': (file && file.type) || 'application/octet-stream',
      },
      body: file,
    });
  } catch {
    throw new ApiError('Tidak dapat terhubung ke server LearnHub. Periksa koneksi internetmu.', 0, null);
  }

  let data = null;
  try {
    const text = await response.text();
    if (text) data = JSON.parse(text);
  } catch {
    data = null;
  }

  if (!response.ok) {
    let message = data?.message || data?.error;
    if (!message && response.status === 413) {
      message = 'Ukuran file terlalu besar. Maksimal 4 MB.';
    }
    throw new ApiError(message || `Upload gagal (${response.status}).`, response.status, data);
  }

  return data;
};

export const api = {
  me: () => request('/api/auth/me'),
  register: (payload) => request('/api/auth/register', { method: 'POST', body: payload }),
  login: (email, password) => request('/api/auth/login', { method: 'POST', body: { email, password } }),
  logout: () => request('/api/auth/logout', { method: 'POST', body: {} }),
  updateProfile: (payload) => request('/api/profile', { method: 'PATCH', body: payload }),
  putProgress: (snapshot) => request('/api/progress', { method: 'PUT', body: { snapshot } }),
  claimAchievement: (achievementId) => request(`/api/achievements/${encodeURIComponent(achievementId)}/claim`, { method: 'POST', body: {} }),
  claimQuizReward: (payload) => request('/api/quiz/claim', { method: 'POST', body: payload }),
  uploadAvatar: (file) => uploadRequest('/api/profile/avatar', file),
};
