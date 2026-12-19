import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { api } from '../services/api';
import { resetProgressSync } from '../services/progressSync';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth harus dipakai di dalam AuthProvider');
  return context;
};

const PROGRESS_STORAGE_KEY = 'learnhub-user-progress';

const readLocalSnapshot = () => {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
};

const CLOSED_AUTH = { open: false, mode: 'login', returnTo: null };

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [authData, setAuthData] = useState(null);
  const [authModal, setAuthModal] = useState(CLOSED_AUTH);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const data = await api.me();
        if (!cancelled && data?.authenticated && data.user) {
          setUser(data.user);
          setAuthData({ ...data, nonce: Date.now() });
        }
      } catch {
        // Server unavailable or guest mode: keep using local progress.
      } finally {
        if (!cancelled) setAuthLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  const login = useCallback(async (email, password) => {
    const data = await api.login(email, password);
    resetProgressSync();
    setUser(data.user);
    setAuthData({ ...data, nonce: Date.now() });
    return data;
  }, []);

  const register = useCallback(async ({ fullName, email, password }) => {
    const localSnapshot = readLocalSnapshot();
    const payload = { fullName, email, password };
    if (localSnapshot) payload.snapshot = localSnapshot;
    const data = await api.register(payload);
    resetProgressSync();
    setUser(data.user);
    setAuthData({ ...data, nonce: Date.now() });
    return data;
  }, []);

  const logout = useCallback(async () => {
    try {
      await api.logout();
    } catch {
      // Even if the network fails, clear local auth state.
    } finally {
      resetProgressSync();
      setUser(null);
      setAuthData(null);
      setAuthModal(CLOSED_AUTH);
    }
  }, []);

  const updateUser = useCallback((patch) => {
    if (!patch || typeof patch !== 'object') return;
    setUser((prev) => (prev ? { ...prev, ...patch } : prev));
    setAuthData((prev) => (prev?.user ? { ...prev, user: { ...prev.user, ...patch } } : prev));
  }, []);

  // Opens the dedicated Login / Create Account page. `returnTo` remembers the
  // protected page the user originally wanted to open (e.g. "achievements")
  // so they are sent straight back there after a successful login/register.
  const openAuth = useCallback((mode = 'login', options = {}) => {
    setAuthModal({
      open: true,
      mode: mode === 'register' ? 'register' : 'login',
      returnTo: typeof options.returnTo === 'string' && options.returnTo ? options.returnTo : null,
    });
  }, []);

  const closeAuth = useCallback(() => {
    setAuthModal(CLOSED_AUTH);
  }, []);

  const value = useMemo(() => ({
    user,
    authLoading,
    authData,
    authModal,
    openAuth,
    closeAuth,
    login,
    register,
    logout,
    updateUser,
  }), [user, authLoading, authData, authModal, openAuth, closeAuth, login, register, logout, updateUser]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
