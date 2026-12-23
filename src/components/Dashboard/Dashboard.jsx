// ============ MAIN DASHBOARD ============
import { useState, useEffect, useMemo, useRef } from 'react';
import { useUserProgress, formatTime, formatNumber } from '../../hooks/useUserProgress';
import { useLanguage } from '../../context/LanguageContext';
import { LEARNING_CATEGORIES, getCategoryById } from '../../data/learningCategories';
import { ACHIEVEMENTS, ACHIEVEMENT_RARITIES, DAILY_CHALLENGES, evaluateAchievement } from '../../data/gamification';
import { localizedAchievement } from '../../data/contentI18n';
import { useAuth } from '../../context/AuthContext';
import { Avatar } from '../UI/Avatar';
import { Button } from '../UI/Button';
import { Modal } from '../UI/Modal';
import { Icon, categoryIcon, moduleIcon, achievementIcon } from '../UI/Icon';
import './Dashboard.css';

// Inline default progress to avoid circular imports
const getDefaultProgress = () => ({
  username: '', avatar: null, createdAt: Date.now(), lastActive: Date.now(),
  xp: 0, level: 1, totalQuestions: 0, correctAnswers: 0, wrongAnswers: 0,
  bestStreak: 0, currentStreak: 0, totalTimeSpent: 0,
  dailyStreak: 0, lastDailyDate: null, dailyGoal: 50, dailyXPEarned: 0, dailyChallengesCompleted: [],
  modules: {
    multiplication: { practice: { completed: 0, bestAccuracy: 0, bestStreak: 0, totalTime: 0 }, table: { cellsExplored: 0, quizzesCompleted: 0, bestScore: 0 }, game: { levelsCompleted: [], perfectLevels: [], bestScore: 0, totalTime: 0 } },
    division: { practice: { completed: 0, bestAccuracy: 0, bestStreak: 0 }, game: { levelsCompleted: [], perfectLevels: [] } },
    decimals: { practice: { completed: 0, bestAccuracy: 0 }, game: { levelsCompleted: [], perfectLevels: [] } },
    fractions: { practice: { completed: 0, bestAccuracy: 0 }, game: { levelsCompleted: [], perfectLevels: [] } },
    geometry: { topicsCompleted: [] },
    vocabulary: { wordsLearned: 0, wordsMastered: 0, quizzesCompleted: 0 },
    grammar: { topicsCompleted: 0, quizzesCompleted: 0 },
    listening: { exercisesCompleted: 0 },
    speaking: { exercisesCompleted: 0 },
    logic: { topicsCompleted: 0, exercisesCompleted: 0 },
    algorithms: { problemsSolved: 0 },
    programming: { exercisesCompleted: 0, projectsCompleted: 0 },
    web: { projectsCompleted: 0 },
    history: { topicsCompleted: 0, quizzesCompleted: 0 },
    geography: { topicsCompleted: 0, quizzesCompleted: 0 },
    science: { topicsCompleted: 0, quizzesCompleted: 0 },
    culture: { topicsCompleted: 0 },
    trivia: { quizzesCompleted: 0, correctAnswers: 0 },
    physics: { topicsCompleted: 0, experimentsCompleted: 0 },
    chemistry: { topicsCompleted: 0, experimentsCompleted: 0 },
    biology: { topicsCompleted: 0, experimentsCompleted: 0 },
    astronomy: { topicsCompleted: 0 },
    experiments: { completed: 0 }
  },
  achievements: [], achievementProgress: {}, recentActivity: [],
  settings: { soundEnabled: true, hapticEnabled: true, animationsEnabled: true, theme: 'system', dailyReminder: false, reminderTime: '19:00' }
});

const MODULE_NAMES = {
  multiplication: 'Perkalian', division: 'Pembagian', addition: 'Penjumlahan',
  subtraction: 'Pengurangan', fractions: 'Pecahan', algebra: 'Aljabar',
  vocabulary: 'Vocabulary', grammar: 'Grammar', tenses: 'Tenses',
  reading: 'Reading', listening: 'Listening',
  'computer-basics': 'Dasar Komputer', networking: 'Jaringan',
  programming: 'Pemrograman', 'web-basics': 'HTML & CSS',
  algorithms: 'Algoritma', database: 'Database',
  biology: 'Biologi', physics: 'Fisika', chemistry: 'Kimia',
  'solar-system': 'Tata Surya', ecosystem: 'Ekosistem',
  'human-body': 'Tubuh Manusia', 'energy-force': 'Energi & Gaya',
  experiments: 'Eksperimen', discoveries: 'Penemuan',
  technology: 'Teknologi', astronomy: 'Astronomi',
  environment: 'Lingkungan', 'science-facts': 'Fakta Sains'
};

