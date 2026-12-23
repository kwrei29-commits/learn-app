import { useEffect, useRef, useState } from 'react';
import { Avatar } from '../UI/Avatar';
import { Button } from '../UI/Button';
import { Icon } from '../UI/Icon';
import { useUserProgress, formatNumber } from '../../hooks/useUserProgress';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { getErrorMessage } from '../../utils/errorMessage';
import { LEARNING_CATEGORIES } from '../../data/learningCategories';
import './Profile.css';

const MAX_AVATAR_BYTES = 4 * 1024 * 1024;
const ALLOWED_MIME = new Set(['image/jpeg', 'image/jpg', 'image/pjpeg', 'image/png', 'image/webp']);
const ALLOWED_EXT_RE = /\.(jpe?g|png|webp)$/i;

const formatFileSize = (bytes) => {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 KB';
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
};

const ProfileStatCard = ({ label, value, icon, color }) => (
  <article className={`profile-stat-card stat-${color}`} role="listitem">
    <div className="stat-icon-wrapper">
      <span className="stat-icon" aria-hidden="true"><Icon name={icon} size={20} /></span>
    </div>
    <div className="stat-content">
      <p className="stat-label">{label}</p>
      <p className="stat-value">{value}</p>
    </div>
  </article>
);

export const Profile = ({ onNavigate }) => {
  const { progress, loading, uploadAvatar, updateProfile: updateLocalProfile, xpToNext, stats } = useUserProgress();
  const { user, openAuth, logout, updateUser } = useAuth();
  const fileInputRef = useRef(null);
  const previewUrlRef = useRef(null);

  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [editing, setEditing] = useState(false);
  const [nameInput, setNameInput] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileError, setProfileError] = useState('');
  const [profileSuccess, setProfileSuccess] = useState('');
  const [loggingOut, setLoggingOut] = useState(false);
  const [goalDraft, setGoalDraft] = useState(null);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [savingPassword, setSavingPassword] = useState(false);
  const [passwordError, setPasswordError] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState('');

  const [newEmail, setNewEmail] = useState('');
  const [emailPassword, setEmailPassword] = useState('');
  const [savingEmail, setSavingEmail] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [emailSuccess, setEmailSuccess] = useState('');

  const userId = user?.id || null;
  const accountName = user ? (user.fullName || user.username || '') : '';

  // Reset edit/status state whenever the active account changes (login/logout).
  useEffect(() => {
    setEditing(false);
    setNameInput('');
    setProfileError('');
    setProfileSuccess('');
    setLoggingOut(false);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setPasswordError('');
    setPasswordSuccess('');
  }, [userId]);

  // Revoke any object URL when leaving the page so previews never leak memory.
  useEffect(() => () => {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = null;
    }
  }, []);

  const revokePreviewUrl = () => {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = null;
    }
  };

  const clearPendingAvatar = () => {
    revokePreviewUrl();
    setSelectedFile(null);
    setPreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handlePickFile = () => {
    if (uploading) return;
    if (!user) {
      setError('Silakan masuk terlebih dahulu untuk mengganti avatar.');
      openAuth('login', { returnTo: 'profile' });
      return;
    }
    setError('');
    setSuccess('');
    fileInputRef.current?.click();
  };

  const handleFileChange = (event) => {
    const file = event.target.files && event.target.files[0];
    // Reset the native input so selecting the same file again still fires change.
    event.target.value = '';
    if (!file) return;

    setError('');
    setSuccess('');

    const mime = (file.type || '').toLowerCase();
    const nameOk = ALLOWED_EXT_RE.test(file.name || '');
    const typeOk = ALLOWED_MIME.has(mime) || (mime === '' && nameOk);
    if (!typeOk) {
      clearPendingAvatar();
      setError('Format file tidak didukung. Gunakan gambar JPG, JPEG, PNG, atau WEBP.');
      return;
    }
    if (file.size > MAX_AVATAR_BYTES) {
      clearPendingAvatar();
      setError('Ukuran file terlalu besar. Maksimal 4 MB.');
      return;
    }
    if (file.size === 0) {
      clearPendingAvatar();
      setError('File gambar kosong. Pilih gambar lain.');
      return;
    }
    if (!user) {
      clearPendingAvatar();
      setError('Silakan masuk terlebih dahulu untuk mengganti avatar.');
      openAuth('login', { returnTo: 'profile' });
      return;
    }

    revokePreviewUrl();
    const objectUrl = URL.createObjectURL(file);
    previewUrlRef.current = objectUrl;
    setSelectedFile(file);
    setPreviewUrl(objectUrl);
  };

  const handleCancelPreview = () => {
    if (uploading) return;
    clearPendingAvatar();
    setError('');
  };

  const handleSaveAvatar = async () => {
    if (!selectedFile || uploading) return;
    if (!user) {
      setError('Silakan masuk terlebih dahulu untuk mengganti avatar.');
      openAuth('login', { returnTo: 'profile' });
      return;
    }

    setUploading(true);
    setError('');
    setSuccess('');
    try {
      await uploadAvatar(selectedFile);
      clearPendingAvatar();
      setSuccess('Avatar berhasil disimpan dan langsung disinkronkan ke navbar, dashboard, dan halaman profil.');
    } catch (err) {
      setError(getErrorMessage(err, 'Gagal mengunggah avatar. Periksa koneksi lalu coba lagi.'));
    } finally {
      setUploading(false);
    }
  };

  const handleStartEdit = () => {
    if (!user || savingProfile) return;
    setNameInput(accountName);
    setProfileError('');
    setProfileSuccess('');
    setEditing(true);
  };

  const handleCancelEdit = () => {
    if (savingProfile) return;
    setEditing(false);
    setNameInput('');
    setProfileError('');
  };

  const handleSaveProfile = async (event) => {
    event.preventDefault();
    if (!user || savingProfile) return;

    const cleaned = nameInput.trim().replace(/\s+/g, ' ');
    setProfileError('');
    setProfileSuccess('');
    if (cleaned.length < 2 || cleaned.length > 60) {
      setProfileError('Nama lengkap harus 2-60 karakter.');
      return;
    }

    setSavingProfile(true);
    try {
      const result = await api.updateProfile({ fullName: cleaned });
      const updatedUser = result?.user;
      if (updatedUser) {
        updateUser(updatedUser);
        updateLocalProfile({ username: updatedUser.fullName || updatedUser.username });
      } else {
        updateUser({ fullName: cleaned, username: cleaned });
        updateLocalProfile({ username: cleaned });
      }
      setEditing(false);
      setNameInput('');
      setProfileSuccess('Profil berhasil diperbarui. Nama baru langsung tampil di seluruh halaman.');
    } catch (err) {
      setProfileError(err?.message || 'Gagal menyimpan profil. Periksa koneksi lalu coba lagi.');
    } finally {
      setSavingProfile(false);
    }
  };

  const handleLogout = async () => {
    if (loggingOut) return;
    setLoggingOut(true);
    try {
      await logout();
      onNavigate?.('dashboard');
    } finally {
      setLoggingOut(false);
    }
  };

  const handleChangePassword = async (event) => {
    event.preventDefault();
    if (!user || savingPassword) return;
    setPasswordError('');
    setPasswordSuccess('');
    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordError('Semua kolom password wajib diisi.');
      return;
    }
    if (newPassword.length < 8) {
      setPasswordError('Password baru minimal 8 karakter.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError('Konfirmasi password tidak cocok.');
      return;
    }
    setSavingPassword(true);
    try {
      await api.changePassword({ currentPassword, newPassword });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setPasswordSuccess('Password berhasil diganti. Gunakan password baru saat login berikutnya.');
    } catch (err) {
      setPasswordError(getErrorMessage(err, 'Gagal mengganti password. Periksa koneksi lalu coba lagi.'));
    } finally {
      setSavingPassword(false);
    }
  };

  const handleChangeEmail = async (event) => {
    event.preventDefault();
    if (!user || savingEmail) return;
    setEmailError('');
    setEmailSuccess('');
    const email = newEmail.trim();
    if (!email || !emailPassword) {
      setEmailError('Email baru dan password wajib diisi.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEmailError('Format email tidak valid. Contoh: nama@email.com.');
      return;
    }
    if (email.toLowerCase() === (user.email || '').toLowerCase()) {
      setEmailError('Email baru harus berbeda dari email sekarang.');
      return;
    }
    setSavingEmail(true);
    try {
      const result = await api.changeEmail({ email, currentPassword: emailPassword });
      updateUser({ email: result?.email || email });
      setNewEmail('');
      setEmailPassword('');
      setEmailSuccess('Email berhasil diganti.');
    } catch (err) {
      setEmailError(getErrorMessage(err, 'Gagal mengganti email. Periksa koneksi lalu coba lagi.'));
    } finally {
      setSavingEmail(false);
    }
  };

  if (loading) {
    return (
      <div className="profile-loading">
        <div className="loading-spinner"></div>
        <p>Memuat profil...</p>
      </div>
    );
  }

  if (!progress) {
    return (
      <div className="profile-loading">
        <p>Data profil tidak tersedia.</p>
      </div>
    );
  }

  const displayName = user ? (user.fullName || user.username || 'Pelajar') : (progress.username || 'Pelajar Baru');
  const MODULE_NAMES = { multiplication:'Perkalian', division:'Pembagian', addition:'Penjumlahan', subtraction:'Pengurangan', fractions:'Pecahan', algebra:'Aljabar', vocabulary:'Vocabulary', grammar:'Grammar', tenses:'Tenses', reading:'Reading', listening:'Listening', 'computer-basics':'Dasar Komputer', networking:'Jaringan', programming:'Pemrograman', 'web-basics':'HTML & CSS', algorithms:'Algoritma', database:'Database', biology:'Biologi', physics:'Fisika', chemistry:'Kimia', 'solar-system':'Tata Surya', ecosystem:'Ekosistem', 'human-body':'Tubuh Manusia', 'energy-force':'Energi & Gaya', experiments:'Eksperimen', discoveries:'Penemuan', technology:'Teknologi', astronomy:'Astronomi', environment:'Lingkungan', 'science-facts':'Fakta Sains' };
  const categoryBreakdown = (LEARNING_CATEGORIES || []).map((cat) => {
    let done = 0; let attempted = 0;
    for (const modId of cat.modules) {
      const m = progress?.modules?.[modId];
      const best = m?.quiz?.bestScore || 0;
      const attempts = m?.quiz?.attempts || 0;
      if (best >= 70) done += 1;
      if (attempts > 0) attempted += 1;
    }
    return { id: cat.id, name: cat.name, total: cat.modules.length, done, attempted };
  });
  const topModuleId = Object.entries(progress?.modules || {}).reduce((best, [id, m]) => {
    const a = m?.quiz?.attempts || 0;
    if (a > (best.attempts || 0)) return { id, attempts: a, bestScore: m?.quiz?.bestScore || 0 };
    return best;
  }, { id: null, attempts: 0, bestScore: 0 });
  const claimedCount = Array.isArray(progress.claimedAchievements) ? progress.claimedAchievements.length : 0;

  return (
    <div className="profile-page">
      <div className="profile-topbar">
        <button
          type="button"
          className="profile-back-btn"
          onClick={() => onNavigate('dashboard')}
        >
          <Icon name="chevronLeft" size={16} /> Kembali ke Dashboard
        </button>
      </div>

      <header className="profile-hero">
        <div className="profile-hero-avatar">
          <Avatar
            className="profile-avatar"
            src={progress.avatar}
            alt={`Avatar ${displayName}`}
            data-testid="profile-avatar"
          />
          {user && (
            <span className="profile-avatar-badge" aria-hidden="true">
              <Icon name="camera" size={16} />
            </span>
          )}
        </div>
        <div className="profile-hero-info">
          <span className="profile-eyebrow">Profil Saya</span>
          <h1 className="profile-name" data-testid="profile-name">{displayName}</h1>
          <p className="profile-handle" data-testid="profile-email">
            {user ? (user.email || 'Email belum diatur') : 'Mode tamu • progres tersimpan di perangkat ini'}
          </p>
          <div className="profile-chips">
            <span className="profile-chip"><Icon name="trophy" size={14} /> Level {progress.level || 1}</span>
            <span className="profile-chip"><Icon name="star" size={14} /> {formatNumber(progress.xp || 0)} XP</span>
            <span className="profile-chip"><Icon name="medal" size={14} /> {claimedCount} Pencapaian</span>
            <span className="profile-chip profile-title-chip"><Icon name="sparkle" size={14} /> {progress.level >= 50 ? 'Master Belajar' : progress.level >= 25 ? 'Ahli' : progress.level >= 10 ? 'Bintang Muda' : progress.level >= 5 ? 'Pemula Berpotensi' : 'Penjelajah Baru'}</span>
          </div>
        </div>

        <div className="profile-hero-actions">
          {user ? (
            <>
              <Button
                variant="secondary"
                size="md"
                className="profile-edit-btn"
                data-testid="edit-profile-btn"
                onClick={handleStartEdit}
                disabled={uploading || savingProfile || loggingOut}
              >
                <Icon name="pencil" size={15} /> Edit Profil
              </Button>
              <Button
                variant="secondary"
                size="md"
                className="profile-logout-btn"
                data-testid="profile-logout-btn"
                onClick={handleLogout}
                loading={loggingOut}
                disabled={loggingOut || savingProfile}
              >
                <Icon name="logout" size={15} /> Keluar
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="primary"
                size="md"
                className="profile-login-btn"
                data-testid="profile-login-btn"
                onClick={() => openAuth('login', { returnTo: 'profile' })}
              >
                Masuk
              </Button>
              <Button
                variant="secondary"
                size="md"
                className="profile-register-btn"
                data-testid="profile-register-btn"
                onClick={() => openAuth('register', { returnTo: 'profile' })}
              >
                Daftar
              </Button>
            </>
          )}
        </div>
      </header>

      <div className="profile-grid">
        <section className="profile-card avatar-card" aria-labelledby="avatar-card-title">
          <div className="profile-card-header">
            <div className="profile-card-icon" aria-hidden="true"><Icon name="image" size={20} /></div>
            <div>
              <h2 id="avatar-card-title">Foto Profil</h2>
              <p>Ganti avatar akunmu dengan gambar anime favoritmu.</p>
            </div>
          </div>

          <p className="avatar-help">
            Format <strong>JPG, JPEG, PNG, atau WEBP</strong>, ukuran maksimal <strong>4 MB</strong>.
            Avatar disimpan di akunmu dan langsung tampil di navbar, dashboard, serta halaman profil.
          </p>

          {!user && (
            <div className="profile-guest-note" data-testid="avatar-login-note">
              <Icon name="lock" size={16} />
              <span>Masuk ke akun LearnHub terlebih dahulu agar avatar, XP, dan pencapaian tersimpan permanen di akunmu.</span>
            </div>
          )}

          <div className="avatar-primary-actions">
            <Button
              variant="primary"
              size="md"
              className="change-avatar-btn"
              data-testid="change-avatar-btn"
              onClick={handlePickFile}
              disabled={uploading}
            >
              {user ? (
                <><Icon name="camera" size={16} /> Ganti Avatar</>
              ) : (
                <><Icon name="lock" size={16} /> Masuk untuk Ganti Avatar</>
              )}
            </Button>
            <input
              ref={fileInputRef}
              id="avatar-file-input"
              className="avatar-file-input"
              data-testid="avatar-file-input"
              type="file"
              accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
              onChange={handleFileChange}
              disabled={!user || uploading}
              aria-label="Pilih file gambar avatar"
            />
          </div>

          {error && (
            <div className="avatar-feedback error" role="alert" data-testid="avatar-error">
              <Icon name="warning" size={17} />
              <span>{error}</span>
            </div>
          )}
          {success && (
            <div className="avatar-feedback success" role="status" data-testid="avatar-success">
              <Icon name="checkCircle" size={17} />
              <span>{success}</span>
            </div>
          )}

          {previewUrl && (
            <div className="avatar-upload-preview" data-testid="avatar-preview" aria-live="polite">
              <div className="preview-info">
                <span className="preview-title">Preview Avatar</span>
                <span className="preview-meta">
                  {selectedFile?.name || 'gambar'} • {formatFileSize(selectedFile?.size || 0)}
                </span>
              </div>
              <div className="preview-stage">
                <div className="preview-avatar-column">
                  <Avatar
                    className="profile-avatar preview-avatar"
                    src={previewUrl}
                    alt="Preview avatar baru"
                    data-testid="avatar-preview-image"
                  />
                  <span className="preview-hint">Belum disimpan</span>
                </div>
                <p className="preview-desc">
                  Pastikan wajah terlihat jelas di dalam lingkaran sebelum menyimpan avatar baru.
                </p>
              </div>
              <div className="preview-actions">
                <Button
                  variant="primary"
                  size="md"
                  className="save-avatar-btn"
                  data-testid="save-avatar-btn"
                  onClick={handleSaveAvatar}
                  loading={uploading}
                  disabled={uploading}
                >
                  {uploading ? 'Mengunggah...' : 'Simpan Avatar'}
                </Button>
                <Button
                  variant="ghost"
                  size="md"
                  className="cancel-avatar-btn"
                  data-testid="cancel-avatar-btn"
                  onClick={handleCancelPreview}
                  disabled={uploading}
                >
                  Batal
                </Button>
              </div>
              {uploading && (
                <div className="avatar-uploading" role="status" data-testid="avatar-uploading">
                  <span className="upload-mini-spinner" aria-hidden="true" />
                  Mengunggah avatar ke server...
                </div>
              )}
            </div>
          )}
        </section>

        <aside className="profile-card profile-info-card" aria-labelledby="account-card-title">
          <div className="profile-card-header">
            <div className="profile-card-icon" aria-hidden="true"><Icon name="idCard" size={20} /></div>
            <div>
              <h2 id="account-card-title">Info Akun</h2>
              <p>Identitas yang tampil di seluruh LearnHub.</p>
            </div>
          </div>

          {user && editing && (
            <form className="profile-edit-form" onSubmit={handleSaveProfile} noValidate data-testid="edit-profile-form">
              <label htmlFor="profile-fullname-input">Nama lengkap</label>
              <input
                id="profile-fullname-input"
                name="fullName"
                type="text"
                className="profile-edit-input"
                value={nameInput}
                onChange={(event) => setNameInput(event.target.value)}
                placeholder="Contoh: Budi Santoso"
                autoComplete="name"
                maxLength={60}
                disabled={savingProfile}
                data-testid="edit-profile-name"
                autoFocus
              />
              {profileError && (
                <div className="avatar-feedback error profile-edit-error" role="alert" data-testid="profile-error">
                  <Icon name="warning" size={17} />
                  <span>{profileError}</span>
                </div>
              )}
              <div className="profile-edit-actions">
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  loading={savingProfile}
                  disabled={savingProfile}
                  data-testid="save-profile-btn"
                >
                  {savingProfile ? 'Menyimpan...' : 'Simpan Perubahan'}
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="md"
                  onClick={handleCancelEdit}
                  disabled={savingProfile}
                  data-testid="cancel-profile-btn"
                >
                  Batal
                </Button>
              </div>
            </form>
          )}

          {profileSuccess && (
            <div className="avatar-feedback success profile-edit-success" role="status" data-testid="profile-success">
              <Icon name="checkCircle" size={17} />
              <span>{profileSuccess}</span>
            </div>
          )}

          <dl className="profile-info-list">
            <div>
              <dt>Nama lengkap</dt>
              <dd data-testid="profile-fullname-value">{user ? displayName : 'Belum masuk'}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd data-testid="profile-email-value">{user ? (user.email || 'Belum diatur') : 'Belum masuk'}</dd>
            </div>
            <div>
              <dt>Status akun</dt>
              <dd>{user ? 'Tersinkron dengan server' : 'Mode tamu (lokal)'}</dd>
            </div>
            <div>
              <dt>Level</dt>
              <dd>Level {progress.level || 1}</dd>
            </div>
            <div>
              <dt>Total XP</dt>
              <dd>{formatNumber(progress.xp || 0)} XP</dd>
            </div>
            <div>
              <dt>Achievement</dt>
              <dd>{claimedCount} diklaim</dd>
            </div>
          </dl>

          <p className="profile-privacy-note">
            <Icon name="lock" size={15} />
            <span>Hanya akun yang sedang masuk yang dapat mengubah profil, mengganti avatar, dan mengklaim pencapaian. Password tidak pernah disimpan di browser.</span>
          </p>
        </aside>
      </div>

      {/* XP Progress Section */}
      <section className="profile-xp-section" aria-labelledby="xp-progress-title">
        <div className="profile-xp-card">
          <h2 id="xp-progress-title" className="profile-xp-title">Progress Level</h2>
          <div className="profile-xp-header">
            <div className="profile-xp-level">
              <span className="xp-level-label">Level Sekarang</span>
              <span className="xp-level-value">Level {progress.level || 1}</span>
            </div>
            <div className="profile-xp-next">
              <span className="xp-next-label">Level Berikutnya</span>
              <span className="xp-next-value">Level {progress.level + 1 || 2}</span>
            </div>
          </div>
          <div className="profile-xp-bar-container">
            <div className="profile-xp-bar-fill" style={{ width: `${xpToNext.percentage}%` }} />
          </div>
          <div className="profile-xp-detail">
            <span className="xp-current">{formatNumber(progress.xp || 0)} XP</span>
            <span className="xp-separator">/</span>
            <span className="xp-required">{formatNumber(xpToNext.required || 100)} XP</span>
            <span className="xp-to-go">({formatNumber(xpToNext.current || 0)} XP lagi)</span>
          </div>
        </div>
      </section>

      {user && (
        <section className="profile-stats-section" aria-label="Keamanan akun">
          <div className="profile-stats-header">
            <h2><Icon name="lock" size={20} /> Keamanan Akun</h2>
            <p className="profile-stats-subtitle">Ganti password akunmu. Password baru minimal 8 karakter.</p>
          </div>
          <form className="profile-goal-card" onSubmit={handleChangePassword}>
            <div className="profile-password-field">
              <label className="profile-goal-label" htmlFor="current-password">Password saat ini</label>
              <input
                id="current-password"
                className="profile-goal-input profile-password-input"
                type="password"
                autoComplete="current-password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                disabled={savingPassword}
              />
            </div>
            <div className="profile-password-field">
              <label className="profile-goal-label" htmlFor="new-password">Password baru</label>
              <input
                id="new-password"
                className="profile-goal-input profile-password-input"
                type="password"
                autoComplete="new-password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                disabled={savingPassword}
              />
            </div>
            <div className="profile-password-field">
              <label className="profile-goal-label" htmlFor="confirm-password">Konfirmasi password baru</label>
              <input
                id="confirm-password"
                className="profile-goal-input profile-password-input"
                type="password"
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                disabled={savingPassword}
              />
            </div>
            {passwordError && <p className="profile-goal-hint profile-password-error" role="alert">{passwordError}</p>}
            {passwordSuccess && <p className="profile-goal-hint profile-password-success" role="status">{passwordSuccess}</p>}
            <div className="profile-goal-row">
              <Button type="submit" variant="primary" size="sm" disabled={savingPassword}>
                {savingPassword ? 'Menyimpan...' : 'Ganti Password'}
              </Button>
            </div>
          </form>

          <form className="profile-goal-card" onSubmit={handleChangeEmail}>
            <p className="profile-stats-subtitle" style={{ margin: '0 0 8px' }}>
              Ganti email login. Masukkan password untuk konfirmasi.
            </p>
            <div className="profile-password-field">
              <label className="profile-goal-label" htmlFor="new-email">Email baru</label>
              <input
                id="new-email"
                className="profile-goal-input profile-password-input"
                type="email"
                autoComplete="email"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                disabled={savingEmail}
              />
            </div>
            <div className="profile-password-field">
              <label className="profile-goal-label" htmlFor="email-password">Password saat ini</label>
              <input
                id="email-password"
                className="profile-goal-input profile-password-input"
                type="password"
                autoComplete="current-password"
                value={emailPassword}
                onChange={(e) => setEmailPassword(e.target.value)}
                disabled={savingEmail}
              />
            </div>
            {emailError && <p className="profile-goal-hint profile-password-error" role="alert">{emailError}</p>}
            {emailSuccess && <p className="profile-goal-hint profile-password-success" role="status">{emailSuccess}</p>}
            <div className="profile-goal-row">
              <Button type="submit" variant="primary" size="sm" disabled={savingEmail}>
                {savingEmail ? 'Menyimpan...' : 'Ganti Email'}
              </Button>
            </div>
          </form>
        </section>
      )}

      <section className="profile-stats-section" aria-label="Backup progress">
        <div className="profile-stats-header">
          <h2><Icon name="clipboard" size={20} /> Backup Progress</h2>
          <p className="profile-stats-subtitle">Ekspor/impor progress lokal (JSON) sebagai cadangan</p>
        </div>
        <div className="profile-goal-card">
          <div className="profile-goal-row">
            <Button variant="secondary" size="sm" onClick={() => {
              const data = localStorage.getItem('learnhub-user-progress') || '{}';
              const blob = new Blob([data], { type: 'application/json' });
              const a = document.createElement('a');
              a.href = URL.createObjectURL(blob);
              a.download = 'learnhub-progress.json';
              a.click();
              URL.revokeObjectURL(a.href);
            }}>Ekspor JSON</Button>
            <label className="btn-like">
              Impor JSON
              <input type="file" accept="application/json" style={{ display: 'none' }} onChange={async (e) => {
                const file = e.target.files?.[0];
                e.target.value = '';
                if (!file) return;
                try {
                  const text = await file.text();
                  const parsed = JSON.parse(text);
                  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('Format tidak valid');
                  localStorage.setItem('learnhub-user-progress', JSON.stringify(parsed));
                  window.location.reload();
                } catch (err) {
                  alert('Gagal impor: ' + (err?.message || 'file tidak valid'));
                }
              }} />
            </label>
          </div>
          <p className="profile-goal-hint">Gunakan ini untuk cadangan/pindah perangkat (mode lokal/guest).</p>
        </div>
      </section>

      <section className="profile-stats-section" aria-label="Target harian">
        <div className="profile-stats-header">
          <h2><Icon name="target" size={20} /> Target Harian</h2>
          <p className="profile-stats-subtitle">Atur target XP per hari untuk menjaga konsistensi</p>
        </div>
        <div className="profile-goal-card">
          <label className="profile-goal-label" htmlFor="daily-goal">Target XP / hari</label>
          <div className="profile-goal-row">
            <input
              id="daily-goal"
              className="profile-goal-input"
              type="number"
              min="10"
              max="1000"
              step="10"
              value={goalDraft ?? String(progress?.dailyGoal || 50)}
              onChange={(e) => setGoalDraft(e.target.value)}
            />
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                const v = Math.max(10, Math.min(1000, Number((goalDraft ?? progress?.dailyGoal) || 50) || 50));
                updateLocalProfile({ dailyGoal: v });
                setGoalDraft(String(v));
              }}
            >
              Simpan
            </Button>
          </div>
          <p className="profile-goal-hint">Hari ini: {formatNumber(progress?.dailyXPEarned || 0)} / {formatNumber(progress?.dailyGoal || 50)} XP</p>
        </div>
      </section>

      <section className="profile-stats-section" aria-label="Ringkasan detail">
        <div className="profile-stats-header">
          <h2><Icon name="chart" size={20} /> Ringkasan Detail</h2>
          <p className="profile-stats-subtitle">Progress per kategori dan modul yang paling sering dipelajari</p>
        </div>
        <div className="profile-detail-grid">
          <div className="profile-detail-card">
            <h3>Modul paling sering dipelajari</h3>
            {topModuleId.id ? (
              <p className="profile-detail-main">{MODULE_NAMES[topModuleId.id] || topModuleId.id}</p>
            ) : (
              <p className="profile-detail-main muted">Belum ada</p>
            )}
            <p className="profile-detail-sub">{topModuleId.id ? `${topModuleId.attempts} percobaan kuis · skor terbaik ${topModuleId.bestScore}%` : 'Mulai kuis untuk melihat statistik.'}</p>
          </div>
          <div className="profile-detail-card">
            <h3>Progress per kategori</h3>
            <div className="profile-cat-list">
              {categoryBreakdown.map((cat) => (
                <div key={cat.id} className="profile-cat-row">
                  <span className="profile-cat-name">{cat.name}</span>
                  <span className="profile-cat-meta">{cat.done}/{cat.total} selesai</span>
                  <div className="profile-cat-bar"><div className="profile-cat-fill" style={{ width: `${cat.total ? (cat.done / cat.total) * 100 : 0}%` }} /></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Statistik Belajar Section */}
      <section className="profile-stats-section" aria-label="Statistik Belajar">
        <div className="profile-stats-header">
          <h2><Icon name="chart" size={20} /> Statistik Belajar</h2>
          <p className="profile-stats-subtitle">Ringkasan kemajuan belajar Anda</p>
        </div>
        <div className="profile-stats-grid" role="list">
          <ProfileStatCard
            label="Total XP"
            value={formatNumber(stats.totalXP)}
            icon="star"
            color="warning"
          />
          <ProfileStatCard
            label="Level"
            value={stats.level}
            icon="trophy"
            color="primary"
          />
          <ProfileStatCard
            label="Total Soal"
            value={formatNumber(stats.totalQuestions)}
            icon="clipboard"
            color="success"
          />
          <ProfileStatCard
            label="Akurasi"
            value={`${stats.accuracy}%`}
            icon="target"
            color="danger"
          />
          <ProfileStatCard
            label="Streak Terbaik"
            value={stats.bestStreak}
            icon="flame"
            color="pink"
          />
          <ProfileStatCard
            label="Streak Harian"
            value={stats.dailyStreak}
            icon="calendar"
            color="teal"
          />
          <ProfileStatCard
            label="Waktu Belajar"
            value={stats.totalTime}
            icon="timer"
            color="purple"
          />
          <ProfileStatCard
            label="Pencapaian"
            value={stats.achievementsCount}
            icon="medal"
            color="secondary"
          />
        </div>
      </section>
    </div>
  );
};

export default Profile;
