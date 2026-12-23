import { useState, useMemo, useEffect } from 'react';
import { Card } from '../UI/Card';
import { Button } from '../UI/Button';
import { Icon, achievementIcon } from '../UI/Icon';
import { AchievementUnlockOverlay } from './AchievementUnlockOverlay';
import { useUserProgress, formatNumber } from '../../hooks/useUserProgress';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { ACHIEVEMENTS, ACHIEVEMENT_RARITIES, evaluateAchievement, getXPForLevel } from '../../data/gamification';
import { localizedAchievement } from '../../data/contentI18n';
import './AchievementsGallery.css';

const STATUS_META = {
  in_progress: { labelKey: 'ach.status.inProgress', icon: 'timer' },
  ready: { labelKey: 'ach.status.ready', icon: 'gift' },
  claimed: { labelKey: 'ach.status.claimed', icon: 'checkCircle' },
};

const STATUS_ORDER = { ready: 0, in_progress: 1, claimed: 2 };
const CATEGORY_LABELS = {
  milestone: 'ach.category.milestone',
  accuracy: 'ach.category.accuracy',
  streak: 'ach.category.streak',
  level: 'ach.category.level',
  game: 'ach.category.game',
  table: 'ach.category.table',
  daily: 'ach.category.daily',
  special: 'ach.category.special',
};
const RARITIES = ['all', 'common', 'rare', 'epic', 'legendary', 'mythic'];

const buildAchievements = (progress, language) => {
  if (!progress) return [];
  const claims = Array.isArray(progress.claimedAchievements) ? progress.claimedAchievements : [];
  const claimMap = new Map(claims.map((claim) => [claim.id, claim]));

  return ACHIEVEMENTS.map((achievement) => {
    const claim = claimMap.get(achievement.id);
    const evaluation = claim
      ? { progressPercent: 100, eligible: true }
      : evaluateAchievement(progress, achievement);
    return localizedAchievement({
      ...achievement,
      progressPercent: claim ? 100 : evaluation.progressPercent,
      eligible: Boolean(claim) || evaluation.eligible,
      claimed: Boolean(claim),
      claimedAt: claim?.claimedAt ?? null,
      status: claim ? 'claimed' : (evaluation.eligible ? 'ready' : 'in_progress'),
    }, language);
  });
};

