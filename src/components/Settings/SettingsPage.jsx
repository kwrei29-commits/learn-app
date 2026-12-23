import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useUserProgress } from '../../hooks/useUserProgress';
import { api } from '../../services/api';
import { getErrorMessage } from '../../utils/errorMessage';
import { LANGUAGES, translate } from '../../i18n';
import { Icon } from '../UI/Icon';
import { ModerationPanel } from './ModerationPanel';
import './SettingsPage.css';

const THEMES = [
  { id: 'light', labelKey: 'appearance.light', icon: 'sun' },
  { id: 'dark', labelKey: 'appearance.dark', icon: 'moon' },
  { id: 'system', labelKey: 'appearance.system', icon: 'monitor' },
];

const NotifRow = ({ label, hint, checked, disabled, onChange }) => (
  <label className="settings-row">
    <div className="settings-row-text">
      <strong>{label}</strong>
      <span className="settings-row-sub">{hint}</span>
    </div>
    <input
      type="checkbox"
      role="switch"
      className="settings-switch"
      checked={Boolean(checked)}
      disabled={disabled}
      onChange={(e) => onChange?.(e.target.checked)}
      aria-label={label}
    />
  </label>
);

export const SettingsPage = ({
  onClose,
  onNavigate,
  theme = 'system',
  onThemeChange,
  language = 'id',
  onLanguageChange,
  notifPrefs = { daily: false, duel: false, friend: false },
  onToggleNotif,
  notifSupported = false,
  notifPermission = 'default',
}) => {
  const { user, logout } = useAuth();
  const { resetProgress } = useUserProgress();
  const [confirmText, setConfirmText] = useState('');
  const [resetDone, setResetDone] = useState(false);
  const [loggingOutOthers, setLoggingOutOthers] = useState(false);
  const [accountNotice, setAccountNotice] = useState(null);
  const [sessions, setSessions] = useState([]);
  const [sessionsLoading, setSessionsLoading] = useState(true);
  const [revokingId, setRevokingId] = useState('');
  const [exporting, setExporting] = useState(false);
  const [deletePassword, setDeletePassword] = useState('');
  const [deleting, setDeleting] = useState(false);

  const t = (key, vars) => translate(language, key, vars);
  const canReset = confirmText.trim().toUpperCase() === 'RESET';
  const notifDisabled = !notifSupported || notifPermission === 'denied';
  const notifHint = !notifSupported
    ? t('notifications.unsupported')
    : notifPermission === 'denied'
      ? t('notifications.blocked')
      : null;

  const handleReset = () => {
    if (!canReset) return;
    resetProgress();
    setConfirmText('');
    setResetDone(true);
  };

  const handleLogoutOthers = async () => {
    if (!user || loggingOutOthers) return;
    if (!window.confirm(t('account.logoutConfirm'))) return;
    setLoggingOutOthers(true);
    setAccountNotice(null);
    try {
      const result = await api.logoutOtherDevices();
      setAccountNotice({ type: 'success', text: t('account.logoutDone', { count: result?.removed || 0 }) });
      await loadSessions();
    } catch (err) {
      setAccountNotice({ type: 'error', text: getErrorMessage(err, 'Gagal mengakhiri sesi perangkat lain.') });
    } finally {
      setLoggingOutOthers(false);
    }
  };

  const handleRevokeSession = async (id) => {
    if (!id || revokingId) return;
    setRevokingId(id);
    setAccountNotice(null);
    try {
      await api.revokeSession(id);
      setSessions((prev) => prev.filter((s) => s.id !== id));
      setAccountNotice({ type: 'success', text: t('account.revoked') });
    } catch (err) {
      setAccountNotice({ type: 'error', text: getErrorMessage(err, 'Gagal mengakhiri sesi.') });
    } finally {
      setRevokingId('');
    }
  };

  const loadSessions = async () => {
    if (!user) { setSessionsLoading(false); return; }
    setSessionsLoading(true);
    try {
      const result = await api.listSessions();
      setSessions(Array.isArray(result?.sessions) ? result.sessions : []);
    } catch {
      setSessions([]);
    } finally {
      setSessionsLoading(false);
    }
  };

  // Muat sesi aktif sekali saat halaman dibuka / user berganti.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { loadSessions(); }, [user?.id]);

  const handleExportAccount = async () => {
    if (!user || exporting) return;
    setExporting(true);
    setAccountNotice(null);
    try {
      const data = await api.exportAccount();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'learnhub-account-export.json';
      link.click();
      URL.revokeObjectURL(url);
      setAccountNotice({ type: 'success', text: t('account.exported') });
    } catch (err) {
      setAccountNotice({ type: 'error', text: getErrorMessage(err, t('account.exportError')) });
    } finally {
      setExporting(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (!user || !deletePassword || deleting) return;
    if (!window.confirm(t('account.deleteConfirm'))) return;
    setDeleting(true);
    setAccountNotice(null);
    try {
      await api.deleteAccount({ password: deletePassword });
      await logout().catch(() => {});
      onClose?.();
    } catch (err) {
      setAccountNotice({ type: 'error', text: getErrorMessage(err, t('account.deleteError')) });
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="settings-page">
      <div className="settings-header">
        <button className="back-btn" onClick={onClose}>
          <Icon name="arrowLeft" size={18} /> {language === 'en' ? 'Back' : 'Kembali'}
        </button>
        <div className="settings-title">
          <h1><Icon name="settings" size={24} /> {t('settings.title')}</h1>
          <p>{t('settings.subtitle')}</p>
        </div>
      </div>

      <section className="settings-section" aria-labelledby="settings-appearance">
        <div className="settings-section-head">
          <h2 id="settings-appearance"><Icon name="sun" size={18} /> {t('appearance.title')}</h2>
          <p>{t('appearance.desc')}</p>
        </div>
        <div className="settings-theme-grid" role="radiogroup" aria-label={t('appearance.title')}>
          {THEMES.map((option) => (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={theme === option.id}
              className={`settings-theme-card ${theme === option.id ? 'active' : ''}`}
              onClick={() => onThemeChange?.(option.id)}
            >
              <Icon name={option.icon} size={20} />
              <span>{t(option.labelKey)}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="settings-section" aria-labelledby="settings-language">
        <div className="settings-section-head">
          <h2 id="settings-language"><Icon name="book" size={18} /> {t('language.title')}</h2>
          <p>{t('language.desc')}</p>
        </div>
        <div className="settings-theme-grid" role="radiogroup" aria-label={t('language.title')}>
          {LANGUAGES.map((option) => (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={language === option.id}
              className={`settings-theme-card ${language === option.id ? 'active' : ''}`}
              onClick={() => onLanguageChange?.(option.id)}
            >
              <span className="settings-lang-code" aria-hidden="true">{option.short}</span>
              <span>{option.label}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="settings-section" aria-labelledby="settings-notifications">
        <div className="settings-section-head">
          <h2 id="settings-notifications"><Icon name="calendar" size={18} /> {t('notifications.title')}</h2>
          <p>{notifHint || t('notifications.desc')}</p>
        </div>
        <div className="settings-list">
          <NotifRow
            label={t('notifications.daily')}
            hint={`${t('notifications.dailyHint')} ${notifPrefs.daily ? `(${t('notifications.active')})` : `(${t('notifications.inactive')})`}`}
            checked={notifPrefs.daily}
            disabled={notifDisabled}
            onChange={(next) => onToggleNotif?.('daily', next)}
          />
          <NotifRow
            label={t('notifications.duel')}
            hint={t('notifications.duelHint')}
            checked={notifPrefs.duel}
            disabled={notifDisabled}
            onChange={(next) => onToggleNotif?.('duel', next)}
          />
          <NotifRow
            label={t('notifications.friend')}
            hint={t('notifications.friendHint')}
            checked={notifPrefs.friend}
            disabled={notifDisabled}
            onChange={(next) => onToggleNotif?.('friend', next)}
          />
        </div>
      </section>

      {user && (
        <section className="settings-section" aria-labelledby="settings-account">
          <div className="settings-section-head">
            <h2 id="settings-account"><Icon name="shield" size={18} /> {t('account.title')}</h2>
            <p>{t('account.desc')}</p>
          </div>
          <div className="settings-list">
            <div className="settings-row">
              <div className="settings-row-text">
                <strong>{t('account.password')}</strong>
                <span className="settings-row-sub">{t('account.passwordDesc')}</span>
              </div>
              <button type="button" className="settings-link-btn" onClick={() => onNavigate?.('profile')}>
                {t('account.openProfile')}
              </button>
            </div>
            <div className="settings-row">
              <div className="settings-row-text">
                <strong>{t('account.logoutOthers')}</strong>
                <span className="settings-row-sub">{t('account.logoutOthersDesc')}</span>
              </div>
              <button type="button" className="settings-link-btn danger" disabled={loggingOutOthers} onClick={handleLogoutOthers}>
                {loggingOutOthers ? '...' : t('account.logoutOthers')}
              </button>
            </div>
            <div className="settings-row settings-sessions-head">
              <div className="settings-row-text">
                <strong>{t('account.sessions')}</strong>
                <span className="settings-row-sub">{t('account.sessionsDesc')}</span>
              </div>
            </div>
            {sessionsLoading ? (
              <p className="settings-row-sub" role="status">...</p>
            ) : sessions.filter((s) => !s.current).length === 0 ? (
              <p className="settings-row-sub">{t('account.noSessions')}</p>
            ) : (
              <ul className="settings-sessions">
                {sessions.map((session, index) => (
                  <li key={session.id} className="settings-session">
                    <div>
                      <strong>{session.current ? t('account.current') : `${t('account.sessions')} ${index + 1}`}</strong>
                      <span className="settings-row-sub">
                        {new Date(session.createdAt).toLocaleString()} · {t('account.sessionExpires')} {new Date(session.expiresAt).toLocaleDateString()}
                      </span>
                    </div>
                    {!session.current && (
                      <button
                        type="button"
                        className="settings-link-btn danger"
                        disabled={revokingId === session.id}
                        onClick={() => handleRevokeSession(session.id)}
                      >
                        {revokingId === session.id ? '...' : t('account.revoke')}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            )}
            <div className="settings-row">
              <div className="settings-row-text">
                <strong>{t('account.export')}</strong>
                <span className="settings-row-sub">{t('account.exportDesc')}</span>
              </div>
              <button type="button" className="settings-link-btn" disabled={exporting} onClick={handleExportAccount}>
                {exporting ? '...' : t('account.exportBtn')}
              </button>
            </div>
            <div className="settings-row">
              <div className="settings-row-text">
                <strong>{t('account.delete')}</strong>
                <span className="settings-row-sub">{t('account.deleteDesc')}</span>
              </div>
            </div>
            <div className="settings-reset-row">
              <input
                className="settings-input"
                type="password"
                autoComplete="current-password"
                placeholder={t('account.deletePassword')}
                aria-label={t('account.deletePassword')}
                value={deletePassword}
                onChange={(e) => setDeletePassword(e.target.value)}
                disabled={deleting}
              />
              <button
                type="button"
                className="settings-danger-btn"
                disabled={!deletePassword || deleting}
                onClick={handleDeleteAccount}
              >
                <Icon name="close" size={16} /> {deleting ? '...' : t('account.deleteBtn')}
              </button>
            </div>
          </div>
          {accountNotice && (
            <p className={`settings-done ${accountNotice.type === 'error' ? 'settings-failed' : ''}`} role="status">
              {accountNotice.text}
            </p>
          )}
        </section>
      )}

      {user?.role === 'admin' && <ModerationPanel />}

      <section className="settings-section settings-danger" aria-labelledby="settings-data">
        <div className="settings-section-head">
          <h2 id="settings-data"><Icon name="database" size={18} /> {t('data.title')}</h2>
          <p>{t('data.desc')}</p>
        </div>
        <label className="settings-reset-label" htmlFor="reset-confirm">
          {t('data.confirm')} <strong>RESET</strong> {t('data.confirmAfter')}
        </label>
        <div className="settings-reset-row">
          <input
            id="reset-confirm"
            className="settings-input"
            value={confirmText}
            onChange={(e) => { setConfirmText(e.target.value); setResetDone(false); }}
            placeholder="RESET"
            autoComplete="off"
          />
          <button type="button" className="settings-danger-btn" disabled={!canReset} onClick={handleReset}>
            <Icon name="refresh" size={16} /> {t('data.reset')}
          </button>
        </div>
        {resetDone && <p className="settings-done" role="status">{t('data.done')}</p>}
      </section>
    </div>
  );
};

export default SettingsPage;
