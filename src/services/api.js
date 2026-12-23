// Small fetch wrapper for the LearnHub API (same-origin).
export class ApiError extends Error {
  constructor(message, status = 0, data = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

const errorMessageFrom = (data, status) => {
  for (const candidate of [data?.message, data?.error]) {
    if (typeof candidate === 'string' && candidate.trim()) return candidate.trim();
    if (candidate && typeof candidate === 'object' && typeof candidate.message === 'string' && candidate.message.trim()) {
      return candidate.message.trim();
    }
  }
  return `Permintaan gagal (${status}).`;
};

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
    const message = errorMessageFrom(data, response.status);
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
    let message = errorMessageFrom(data, response.status);
    if (response.status === 413) {
      message = 'Ukuran file terlalu besar. Maksimal 4 MB.';
    }
    throw new ApiError(message, response.status, data);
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
  changePassword: (payload) => request('/api/auth/password', { method: 'POST', body: payload }),
  changeEmail: (payload) => request('/api/auth/email', { method: 'POST', body: payload }),
  exportAccount: () => request('/api/auth/export'),
  deleteAccount: (payload) => request('/api/auth/delete-account', { method: 'POST', body: payload }),
  logoutOtherDevices: () => request('/api/auth/logout-all', { method: 'POST', body: {} }),
  listSessions: () => request('/api/auth/sessions'),
  revokeSession: (id) => request(`/api/auth/sessions/${encodeURIComponent(id)}`, { method: 'DELETE' }),
  uploadAvatar: (file) => uploadRequest('/api/profile/avatar', file),

  // social / duel
  heartbeat: () => request('/api/presence/heartbeat', { method: 'POST', body: {} }),
  searchUsers: (q) => request(`/api/users/search?q=${encodeURIComponent(q || '')}`),
  listFriends: () => request('/api/friends'),
  listFriendRequests: () => request('/api/friends/requests'),
  sendFriendRequest: (toUserId) => request('/api/friends/requests', { method: 'POST', body: { toUserId } }),
  acceptFriendRequest: (id) => request(`/api/friends/requests/${encodeURIComponent(id)}/accept`, { method: 'POST', body: {} }),
  declineFriendRequest: (id) => request(`/api/friends/requests/${encodeURIComponent(id)}/decline`, { method: 'POST', body: {} }),
  removeFriend: (userId) => request(`/api/friends/${encodeURIComponent(userId)}`, { method: 'DELETE' }),
  listBlockedUsers: () => request('/api/users/blocked'),
  blockUser: (userId) => request(`/api/users/${encodeURIComponent(userId)}/block`, { method: 'POST', body: {} }),
  unblockUser: (userId) => request(`/api/users/${encodeURIComponent(userId)}/block`, { method: 'DELETE' }),
  reportUser: (userId, payload) => request(`/api/users/${encodeURIComponent(userId)}/report`, { method: 'POST', body: payload }),
  listReports: () => request('/api/users/reports'),
  resolveReport: (id) => request(`/api/users/reports/${encodeURIComponent(id)}/resolve`, { method: 'POST', body: {} }),
  listDuels: () => request('/api/duels'),
  createDuel: (payload) => request('/api/duels', { method: 'POST', body: payload }),
  getDuel: (id) => request(`/api/duels/${encodeURIComponent(id)}`),
  acceptDuel: (id) => request(`/api/duels/${encodeURIComponent(id)}/accept`, { method: 'POST', body: {} }),
  rejectDuel: (id) => request(`/api/duels/${encodeURIComponent(id)}/reject`, { method: 'POST', body: {} }),
  answerDuel: (id, payload) => request(`/api/duels/${encodeURIComponent(id)}/answer`, { method: 'POST', body: payload }),
  listNotifications: () => request('/api/notifications'),
};