export const Dashboard = ({ onNavigate }) => {
  const { 
    progress, 
    loading, 
    xpToNext, 
    checkDailyLogin, 
    newAchievements,
    setNewAchievements,
    levelUp,
  } = useUserProgress();
  const { user } = useAuth();
  const { t, language } = useLanguage();

  // Create safe progress fallback immediately - must be before useEffects that reference it
  const safeProgress = progress || getDefaultProgress();
  const progressToUse = safeProgress;
  const displayName = user?.fullName || user?.username || progressToUse.username || 'Pelajar Baru';

  const [activeCategory, setActiveCategory] = useState('matematika');
  const [showAchievementModal, setShowAchievementModal] = useState(null);

  // Check daily login on mount
  useEffect(() => {
    if (progressToUse && !loading) {
      checkDailyLogin();
    }
  }, [progressToUse, loading, checkDailyLogin]);

  // Show achievement unlock modal
  useEffect(() => {
    if (newAchievements.length > 0) {
      setShowAchievementModal(newAchievements[0]);
    }
  }, [newAchievements]);

  // Show level up modal
  useEffect(() => {
    if (levelUp) {
      // Level up modal handled separately
    }
  }, [levelUp]);

  // Compute derived values (must be before any early returns for hooks rules)
  const category = getCategoryById(activeCategory);
  const recentActivity = progressToUse.recentActivity.slice(0, 10);
  const [query, setQuery] = useState('');
  const [activeResult, setActiveResult] = useState(0);
  const searchInputRef = useRef(null);

  // Ctrl/Cmd+K (atau "/" di luar input) untuk fokus ke pencarian.
  useEffect(() => {
    const onKeyDown = (event) => {
      const tag = document.activeElement?.tagName;
      const typing = tag === 'INPUT' || tag === 'TEXTAREA' || document.activeElement?.isContentEditable;
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        searchInputRef.current?.focus();
      } else if (event.key === '/' && !typing) {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Achievements are derived live from progress (same rules as the server) and
  // never from the legacy auto-unlocked `achievements` array.
  const achievementSummary = useMemo(() => {
    const claims = Array.isArray(progressToUse.claimedAchievements) ? progressToUse.claimedAchievements : [];
    const claimMap = new Map(claims.map((claim) => [claim.id, claim]));
    const rows = ACHIEVEMENTS.map((achievement) => {
      const claim = claimMap.get(achievement.id);
      const evaluation = claim
        ? { progressPercent: 100, eligible: true }
        : evaluateAchievement(progressToUse, achievement);
      return localizedAchievement({
        ...achievement,
        progressPercent: claim ? 100 : evaluation.progressPercent,
        eligible: Boolean(claim) || evaluation.eligible,
        claimed: Boolean(claim),
        claimedAt: claim?.claimedAt ?? null,
        status: claim ? 'claimed' : (evaluation.eligible ? 'ready' : 'in_progress'),
      }, language);
    });
    const claimed = rows
      .filter((achievement) => achievement.claimed)
      .sort((a, b) => (b.claimedAt || 0) - (a.claimedAt || 0));
    const ready = rows.filter((achievement) => achievement.status === 'ready');
    return { rows, claimed, ready };
  }, [progressToUse, language]);

  const recentAchievements = [...achievementSummary.claimed, ...achievementSummary.ready].slice(0, 3);

  const resumeTarget = useMemo(() => {
    const activity = (progressToUse.recentActivity || []).find((a) => a && (a.moduleId || a.module));
    if (!activity) return null;
    const moduleId = activity.moduleId || activity.module;
    const categoryId = activity.categoryId || LEARNING_CATEGORIES.find((c) => c.modules?.includes(moduleId))?.id;
    if (!categoryId || !moduleId) return null;
    const moduleNames = {
      multiplication: 'Perkalian', division: 'Pembagian', addition: 'Penjumlahan',
      subtraction: 'Pengurangan', fractions: 'Pecahan', algebra: 'Aljabar',
      vocabulary: 'Vocabulary', grammar: 'Grammar', tenses: 'Tenses',
      reading: 'Reading', listening: 'Listening',
      'computer-basics': 'Dasar Komputer', networking: 'Jaringan',
      programming: 'Pemrograman', 'web-basics': 'HTML & CSS',
      algorithms: 'Algoritma', database: 'Database',
      biology: 'Biologi', physics: 'Fisika', chemistry: 'Kimia',
      'solar-system': 'Tata Surya', ecosystem: 'Ekosistem',
      'human-body': 'Tubuh Manusia', 'energy-force': 'Energi & Gaya',
      experiments: 'Eksperimen', discoveries: 'Penemuan',
      technology: 'Teknologi', astronomy: 'Astronomi',
      environment: 'Lingkungan', 'science-facts': 'Fakta Sains'
    };
    return { categoryId, moduleId, label: moduleNames[moduleId] || moduleId };
  }, [progressToUse]);

  const stats = useMemo(() => ({
    totalXP: progressToUse.xp,
    level: progressToUse.level,
    totalQuestions: progressToUse.totalQuestions,
    correctAnswers: progressToUse.correctAnswers,
    accuracy: progressToUse.totalQuestions > 0 
      ? Math.round((progressToUse.correctAnswers / progressToUse.totalQuestions) * 100) 
      : 0,
    bestStreak: progressToUse.bestStreak,
    dailyStreak: progressToUse.dailyStreak,
    totalTime: formatTime(progressToUse.totalTimeSpent),
    achievementsCount: achievementSummary.claimed.length,
    achievementsReady: achievementSummary.ready.length,
  }), [progressToUse, achievementSummary]);

  const todayKey = new Date().toDateString();
  const activeToday = progressToUse.lastDailyDate
    ? new Date(progressToUse.lastDailyDate).toDateString() === todayKey
    : false;

  const categorySummary = LEARNING_CATEGORIES.map((cat) => {
    const total = cat.modules.length;
    let done = 0;
    let started = 0;
    for (const modId of cat.modules) {
      const m = progressToUse.modules?.[modId];
      const best = m?.quiz?.bestScore || 0;
      const attempts = m?.quiz?.attempts || 0;
      if (best >= 70) done += 1;
      else if (attempts > 0 || (m && Object.keys(m).length > 0)) started += 1;
    }
    return { id: cat.id, name: cat.name, total, done, started, percent: total ? Math.round((done / total) * 100) : 0 };
  });

  if (loading) {
    return (
      <div className="dashboard">
        <div className="dashboard-loading">
          <div className="loading-spinner"></div>
          <p>Memuat dashboard...</p>
        </div>
      </div>
    );
  }

  const handleCategoryClick = (catId) => {
    setActiveCategory(catId);
    onNavigate(catId);
  };

  const q = query.trim().toLowerCase();
  const searchResults = q
    ? LEARNING_CATEGORIES.flatMap((cat) =>
        cat.modules
          .filter((modId) => {
            const name = (MODULE_NAMES[modId] || modId).toLowerCase();
            return name.includes(q) || cat.name.toLowerCase().includes(q);
          })
          .map((modId) => ({ catId: cat.id, catName: cat.name, modId, name: MODULE_NAMES[modId] || modId }))
      ).slice(0, 8)
    : [];

  const openSearchResult = (result) => {
    if (!result) return;
    setQuery('');
    setActiveResult(0);
    onNavigate(`lesson-${result.catId}-${result.modId}`);
  };

  const handleSearchKeyDown = (event) => {
    if (!q) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveResult((index) => Math.min(searchResults.length - 1, index + 1));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveResult((index) => Math.max(0, index - 1));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      openSearchResult(searchResults[activeResult]);
    } else if (event.key === 'Escape') {
      setQuery('');
      setActiveResult(0);
      event.currentTarget.blur();
    }
  };

  const notifications = [
    achievementSummary.ready.length > 0 && { id:'ach-ready', icon:'trophy', text:`${achievementSummary.ready.length} achievement siap diklaim`, action:'achievements' },
    (progressToUse.dailyXPEarned || 0) >= (progressToUse.dailyGoal || 50) && { id:'goal', icon:'target', text:`Target harian ${progressToUse.dailyGoal || 50} XP tercapai`, action:null },
    (progressToUse.dailyChallengesCompleted || []).length > 0 && { id:'quests', icon:'calendar', text:`${(progressToUse.dailyChallengesCompleted || []).length}/${DAILY_CHALLENGES.length} misi harian selesai`, action:'daily-challenges' },
    [3,7,14,30,100].includes(progressToUse.dailyStreak || 0) && { id:'streak-milestone', icon:'flame', text:`Milestone streak ${progressToUse.dailyStreak} hari!`, action:null },
  ].filter(Boolean);
  if (notifications.length === 0) notifications.push({ id:'empty', icon:'bell', text:'Belum ada notifikasi baru. Belajar dulu yuk!', action:null });

  return (
    <div className="dashboard">
      {/* Profile Header */}
      <header className="dashboard-header">
        <div className="header-content">
          <div
            className="user-profile"
            role="button"
            tabIndex={0}
            onClick={() => onNavigate('profile')}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onNavigate('profile'); } }}
            title="Buka halaman profil"
          >
            <Avatar className="avatar" src={progressToUse.avatar} alt={`Avatar ${displayName}`} data-testid="dashboard-avatar" />
            <div className="user-info">
              <h1 className="username">{displayName}</h1>
              <div className="user-meta">
                <span className="level-badge">Level {progressToUse.level}</span>
                <span className="xp-text">{formatNumber(progressToUse.xp)} XP</span>
              </div>
            </div>
          </div>

          {/* XP Progress Bar */}
          <div className="xp-progress">
            <div className="xp-labels">
              <span>XP Level {progressToUse.level}</span>
              <span>Level {progressToUse.level + 1} butuh {formatNumber(xpToNext.required)} XP</span>
            </div>
            <div className="xp-bar-container">
              <div 
                className="xp-bar-fill" 
                style={{ width: `${xpToNext.percentage}%` }}
              ></div>
            </div>
            <span className="xp-detail">
              {formatNumber(xpToNext.current)} / {formatNumber(xpToNext.required)} XP
            </span>
          </div>

          <Button 
            variant="outline" 
            size="sm" 
            className="edit-profile-btn"
            onClick={() => onNavigate('profile')}
          >
            Edit Profil
          </Button>
        </div>
      </header>

      <section className="search-section" aria-label="Cari modul">
        <div className="search-bar">
          <Icon name="search" size={18} />
          <input
            ref={searchInputRef}
            className="search-input"
            type="search"
            placeholder={t('dash.searchPlaceholder')}
            value={query}
            onChange={(e) => { setQuery(e.target.value); setActiveResult(0); }}
            onKeyDown={handleSearchKeyDown}
            aria-label="Cari modul"
            role="combobox"
            aria-expanded={Boolean(q)}
            aria-controls="dashboard-search-results"
            aria-autocomplete="list"
            aria-activedescendant={q && searchResults[activeResult] ? `search-result-${activeResult}` : undefined}
          />
          {query && (
            <button
              type="button"
              className="search-clear"
              onClick={() => { setQuery(''); setActiveResult(0); searchInputRef.current?.focus(); }}
              aria-label="Hapus pencarian"
            >
              <Icon name="close" size={14} />
            </button>
          )}
          <kbd className="search-kbd" aria-hidden="true">Ctrl K</kbd>
        </div>
        {q && (
          <div className="search-results" id="dashboard-search-results" role="listbox" aria-label="Hasil pencarian modul">
            {searchResults.length > 0 ? searchResults.map((r, index) => (
              <button
                key={`${r.catId}-${r.modId}`}
                id={`search-result-${index}`}
                role="option"
                aria-selected={activeResult === index}
                className={`search-result-item ${activeResult === index ? 'active' : ''}`}
                onMouseEnter={() => setActiveResult(index)}
                onClick={() => openSearchResult(r)}
              >
                <span className="search-result-icon"><Icon name={moduleIcon(r.modId)} size={16} /></span>
                <span className="search-result-name">{r.name}</span>
                <span className="search-result-cat">{r.catName}</span>
              </button>
            )) : <p className="search-empty">Tidak ada modul yang cocok.</p>}
          </div>
        )}
      </section>

      {/* Streak reminder */}
      <section className={`streak-banner ${(activeToday || (progressToUse.dailyXPEarned || 0) >= (progressToUse.dailyGoal || 50)) ? 'is-active' : 'is-cold'}`} aria-label="Pengingat streak">
        <div className="streak-banner-left">
          <span className="streak-banner-icon" aria-hidden="true">
            <Icon name={activeToday ? 'flame' : 'clock'} size={20} />
          </span>
          <div>
            <p className="streak-banner-title">
              {(progressToUse.dailyXPEarned || 0) >= (progressToUse.dailyGoal || 50)
                ? `Target harian tercapai! 🎯`
                : activeToday ? `Streak ${stats.dailyStreak} hari aman` : stats.dailyStreak > 0 ? `Streak ${stats.dailyStreak} hari — jangan putus!` : 'Mulai streak belajarmu hari ini'}
            </p>
            <p className="streak-banner-sub">
              {(progressToUse.dailyXPEarned || 0) >= (progressToUse.dailyGoal || 50)
                ? `Keren! Kamu sudah dapat ${progressToUse.dailyXPEarned || 0} XP hari ini.`
                : activeToday
                  ? `Kamu sudah belajar hari ini. Mantap!`
                  : 'Selesaikan 1 aktivitas hari ini untuk menjaga streak.'}
              {' '}Target harian: <strong>{progressToUse.dailyXPEarned || 0}/{progressToUse.dailyGoal || 50} XP</strong>
            </p>
            <div className="streak-goal-bar" aria-hidden="true">
              <div className="streak-goal-fill" style={{ width: `${Math.min(100, ((progressToUse.dailyXPEarned || 0) / (progressToUse.dailyGoal || 50)) * 100)}%` }} />
            </div>
          </div>
        </div>
        <button className="streak-banner-btn" onClick={() => onNavigate(resumeTarget ? `lesson-${resumeTarget.categoryId}-${resumeTarget.moduleId}` : 'matematika')}>
          {activeToday ? 'Lanjutkan' : 'Mulai sekarang'}
        </button>
      </section>

      <section className="notifications-section" aria-label="Notifikasi">
        <div className="section-header">
          <h2><Icon name="sparkle" size={20} /> {t('dash.notifications')}</h2>
          <p className="section-subtitle">{t('dash.notificationsSub')}</p>
        </div>
        <div className="notifications-list">
          {notifications.map((n) => (
            <button key={n.id} className={`notification-item ${n.action ? 'clickable' : ''}`} onClick={() => n.action && onNavigate(n.action)} disabled={!n.action}>
              <span className="notification-icon" aria-hidden="true"><Icon name={n.icon === 'bell' ? 'sparkle' : n.icon} size={16} /></span>
              <span className="notification-text">{n.text}</span>
              {n.action && <span className="notification-action">Lihat</span>}
            </button>
          ))}
        </div>
      </section>

      {/* Category Section */}
      <section className="category-section" aria-label="Kategori pembelajaran">
        <div className="section-header">
          <h2><Icon name="book" size={20} /> {t('dash.categories')}</h2>
          <p className="section-subtitle">{t('dash.categoriesSub')}</p>
        </div>
        <div className="category-grid">
          {LEARNING_CATEGORIES.map(cat => (
            <CategoryCard
              key={cat.id}
              category={cat}
              isActive={activeCategory === cat.id}
              onClick={() => handleCategoryClick(cat.id)}
            />
          ))}
        </div>
      </section>

      {/* Progress summary */}
      <section className="progress-summary-section" aria-label="Ringkasan progress">
        <div className="section-header">
          <h2><Icon name="chart" size={20} /> {t('dash.progress')}</h2>
          <p className="section-subtitle">{t('dash.progressSub')}</p>
        </div>
        <div className="progress-summary-grid">
          {categorySummary.map((cat) => (
            <button key={cat.id} className="progress-summary-card" onClick={() => handleCategoryClick(cat.id)}>
              <div className="progress-summary-top">
                <span className="progress-summary-name">{cat.name}</span>
                <span className="progress-summary-pct">{cat.percent}%</span>
              </div>
              <div className="progress-summary-bar"><div className="progress-summary-fill" style={{ width: `${cat.percent}%` }} /></div>
              <div className="progress-summary-meta">
                <span>{cat.done}/{cat.total} modul selesai</span>
                {cat.started > 0 && <span className="progress-summary-started">{cat.started} sedang berjalan</span>}
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Active Category Modules */}
      <section className="modules-section" aria-label={`Modul ${category?.name || ''}`}>
        <div className="section-header">
          <h2><Icon name={categoryIcon(activeCategory)} size={20} /> {category?.name}</h2>
          <p className="section-subtitle">{category?.description}</p>
        </div>
        <div className="modules-grid" data-category={activeCategory}>
          {category?.modules.map((moduleId) => (
            <ModuleCard
              key={moduleId}
              moduleId={moduleId}
              categoryId={activeCategory}
              progress={progressToUse.modules[moduleId] || {}}
              onClick={() => onNavigate(`lesson-${activeCategory}-${moduleId}`)}
            />
          ))}
        </div>
      </section>

      {/* Quick Actions */}
      <section className="quick-actions-section" aria-label="Aksi cepat">
        <div className="section-header">
          <h2><Icon name="bolt" size={20} /> {t('dash.quick')}</h2>
          <p className="section-subtitle">{t('dash.quickSub')}</p>
        </div>
        <div className="quick-actions-grid">
          <QuickActionCard
            icon="play"
            tone="teal"
            title="Lanjutkan Belajar"
            desc={resumeTarget ? `Terakhir: ${resumeTarget.label}` : 'Mulai dari modul pertama'}
            stats={[
              { value: stats.totalQuestions, label: 'Soal dijawab' },
              { value: stats.dailyStreak, label: 'Streak' }
            ]}
            onClick={() => onNavigate(resumeTarget ? `lesson-${resumeTarget.categoryId}-${resumeTarget.moduleId}` : 'matematika')}
          />
          <QuickActionCard
            icon="calendar"
            tone="violet"
            title="Tantangan Harian"
            desc="Selesaikan misi harian untuk XP bonus"
            stats={[
              { value: progressToUse.dailyChallengesCompleted.length, label: 'Selesai' },
              { value: 3, label: 'Hari Ini' }
            ]}
            onClick={() => onNavigate('daily-challenges')}
          />
          <QuickActionCard
            icon="sparkle"
            tone="violet"
            title="Quiz Challenge"
            desc="Pilih kategori & tingkat kesulitan, raih XP dan koin"
            stats={[
              { value: (progressToUse.quizHistory || []).length, label: 'Riwayat' },
              { value: formatNumber(progressToUse.coins || 0), label: 'Koin' }
            ]}
            onClick={() => onNavigate('quiz-challenge')}
          />
          <QuickActionCard
            icon="trophy"
            tone="amber"
            title="Pencapaian"
            desc="Lihat koleksi pencapaian Anda"
            stats={[
              { value: stats.achievementsCount, label: 'Diklaim' },
              { value: stats.achievementsReady, label: 'Siap' }
            ]}
            onClick={() => onNavigate('achievements')}
          />
        </div>
      </section>

      {/* Recent Activity */}
      <section className="activity-section" aria-label="Aktivitas terbaru">
        <div className="section-header">
          <h2><Icon name="clock" size={20} /> {t('dash.activity')}</h2>
          <p className="section-subtitle">{t('dash.activitySub')}</p>
        </div>
        <div className="activity-list">
          {recentActivity.length > 0 ? (
            recentActivity.map((activity, idx) => {
              const xp = activity.xp ?? activity.amount ?? 0;
              return (
                <div key={idx} className="activity-item">
                  <span className="activity-icon" aria-hidden="true">
                    <Icon name={activityIcon(activity.type)} size={18} />
                  </span>
                  <div className="activity-content">
                    <span className="activity-text">{activityLabel(activity)}</span>
                    <span className="activity-time">{formatTime(Math.max(0, Math.floor((Date.now() - activity.timestamp) / 1000)))} lalu</span>
                  </div>
                  {xp > 0 && <span className="activity-xp">+{xp} XP</span>}
                </div>
              );
            })
          ) : (
            <div className="empty-state">
              <span className="empty-icon"><Icon name="clipboard" size={26} /></span>
              <p>Belum ada aktivitas. Ambil satu pelajaran kecil hari ini.</p>
              <span className="empty-hint">Setiap langkah kecil menambah XP.</span>
            </div>
          )}
        </div>
      </section>

      {/* Recent Achievements */}
      <section className="achievements-section" aria-label="Achievement terbaru">
        <div className="section-header">
          <h2><Icon name="trophy" size={20} /> {t('dash.achievements')}</h2>
          <p className="section-subtitle">
            {stats.achievementsReady > 0
              ? `${stats.achievementsReady} pencapaian siap diklaim — buka galeri untuk mengambil hadiah`
              : 'Pencapaian terbaru Anda'}
          </p>
        </div>
        <div className="achievements-carousel" role="list">
          {recentAchievements.length > 0 ? (
            recentAchievements.map((achievement, idx) => (
              <AchievementCard key={idx} achievement={achievement} compact />
            ))
          ) : (
            <div className="empty-state" role="listitem" style={{ flex: '0 0 240px', minWidth: '240px' }}>
              <span className="empty-icon"><Icon name="medal" size={26} /></span>
              <p>Belum ada pencapaian. Buka yang pertama dengan belajar!</p>
              <span className="empty-hint">Biasanya muncul setelah beberapa sesi.</span>
            </div>
          )}
        </div>
      </section>

      {/* Achievement Unlock Modal */}
      {showAchievementModal && (
        <Modal
          isOpen={true}
          onClose={() => {
            setShowAchievementModal(null);
            setNewAchievements([]);
          }}
          title="Pencapaian Terbuka!"
          size="md"
        >
          <div className="achievement-unlock-modal" data-rarity={showAchievementModal.rarity}>
            <div className="achievement-icon-large">
              <Icon name={achievementIcon(showAchievementModal.id)} size={44} strokeWidth={1.7} />
            </div>
            <h3>{showAchievementModal.name}</h3>
            <span className="rarity-badge">
              {ACHIEVEMENT_RARITIES[showAchievementModal.rarity]?.label || 'Umum'}
            </span>
            <p>{showAchievementModal.description}</p>
            <div className="achievement-reward">
              +{showAchievementModal.xpReward} XP
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

const ACTIVITY_LABELS = {
  multiplication: 'Perkalian', division: 'Pembagian', addition: 'Penjumlahan',
  subtraction: 'Pengurangan', fractions: 'Pecahan', algebra: 'Aljabar',
  vocabulary: 'Vocabulary', grammar: 'Grammar', tenses: 'Tenses',
  reading: 'Reading', listening: 'Listening',
  'computer-basics': 'Dasar Komputer', networking: 'Jaringan',
  programming: 'Pemrograman', 'web-basics': 'HTML & CSS',
  algorithms: 'Algoritma', database: 'Database',
  biology: 'Biologi', physics: 'Fisika', chemistry: 'Kimia',
  'solar-system': 'Tata Surya', ecosystem: 'Ekosistem',
  'human-body': 'Tubuh Manusia', 'energy-force': 'Energi & Gaya',
  experiments: 'Eksperimen', discoveries: 'Penemuan',
  technology: 'Teknologi', astronomy: 'Astronomi',
  environment: 'Lingkungan', 'science-facts': 'Fakta Sains'
};

const activityLabel = (a) => {
  switch (a.type) {
    case 'lesson':
      return `Menyelesaikan kuis ${ACTIVITY_LABELS[a.moduleId] || a.moduleId} (${a.percentage}%)`;
    case 'answer':
      return `Menjawab soal ${ACTIVITY_LABELS[a.module] || a.module} — ${a.correct ? 'benar' : 'salah'}`;
    case 'game_complete':
      return `Menyelesaikan level ${a.level} ${ACTIVITY_LABELS[a.module] || a.module}`;
    case 'quiz_challenge':
      return `Quiz Challenge ${a.categoryId ? a.categoryId.replace(/-/g, ' ') : ''} (${a.difficulty || ''}) - ${a.score ?? 0}%`;
    case 'xp':
      return 'Mendapat bonus XP';
    default:
      return 'Aktivitas belajar';
  }
};

const activityIcon = (type) => {
  switch (type) {
    case 'lesson': return 'book';
    case 'answer': return 'clipboard';
    case 'game_complete': return 'gamepad';
    case 'quiz_challenge': return 'sparkle';
    case 'xp': return 'bolt';
    default: return 'sparkle';
  }
};

const CategoryCard = ({ category, isActive, onClick }) => (
  <button
    className={`category-card ${isActive ? 'active' : ''}`}
    data-category={category.id}
    onClick={onClick}
    style={{ '--category-color': category.color }}
    aria-pressed={isActive}
  >
    <span className="category-icon" aria-hidden="true">
      <Icon name={categoryIcon(category.id)} size={26} />
    </span>
    <div className="category-info">
      <h3>{category.name}</h3>
      <p>{category.modules.length} modul tersedia</p>
    </div>
    {isActive && (
      <span className="category-check" aria-hidden="true">
        <Icon name="check" size={12} strokeWidth={2.6} />
      </span>
    )}
  </button>
);

const ModuleCard = ({ moduleId, categoryId: _categoryId, progress, onClick }) => {
  const moduleNames = {
    multiplication: 'Perkalian', division: 'Pembagian', addition: 'Penjumlahan',
    subtraction: 'Pengurangan', fractions: 'Pecahan', algebra: 'Aljabar',
    vocabulary: 'Vocabulary', grammar: 'Grammar', tenses: 'Tenses',
    reading: 'Reading', listening: 'Listening',
    'computer-basics': 'Dasar Komputer', networking: 'Jaringan',
    programming: 'Pemrograman', 'web-basics': 'HTML & CSS',
    algorithms: 'Algoritma', database: 'Database',
    biology: 'Biologi', physics: 'Fisika', chemistry: 'Kimia',
    'solar-system': 'Tata Surya', ecosystem: 'Ekosistem',
    'human-body': 'Tubuh Manusia', 'energy-force': 'Energi & Gaya',
    experiments: 'Eksperimen', discoveries: 'Penemuan',
    technology: 'Teknologi', astronomy: 'Astronomi',
    environment: 'Lingkungan', 'science-facts': 'Fakta Sains'
  };

  const completed = Object.values(progress).reduce((sum, v) => sum + (v.completed || v.levelsCompleted?.length || v.topicsCompleted || 0), 0);
  const bestScore = progress?.quiz?.bestScore || 0;
  const attempts = progress?.quiz?.attempts || 0;
  const status = bestScore >= 70
    ? `Selesai · skor ${bestScore}%`
    : attempts > 0
      ? `Skor terbaik ${bestScore}%`
      : completed > 0
        ? `${completed} selesai`
        : 'Belum dimulai';

  return (
    <button 
      className="module-card" 
      onClick={onClick}
      role="button"
      tabIndex={0}
    >
      <span className="module-icon" aria-hidden="true">
        <Icon name={moduleIcon(moduleId)} size={22} />
      </span>
      <h4>{moduleNames[moduleId] || moduleId}</h4>
      <p className={`module-progress ${bestScore >= 70 ? 'is-done' : attempts > 0 ? 'is-started' : ''}`}>{status}</p>
    </button>
  );
};

const QuickActionCard = ({ icon, tone = 'violet', title, desc, stats, onClick }) => (
  <button 
    className={`quick-action-card tone-${tone}`}
    onClick={onClick}
    role="button"
    tabIndex={0}
  >
    <div className="quick-action-header">
      <span className="quick-action-icon" aria-hidden="true">
        <Icon name={icon} size={24} />
      </span>
      <div className="quick-action-info">
        <h3>{title}</h3>
        <p>{desc}</p>
      </div>
    </div>
    <div className="quick-action-stats">
      {stats.map((stat, i) => (
        <div key={i} className="quick-stat">
          <span className="quick-stat-value">{stat.value}</span>
          <span className="quick-stat-label">{stat.label}</span>
        </div>
      ))}
    </div>
  </button>
);

const AchievementCard = ({ achievement, compact }) => (
  <div 
    className={`achievement-card ${compact ? 'compact' : ''}`}
    data-rarity={achievement.rarity}
    role="listitem"
  >
    <span 
      className="achievement-icon"
      aria-hidden="true"
    >
      <Icon name={achievementIcon(achievement.id)} size={22} />
    </span>
    <div className="achievement-info">
      <h4>{achievement.name}</h4>
      <p>{achievement.description}</p>
      <div className="achievement-meta">
        <span className="achievement-rarity">
          {ACHIEVEMENT_RARITIES[achievement.rarity]?.label || 'Umum'}
        </span>
        <span className="achievement-xp">+{achievement.xpReward} XP</span>
      </div>
      {achievement.status === 'ready' && (
        <span className="achievement-status ready">
          <Icon name="gift" size={12} /> Siap Diklaim
        </span>
      )}
      {achievement.claimed && (
        <span className="achievement-status claimed">
          <Icon name="check" size={12} strokeWidth={2.6} /> Sudah Diklaim
        </span>
      )}
    </div>
  </div>
);

export default Dashboard;