export const AchievementsGallery = ({ onClose }) => {
  const { progress, loading, claimAchievement } = useUserProgress();
  const { user, openAuth } = useAuth();
  const { t, language } = useLanguage();
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterRarity, setFilterRarity] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [selectedId, setSelectedId] = useState(null);
  const [claimingId, setClaimingId] = useState(null);
  const [toast, setToast] = useState(null);
  const [unlock, setUnlock] = useState(null);

  const achievements = useMemo(() => buildAchievements(progress, language), [progress, language]);

  // Category options come from the real achievement data, so an empty category
  // can never appear in the filter.
  const categoryOptions = useMemo(() => (
    [...new Set(ACHIEVEMENTS.map((achievement) => achievement.category).filter(Boolean))].sort()
  ), []);

  const stats = useMemo(() => {
    const byRarity = {};
    RARITIES.filter((rarity) => rarity !== 'all').forEach((rarity) => {
      byRarity[rarity] = { total: 0, claimed: 0 };
    });

    let claimed = 0;
    let ready = 0;
    achievements.forEach((achievement) => {
      if (byRarity[achievement.rarity]) byRarity[achievement.rarity].total += 1;
      if (achievement.claimed) {
        claimed += 1;
        if (byRarity[achievement.rarity]) byRarity[achievement.rarity].claimed += 1;
      }
      if (achievement.status === 'ready') ready += 1;
    });

    return { total: achievements.length, claimed, ready, byRarity };
  }, [achievements]);

  const filteredAchievements = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return achievements
      .filter((achievement) => {
        if (filterCategory !== 'all' && achievement.category !== filterCategory) return false;
        if (filterRarity !== 'all' && achievement.rarity !== filterRarity) return false;
        if (filterStatus === 'unclaimed' && achievement.claimed) return false;
        if (filterStatus !== 'all' && filterStatus !== 'unclaimed' && achievement.status !== filterStatus) return false;
        if (query) {
          const haystack = `${achievement.name} ${achievement.description}`.toLowerCase();
          if (!haystack.includes(query)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        const order = STATUS_ORDER[a.status] - STATUS_ORDER[b.status];
        if (order !== 0) return order;
        return b.progressPercent - a.progressPercent;
      });
  }, [achievements, filterCategory, filterRarity, filterStatus, searchQuery]);

  const selectedAchievement = useMemo(
    () => achievements.find((achievement) => achievement.id === selectedId) || null,
    [achievements, selectedId]
  );

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 4500);
    return () => clearTimeout(timer);
  }, [toast]);

  const handleClaim = async (achievement) => {
    if (!achievement || claimingId) return;

    if (!user) {
      openAuth('login', { returnTo: 'achievements' });
      return;
    }

    if (achievement.status === 'claimed') {
      setToast({ type: 'info', title: t('ach.toast.alreadyTitle'), message: t('ach.toast.alreadyMsg') });
      return;
    }

    if (achievement.status !== 'ready') {
      setToast({
        type: 'info',
        title: t('ach.toast.not100Title'),
        message: t('ach.toast.not100Msg', { percent: achievement.progressPercent }),
      });
      return;
    }

    setClaimingId(achievement.id);
    try {
      const beforeXP = Number(progress?.xp) || 0;
      const beforeLevel = Number(progress?.level) || 1;
      const result = await claimAchievement(achievement.id);

      if (result?.ok) {
        if (result.alreadyClaimed) {
          setToast({
            type: 'info',
            title: t('ach.toast.alreadyTitle'),
            message: t('ach.toast.noExtraXP'),
          });
        } else {
          const rewardXP = Number(result.rewardXP ?? achievement.xpReward ?? 0);
          const levelAfter = Number(result.levelAfter ?? beforeLevel);
          const levelBefore = Number(result.levelBefore ?? beforeLevel);
          const xpAfter = Number(result.xpAfter ?? (beforeXP + rewardXP));
          const nextLevelXP = getXPForLevel(levelAfter + 1);
          const currentLevelXP = getXPForLevel(levelAfter);
          const xpForNext = Math.max(1, (nextLevelXP || (currentLevelXP + 100)) - currentLevelXP);
          const xpInLevel = Math.max(0, xpAfter - currentLevelXP);
          setUnlock({
            achievement,
            rewardXP,
            levelBefore,
            levelAfter,
            xpBefore: Math.max(0, beforeXP - currentLevelXP),
            xpAfter: xpInLevel,
            xpForNext,
          });
        }
        return;
      }

      if (result?.error === 'auth_required') {
        setToast({
          type: 'info',
          title: t('ach.toast.sessionTitle'),
          message: t('ach.toast.sessionMsg'),
        });
        openAuth('login', { returnTo: 'achievements' });
        return;
      }

      if (result?.error === 'already_claimed') {
        setToast({
          type: 'info',
          title: t('ach.toast.alreadyTitle'),
          message: t('ach.toast.noExtraXP'),
        });
        return;
      }

      if (result?.error === 'not_eligible') {
        setToast({
          type: 'error',
          title: t('ach.toast.notEligibleTitle'),
          message: t('ach.toast.notEligibleMsg'),
        });
        return;
      }

      setToast({
        type: 'error',
        title: t('ach.toast.failTitle'),
        message: result?.message || t('ach.toast.failMsg'),
      });
    } finally {
      setClaimingId(null);
    }
  };

  if (loading) {
    return (
      <div className="achievements-loading">
        <div className="loading-spinner"></div>
        <p>{t('ach.loading')}</p>
      </div>
    );
  }

  if (!progress) {
    return (
      <div className="achievements-loading">
        <p>{t('ach.loadingData')}</p>
      </div>
    );
  }

  return (
    <div className="achievements-gallery">
      {/* Header */}
      <div className="gallery-header">
        <div className="header-content">
          <div className="header-icon" aria-hidden="true"><Icon name="trophy" size={26} /></div>
          <div>
            <h1>{t('ach.title')}</h1>
            <p className="header-subtitle">{t('ach.subtitle')}</p>
          </div>
        </div>

        <div className="progress-summary">
          <div className="summary-stat">
            <span className="summary-value">{stats.claimed}</span>
            <span className="summary-label">{t('ach.claimed', { total: stats.total })}</span>
          </div>
          <div className="summary-bar">
            <div
              className="summary-fill"
              style={{ width: `${stats.total ? (stats.claimed / stats.total) * 100 : 0}%` }}
            ></div>
          </div>
          <div className="summary-percent">
            {stats.total ? Math.round((stats.claimed / stats.total) * 100) : 0}%
          </div>
        </div>
      </div>

      {stats.ready > 0 && (
        <div className="claim-banner ready" role="status" data-testid="ready-banner">
          <span className="claim-banner-icon" aria-hidden="true"><Icon name="gift" size={22} /></span>
          <div className="claim-banner-text">
            <strong>{t('ach.readyTitle', { count: stats.ready })}</strong>
            <span>{t('ach.readyDesc')}</span>
          </div>
          <Button
            variant="primary"
            size="sm"
            onClick={() => setFilterStatus('ready')}
          >
            {t('ach.viewReady')}
          </Button>
        </div>
      )}

      {/* Rarity Summary */}
      <div className="rarity-summary">
        {RARITIES.filter((rarity) => rarity !== 'all').map((rarity) => {
          const data = stats.byRarity[rarity];
          const rarityInfo = ACHIEVEMENT_RARITIES[rarity];
          return (
            <button
              key={rarity}
              type="button"
              className={`rarity-pill ${filterRarity === rarity ? 'active' : ''}`}
              data-rarity={rarity}
              aria-pressed={filterRarity === rarity}
              title={t('ach.filterRarityTitle', { label: rarityInfo.label })}
              onClick={() => setFilterRarity((current) => (current === rarity ? 'all' : rarity))}
            >
              <span className="rarity-dot"></span>
              <span className="rarity-name">{rarityInfo.label}</span>
              <span className="rarity-count">
                {data.claimed}/{data.total}
              </span>
            </button>
          );
        })}
      </div>

      {/* Filters */}
      <div className="gallery-filters">
        <div className="filter-group">
          <label htmlFor="category-filter">{t('ach.filter.category')}</label>
          <select
            id="category-filter"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="filter-select"
          >
            <option value="all">{t('ach.filter.allCategories')}</option>
            {categoryOptions.map((cat) => (
              <option key={cat} value={cat}>
                {CATEGORY_LABELS[cat] ? t(CATEGORY_LABELS[cat]) : cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="rarity-filter">{t('ach.filter.rarity')}</label>
          <select
            id="rarity-filter"
            value={filterRarity}
            onChange={(e) => setFilterRarity(e.target.value)}
            className="filter-select"
          >
            {RARITIES.map((rar) => (
              <option key={rar} value={rar}>
                {rar === 'all' ? t('ach.filter.allRarities') : ACHIEVEMENT_RARITIES[rar]?.label || rar}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="status-filter">{t('ach.filter.status')}</label>
          <select
            id="status-filter"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="filter-select"
          >
            <option value="all">{t('ach.filter.allStatus')}</option>
            <option value="claimed">{t('ach.filter.claimed', { count: stats.claimed })}</option>
            <option value="unclaimed">{t('ach.filter.unclaimed', { count: stats.total - stats.claimed })}</option>
            <option value="ready">{t('ach.filter.ready', { count: stats.ready })}</option>
          </select>
        </div>

        <div className="filter-group search-group">
          <label htmlFor="search-filter">{t('ach.filter.search')}</label>
          <div className="search-input-wrapper">
            <span className="search-icon" aria-hidden="true"><Icon name="search" size={16} /></span>
            <input
              id="search-filter"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('ach.filter.searchPlaceholder')}
              className="search-input"
            />
            {searchQuery && (
              <button
                type="button"
                className="search-clear"
                onClick={() => setSearchQuery('')}
                aria-label={t('ach.filter.clearSearch')}
              >
                <Icon name="close" size={15} />
              </button>
            )}
          </div>
        </div>

        <div className="view-toggle">
          <Button
            variant={viewMode === 'grid' ? 'primary' : 'ghost'}
            size="sm"
            onClick={() => setViewMode('grid')}
            aria-label={t('ach.filter.gridView')}
            aria-pressed={viewMode === 'grid'}
          >
            <Icon name="grid" size={16} />
          </Button>
          <Button
            variant={viewMode === 'list' ? 'primary' : 'ghost'}
            size="sm"
            onClick={() => setViewMode('list')}
            aria-label={t('ach.filter.listView')}
            aria-pressed={viewMode === 'list'}
          >
            <Icon name="menu" size={16} />
          </Button>
        </div>
      </div>

      {/* Achievements Grid/List */}
      <div className={`achievements-container ${viewMode}`}>
        {filteredAchievements.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon" aria-hidden="true"><Icon name="trophy" size={24} /></div>
            <p>{t('ach.empty')}</p>
            <Button variant="ghost" onClick={() => { setFilterCategory('all'); setFilterRarity('all'); setFilterStatus('all'); setSearchQuery(''); }}>
              {t('ach.resetFilter')}
            </Button>
          </div>
        ) : (
          filteredAchievements.map((achievement, idx) => (
            <AchievementCard
              key={`${viewMode}-${achievement.id}`}
              achievement={achievement}
              index={idx}
              viewMode={viewMode}
              isGuest={!user}
              claiming={claimingId === achievement.id}
              onClick={() => setSelectedId(achievement.id)}
              onClaim={(event) => {
                event.stopPropagation();
                handleClaim(achievement);
              }}
            />
          ))
        )}
      </div>

      {onClose && (
        <Button variant="secondary" fullWidth className="close-btn" onClick={onClose}>
          {t('ach.close')}
        </Button>
      )}

      {/* Achievement Detail Modal */}
      {selectedAchievement && (
        <AchievementDetailModal
          achievement={selectedAchievement}
          isGuest={!user}
          claiming={claimingId === selectedAchievement.id}
          onClaim={() => handleClaim(selectedAchievement)}
          onClose={() => setSelectedId(null)}
        />
      )}

      {/* Claim feedback toast */}
      {unlock && (
        <AchievementUnlockOverlay
          achievement={unlock.achievement}
          rewardXP={unlock.rewardXP}
          levelBefore={unlock.levelBefore}
          levelAfter={unlock.levelAfter}
          xpBefore={unlock.xpBefore}
          xpAfter={unlock.xpAfter}
          xpForNext={unlock.xpForNext}
          onClose={() => setUnlock(null)}
        />
      )}

      {toast && (
        <div className={`claim-toast ${toast.type}`} role="status" aria-live="polite">
          <div className="claim-toast-body">
            <strong>{toast.title}</strong>
            <span>{toast.message}</span>
          </div>
          <button className="claim-toast-close" onClick={() => setToast(null)} aria-label={t('ach.toastClose')}>
            <Icon name="close" size={16} />
          </button>
        </div>
      )}
    </div>
  );
};

const ClaimButton = ({ achievement, isGuest, claiming, onClaim, fullWidth = false }) => {
  const { t } = useLanguage();
  const isReady = achievement.status === 'ready';
  const isClaimed = achievement.status === 'claimed';
  const disabled = !isReady || claiming;

  let iconName = 'lock';
  let label = t('ach.claim.locked');
  if (isClaimed) {
    iconName = 'checkCircle';
    label = t('ach.claim.claimed');
  } else if (isReady) {
    iconName = isGuest ? 'login' : 'gift';
    label = isGuest ? t('ach.claim.login') : (claiming ? t('ach.claim.claiming') : t('ach.claim.claim'));
  } else if (achievement.progressPercent > 0) {
    label = t('ach.claim.progress', { percent: achievement.progressPercent });
  }

  return (
    <Button
      variant={isReady ? 'primary' : 'secondary'}
      size="sm"
      fullWidth={fullWidth}
      disabled={disabled}
      loading={claiming}
      onClick={onClaim}
      className={`claim-btn ${achievement.status}`}
      data-testid={`claim-btn-${achievement.id}`}
      data-achievement-id={achievement.id}
      data-status={achievement.status}
      aria-label={t('ach.claim.aria', { name: achievement.name })}
      title={isReady ? t('ach.claim.titleReady') : isClaimed ? t('ach.claim.titleClaimed') : t('ach.claim.titleLocked')}
    >
      <Icon name={iconName} size={15} /> {label}
    </Button>
  );
};

const StatusBadge = ({ status }) => {
  const { t } = useLanguage();
  const meta = STATUS_META[status];
  return (
    <span className={`status-badge ${status}`} data-status={status}>
      <Icon name={meta.icon} size={13} />
      <span>{t(meta.labelKey)}</span>
    </span>
  );
};

const AchievementCard = ({ index, viewMode, isGuest, claiming, onClick, onClaim, achievement }) => {
  const rarity = ACHIEVEMENT_RARITIES[achievement.rarity];
  const isClaimed = achievement.status === 'claimed';
  const isReady = achievement.status === 'ready';
  const iconName = achievementIcon(achievement.id);

  return (
    <Card
      className={`achievement-card ${viewMode} ${achievement.status} ${isClaimed ? 'unlocked' : 'locked'}`}
      style={{ animationDelay: `${Math.min(index, 20) * 40}ms` }}
      onClick={isReady ? undefined : onClick}
      data-achievement-id={achievement.id}
      data-status={achievement.status}
      data-rarity={achievement.rarity}
    >
      {viewMode === 'grid' ? (
        <>
          <div className="card-header">
            <div className="achievement-icon-wrapper">
              <span className={`achievement-icon ${isClaimed || isReady ? '' : 'locked'}`}>
                <Icon name={iconName} size={26} />
              </span>
              {achievement.status === 'in_progress' && (
                <div className="lock-overlay" aria-hidden="true"><Icon name="lock" size={13} /></div>
              )}
              {isReady && <div className="ready-spark" aria-hidden="true"><Icon name="sparkle" size={13} /></div>}
            </div>
          </div>

          <div className="card-body">
            <div className="card-badge-row">
              <div className="rarity-badge">
                {rarity.label}
              </div>
              <StatusBadge status={achievement.status} />
            </div>

            <h3 className="achievement-name">{achievement.name}</h3>
            <p className="achievement-description">{achievement.description}</p>

            <div className="progress-mini">
              <div className="progress-mini-bar">
                <div
                  className="progress-mini-fill"
                  style={{ width: `${achievement.progressPercent}%` }}
                ></div>
              </div>
              <span className="progress-mini-text">{achievement.progressPercent}%</span>
            </div>

            <div className="card-footer">
              <div className="xp-reward">
                <Icon name="star" size={15} />
                <span>{formatNumber(achievement.xpReward)} XP</span>
              </div>
            </div>

            <ClaimButton
              achievement={achievement}
              isGuest={isGuest}
              claiming={claiming}
              onClaim={onClaim}
              fullWidth
            />
          </div>
        </>
      ) : (
        <div className="card-list">
          <div className="list-icon-wrapper">
            <span className={`achievement-icon ${isClaimed || isReady ? '' : 'locked'}`}>
              <Icon name={iconName} size={24} />
            </span>
            {achievement.status === 'in_progress' && <div className="lock-overlay" aria-hidden="true"><Icon name="lock" size={12} /></div>}
            {isReady && <div className="ready-spark" aria-hidden="true"><Icon name="sparkle" size={12} /></div>}
          </div>

          <div className="list-content">
            <div className="list-header">
              <h3 className="achievement-name">{achievement.name}</h3>
              <div className="rarity-badge">
                {rarity.label}
              </div>
              <StatusBadge status={achievement.status} />
            </div>

            <p className="achievement-description">{achievement.description}</p>

            <div className="progress-mini">
              <div className="progress-mini-bar">
                <div
                  className="progress-mini-fill"
                  style={{ width: `${achievement.progressPercent}%` }}
                ></div>
              </div>
              <span className="progress-mini-text">{achievement.progressPercent}%</span>
            </div>
          </div>

          <div className="list-footer">
            <div className="xp-reward">
              <Icon name="star" size={15} />
              <span>{formatNumber(achievement.xpReward)} XP</span>
            </div>
            <ClaimButton
              achievement={achievement}
              isGuest={isGuest}
              claiming={claiming}
              onClaim={onClaim}
            />
          </div>
        </div>
      )}
    </Card>
  );
};

const AchievementDetailModal = ({ achievement, isGuest, claiming, onClaim, onClose }) => {
  const { t, language } = useLanguage();
  const rarity = ACHIEVEMENT_RARITIES[achievement.rarity];
  const isClaimed = achievement.status === 'claimed';
  const isReady = achievement.status === 'ready';

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        data-rarity={achievement.rarity}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="achievement-title"
      >
        <button className="modal-close" onClick={onClose} aria-label={t('ach.modal.close')}><Icon name="close" size={18} /></button>

        <div className="modal-header">
          <div className="modal-icon" aria-hidden="true">
            <Icon name={achievementIcon(achievement.id)} size={30} />
          </div>
          <h2 id="achievement-title">{achievement.name}</h2>
          <div className="modal-rarity">
            {rarity.label}
          </div>
        </div>

        <div className="modal-body">
          <p className="modal-description">{achievement.description}</p>

          <div className="modal-stats">
            <div className="modal-stat">
              <span className="stat-label">{t('ach.modal.xpReward')}</span>
              <span className="stat-value modal-xp"><Icon name="star" size={15} /> {formatNumber(achievement.xpReward)}</span>
            </div>
            <div className="modal-stat">
              <span className="stat-label">{t('ach.modal.category')}</span>
              <span className="stat-value">{CATEGORY_LABELS[achievement.category] ? t(CATEGORY_LABELS[achievement.category]) : achievement.category.charAt(0).toUpperCase() + achievement.category.slice(1)}</span>
            </div>
            <div className="modal-stat">
              <span className="stat-label">{t('ach.modal.rarity')}</span>
              <span className="stat-value rarity-value">{rarity.label}</span>
            </div>
            <div className="modal-stat">
              <span className="stat-label">{t('ach.modal.status')}</span>
              <span className="stat-value">
                <StatusBadge status={achievement.status} />
              </span>
            </div>
          </div>

          <div className="modal-progress">
            <div className="progress-label">
              <span>{t('ach.modal.progress')}</span>
              <span>{achievement.progressPercent}%</span>
            </div>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${achievement.progressPercent}%` }}
              ></div>
            </div>
            <p className="progress-hint">
              {isClaimed
                ? t('ach.modal.hintClaimed')
                : isReady
                  ? t('ach.modal.hintReady')
                  : t('ach.modal.hintLocked')}
            </p>
          </div>

          {isClaimed && (
            <div className="modal-unlocked">
              <div className="unlocked-celebration" aria-hidden="true"><Icon name="sparkle" size={26} /></div>
              <h3>{t('ach.modal.unlockedTitle')}</h3>
              <p>
                {t('ach.modal.unlockedDesc', { xp: formatNumber(achievement.xpReward) })}
                {achievement.claimedAt ? ` ${t('ach.modal.claimedAt', { date: new Date(achievement.claimedAt).toLocaleDateString(language === 'en' ? 'en-US' : 'id-ID') })}` : ''}
              </p>
            </div>
          )}

          <div className="modal-claim-action">
            <ClaimButton
              achievement={achievement}
              isGuest={isGuest}
              claiming={claiming}
              onClaim={onClaim}
              fullWidth
            />
            {!isGuest && !isClaimed && !isReady && (
              <p className="claim-hint">{t('ach.modal.claimHintLocked')}</p>
            )}
            {isGuest && isReady && (
              <p className="claim-hint">{t('ach.modal.claimHintGuest')}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AchievementsGallery;
