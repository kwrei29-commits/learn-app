import { useEffect, useRef, useState, memo } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { Button } from '../UI/Button';
import { Icon } from '../UI/Icon';
import './AuthPage.css';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Map backend error codes/messages ke pesan user-friendly Bahasa Indonesia
const ERROR_MESSAGES = {
  // Auth errors
  invalid_credentials: 'Email atau password salah. Silakan coba lagi.',
  invalid_email: 'Format email tidak valid. Contoh: nama@email.com',
  invalid_password: 'Password harus 8-128 karakter.',
  invalid_full_name: 'Nama lengkap wajib diisi (2-60 karakter).',
  email_taken: 'Email sudah terdaftar. Silakan gunakan email lain atau login.',
  username_taken: 'Username sudah digunakan. Silakan pilih username lain.',
  registration_conflict: 'Tidak dapat membuat akun saat ini. Silakan coba lagi.',

  // Session / auth state
  unauthorized: 'Sesi berakhir. Silakan login kembali.',
  unathenticated: 'Silakan masuk terlebih dahulu.',
  auth_required: 'Silakan masuk terlebih dahulu.',

  // Achievement / progress
  already_claimed: 'Reward achievement ini sudah pernah diklaim.',
  not_eligible: 'Belum memenuhi syarat untuk mengklaim achievement ini.',
  not_found: 'Achievement tidak ditemukan.',

  // Network / server
  network: 'Gagal menghubungi server. Periksa koneksi internet lalu coba lagi.',
  server_error: 'Terjadi kesalahan pada server. Silakan coba lagi nanti.',
  payload_too_large: 'Data terlalu besar.',
  invalid_json: 'Format data tidak valid.',

  // Fallback
  default: 'Terjadi kesalahan. Silakan coba lagi.',
};

const getFriendlyError = (err) => {
  // Handle ApiError class dari api.js (punya .status, .code, .data, .message)
  if (err?.code && ERROR_MESSAGES[err.code]) {
    return ERROR_MESSAGES[err.code];
  }
  if (err?.data?.error && ERROR_MESSAGES[err.data.error]) {
    return ERROR_MESSAGES[err.data.error];
  }
  if (err?.data?.message && ERROR_MESSAGES[err.data.message]) {
    return ERROR_MESSAGES[err.data.message];
  }
  // Handle plain Error / string
  const msg = err?.message || err?.toString() || '';
  if (typeof msg === 'string') {
    // Cek apakah msg mengandung backend error code
    for (const [code, friendly] of Object.entries(ERROR_MESSAGES)) {
      if (msg.toLowerCase().includes(code.toLowerCase())) return friendly;
    }
    // Hindari [object Object]
    if (msg.startsWith('{') || msg === '[object Object]') return ERROR_MESSAGES.default;
    if (msg.trim()) return msg;
  }
  return ERROR_MESSAGES.default;
};

const BrandMark = ({ size = 38 }) => (
  <svg viewBox="0 0 40 40" width={size} height={size} className="lh-brand-svg" aria-hidden="true">
    <defs>
      <linearGradient id="auth-brand-grad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#7564ec" />
        <stop offset="100%" stopColor="#4b3bc0" />
      </linearGradient>
    </defs>
    <rect width="40" height="40" rx="12" fill="url(#auth-brand-grad)" />
    <path d="M20 8.5 33 14.8 20 21 7 14.8Z" fill="#fffdf9" />
    <path d="M11.5 18.4v5.4c0 3 3.8 5.4 8.5 5.4s8.5-2.4 8.5-5.4v-5.4L20 22.6Z" fill="#fffdf9" opacity="0.9" />
    <path d="M32 15.6v7.1" stroke="#fffdf9" strokeWidth="2" strokeLinecap="round" />
    <circle cx="32" cy="24.3" r="1.8" fill="#fffdf9" />
  </svg>
);

