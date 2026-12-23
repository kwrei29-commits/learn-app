import { useMemo } from 'react';
import { useUserProgress } from '../../hooks/useUserProgress';
import { useLanguage } from '../../context/LanguageContext';
import { ACHIEVEMENTS, ACHIEVEMENT_RARITIES, evaluateAchievement } from '../../data/gamification';
import { localizedAchievement } from '../../data/contentI18n';
import { Icon, achievementIcon } from '../UI/Icon';
import './BadgeCollection.css';

export const BadgeCollection = ({ onClose }) => {
  const { progress, loading } = useUserProgress();
  const { t, language } = useLanguage();

  const badges = useMemo(() => {
    if (!progress) return [];
    const claims = Array.isArray(progress.claimedAchievements) ? progress.claimedAchievements : [];
    const claimMap = new Map(claims.map((c) => [c.id, c]));
    return ACHIEVEMENTS.map((a) => {
      const claimed = claimMap.has(a.id);
      const ev = claimed ? { progressPercent: 100, eligible: true } : evaluateAchievement(progress, a);
      return localizedAchievement({ ...a, claimed, progressPercent: claimed ? 100 : ev.progressPercent, eligible: claimed || ev.eligible }, language);
    });
  }, [progress, language]);

  const claimedCount = badges.filter((b) => b.claimed).length;

  if (loading) {
    return (
      <div className="badges-page">
        <div className="badges-loading"><div className="loading-spinner" /><p>{t('badges.loading')}</p></div>
      </div>
    );
  }

  return (
    <div className="badges-page">
      <div className="badges-header">
        <button className="back-btn" onClick={onClose}>
          <Icon name="arrowLeft" size={18} /> {t('common.back')}
        </button>
        <div className="badges-header-main">
          <div>
            <h1><Icon name="award" size={24} /> {t('badges.title')}</h1>
            <p>{t('badges.subtitle')}</p>
          </div>
          <div className="badges-count-pill" aria-label={t('badges.collectedAria')}>
            <strong>{claimedCount}</strong><span>{t('badges.collected', { total: badges.length })}</span>
          </div>
        </div>
      </div>

      <div className="badges-grid">
        {badges.map((b) => {
          const rarity = ACHIEVEMENT_RARITIES[b.rarity] || ACHIEVEMENT_RARITIES.common;
          return (
            <div
              key={b.id}
              className={`badge-card ${b.claimed ? 'claimed' : b.eligible ? 'ready' : 'locked'}`}
              style={{ '--rarity-color': rarity.color }}
              title={b.name}
            >
              <div className="badge-icon-wrap" aria-hidden="true">
                <Icon name={achievementIcon(b.id)} size={28} />
                {!b.claimed && <span className="badge-lock"><Icon name={b.eligible ? 'gift' : 'lock'} size={12} /></span>}
              </div>
              <div className="badge-name">{b.name}</div>
              <div className="badge-rarity" style={{ color: rarity.color }}>{rarity.name}</div>
              <div className="badge-status">
                {b.claimed ? <span className="badge-status-claimed"><Icon name="checkCircle" size={12} /> {t('badges.owned')}</span>
                  : b.eligible ? <span className="badge-status-ready">{t('badges.ready')}</span>
                  : <span className="badge-status-progress">{b.progressPercent}%</span>}
              </div>
            </div>
          );
        })}
      </div>
      <p className="badges-footnote"><Icon name="sparkle" size={14} /> {t('badges.footnote')}</p>
    </div>
  );
};
