import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { LEARNING_CATEGORIES } from '../../data/learningCategories';
import { useUserProgress, formatNumber } from '../../hooks/useUserProgress';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { Avatar } from '../UI/Avatar';
import { Icon, categoryIcon } from '../UI/Icon';
import './Header.css';

const BrandMark = () => (
  <svg viewBox="0 0 40 40" width="36" height="36" className="brand-logo" aria-hidden="true">
    <defs>
      <linearGradient id="lh-header-logo-grad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#7564ec" />
        <stop offset="100%" stopColor="#4b3bc0" />
      </linearGradient>
    </defs>
    <rect width="40" height="40" rx="12" fill="url(#lh-header-logo-grad)" />
    <path d="M20 8.5 33 14.8 20 21 7 14.8Z" fill="#fffdf9" />
    <path d="M11.5 18.4v5.4c0 3 3.8 5.4 8.5 5.4s8.5-2.4 8.5-5.4v-5.4L20 22.6Z" fill="#fffdf9" opacity="0.9" />
    <path d="M32 15.6v7.1" stroke="#fffdf9" strokeWidth="2" strokeLinecap="round" />
    <circle cx="32" cy="24.3" r="1.8" fill="#fffdf9" />
  </svg>
);

const SunIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
  </svg>
);

const MoonIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
  </svg>
);

const LoginIcon = () => (
  <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
    <polyline points="10 17 15 12 10 7" />
    <line x1="15" y1="12" x2="3" y2="12" />
  </svg>
);

const CloseIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
    <line x1="6" y1="6" x2="18" y2="18" />
    <line x1="18" y1="6" x2="6" y2="18" />
  </svg>
);

