import { useUserProgress, formatNumber } from '../../hooks/useUserProgress';
import { Icon } from '../UI/Icon';
import './StatisticsPage.css';

const StatCard = ({ label, value, icon, color }) => (
  <article className={`stat-card stat-${color}`} role="listitem">
    <div className="stat-icon-wrapper">
      <span className="stat-icon" aria-hidden="true"><Icon name={icon} size={20} /></span>
    </div>
    <div className="stat-content">
      <p className="stat-label">{label}</p>
      <p className="stat-value">{value}</p>
    </div>
  </article>
);

export const StatisticsPage = ({ onNavigate }) => {
  const { progress, loading, stats, xpToNext } = useUserProgress();

  if (loading) {
    return (
      <div className="statistics-page loading">
        <div className="loading-spinner"></div>
        <p>Memuat statistik...</p>
      </div>
    );
  }

  if (!progress) {
    return (
      <div className="statistics-page loading">
        <p>Data statistik tidak tersedia.</p>
      </div>
    );
  }

  return (
    <div className="statistics-page">
      {/* Header */}
      <header className="statistics-header">
        <button
          type="button"
          className="statistics-back-btn"
          onClick={() => onNavigate('dashboard')}
        >
          <Icon name="chevronLeft" size={16} /> Kembali ke Dashboard
        </button>
        <div className="statistics-title-block">
          <h1>Statistik Belajar</h1>
          <p className="statistics-subtitle">Lihat perkembangan dan pencapaian belajarmu.</p>
        </div>
      </header>

      {/* XP Progress Section */}
      <section className="statistics-xp-section" aria-labelledby="xp-progress-title">
        <div className="statistics-xp-card">
          <h2 id="xp-progress-title" className="statistics-xp-title">Progress Level</h2>
          <div className="statistics-xp-header">
            <div className="statistics-xp-level">
              <span className="xp-level-label">Level Sekarang</span>
              <span className="xp-level-value">Level {progress.level || 1}</span>
            </div>
            <div className="statistics-xp-next">
              <span className="xp-next-label">Level Berikutnya</span>
              <span className="xp-next-value">Level {progress.level + 1 || 2}</span>
            </div>
          </div>
          <div className="statistics-xp-bar-container">
            <div className="statistics-xp-bar-fill" style={{ width: `${xpToNext.percentage}%` }} />
          </div>
          <div className="statistics-xp-detail">
            <span className="xp-current">{formatNumber(progress.xp || 0)} XP</span>
            <span className="xp-separator">/</span>
            <span className="xp-required">{formatNumber(xpToNext.required || 100)} XP</span>
            <span className="xp-to-go">({formatNumber(xpToNext.current || 0)} XP lagi)</span>
          </div>
        </div>
      </section>

      {/* Statistik Belajar Grid */}
      <section className="statistics-stats-section" aria-label="Statistik Belajar">
        <div className="statistics-stats-header">
          <h2><Icon name="chart" size={20} /> Ringkasan Statistik</h2>
          <p className="statistics-stats-subtitle">Kemajuan belajar Anda sejauh ini</p>
        </div>
        <div className="statistics-stats-grid" role="list">
          <StatCard
            label="Total XP"
            value={formatNumber(stats.totalXP)}
            icon="star"
            color="warning"
          />
          <StatCard
            label="Level"
            value={stats.level}
            icon="trophy"
            color="primary"
          />
          <StatCard
            label="Total Soal"
            value={formatNumber(stats.totalQuestions)}
            icon="clipboard"
            color="success"
          />
          <StatCard
            label="Akurasi"
            value={`${stats.accuracy}%`}
            icon="target"
            color="danger"
          />
          <StatCard
            label="Streak Terbaik"
            value={stats.bestStreak}
            icon="flame"
            color="pink"
          />
          <StatCard
            label="Streak Harian"
            value={stats.dailyStreak}
            icon="calendar"
            color="teal"
          />
          <StatCard
            label="Waktu Belajar"
            value={stats.totalTime}
            icon="timer"
            color="purple"
          />
          <StatCard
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

export default StatisticsPage;