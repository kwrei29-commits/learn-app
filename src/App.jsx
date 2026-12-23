import { useState, useEffect, useCallback, useRef, lazy, Suspense } from 'react';
import { Header } from './components/Layout/Header';
import { Dashboard } from './components/Dashboard/Dashboard';
import { useAuth } from './context/AuthContext';
import { LEARNING_CATEGORIES } from './data/learningCategories';
import { usePushNotifications } from './hooks/usePushNotifications';
import { useOnlineStatus } from './hooks/useOnlineStatus';
import { useLanguage } from './context/LanguageContext';
import { api } from './services/api';
import { flushPendingProgress } from './services/progressSync';
import './styles/index.css';

// Secondary views are split into their own chunks so the first paint only
// ships the dashboard. Each named export is mapped to the lazy default.
const loadNamed = (loader, name) => lazy(() => loader().then((mod) => ({ default: mod[name] })));
const CategoryPage = loadNamed(() => import('./components/Category/CategoryPage'), 'CategoryPage');
const LessonView = loadNamed(() => import('./components/Category/LessonView'), 'LessonView');
const DailyChallenges = loadNamed(() => import('./components/Dashboard/DailyChallenges'), 'DailyChallenges');
const AchievementsGallery = loadNamed(() => import('./components/Dashboard/AchievementsGallery'), 'AchievementsGallery');
const Profile = loadNamed(() => import('./components/Profile/Profile'), 'Profile');
const StatisticsPage = loadNamed(() => import('./components/Statistics/StatisticsPage'), 'StatisticsPage');
const AuthPage = loadNamed(() => import('./components/Auth/AuthPage'), 'AuthPage');
const Leaderboard = loadNamed(() => import('./components/Multiplication/Leaderboard'), 'Leaderboard');
const BadgeCollection = loadNamed(() => import('./components/Badges/BadgeCollection'), 'BadgeCollection');
const QuizChallenge = loadNamed(() => import('./components/Quiz/QuizChallenge'), 'QuizChallenge');
const FriendsPage = loadNamed(() => import('./components/Social/FriendsPage'), 'FriendsPage');
const DuelPage = loadNamed(() => import('./components/Social/DuelPage'), 'DuelPage');
const SettingsPage = loadNamed(() => import('./components/Settings/SettingsPage'), 'SettingsPage');

const RouteFallback = () => (
  <div className="auth-gate-loading" role="status" aria-live="polite">
    <div className="loading-spinner"></div>
    <p>Memuat...</p>
  </div>
);

const PENDING_VIEW_KEY = 'learnhub-pending-view';
const AUTH_VIEWS = new Set(['login', 'register']);
const PROTECTED_VIEWS = new Set(['achievements', 'friends', 'duel']);
const isProtectedView = (view) => PROTECTED_VIEWS.has(view) || (typeof view === 'string' && view.startsWith('duel-'));

const readPendingView = () => {
  try {
    const value = sessionStorage.getItem(PENDING_VIEW_KEY);
    return value && value.trim() ? value : null;
  } catch {
    return null;
  }
};

const THEME_KEY = 'learnhub-theme';
const NOTIF_KEY = 'learnhub-notif-prefs';
const getSystemDark = () => (typeof window !== 'undefined' && window.matchMedia
  ? window.matchMedia('(prefers-color-scheme: dark)').matches
  : false);
const readTheme = () => {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark' || saved === 'system') return saved;
  } catch { /* storage blocked */ }
  return 'system';
};
const readNotifPrefs = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem(NOTIF_KEY) || 'null');
    return { daily: Boolean(parsed?.daily), duel: Boolean(parsed?.duel), friend: Boolean(parsed?.friend) };
  } catch {
    return { daily: false, duel: false, friend: false };
  }
};