export const Header = ({ isDark, onToggleTheme, activeView, onNavigate }) => {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const userMenuRef = useRef(null);
  const mobileCloseRef = useRef(null);
  const { progress, xpToNext } = useUserProgress();
  const { user, openAuth, logout } = useAuth();
  const { t } = useLanguage();

  const displayName = user ? (user.fullName || user.username) : (progress?.username || 'Pelajar Baru');
  const accountEmail = user?.email || (user ? `@${user.username}` : null);

  // Bayangan header muncul setelah halaman di-scroll sedikit.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the account dropdown on outside click or Escape.
  useEffect(() => {
    const handleClick = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setShowUserMenu(false);
      }
    };
    const handleKey = (e) => {
      if (e.key === 'Escape') setShowUserMenu(false);
    };
    document.addEventListener('mousedown', handleClick);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  // Mobile drawer: lock scroll, close on Escape, move focus to the close button,
  // and close automatically if the viewport grows into desktop layout.
  useEffect(() => {
    if (!showMobileMenu) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (e) => {
      if (e.key === 'Escape') setShowMobileMenu(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) setShowMobileMenu(false);
    };
    window.addEventListener('keydown', handleKey);
    window.addEventListener('resize', handleResize);
    const focusTimer = window.setTimeout(() => mobileCloseRef.current?.focus(), 80);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
      window.removeEventListener('resize', handleResize);
      window.clearTimeout(focusTimer);
    };
  }, [showMobileMenu]);

  // Determine active category (category page, module view, or lesson route).
  const activeCategory = LEARNING_CATEGORIES.find(c =>
    c.id === activeView ||
    c.modules.includes(activeView) ||
    activeView.startsWith(`lesson-${c.id}-`)
  );

  const go = (view) => {
    setShowMobileMenu(false);
    setShowUserMenu(false);
    onNavigate(view);
  };

  const openAuthFromHeader = (mode = 'login') => {
    setShowUserMenu(false);
    setShowMobileMenu(false);
    const returnTo = activeView && !['dashboard', 'login', 'register'].includes(activeView) ? activeView : null;
    openAuth(mode, { returnTo });
  };

  const handleLogout = async () => {
    setShowUserMenu(false);
    setShowMobileMenu(false);
    await logout();
    onNavigate('dashboard');
  };

  return (
    <header className={`app-header ${scrolled ? 'is-scrolled' : ''}`} role="banner" data-testid="app-header">
      <div className="app-header-content">
        {/* Hamburger (mobile / tablet) */}
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setShowMobileMenu(true)}
          aria-label="Buka menu navigasi"
          aria-expanded={showMobileMenu}
          aria-controls="mobile-navigation"
          data-testid="mobile-menu-btn"
        >
          <span className="hamburger-line" />
          <span className="hamburger-line" />
          <span className="hamburger-line" />
        </button>

        {/* Brand */}
        <button
          type="button"
          className="header-brand"
          onClick={() => go('dashboard')}
          title="Kembali ke Dashboard"
          aria-label="LearnHub — kembali ke Dashboard"
        >
          <BrandMark />
          <span className="brand-text" aria-hidden="true">Learn<span className="brand-text-accent">Hub</span></span>
        </button>

        {/* Desktop category navigation */}
        <nav className="header-nav" aria-label="Kategori pembelajaran" data-testid="header-nav">
          {LEARNING_CATEGORIES.map((cat) => {
            const active = activeCategory?.id === cat.id;
            return (
              <button
                type="button"
                key={cat.id}
                className={`header-nav-item ${active ? 'active' : ''}`}
                aria-current={active ? 'page' : undefined}
                onClick={() => go(cat.id)}
                style={{ '--cat-color': cat.color }}
                title={`Buka kategori ${cat.name}`}
                data-category={cat.id}
              >
                <span className="header-nav-icon" aria-hidden="true">
                  <Icon name={categoryIcon(cat.id)} size={17} />
                </span>
                <span className="header-nav-label">{cat.name}</span>
              </button>
            );
          })}
        </nav>

        {/* Right actions */}
        <div className="app-header-actions">
          {progress && (
            <div className="header-xp" title={`${formatNumber(xpToNext.current)} / ${formatNumber(xpToNext.required)} XP menuju level berikutnya`}>
              <div className="xp-mini-bar">
                <div className="xp-mini-fill" style={{ width: `${xpToNext.percentage}%` }} />
              </div>
              <span className="xp-mini-text">
                <span className="level-tag">Lv.{progress.level}</span>
                {formatNumber(progress.xp)} XP
              </span>
            </div>
          )}

          {!user && (
            <button
              type="button"
              className="header-login-btn"
              onClick={() => openAuthFromHeader('login')}
              title="Masuk atau daftar akun LearnHub"
              data-testid="header-login-btn"
            >
              <LoginIcon />
              <span>{t('nav.login')}</span>
            </button>
          )}

          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
            title={isDark ? 'Mode Terang' : 'Mode Gelap'}
            data-testid="theme-toggle"
          >
            {isDark ? <SunIcon /> : <MoonIcon />}
          </button>

          <div className={`user-menu ${user ? '' : 'guest'}`} ref={userMenuRef}>
            <button
              type="button"
              className="user-trigger"
              onClick={() => setShowUserMenu((open) => !open)}
              aria-expanded={showUserMenu}
              aria-haspopup="menu"
              aria-label={user ? `${t('nav.accountMenu')} ${displayName}` : t('nav.loginOrRegister')}
              data-testid="user-trigger"
            >
              <Avatar className="user-avatar" src={progress?.avatar} alt="" />
              {user ? (
                <>
                  <span className="user-name">{displayName}</span>
                  <span className="user-level">Lv.{progress?.level || 1}</span>
                </>
              ) : (
                <span className="user-name user-name-guest">{t('nav.login')}</span>
              )}
            </button>

            {showUserMenu && (
              <div className="user-dropdown" role="menu" aria-label="Menu pengguna" data-testid="user-dropdown">
                <div className="user-dropdown-header">
                  <Avatar className="user-avatar-large" src={progress?.avatar} alt={`Avatar ${displayName}`} />
                  <div className="user-dropdown-identity">
                    <div className="dropdown-username">{user ? displayName : t('nav.guest')}</div>
                    <div className="dropdown-email">{user ? accountEmail : t('nav.notLoggedIn')}</div>
                    <div className="dropdown-level">
                      {!user && `${t('nav.localProgress')} • `}{t('nav.level')} {progress?.level || 1} • {formatNumber(progress?.xp || 0)} XP
                    </div>
                  </div>
                </div>

                {!user && (
                  <>
                    <div className="dropdown-divider" />
                    <button
                      type="button"
                      className="dropdown-item dropdown-auth-cta"
                      role="menuitem"
                      onClick={() => openAuthFromHeader('login')}
                    >
                      <Icon name="login" size={18} className="dropdown-item-icon" />
                      <span>{t('nav.login')}</span>
                    </button>
                    <button
                      type="button"
                      className="dropdown-item dropdown-auth-register"
                      role="menuitem"
                      onClick={() => openAuthFromHeader('register')}
                    >
                      <Icon name="sparkle" size={18} className="dropdown-item-icon" />
                      <span>{t('nav.register')}</span>
                    </button>
                  </>
                )}

                <div className="dropdown-divider" />
                <button type="button" className={`dropdown-item ${activeView === 'dashboard' ? 'active' : ''}`} role="menuitem" onClick={() => go('dashboard')}>
                  <Icon name="home" size={18} className="dropdown-item-icon" /><span>{t('nav.home')}</span>
                </button>
                <button type="button" className={`dropdown-item dropdown-profile ${activeView === 'profile' ? 'active' : ''}`} role="menuitem" onClick={() => go('profile')}>
                  <Icon name="user" size={18} className="dropdown-item-icon" /><span>{t('nav.profile')}</span>
                </button>
                <button type="button" className={`dropdown-item ${activeView === 'statistics' ? 'active' : ''}`} role="menuitem" onClick={() => go('statistics')}>
                  <Icon name="chart" size={18} className="dropdown-item-icon" /><span>{t('nav.statistics')}</span>
                </button>
                <button type="button" className={`dropdown-item ${activeView === 'daily-challenges' ? 'active' : ''}`} role="menuitem" onClick={() => go('daily-challenges')}>
                  <Icon name="calendar" size={18} className="dropdown-item-icon" /><span>{t('nav.daily')}</span>
                </button>
                <button type="button" className={`dropdown-item ${activeView === 'quiz-challenge' ? 'active' : ''}`} role="menuitem" onClick={() => go('quiz-challenge')}>
                  <Icon name="sparkle" size={18} className="dropdown-item-icon" /><span>{t('nav.quizChallenge')}</span>
                </button>
                <button type="button" className={`dropdown-item ${activeView === 'achievements' ? 'active' : ''}`} role="menuitem" onClick={() => go('achievements')}>
                  <Icon name="trophy" size={18} className="dropdown-item-icon" />
                  <span className="dropdown-item-label">{t('nav.achievements')}</span>
                  {!user && <span className="dropdown-item-hint">{t('nav.needLogin')}</span>}
                </button>
                <button type="button" className={`dropdown-item ${activeView === 'leaderboard' ? 'active' : ''}`} role="menuitem" onClick={() => go('leaderboard')}>
                  <Icon name="trophy" size={18} className="dropdown-item-icon" />
                  <span className="dropdown-item-label">{t('nav.leaderboard')}</span>
                </button>
                <button type="button" className={`dropdown-item ${activeView === 'badges' ? 'active' : ''}`} role="menuitem" onClick={() => go('badges')}>
                  <Icon name="award" size={18} className="dropdown-item-icon" />
                  <span className="dropdown-item-label">{t('nav.badges')}</span>
                </button>
                <button type="button" className={`dropdown-item ${activeView === 'friends' ? 'active' : ''}`} role="menuitem" onClick={() => go('friends')}>
                  <Icon name="users" size={18} className="dropdown-item-icon" />
                  <span className="dropdown-item-label">{t('nav.friends')}</span>
                  {!user && <span className="dropdown-item-hint">{t('nav.needLogin')}</span>}
                </button>
                <button type="button" className={`dropdown-item ${(activeView === 'duel' || activeView?.startsWith?.('duel-')) ? 'active' : ''}`} role="menuitem" onClick={() => go('duel')}>
                  <Icon name="swords" size={18} className="dropdown-item-icon" />
                  <span className="dropdown-item-label">{t('nav.duel')}</span>
                  {!user && <span className="dropdown-item-hint">{t('nav.needLogin')}</span>}
                </button>
                <button type="button" className={`dropdown-item ${activeView === 'settings' ? 'active' : ''}`} role="menuitem" onClick={() => go('settings')}>
                  <Icon name="settings" size={18} className="dropdown-item-icon" />
                  <span className="dropdown-item-label">{t('nav.settings')}</span>
                </button>

                <div className="dropdown-divider" />
                <button type="button" className="dropdown-item" role="menuitem" onClick={() => { setShowUserMenu(false); onToggleTheme(); }}>
                  <Icon name={isDark ? 'sun' : 'moon'} size={18} className="dropdown-item-icon" />
                  <span>{isDark ? t('nav.themeLight') : t('nav.themeDark')}</span>
                </button>

                {user && (
                  <>
                    <div className="dropdown-divider" />
                    <button
                      type="button"
                      className="dropdown-item dropdown-logout"
                      role="menuitem"
                      onClick={handleLogout}
                    >
                      <Icon name="logout" size={18} className="dropdown-item-icon" /><span>{t('nav.logout')}</span>
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ===== Mobile slide-in drawer (ported to body so header backdrop-filter
          never becomes the containing block for this fixed overlay) ===== */}
      {showMobileMenu && createPortal(
        <div className="mobile-drawer-root" id="mobile-navigation" data-testid="mobile-menu">
          <div className="mobile-menu-overlay" onClick={() => setShowMobileMenu(false)} aria-hidden="true" />
          <aside className="mobile-menu-content" role="dialog" aria-modal="true" aria-label="Menu navigasi LearnHub">
            <div className="mobile-menu-header">
              <div className="mobile-menu-user">
                <Avatar className="mobile-user-avatar" src={progress?.avatar} alt={`Avatar ${displayName}`} />
                <div className="mobile-menu-identity">
                  <div className="mobile-user-name">{user ? displayName : 'Mode Tamu'}</div>
                  <div className="mobile-user-email">{user ? accountEmail : 'Masuk untuk menyimpan progres'}</div>
                  <div className="mobile-user-level">Level {progress?.level || 1} • {formatNumber(progress?.xp || 0)} XP</div>
                </div>
              </div>
              <button
                type="button"
                className="mobile-menu-close"
                onClick={() => setShowMobileMenu(false)}
                aria-label="Tutup menu"
                ref={mobileCloseRef}
                data-testid="mobile-menu-close"
              >
                <CloseIcon />
              </button>
            </div>

            <nav className="mobile-menu-nav" aria-label="Navigasi mobile">
              <div className="mobile-menu-section">
                <h3 className="mobile-menu-section-title">Kategori Belajar</h3>
                <div className="mobile-menu-category-list">
                  {LEARNING_CATEGORIES.map((cat) => {
                    const active = activeCategory?.id === cat.id;
                    return (
                      <button
                        type="button"
                        key={cat.id}
                        className={`mobile-menu-category ${active ? 'active' : ''}`}
                        style={{ '--cat-color': cat.color }}
                        onClick={() => go(cat.id)}
                        aria-current={active ? 'page' : undefined}
                        data-category={cat.id}
                      >
                        <span className="mobile-menu-cat-icon" aria-hidden="true">
                          <Icon name={categoryIcon(cat.id)} size={18} />
                        </span>
                        <span className="mobile-menu-cat-name">{cat.name}</span>
                        <span className="mobile-menu-cat-count">{cat.modules.length} modul</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mobile-menu-divider" />

              <div className="mobile-menu-section">
                <h3 className="mobile-menu-section-title">Menu Lainnya</h3>
                <div className="mobile-menu-quick-actions">
                  <button type="button" className={`mobile-menu-action ${activeView === 'dashboard' ? 'active' : ''}`} onClick={() => go('dashboard')} data-testid="mobile-nav-dashboard">
                    <Icon name="home" size={19} className="mobile-action-icon" />
                    <span>{t('nav.home')}</span>
                  </button>
                  <button type="button" className={`mobile-menu-action ${activeView === 'profile' ? 'active' : ''}`} onClick={() => go('profile')} data-testid="mobile-nav-profile">
                    <Icon name="user" size={19} className="mobile-action-icon" />
                    <span>{t('nav.profile')}</span>
                  </button>
                  <button type="button" className={`mobile-menu-action ${activeView === 'statistics' ? 'active' : ''}`} onClick={() => go('statistics')}>
                    <Icon name="chart" size={19} className="mobile-action-icon" />
                    <span>{t('nav.statistics')}</span>
                  </button>
                  <button type="button" className={`mobile-menu-action ${activeView === 'daily-challenges' ? 'active' : ''}`} onClick={() => go('daily-challenges')}>
                    <Icon name="calendar" size={19} className="mobile-action-icon" />
                    <span>{t('nav.daily')}</span>
                  </button>
                  <button type="button" className={`mobile-menu-action ${activeView === 'quiz-challenge' ? 'active' : ''}`} onClick={() => go('quiz-challenge')}>
                    <Icon name="sparkle" size={19} className="mobile-action-icon" />
                    <span>{t('nav.quizChallenge')}</span>
                  </button>
                  <button type="button" className={`mobile-menu-action ${activeView === 'achievements' ? 'active' : ''}`} onClick={() => go('achievements')} data-testid="mobile-nav-achievements">
                    <Icon name="trophy" size={19} className="mobile-action-icon" />
                    <span>{t('nav.achievements')}</span>
                    {!user && <span className="mobile-action-hint">{t('nav.needLogin')}</span>}
                  </button>
                  <button type="button" className={`mobile-menu-action ${activeView === 'leaderboard' ? 'active' : ''}`} onClick={() => go('leaderboard')}>
                    <Icon name="trophy" size={19} className="mobile-action-icon" />
                    <span>{t('nav.leaderboard')}</span>
                  </button>
                  <button type="button" className={`mobile-menu-action ${activeView === 'badges' ? 'active' : ''}`} onClick={() => go('badges')}>
                    <Icon name="award" size={19} className="mobile-action-icon" />
                    <span>{t('nav.badges')}</span>
                  </button>
                  <button type="button" className={`mobile-menu-action ${activeView === 'friends' ? 'active' : ''}`} onClick={() => go('friends')}>
                    <Icon name="users" size={19} className="mobile-action-icon" />
                    <span>{t('nav.friends')}</span>
                    {!user && <span className="mobile-action-hint">{t('nav.needLogin')}</span>}
                  </button>
                  <button type="button" className={`mobile-menu-action ${(activeView === 'duel' || activeView?.startsWith?.('duel-')) ? 'active' : ''}`} onClick={() => go('duel')}>
                    <Icon name="swords" size={19} className="mobile-action-icon" />
                    <span>{t('nav.duel')}</span>
                    {!user && <span className="mobile-action-hint">{t('nav.needLogin')}</span>}
                  </button>
                  <button type="button" className={`mobile-menu-action ${activeView === 'settings' ? 'active' : ''}`} onClick={() => go('settings')}>
                    <Icon name="settings" size={19} className="mobile-action-icon" />
                    <span>{t('nav.settings')}</span>
                  </button>
                </div>
              </div>

              <div className="mobile-menu-divider" />

              {user ? (
                <button type="button" className="mobile-menu-logout-btn" onClick={handleLogout} data-testid="mobile-menu-logout">
                  <Icon name="logout" size={19} className="mobile-action-icon" />
                  <span>Keluar dari akun</span>
                </button>
              ) : (
                <div className="mobile-auth-actions">
                  <button
                    type="button"
                    className="mobile-auth-btn mobile-auth-login mobile-menu-auth"
                    onClick={() => openAuthFromHeader('login')}
                    data-testid="mobile-menu-login"
                  >
                    {t('nav.login')}
                  </button>
                  <button
                    type="button"
                    className="mobile-auth-btn mobile-auth-register"
                    onClick={() => openAuthFromHeader('register')}
                    data-testid="mobile-menu-register"
                  >
                    {t('nav.register')}
                  </button>
                  <p className="mobile-auth-note">Gratis — progres dan pencapaianmu tersimpan di akun.</p>
                </div>
              )}
            </nav>
          </aside>
        </div>,
        document.body
      )}
    </header>
  );
};

export default Header;
