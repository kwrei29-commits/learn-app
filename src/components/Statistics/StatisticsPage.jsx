import { useState, useMemo } from 'react';
import { Icon } from '../UI/Icon';
import { useUserProgress, formatNumber, formatTime } from '../../hooks/useUserProgress';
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

const activityLabel = (a) => {
  const names = { multiplication:'Perkalian', division:'Pembagian', addition:'Penjumlahan', subtraction:'Pengurangan', fractions:'Pecahan', algebra:'Aljabar', vocabulary:'Vocabulary', grammar:'Grammar', tenses:'Tenses', reading:'Reading', listening:'Listening', 'computer-basics':'Dasar Komputer', networking:'Jaringan', programming:'Pemrograman', 'web-basics':'HTML & CSS', algorithms:'Algoritma', database:'Database', biology:'Biologi', physics:'Fisika', chemistry:'Kimia', 'solar-system':'Tata Surya', ecosystem:'Ekosistem', 'human-body':'Tubuh Manusia', 'energy-force':'Energi & Gaya', experiments:'Eksperimen', discoveries:'Penemuan', technology:'Teknologi', astronomy:'Astronomi', environment:'Lingkungan', 'science-facts':'Fakta Sains' };
  const mod = names[a.moduleId || a.module] || a.moduleId || a.module || 'modul';
  if (a.type === 'lesson') return `Kuis ${mod} (${a.score}/${a.total})`;
  if (a.type === 'game_complete') return `Game ${mod} level ${a.level}`;
  if (a.type === 'answer') return `Latihan ${mod} (${a.correct ? 'benar' : 'salah'})`;
  return `Aktivitas ${mod}`;
};

export const StatisticsPage = ({ onNavigate }) => {
  const { progress, loading, stats, xpToNext } = useUserProgress();
  const [filter, setFilter] = useState('all');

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

      <section className="statistics-stats-section" aria-label="Aktivitas 7 hari">
        <div className="statistics-stats-header">
          <h2><Icon name="calendar" size={20} /> Aktivitas 7 Hari</h2>
          <p className="statistics-stats-subtitle">Hari belajar dalam 7 hari terakhir</p>
        </div>
        <div className="week-calendar">
          {Array.from({ length: 7 }, (_, i) => {
            const d = new Date(); d.setHours(0,0,0,0); d.setDate(d.getDate() - (6 - i));
            const key = d.toDateString();
            const active = (progress.recentActivity || []).some((a) => a?.timestamp && new Date(a.timestamp).toDateString() === key) || (progress.lastDailyDate && new Date(progress.lastDailyDate).toDateString() === key);
            const isToday = i === 6;
            return (
              <div key={key} className={`week-day ${active ? 'active' : ''} ${isToday ? 'today' : ''}`}>
                <span className="week-day-label">{d.toLocaleDateString('id-ID', { weekday: 'short' })}</span>
                <span className="week-day-num">{d.getDate()}</span>
                <span className="week-day-dot" aria-hidden="true">{active ? '●' : '○'}</span>
              </div>
            );
          })}
        </div>
      </section>

      <section className="statistics-stats-section" aria-label="Riwayat belajar">
        <div className="statistics-stats-header">
          <h2><Icon name="clock" size={20} /> Riwayat Belajar</h2>
          <p className="statistics-stats-subtitle">Aktivitas terbaru (bisa difilter)</p>
        </div>
        <div className="history-filters">
          {['all','lesson','game_complete','answer'].map((f) => (
            <button key={f} className={`history-filter ${filter===f ? 'active' : ''}`} onClick={() => setFilter(f)}>
              {f==='all'?'Semua':f==='lesson'?'Kuis':f==='game_complete'?'Game':'Latihan'}
            </button>
          ))}
        </div>
        <div className="history-list">
          {(progress.recentActivity || []).filter((a) => filter==='all' || a.type===filter).slice(0,30).map((a, idx) => (
            <div key={idx} className="history-item">
              <span className={`history-dot ${a.correct === false ? 'bad' : 'good'}`} aria-hidden="true" />
              <div className="history-main">
                <span className="history-text">{activityLabel(a)}</span>
                <span className="history-time">{a.timestamp ? `${formatTime(Math.max(0, Math.floor((Date.now()-a.timestamp)/1000)))} lalu` : ''}</span>
              </div>
              <span className="history-xp">{a.xp ? `+${a.xp} XP` : ''}</span>
            </div>
          ))}
          {((progress.recentActivity || []).filter((a) => filter==='all' || a.type===filter).length === 0) && (
            <p className="search-empty">Belum ada riwayat untuk filter ini.</p>
          )}
        </div>
      </section>
    </div>
  );
};

export default StatisticsPage;