function App() {
  const { user, authLoading, authModal, openAuth, closeAuth } = useAuth();
  const [activeView, setActiveView] = useState('dashboard');
  const [pendingView, setPendingView] = useState(readPendingView);
  const [theme, setTheme] = useState(readTheme);
  const [systemDark, setSystemDark] = useState(getSystemDark);
  const { language, setLanguage } = useLanguage();
  const [notifPrefs, setNotifPrefs] = useState(readNotifPrefs);
  const [installPrompt, setInstallPrompt] = useState(null);
  const [showInstall, setShowInstall] = useState(false);
  const seenNotifRef = useRef(null);
  const isDark = theme === 'dark' || (theme === 'system' && systemDark);
  const isOnline = useOnlineStatus();

  // Saat koneksi kembali, kirim ulang progres yang tertunda.
  useEffect(() => {
    if (isOnline) flushPendingProgress();
  }, [isOnline]);

  // Push notifications untuk daily challenge.
  // The hook auto-initializes when `user` logs in; here we only toggle the schedule.
  const {
    isSupported: notifSupported,
    permission: notifPermission,
    requestPermission,
    setDailyNotificationEnabled,
  } = usePushNotifications({ enabled: false });

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)');
    if (!mq) return undefined;
    const onChange = (event) => setSystemDark(event.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try { localStorage.setItem(THEME_KEY, theme); } catch { /* storage blocked */ }
  }, [theme, isDark]);

  const toggleNotif = useCallback(async (key, next) => {
    if (next && notifPermission !== 'granted') {
      const granted = await requestPermission();
      if (!granted) return;
    }
    setNotifPrefs((prev) => {
      const updated = { ...prev, [key]: next };
      try { localStorage.setItem(NOTIF_KEY, JSON.stringify(updated)); } catch { /* storage blocked */ }
      return updated;
    });
  }, [notifPermission, requestPermission]);

  // Toggle daily notification schedule when auth state changes
  useEffect(() => {
    setDailyNotificationEnabled(Boolean(user) && notifPrefs.daily);
  }, [user, notifPrefs.daily, setDailyNotificationEnabled]);

  // Notify about new duel invites / friend requests while the app is open.
  useEffect(() => {
    if (!user || (!notifPrefs.duel && !notifPrefs.friend)) return undefined;
    if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return undefined;

    let stopped = false;
    const show = async (title, body) => {
      try {
        const registration = await navigator.serviceWorker.ready;
        await registration.showNotification(title, { body, icon: '/favicon.svg', tag: `learnhub-${title}` });
      } catch {
        try { new Notification(title, { body, icon: '/favicon.svg' }); } catch { /* not supported */ }
      }
    };

    const check = async () => {
      try {
        const [notes, requests] = await Promise.all([
          notifPrefs.duel ? api.listNotifications() : Promise.resolve(null),
          notifPrefs.friend ? api.listFriendRequests() : Promise.resolve(null),
        ]);
        if (stopped) return;
        const duelIds = new Set((notes?.duelInvites || []).map((item) => item.id));
        const friendIds = new Set((requests?.incoming || []).map((item) => item.id));
        const previous = seenNotifRef.current;
        if (previous) {
          if ([...duelIds].some((id) => !previous.duel.has(id))) {
            show('Tantangan duel baru', 'Ada teman yang menantangmu duel. Buka Quiz Duel untuk merespons.');
          }
          if ([...friendIds].some((id) => !previous.friend.has(id))) {
            show('Permintaan teman baru', 'Seseorang ingin berteman denganmu. Buka halaman Teman.');
          }
        }
        seenNotifRef.current = { duel: duelIds, friend: friendIds };
      } catch { /* offline / unauthorized */ }
    };

    check();
    const id = setInterval(check, 20000);
    return () => { stopped = true; clearInterval(id); };
  }, [user, notifPrefs.duel, notifPrefs.friend]);

  // Presence heartbeat for real online/offline status (only when logged in)
  useEffect(() => {
    if (!user) return;
    let stopped = false;
    const ping = () => { api.heartbeat().catch(() => {}); };
    ping();
    const id = setInterval(() => { if (!stopped) ping(); }, 30000);
    const onVis = () => { if (document.visibilityState === 'visible') ping(); };
    document.addEventListener('visibilitychange', onVis);
    return () => { stopped = true; clearInterval(id); document.removeEventListener('visibilitychange', onVis); };
  }, [user]);

  const rememberPending = useCallback((view) => {
    setPendingView(view);
    try {
      if (view) sessionStorage.setItem(PENDING_VIEW_KEY, view);
      else sessionStorage.removeItem(PENDING_VIEW_KEY);
    } catch { /* private mode / storage blocked */ }
  }, []);

  // Central navigation. Protected pages (Achievement) send guests to the
  // Login / Create Account page while remembering where they wanted to go.
  const navigate = useCallback((view) => {
    if (!view || typeof view !== 'string') return;
    if (authModal.open) closeAuth();
    if (isProtectedView(view) && !user) {
      rememberPending(view);
      openAuth('login', { returnTo: view });
      return;
    }
    setActiveView(view);
  }, [authModal.open, closeAuth, openAuth, rememberPending, user]);

  // Keep the intended page when a guest is redirected to Login, and restore it
  // automatically once authenticated (including after a page refresh).
  useEffect(() => {
    const handler = (e) => { e.preventDefault(); setInstallPrompt(e); setShowInstall(true); };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  useEffect(() => {
    if (authLoading) return;
    if (user) {
      if (pendingView && !authModal.open) {
        const destination = AUTH_VIEWS.has(pendingView) ? 'dashboard' : pendingView;
        rememberPending(null);
        setActiveView(destination);
      }
      return;
    }
    if (authModal.open) return;
    const target = pendingView || (isProtectedView(activeView) ? activeView : null);
    if (target) {
      if (target !== pendingView) rememberPending(target);
      openAuth('login', { returnTo: target });
    }
  }, [authLoading, user, pendingView, activeView, authModal.open, openAuth, rememberPending]);

  const handleAuthSuccess = useCallback((destination) => {
    const target = destination && !AUTH_VIEWS.has(destination) ? destination : 'dashboard';
    rememberPending(null);
    setActiveView(target);
    closeAuth();
  }, [closeAuth, rememberPending]);

  const handleAuthCancel = useCallback(() => {
    rememberPending(null);
    closeAuth();
    setActiveView('dashboard');
  }, [closeAuth, rememberPending]);

  const renderContent = () => {
    if (authModal.open) {
      return <AuthPage onSuccess={handleAuthSuccess} onCancel={handleAuthCancel} />;
    }

    // Dashboard
    if (activeView === 'dashboard') {
      return <Dashboard onNavigate={navigate} />;
    }

    // Standalone pages
    if (activeView === 'daily-challenges') {
      return <DailyChallenges onClose={() => setActiveView('dashboard')} />;
    }
    if (activeView === 'quiz-challenge') {
      return <QuizChallenge onClose={() => setActiveView('dashboard')} />;
    }
    if (activeView === 'friends') {
      if (!user) {
        return (
          <div className="auth-gate-loading" role="status" aria-live="polite">
            <div className="loading-spinner"></div>
            <p>Mengarahkan ke halaman login...</p>
          </div>
        );
      }
      return <FriendsPage onClose={() => setActiveView('dashboard')} onNavigate={navigate} />;
    }
    if (activeView === 'duel' || activeView.startsWith('duel-')) {
      if (!user) {
        return (
          <div className="auth-gate-loading" role="status" aria-live="polite">
            <div className="loading-spinner"></div>
            <p>Mengarahkan ke halaman login...</p>
          </div>
        );
      }
      const duelId = activeView.startsWith('duel-') ? activeView.slice('duel-'.length) : null;
      return <DuelPage duelId={duelId} onClose={() => setActiveView('dashboard')} onNavigate={navigate} />;
    }
    if (activeView === 'leaderboard') {
      return (
        <div className="leaderboard-page-wrap">
          <div className="leaderboard-page-header">
            <button className="back-btn" onClick={() => setActiveView('dashboard')}>
              <span aria-hidden="true">←</span> Kembali
            </button>
          </div>
          <Leaderboard />
        </div>
      );
    }
    if (activeView === 'badges') {
      return <BadgeCollection onClose={() => setActiveView('dashboard')} />;
    }
    if (activeView === 'achievements') {
      if (!user) {
        return (
          <div className="auth-gate-loading" role="status" aria-live="polite">
            <div className="loading-spinner"></div>
            <p>Mengarahkan ke halaman login...</p>
          </div>
        );
      }
      return <AchievementsGallery onClose={() => setActiveView('dashboard')} />;
    }
    if (activeView === 'profile') {
      return <Profile onNavigate={setActiveView} />;
    }
    if (activeView === 'settings') {
      return (
        <SettingsPage
          onClose={() => setActiveView('dashboard')}
          onNavigate={setActiveView}
          theme={theme}
          onThemeChange={setTheme}
          language={language}
          onLanguageChange={setLanguage}
          notifPrefs={notifPrefs}
          onToggleNotif={toggleNotif}
          notifSupported={notifSupported}
          notifPermission={notifPermission}
        />
      );
    }
    if (activeView === 'statistics') {
      return <StatisticsPage onNavigate={setActiveView} />;
    }

    // Category page
    const category = LEARNING_CATEGORIES.find(c => c.id === activeView);
    if (category) {
      return (
        <CategoryPage
          categoryId={category.id}
          onBack={() => setActiveView('dashboard')}
          onNavigate={setActiveView}
        />
      );
    }

    // Lesson route: lesson-<categoryId>-<moduleId>
    if (activeView.startsWith('lesson-')) {
      const rest = activeView.slice('lesson-'.length);
      const cat = LEARNING_CATEGORIES.find(c => rest.startsWith(`${c.id}-`));
      if (cat) {
        const moduleId = rest.slice(cat.id.length + 1);
        return (
          <LessonView
            key={`${cat.id}-${moduleId}`}
            categoryId={cat.id}
            moduleId={moduleId}
            onBack={() => setActiveView(cat.id)}
          />
        );
      }
    }

    // Fallback
    return <Dashboard onNavigate={navigate} />;
  };

  return (
    <div className="app">
      <a className="skip-link" href="#main-content">Lewati ke konten utama</a>
      {!isOnline && (
        <div className="offline-banner" role="status" aria-live="polite">
          <span>Kamu sedang offline. Progres tetap tersimpan di perangkat ini dan akan disinkronkan saat online kembali.</span>
        </div>
      )}
      {showInstall && (
        <div className="install-banner" role="status" aria-live="polite">
          <span>Install LearnHub untuk akses lebih cepat & offline.</span>
          <div className="install-banner-actions">
            <button className="install-btn" onClick={async () => { if (!installPrompt) return; installPrompt.prompt(); try { await installPrompt.userChoice; } catch {} setInstallPrompt(null); setShowInstall(false); }}>Install</button>
            <button className="install-dismiss" onClick={() => setShowInstall(false)}>Nanti</button>
          </div>
        </div>
      )}
      <Header
        isDark={isDark}
        onToggleTheme={() => setTheme(isDark ? 'light' : 'dark')}
        activeView={activeView}
        onNavigate={navigate}
      />
      <main id="main-content" className="main-content" tabIndex={-1}>
        <Suspense fallback={<RouteFallback />}>
          {renderContent()}
        </Suspense>
      </main>
    </div>
  );
}

export default App;
