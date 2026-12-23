import { useState } from 'react';
import { useUserProgress } from '../../hooks/useUserProgress';
import { Icon } from '../UI/Icon';
import './SettingsPage.css';

const THEMES = [
  { id: 'light', label: 'Terang', icon: 'sun' },
  { id: 'dark', label: 'Gelap', icon: 'moon' },
  { id: 'system', label: 'Ikut Sistem', icon: 'monitor' },
];

export const SettingsPage = ({
  onClose,
  theme = 'system',
  onThemeChange,
  dailyNotif = false,
  onToggleDailyNotif,
  notifSupported = false,
  notifPermission = 'default',
}) => {
  const { resetProgress } = useUserProgress();
  const [confirmText, setConfirmText] = useState('');
  const [resetDone, setResetDone] = useState(false);

  const canReset = confirmText.trim().toUpperCase() === 'RESET';

  const handleReset = () => {
    if (!canReset) return;
    resetProgress();
    setConfirmText('');
    setResetDone(true);
  };

  const notifHint = !notifSupported
    ? 'Browser ini tidak mendukung notifikasi.'
    : notifPermission === 'denied'
      ? 'Izin notifikasi diblokir. Aktifkan dari pengaturan browser.'
      : dailyNotif ? 'Aktif — pengingat sekitar jam 19.00.' : 'Nonaktif.';

  return (
    <div className="settings-page">
      <div className="settings-header">
        <button className="back-btn" onClick={onClose}>
          <Icon name="arrowLeft" size={18} /> Kembali
        </button>
        <div className="settings-title">
          <h1><Icon name="settings" size={24} /> Pengaturan</h1>
          <p>Atur tampilan, notifikasi, dan data aplikasi.</p>
        </div>
      </div>

      <section className="settings-section" aria-labelledby="settings-appearance">
        <div className="settings-section-head">
          <h2 id="settings-appearance"><Icon name="sun" size={18} /> Tampilan</h2>
          <p>Pilih tema terang, gelap, atau ikuti sistem perangkat.</p>
        </div>
        <div className="settings-theme-grid" role="radiogroup" aria-label="Tema aplikasi">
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
              <span>{option.label}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="settings-section" aria-labelledby="settings-notifications">
        <div className="settings-section-head">
          <h2 id="settings-notifications"><Icon name="calendar" size={18} /> Notifikasi</h2>
          <p>Pengingat tantangan harian di perangkat ini.</p>
        </div>
        <label className="settings-row">
          <div className="settings-row-text">
            <strong>Pengingat harian</strong>
            <span className="settings-row-sub">{notifHint}</span>
          </div>
          <input
            type="checkbox"
            role="switch"
            className="settings-switch"
            checked={Boolean(dailyNotif)}
            disabled={!notifSupported || notifPermission === 'denied'}
            onChange={(e) => onToggleDailyNotif?.(e.target.checked)}
            aria-label="Aktifkan pengingat harian"
          />
        </label>
      </section>

      <section className="settings-section settings-danger" aria-labelledby="settings-data">
        <div className="settings-section-head">
          <h2 id="settings-data"><Icon name="database" size={18} /> Data</h2>
          <p>Reset progress lokal di perangkat ini. XP dan reward yang sudah tersimpan di server tidak dihapus.</p>
        </div>
        <label className="settings-reset-label" htmlFor="reset-confirm">
          Ketik <strong>RESET</strong> untuk konfirmasi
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
            <Icon name="refresh" size={16} /> Reset Progress
          </button>
        </div>
        {resetDone && <p className="settings-done" role="status">Progress lokal sudah direset.</p>}
      </section>
    </div>
  );
};

export default SettingsPage;
