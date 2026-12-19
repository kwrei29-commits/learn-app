import { useEffect, useState, memo } from 'react';
import { useAuth } from '../../context/AuthContext';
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

const PasswordField = memo(({ id, label, value, onChange, placeholder, autoComplete, disabled, show, onToggle, testId, toggleTestId, hint }) => (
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
        aria-label={show ? 'Sembunyikan password' : 'Tampilkan password'}
        aria-pressed={show}
        aria-controls={id}
        disabled={disabled}
        data-testid={toggleTestId}
      >
        <Icon name={show ? 'eyeOff' : 'eye'} size={16} />
        <span>{show ? 'Sembunyikan' : 'Tampilkan'}</span>
      </button>
    </div>
  </div>
));

export const AuthPage = memo(({ onSuccess, onCancel }) => {
  const { authModal, openAuth, login, register } = useAuth();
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
    setSuccess(mode === 'register' ? 'Akun berhasil dibuat! Mengalihkan...' : 'Masuk berhasil! Mengalihkan...');
    // Delay sebentar biar user baca success message
    setTimeout(() => {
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
            <span className="auth-eyebrow">{mode === 'login' ? 'Senang melihatmu lagi' : 'Gratis, tanpa langganan'}</span>
            <h1>{mode === 'login' ? 'Lanjutkan petualangan belajarmu.' : 'Buat akun belajarmu dalam hitungan detik.'}</h1>
            <p>
              {mode === 'login'
                ? 'Masuk dengan email untuk membuka progres, XP, level, avatar, dan achievement yang tersimpan di akunmu.'
                : 'Satu akun untuk semua progres belajarmu. Cukup nama, email, dan password — tanpa biaya, tanpa kartu kredit.'}
            </p>
          </div>

          <ul className="auth-benefits">
            <li>
              <span className="auth-benefit-icon" aria-hidden="true"><Icon name="star" size={18} /></span>
              <div><strong>XP &amp; level tersimpan</strong><span>Progres belajar menempel di akun, bukan cuma di perangkat.</span></div>
            </li>
            <li>
              <span className="auth-benefit-icon" aria-hidden="true"><Icon name="trophy" size={18} /></span>
              <div><strong>Klaim pencapaian sekali saja</strong><span>Status klaim tercatat aman di database akunmu.</span></div>
            </li>
            <li>
              <span className="auth-benefit-icon" aria-hidden="true"><Icon name="image" size={18} /></span>
              <div><strong>Avatar pribadimu sendiri</strong><span>Ganti foto profil kapan saja dan langsung tersinkron.</span></div>
            </li>
          </ul>

          {onlyAchievements && (
            <div className="auth-context-note" data-testid="auth-return-note">
              <Icon name="trophy" size={18} />
              <span>Halaman <strong>Pencapaian</strong> butuh akun. Setelah masuk atau mendaftar, kamu akan langsung diarahkan kembali ke sana.</span>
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
          <div className="auth-tabs" role="tablist" aria-label="Pilih Masuk atau Daftar">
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
              Masuk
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
              Daftar
            </button>
          </div>

          <div className="auth-panel-head">
            <h2 id="auth-heading">{mode === 'login' ? 'Masuk ke akunmu' : 'Buat akun gratis'}</h2>
            <p>
              {mode === 'login'
                ? 'Isi email dan password yang terdaftar di LearnHub.'
                : 'Lengkapi data di bawah. Setelah berhasil, kamu langsung masuk otomatis.'}
            </p>
          </div>

          {onlyAchievements && (
            <div className="auth-return-banner" data-testid="auth-return-banner">
              <Icon name="target" size={18} />
              <span>{mode === 'login' ? 'Masuk' : 'Daftar'} dulu, lalu kembali otomatis ke halaman <strong>Pencapaian</strong>.</span>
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
                  placeholder="Masukkan password"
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
                  {submitting ? 'Memeriksa...' : 'Masuk'}
                </Button>

                <p className="auth-switch">
                  Belum punya akun?{' '}
                  <button
                    type="button"
                    className="auth-switch-btn"
                    onClick={() => switchMode('register')}
                    disabled={submitting}
                    data-testid="go-register"
                  >
                    Daftar gratis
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
                    placeholder="Contoh: Budi Santoso"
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
                  hint="Minimal 8 karakter"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Buat password yang aman"
                  autoComplete="new-password"
                  disabled={submitting}
                  show={showPassword}
                  onToggle={() => setShowPassword((value) => !value)}
                  testId="register-password"
                  toggleTestId="toggle-password"
                />

                <PasswordField
                  id="auth-confirm"
                  label="Konfirmasi password"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  placeholder="Ulangi password"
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
                  {submitting ? 'Membuat akun...' : 'Buat Akun'}
                </Button>

                <p className="auth-switch">
                  Sudah punya akun?{' '}
                  <button
                    type="button"
                    className="auth-switch-btn"
                    onClick={() => switchMode('login')}
                    disabled={submitting}
                    data-testid="go-login"
                  >
                    Masuk di sini
                  </button>
                </p>
              </form>
            )}
          </div>

          <p className="auth-security-note">
            <Icon name="lock" size={16} />
            <span>Password di-hash dengan scrypt di server dan sesi disimpan sebagai cookie HttpOnly. Tidak ada password yang disimpan di localStorage.</span>
          </p>

          <button type="button" className="auth-back-btn" onClick={() => onCancel?.()} disabled={submitting} data-testid="auth-back-btn">
            <Icon name="chevronLeft" size={16} /> Kembali ke Dashboard
          </button>
        </section>
      </div>
    </div>
  );
});

export default AuthPage;