const PasswordField = memo(({ id, label, value, onChange, placeholder, autoComplete, disabled, show, onToggle, testId, toggleTestId, hint }) => {
  const { t } = useLanguage();
  return (
    <div className="auth-field">
      <div className="auth-label-row">
        <label htmlFor={id}>{label}</label>
        {hint && <span className="auth-field-hint">{hint}</span>}
      </div>
      <div className="auth-password-wrap">
        <input
          id={id}
          name={id}
          type={show ? 'text' : 'password'}
          className="auth-input auth-input-password"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          maxLength={128}
          disabled={disabled}
          data-testid={testId}
        />
        <button
          type="button"
          className="auth-password-toggle"
          onClick={onToggle}
          aria-label={show ? t('auth.hidePassword') : t('auth.showPassword')}
          aria-pressed={show}
          aria-controls={id}
          disabled={disabled}
          data-testid={toggleTestId}
        >
          <Icon name={show ? 'eyeOff' : 'eye'} size={16} />
          <span>{show ? t('auth.hide') : t('auth.show')}</span>
        </button>
      </div>
    </div>
  );
});

export const AuthPage = memo(({ onSuccess, onCancel }) => {
  const { authModal, openAuth, login, register } = useAuth();
  const { t } = useLanguage();
  const mode = authModal?.mode === 'register' ? 'register' : 'login';
  const returnTo = authModal?.returnTo || null;
  const onlyAchievements = returnTo === 'achievements';

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const redirectTimerRef = useRef(null);

  useEffect(() => () => {
    if (redirectTimerRef.current) clearTimeout(redirectTimerRef.current);
  }, []);

  // Reset secrets/errors whenever the user switches between Login and Create Account.
  useEffect(() => {
    setPassword('');
    setConfirm('');
    setShowPassword(false);
    setShowConfirm(false);
    setError('');
  }, [mode]);

  const switchMode = (nextMode) => {
    if (submitting || nextMode === mode) return;
    openAuth(nextMode, { returnTo });
  };

  const finish = () => {
    const destination = returnTo || 'dashboard';
    setPassword('');
    setConfirm('');
    setSuccess(mode === 'register' ? t('auth.successRegister') : t('auth.successLogin'));
    // Delay sebentar biar user baca success message
    if (redirectTimerRef.current) clearTimeout(redirectTimerRef.current);
    redirectTimerRef.current = setTimeout(() => {
      redirectTimerRef.current = null;
      onSuccess?.(destination);
    }, 800);
  };

  const validateEmail = (value) => {
    const normalized = value.trim().toLowerCase();
    if (!normalized) return { value: normalized, error: 'Email wajib diisi.' };
    if (!EMAIL_RE.test(normalized)) return { value: normalized, error: 'Format email tidak valid. Contoh: nama@email.com.' };
    return { value: normalized, error: '' };
  };

  const handleLogin = async (event) => {
    event.preventDefault();
    if (submitting) return;
    setError('');

    const emailCheck = validateEmail(email);
    if (emailCheck.error) { setError(emailCheck.error); return; }
    if (!password) { setError('Password wajib diisi.'); return; }

    setSubmitting(true);
    setSuccess('');
    try {
      await login(emailCheck.value, password);
      finish();
    } catch (err) {
      setError(getFriendlyError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleRegister = async (event) => {
    event.preventDefault();
    if (submitting) return;
    setError('');
    setSuccess('');

    const name = fullName.trim().replace(/\s+/g, ' ');
    if (!name) { setError('Nama lengkap wajib diisi.'); return; }
    if (name.length < 2 || name.length > 60) { setError('Nama lengkap harus 2-60 karakter.'); return; }

    const emailCheck = validateEmail(email);
    if (emailCheck.error) { setError(emailCheck.error); return; }
    if (!password) { setError('Password wajib diisi.'); return; }
    if (password.length < 8) { setError('Password minimal 8 karakter.'); return; }
    if (password.length > 128) { setError('Password maksimal 128 karakter.'); return; }
    if (!confirm) { setError('Konfirmasi password wajib diisi.'); return; }
    if (password !== confirm) { setError('Konfirmasi password tidak cocok. Pastikan kedua password sama.'); return; }

    setSubmitting(true);
    try {
      await register({ fullName: name, email: emailCheck.value, password });
      finish();
    } catch (err) {
      setError(getFriendlyError(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-page" data-testid="auth-page">
      <div className={`auth-shell ${mode === 'register' ? 'is-register' : 'is-login'}`}>
        <aside className="auth-showcase">
          <div className="auth-showcase-brand">
            <span className="auth-showcase-logo"><BrandMark size={38} /></span>
            <span className="auth-showcase-wordmark">LearnHub</span>
          </div>

          <div className="auth-showcase-copy">
            <span className="auth-eyebrow">{mode === 'login' ? t('auth.loginEyebrow') : t('auth.registerEyebrow')}</span>
            <h1>{mode === 'login' ? t('auth.loginHero') : t('auth.registerHero')}</h1>
            <p>
              {mode === 'login' ? t('auth.loginHeroSub') : t('auth.registerHeroSub')}
            </p>
          </div>

          <ul className="auth-benefits">
            <li>
              <span className="auth-benefit-icon" aria-hidden="true"><Icon name="star" size={18} /></span>
              <div><strong>{t('auth.benefit1Title')}</strong><span>{t('auth.benefit1Desc')}</span></div>
            </li>
            <li>
              <span className="auth-benefit-icon" aria-hidden="true"><Icon name="trophy" size={18} /></span>
              <div><strong>{t('auth.benefit2Title')}</strong><span>{t('auth.benefit2Desc')}</span></div>
            </li>
            <li>
              <span className="auth-benefit-icon" aria-hidden="true"><Icon name="image" size={18} /></span>
              <div><strong>{t('auth.benefit3Title')}</strong><span>{t('auth.benefit3Desc')}</span></div>
            </li>
          </ul>

          {onlyAchievements && (
            <div className="auth-context-note" data-testid="auth-return-note">
              <Icon name="trophy" size={18} />
              <span>{t('auth.returnNote')}</span>
            </div>
          )}

          <div className="auth-showcase-art" aria-hidden="true">
            <span className="auth-float auth-float-1"><Icon name="math" size={24} /></span>
            <span className="auth-float auth-float-2"><Icon name="coding" size={24} /></span>
            <span className="auth-float auth-float-3"><Icon name="flask" size={24} /></span>
            <span className="auth-float auth-float-4"><Icon name="book" size={24} /></span>
          </div>
        </aside>

        <section className="auth-panel" aria-labelledby="auth-heading">
          <div className="auth-tabs" role="tablist" aria-label={t('auth.switchTabs')}>
            <button
              type="button"
              role="tab"
              id="auth-tab-login"
              aria-selected={mode === 'login'}
              aria-controls="auth-form-panel"
              className={`auth-tab ${mode === 'login' ? 'active' : ''}`}
              onClick={() => switchMode('login')}
              disabled={submitting}
              data-testid="auth-tab-login"
            >
              {t('auth.loginTab')}
            </button>
            <button
              type="button"
              role="tab"
              id="auth-tab-register"
              aria-selected={mode === 'register'}
              aria-controls="auth-form-panel"
              className={`auth-tab ${mode === 'register' ? 'active' : ''}`}
              onClick={() => switchMode('register')}
              disabled={submitting}
              data-testid="auth-tab-register"
            >
              {t('auth.registerTab')}
            </button>
          </div>

          <div className="auth-panel-head">
            <h2 id="auth-heading">{mode === 'login' ? t('auth.loginHeading') : t('auth.registerHeading')}</h2>
            <p>
              {mode === 'login' ? t('auth.loginSub') : t('auth.registerSub')}
            </p>
          </div>

          {onlyAchievements && (
            <div className="auth-return-banner" data-testid="auth-return-banner">
              <Icon name="target" size={18} />
              <span>{t('auth.returnBanner', { action: mode === 'login' ? t('nav.login') : t('auth.registerTab') })}</span>
            </div>
          )}

          <div id="auth-form-panel" role="tabpanel" aria-labelledby={mode === 'login' ? 'auth-tab-login' : 'auth-tab-register'}>
            {mode === 'login' ? (
              <form className="auth-form" onSubmit={handleLogin} noValidate data-testid="login-form">
                <div className="auth-field">
                  <label htmlFor="auth-email">Email</label>
                  <input
                    id="auth-email"
                    name="email"
                    type="email"
                    className="auth-input"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@email.com"
                    autoComplete="email"
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    inputMode="email"
                    maxLength={254}
                    disabled={submitting}
                    data-testid="login-email"
                    aria-describedby={error ? 'auth-error-message' : undefined}
                  />
                </div>

                <PasswordField
                  id="auth-password"
                  label="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={t('auth.passwordPlaceholder')}
                  autoComplete="current-password"
                  disabled={submitting}
                  show={showPassword}
                  onToggle={() => setShowPassword((value) => !value)}
                  testId="login-password"
                  toggleTestId="toggle-password"
                />

                {error && (
                  <div className="auth-error" id="auth-error-message" role="alert" data-testid="auth-error">
                    <Icon name="warning" size={17} />
                    <span>{error}</span>
                  </div>
                )}

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  fullWidth
                  loading={submitting}
                  disabled={submitting}
                  className="auth-submit-btn"
                  data-testid="login-submit"
                >
                  {submitting ? t('auth.loginLoading') : t('auth.loginBtn')}
                </Button>

                <p className="auth-switch">
                  {t('auth.noAccount')}{' '}
                  <button
                    type="button"
                    className="auth-switch-btn"
                    onClick={() => switchMode('register')}
                    disabled={submitting}
                    data-testid="go-register"
                  >
                    {t('auth.registerFree')}
                  </button>
                </p>
              </form>
            ) : (
              <form className="auth-form" onSubmit={handleRegister} noValidate data-testid="register-form">
                <div className="auth-field">
                  <label htmlFor="auth-fullname">Nama lengkap</label>
                  <input
                    id="auth-fullname"
                    name="fullName"
                    type="text"
                    className="auth-input"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={t('auth.fullNamePlaceholder')}
                    autoComplete="name"
                    maxLength={60}
                    disabled={submitting}
                    data-testid="register-fullname"
                  />
                </div>

                <div className="auth-field">
                  <label htmlFor="auth-email">Email</label>
                  <input
                    id="auth-email"
                    name="email"
                    type="email"
                    className="auth-input"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@email.com"
                    autoComplete="email"
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    inputMode="email"
                    maxLength={254}
                    disabled={submitting}
                    data-testid="register-email"
                  />
                </div>

                <PasswordField
                  id="auth-password"
                  label="Password"
                  hint={t('auth.min8')}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={t('auth.newPasswordPlaceholder')}
                  autoComplete="new-password"
                  disabled={submitting}
                  show={showPassword}
                  onToggle={() => setShowPassword((value) => !value)}
                  testId="register-password"
                  toggleTestId="toggle-password"
                />

                <PasswordField
                  id="auth-confirm"
                  label={t('auth.confirmPassword')}
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  placeholder={t('auth.confirmPlaceholder')}
                  autoComplete="new-password"
                  disabled={submitting}
                  show={showConfirm}
                  onToggle={() => setShowConfirm((value) => !value)}
                  testId="register-confirm"
                  toggleTestId="toggle-confirm-password"
                />

                {error && (
                  <div className="auth-error" id="auth-error-message" role="alert" data-testid="auth-error">
                    <Icon name="warning" size={17} />
                    <span>{error}</span>
                  </div>
                )}
                {success && (
                  <div className="auth-success" role="status" data-testid="auth-success">
                    <Icon name="checkCircle" size={17} />
                    <span>{success}</span>
                  </div>
                )}

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  fullWidth
                  loading={submitting}
                  disabled={submitting}
                  className="auth-submit-btn"
                  data-testid="register-submit"
                >
                  {submitting ? t('auth.registerLoading') : t('auth.registerBtn')}
                </Button>

                <p className="auth-switch">
                  {t('auth.haveAccount')}{' '}
                  <button
                    type="button"
                    className="auth-switch-btn"
                    onClick={() => switchMode('login')}
                    disabled={submitting}
                    data-testid="go-login"
                  >
                    {t('auth.loginHere')}
                  </button>
                </p>
              </form>
            )}
          </div>

          <p className="auth-security-note">
            <Icon name="lock" size={16} />
            <span>{t('auth.securityNote')}</span>
          </p>

          <button type="button" className="auth-back-btn" onClick={() => onCancel?.()} disabled={submitting} data-testid="auth-back-btn">
            <Icon name="chevronLeft" size={16} /> {t('auth.backDashboard')}
          </button>
        </section>
      </div>
    </div>
  );
});

export default AuthPage;
