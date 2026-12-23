import { useEffect, useRef, useState } from 'react';
import { Avatar } from '../UI/Avatar';
import { Button } from '../UI/Button';
import { Icon } from '../UI/Icon';
import { useUserProgress, formatNumber } from '../../hooks/useUserProgress';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { api } from '../../services/api';
import { getErrorMessage } from '../../utils/errorMessage';
import { LEARNING_CATEGORIES } from '../../data/learningCategories';
import { localizedModuleName } from '../../data/contentI18n';
import { AvatarCropModal } from './AvatarCropModal';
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
  const { t, language } = useLanguage();
  const fileInputRef = useRef(null);
  const previewUrlRef = useRef(null);
  const cropUrlRef = useRef(null);

  const [cropSrc, setCropSrc] = useState(null);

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
    if (cropUrlRef.current) {
      URL.revokeObjectURL(cropUrlRef.current);
      cropUrlRef.current = null;
    }
  }, []);

  const revokeCropUrl = () => {
    if (cropUrlRef.current) {
      URL.revokeObjectURL(cropUrlRef.current);
      cropUrlRef.current = null;
    }
  };

  const revokePreviewUrl = () => {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = null;
    }
  };

  const clearPendingAvatar = () => {
    revokePreviewUrl();
    revokeCropUrl();
    setCropSrc(null);
    setSelectedFile(null);
    setPreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handlePickFile = () => {
    if (uploading) return;
    if (!user) {
      setError(t('profile.error.loginFirst'));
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
      setError(t('profile.error.format'));
      return;
    }
    if (file.size > MAX_AVATAR_BYTES) {
      clearPendingAvatar();
      setError(t('profile.error.size'));
      return;
    }
    if (file.size === 0) {
      clearPendingAvatar();
      setError(t('profile.error.emptyFile'));
      return;
    }
    if (!user) {
      clearPendingAvatar();
      setError(t('profile.error.loginFirst'));
      openAuth('login', { returnTo: 'profile' });
      return;
    }

    revokeCropUrl();
    const objectUrl = URL.createObjectURL(file);
    cropUrlRef.current = objectUrl;
    setCropSrc(objectUrl);
  };

  const applyCrop = (file, preview) => {
    revokeCropUrl();
    setCropSrc(null);
    revokePreviewUrl();
    setSelectedFile(file);
    setPreviewUrl(preview);
  };

  const handleCancelPreview = () => {
    if (uploading) return;
    clearPendingAvatar();
    setError('');
  };

  const handleSaveAvatar = async () => {
    if (!selectedFile || uploading) return;
    if (!user) {
      setError(t('profile.error.loginFirst'));
      openAuth('login', { returnTo: 'profile' });
      return;
    }

    setUploading(true);
    setError('');
    setSuccess('');
    try {
      await uploadAvatar(selectedFile);
      clearPendingAvatar();
      setSuccess(t('profile.success.avatar'));
    } catch (err) {
      setError(getErrorMessage(err, t('profile.error.avatar')));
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
      setProfileError(t('profile.error.nameLength'));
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
      setProfileSuccess(t('profile.success.profile'));
    } catch (err) {
      setProfileError(err?.message || t('profile.error.profile'));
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
      setPasswordError(t('profile.error.allPassword'));
      return;
    }
    if (newPassword.length < 8) {
      setPasswordError(t('profile.error.passwordMin'));
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError(t('profile.error.passwordMatch'));
      return;
    }
    setSavingPassword(true);
    try {
      await api.changePassword({ currentPassword, newPassword });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setPasswordSuccess(t('profile.success.password'));
    } catch (err) {
      setPasswordError(getErrorMessage(err, t('profile.error.password')));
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
      setEmailError(t('profile.error.emailRequired'));
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEmailError(t('profile.error.emailFormat'));
      return;
    }
    if (email.toLowerCase() === (user.email || '').toLowerCase()) {
      setEmailError(t('profile.error.emailSame'));
      return;
    }
    setSavingEmail(true);
    try {
      const result = await api.changeEmail({ email, currentPassword: emailPassword });
      updateUser({ email: result?.email || email });
      setNewEmail('');
      setEmailPassword('');
      setEmailSuccess(t('profile.success.email'));
    } catch (err) {
      setEmailError(getErrorMessage(err, t('profile.error.email')));
    } finally {
      setSavingEmail(false);
    }
  };

  if (loading) {
    return (
      <div className="profile-loading">
        <div className="loading-spinner"></div>
        <p>{t('profile.loading')}</p>
      </div>
    );
  }

  if (!progress) {
    return (
      <div className="profile-loading">
        <p>{t('profile.unavailable')}</p>
      </div>
    );
  }

  const displayName = user ? (user.fullName || user.username || t('profile.student')) : (progress.username || t('profile.newStudent'));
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
          className="back-btn"
          onClick={() => onNavigate('dashboard')}
        >
          <Icon name="arrowLeft" size={16} /> {t('stats.back')}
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
          <span className="profile-eyebrow">{t('profile.eyebrow')}</span>
          <h1 className="profile-name" data-testid="profile-name">{displayName}</h1>
          <p className="profile-handle" data-testid="profile-email">
            {user ? (user.email || t('profile.emailNotSet')) : t('profile.guestMode')}
          </p>
          <div className="profile-chips">
            <span className="profile-chip"><Icon name="trophy" size={14} /> {t('profile.levelChip', { level: progress.level || 1 })}</span>
            <span className="profile-chip"><Icon name="star" size={14} /> {formatNumber(progress.xp || 0)} XP</span>
            <span className="profile-chip"><Icon name="medal" size={14} /> {t('profile.achievementsChip', { count: claimedCount })}</span>
            <span className="profile-chip profile-title-chip"><Icon name="sparkle" size={14} /> {progress.level >= 50 ? t('profile.title.master') : progress.level >= 25 ? t('profile.title.expert') : progress.level >= 10 ? t('profile.title.star') : progress.level >= 5 ? t('profile.title.potential') : t('profile.title.explorer')}</span>
          </div>
        </div>

        <div className="profile-hero-actions">
          {user ? (
            <>
              <Button
                variant="primary"
                size="md"
                className="profile-edit-btn"
                data-testid="edit-profile-btn"
                onClick={handleStartEdit}
                disabled={uploading || savingProfile || loggingOut}
              >
                <Icon name="pencil" size={15} /> {t('profile.edit')}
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
                <Icon name="logout" size={15} /> {t('profile.logout')}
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
                {t('profile.login')}
              </Button>
              <Button
                variant="secondary"
                size="md"
                className="profile-register-btn"
                data-testid="profile-register-btn"
                onClick={() => openAuth('register', { returnTo: 'profile' })}
              >
                {t('profile.register')}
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
              <h2 id="avatar-card-title">{t('profile.photoTitle')}</h2>
              <p>{t('profile.photoDesc')}</p>
            </div>
          </div>

          <p className="avatar-help">
            {t('profile.photoHelp')}
          </p>

          {!user && (
            <div className="profile-guest-note" data-testid="avatar-login-note">
              <Icon name="lock" size={16} />
              <span>{t('profile.guestNote')}</span>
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
                <><Icon name="camera" size={16} /> {t('profile.changeAvatar')}</>
              ) : (
                <><Icon name="lock" size={16} /> {t('profile.loginToChangeAvatar')}</>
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
              aria-label={t('profile.chooseAvatarFile')}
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
                <span className="preview-title">{t('profile.previewTitle')}</span>
                <span className="preview-meta">
                  {selectedFile?.name || t('profile.previewImageFallback')} • {formatFileSize(selectedFile?.size || 0)}
                </span>
              </div>
              <div className="preview-stage">
                <div className="preview-avatar-column">
                  <Avatar
                    className="profile-avatar preview-avatar"
                    src={previewUrl}
                    alt={t('profile.previewAlt')}
                    data-testid="avatar-preview-image"
                  />
                  <span className="preview-hint">{t('profile.previewUnsaved')}</span>
                </div>
                <p className="preview-desc">
                  {t('profile.previewDesc')}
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
                  {uploading ? t('profile.uploading') : t('profile.saveAvatar')}
                </Button>
                <Button
                  variant="ghost"
                  size="md"
                  className="cancel-avatar-btn"
                  data-testid="cancel-avatar-btn"
                  onClick={handleCancelPreview}
                  disabled={uploading}
                >
                  {t('profile.cancel')}
                </Button>
              </div>
              {uploading && (
                <div className="avatar-uploading" role="status" data-testid="avatar-uploading">
                  <span className="upload-mini-spinner" aria-hidden="true" />
                  {t('profile.uploadingToServer')}
                </div>
              )}
            </div>
          )}
        </section>

        <aside className="profile-card profile-info-card" aria-labelledby="account-card-title">
          <div className="profile-card-header">
            <div className="profile-card-icon" aria-hidden="true"><Icon name="idCard" size={20} /></div>
            <div>
              <h2 id="account-card-title">{t('profile.accountInfoTitle')}</h2>
              <p>{t('profile.accountInfoDesc')}</p>
            </div>
          </div>

          {user && editing && (
            <form className="profile-edit-form" onSubmit={handleSaveProfile} noValidate data-testid="edit-profile-form">
              <label htmlFor="profile-fullname-input">{t('profile.fullName')}</label>
              <input
                id="profile-fullname-input"
                name="fullName"
                type="text"
                className="profile-edit-input"
                value={nameInput}
                onChange={(event) => setNameInput(event.target.value)}
                placeholder={t('profile.namePlaceholder')}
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
                  {savingProfile ? t('profile.saving') : t('profile.saveChanges')}
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="md"
                  onClick={handleCancelEdit}
                  disabled={savingProfile}
                  data-testid="cancel-profile-btn"
                >
                  {t('profile.cancel')}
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
              <dt>{t('profile.fullName')}</dt>
              <dd data-testid="profile-fullname-value">{user ? displayName : t('profile.notSignedIn')}</dd>
            </div>
            <div>
              <dt>{t('profile.email')}</dt>
              <dd data-testid="profile-email-value">{user ? (user.email || t('profile.notSet')) : t('profile.notSignedIn')}</dd>
            </div>
            <div>
              <dt>{t('profile.accountStatus')}</dt>
              <dd>{user ? t('profile.synced') : t('profile.localGuest')}</dd>
            </div>
            <div>
              <dt>{t('stats.level')}</dt>
              <dd>Level {progress.level || 1}</dd>
            </div>
            <div>
              <dt>{t('stats.totalXP')}</dt>
              <dd>{formatNumber(progress.xp || 0)} XP</dd>
            </div>
            <div>
              <dt>{t('stats.achievements')}</dt>
              <dd>{t('profile.claimedCount', { count: claimedCount })}</dd>
            </div>
          </dl>

          <p className="profile-privacy-note">
            <Icon name="lock" size={15} />
            <span>{t('profile.privacyNote')}</span>
          </p>
        </aside>
      </div>

      {/* XP Progress Section */}
      <section className="profile-xp-section" aria-labelledby="xp-progress-title">
        <div className="profile-xp-card">
          <h2 id="xp-progress-title" className="profile-xp-title">{t('stats.progressLevel')}</h2>
          <div className="profile-xp-header">
            <div className="profile-xp-level">
              <span className="xp-level-label">{t('stats.currentLevel')}</span>
              <span className="xp-level-value">Level {progress.level || 1}</span>
            </div>
            <div className="profile-xp-next">
              <span className="xp-next-label">{t('stats.nextLevel')}</span>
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
            <span className="xp-to-go">{t('stats.xpToGo', { xp: formatNumber(xpToNext.current || 0) })}</span>
          </div>
        </div>
      </section>

      {user && (
        <section className="profile-stats-section" aria-label={t('profile.securityAria')}>
          <div className="profile-stats-header">
            <h2><Icon name="lock" size={20} /> {t('profile.securityTitle')}</h2>
            <p className="profile-stats-subtitle">{t('profile.securityDesc')}</p>
          </div>
          <form className="profile-goal-card" onSubmit={handleChangePassword}>
            <div className="profile-password-field">
              <label className="profile-goal-label" htmlFor="current-password">{t('profile.currentPassword')}</label>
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
              <label className="profile-goal-label" htmlFor="new-password">{t('profile.newPassword')}</label>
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
              <label className="profile-goal-label" htmlFor="confirm-password">{t('profile.confirmPassword')}</label>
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
                {savingPassword ? t('profile.saving') : t('profile.changePassword')}
              </Button>
            </div>
          </form>

          <form className="profile-goal-card" onSubmit={handleChangeEmail}>
            <p className="profile-stats-subtitle" style={{ margin: '0 0 8px' }}>
              {t('profile.emailFormHint')}
            </p>
            <div className="profile-password-field">
              <label className="profile-goal-label" htmlFor="new-email">{t('profile.newEmail')}</label>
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
              <label className="profile-goal-label" htmlFor="email-password">{t('profile.currentPassword')}</label>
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
                {savingEmail ? t('profile.saving') : t('profile.changeEmail')}
              </Button>
            </div>
          </form>
        </section>
      )}

      <section className="profile-stats-section" aria-label={t('profile.backupAria')}>
        <div className="profile-stats-header">
          <h2><Icon name="clipboard" size={20} /> {t('profile.backupTitle')}</h2>
          <p className="profile-stats-subtitle">{t('profile.backupDesc')}</p>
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
            }}>{t('profile.exportJson')}</Button>
            <label className="btn-like">
              {t('profile.importJson')}
              <input type="file" accept="application/json" style={{ display: 'none' }} onChange={async (e) => {
                const file = e.target.files?.[0];
                e.target.value = '';
                if (!file) return;
                try {
                  const text = await file.text();
                  const parsed = JSON.parse(text);
                  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error(t('profile.error.importInvalid'));
                  localStorage.setItem('learnhub-user-progress', JSON.stringify(parsed));
                  window.location.reload();
                } catch (err) {
                  alert(t('profile.error.import', { message: err?.message || t('profile.error.fileInvalid') }));
                }
              }} />
            </label>
          </div>
          <p className="profile-goal-hint">{t('profile.backupHint')}</p>
        </div>
      </section>

      <section className="profile-stats-section" aria-label={t('profile.dailyAria')}>
        <div className="profile-stats-header">
          <h2><Icon name="target" size={20} /> {t('profile.dailyTitle')}</h2>
          <p className="profile-stats-subtitle">{t('profile.dailyDesc')}</p>
        </div>
        <div className="profile-goal-card">
          <label className="profile-goal-label" htmlFor="daily-goal">{t('profile.dailyGoal')}</label>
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
              {t('profile.save')}
            </Button>
          </div>
          <p className="profile-goal-hint">{t('profile.today', { current: formatNumber(progress?.dailyXPEarned || 0), goal: formatNumber(progress?.dailyGoal || 50) })}</p>
        </div>
      </section>

      <section className="profile-stats-section" aria-label={t('profile.detailAria')}>
        <div className="profile-stats-header">
          <h2><Icon name="chart" size={20} /> {t('profile.detailTitle')}</h2>
          <p className="profile-stats-subtitle">{t('profile.detailDesc')}</p>
        </div>
        <div className="profile-detail-grid">
          <div className="profile-detail-card">
            <h3>{t('profile.topModule')}</h3>
            {topModuleId.id ? (
              <p className="profile-detail-main">{localizedModuleName(topModuleId.id, MODULE_NAMES[topModuleId.id] || topModuleId.id, language)}</p>
            ) : (
              <p className="profile-detail-main muted">{t('profile.none')}</p>
            )}
            <p className="profile-detail-sub">{topModuleId.id ? t('profile.topModuleSub', { attempts: topModuleId.attempts, score: topModuleId.bestScore }) : t('profile.topModuleEmpty')}</p>
          </div>
          <div className="profile-detail-card">
            <h3>{t('profile.perCategory')}</h3>
            <div className="profile-cat-list">
              {categoryBreakdown.map((cat) => (
                <div key={cat.id} className="profile-cat-row">
                  <span className="profile-cat-name">{cat.name}</span>
                  <span className="profile-cat-meta">{t('profile.categoryDone', { done: cat.done, total: cat.total })}</span>
                  <div className="profile-cat-bar"><div className="profile-cat-fill" style={{ width: `${cat.total ? (cat.done / cat.total) * 100 : 0}%` }} /></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Statistik Belajar Section */}
      <section className="profile-stats-section" aria-label={t('profile.statsAria')}>
        <div className="profile-stats-header">
          <h2><Icon name="chart" size={20} /> {t('profile.statsTitle')}</h2>
          <p className="profile-stats-subtitle">{t('profile.statsDesc')}</p>
        </div>
        <div className="profile-stats-grid" role="list">
          <ProfileStatCard
            label={t('stats.totalXP')}
            value={formatNumber(stats.totalXP)}
            icon="star"
            color="warning"
          />
          <ProfileStatCard
            label={t('stats.level')}
            value={stats.level}
            icon="trophy"
            color="primary"
          />
          <ProfileStatCard
            label={t('stats.totalQuestions')}
            value={formatNumber(stats.totalQuestions)}
            icon="clipboard"
            color="success"
          />
          <ProfileStatCard
            label={t('stats.accuracy')}
            value={`${stats.accuracy}%`}
            icon="target"
            color="danger"
          />
          <ProfileStatCard
            label={t('stats.bestStreak')}
            value={stats.bestStreak}
            icon="flame"
            color="pink"
          />
          <ProfileStatCard
            label={t('stats.dailyStreak')}
            value={stats.dailyStreak}
            icon="calendar"
            color="teal"
          />
          <ProfileStatCard
            label={t('stats.studyTime')}
            value={stats.totalTime}
            icon="timer"
            color="purple"
          />
          <ProfileStatCard
            label={t('stats.achievements')}
            value={stats.achievementsCount}
            icon="medal"
            color="secondary"
          />
        </div>
      </section>

      {cropSrc && (
        <AvatarCropModal
          src={cropSrc}
          onCancel={clearPendingAvatar}
          onApply={applyCrop}
        />
      )}
    </div>
  );
};

export default Profile;
