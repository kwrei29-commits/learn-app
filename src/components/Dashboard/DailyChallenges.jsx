import { useState, useEffect, useMemo, useRef } from 'react';
import { Card } from '../UI/Card';
import { Button } from '../UI/Button';
import { useUserProgress } from '../../hooks/useUserProgress';
import { useLanguage } from '../../context/LanguageContext';
import { DAILY_CHALLENGES, XP_REWARDS } from '../../data/gamification';
import { localizedDailyChallenge } from '../../data/contentI18n';
import { formatNumber } from '../../hooks/useUserProgress';
import { Icon, challengeIcon } from '../UI/Icon';
import './DailyChallenges.css';

// Whole-number percentage clamped to 0..100, reused for both the displayed
// label and the progress bar width so they always agree.
const toPercent = (current, target) => {
  const c = Number(current);
  const t = Number(target);
  if (!Number.isFinite(c) || !Number.isFinite(t) || t <= 0) return 0;
  return Math.max(0, Math.min(100, Math.round((c / t) * 100)));
};

export const DailyChallenges = ({ onClose }) => {
  const { t, language } = useLanguage();
  const { 
    progress, 
    loading, 
    completeDailyChallenge, 
    checkDailyLogin 
  } = useUserProgress();

  const [dailyData, setDailyData] = useState(null);
  const [showCompleteAnimation, setShowCompleteAnimation] = useState(null);
  const loginCheckedRef = useRef(false);
  const completeTimerRef = useRef(null);

  useEffect(() => () => {
    if (completeTimerRef.current) clearTimeout(completeTimerRef.current);
  }, []);

  // Run the daily login reward check once per mount; calling it again whenever
  // progress changes would return bonus 0 and overwrite the banner.
  useEffect(() => {
    if (loading || !progress || loginCheckedRef.current) return;
    const loginResult = checkDailyLogin();
    if (!loginResult) return;
    loginCheckedRef.current = true;
    setDailyData({
      streak: loginResult.streak,
      bonus: loginResult.bonus,
      date: new Date().toDateString()
    });
  }, [loading, progress, checkDailyLogin]);

  // Calculate challenge progress
  const challengeProgress = useMemo(() => {
    if (!progress) return DAILY_CHALLENGES.map(c => ({ ...c, current: 0, completed: false }));

    return DAILY_CHALLENGES.map(challenge => {
      let current = 0;
      const completed = progress.dailyChallengesCompleted?.includes(challenge.id) || false;

      switch (challenge.type) {
        case 'modules':
          current = Array.isArray(progress.dailyModulesCompletedIds) ? progress.dailyModulesCompletedIds.length : 0;
          break;
        case 'daily_xp':
          current = progress.dailyXPEarned || 0;
          break;
        case 'quiz':
          current = progress.dailyQuizzesCompleted || 0;
          break;
        case 'practice':
          current = progress.modules?.multiplication?.practice?.completed || 0;
          break;
        case 'accuracy':
          if (progress.totalQuestions >= 20) {
            current = Math.round((progress.correctAnswers / progress.totalQuestions) * 100);
          }
          break;
        case 'streak':
          current = progress.currentStreak;
          break;
        case 'game':
          current = progress.modules?.multiplication?.game?.levelsCompleted?.length || 0;
          break;
        case 'vocab':
          current = progress.modules?.vocabulary?.wordsLearned || 0;
          break;
        case 'table':
          current = progress.modules?.multiplication?.table?.quizzesCompleted || 0;
          break;
      }

      return localizedDailyChallenge({ ...challenge, current: Math.min(current, challenge.target), completed }, language);
    });
  }, [progress, language]);

  const handleCompleteChallenge = (challengeId) => {
    const prog = challengeProgress.find(c => c.id === challengeId);
    if (!prog || prog.completed || prog.current < prog.target) return;

    // completeDailyChallenge stores the completion and grants the challenge XP.
    completeDailyChallenge(challengeId);
    setShowCompleteAnimation(challengeId);

    if (completeTimerRef.current) clearTimeout(completeTimerRef.current);
    completeTimerRef.current = setTimeout(() => {
      completeTimerRef.current = null;
      setShowCompleteAnimation(null);
    }, 2000);
  };

  const allCompleted = challengeProgress.every(c => c.completed);
  const completedCount = challengeProgress.filter(c => c.completed).length;
  const overallPercent = toPercent(completedCount, challengeProgress.length);
  const totalXPEarned = challengeProgress.filter(c => c.completed).reduce((sum, c) => sum + c.xp, 0);

  if (loading) {
    return (
      <div className="daily-challenges-loading">
        <div className="loading-spinner"></div>
        <p>{t('daily.loading')}</p>
      </div>
    );
  }

  if (!progress) {
    return (
      <div className="daily-challenges-loading">
        <p>{t('daily.loadingData')}</p>
      </div>
    );
  }

  return (
    <div className="daily-challenges">
      {/* Header */}
      <div className="daily-header">
        <div className="daily-title-section">
          <span className="daily-icon" aria-hidden="true"><Icon name="calendar" size={28} /></span>
          <div>
            <h2>{t('daily.title')}</h2>
            <p className="daily-subtitle">{t('daily.subtitle')}</p>
          </div>
        </div>
        
        <div className="daily-stats">
          <div className="daily-streak">
            <Icon name="flame" size={20} className="streak-fire" />
            <span className="streak-value">{dailyData?.streak || 0}</span>
            <span className="streak-label">{t('daily.streakLabel')}</span>
          </div>
          <div className="daily-progress-ring">
            <svg width="60" height="60" viewBox="0 0 60 60">
              <circle 
                className="progress-ring-bg" 
                cx="30" cy="30" r="26" 
                fill="none" stroke="var(--border-light)" strokeWidth="6"
              />
              <circle 
                className="progress-ring-fill" 
                cx="30" cy="30" r="26" 
                fill="none" stroke="var(--color-primary)" strokeWidth="6"
                strokeDasharray="163.36"
                strokeDashoffset={163.36 * (1 - overallPercent / 100)}
                strokeLinecap="round"
                transform="rotate(-90 30 30)"
                style={{ transition: 'stroke-dashoffset 0.5s ease' }}
              />
            </svg>
            <span className="progress-percent">{overallPercent}%</span>
          </div>
        </div>
      </div>

      {/* Daily Login Bonus */}
      {dailyData?.bonus > 0 && (
        <div className="daily-login-bonus">
          <span className="bonus-icon" aria-hidden="true"><Icon name="gift" size={22} /></span>
          <div className="bonus-content">
            <strong>{t('daily.loginBonus')}</strong>
            <span>{t('daily.loginBonusLine', { streak: dailyData.streak, xp: formatNumber(dailyData.bonus + XP_REWARDS.daily_login) })}</span>
          </div>
          <div className="bonus-xp">+{formatNumber(dailyData.bonus + XP_REWARDS.daily_login)} XP</div>
        </div>
      )}

      {/* Challenges List */}
      <div className="challenges-list">
        {challengeProgress.map((challenge, idx) => (
          <ChallengeCard
            key={challenge.id}
            challenge={challenge}
            index={idx}
            onComplete={() => handleCompleteChallenge(challenge.id)}
            isCompleting={showCompleteAnimation === challenge.id}
          />
        ))}
      </div>

      {/* All Complete Celebration */}
      {allCompleted && challengeProgress.length > 0 && (
        <div className="all-complete">
          <span className="celebration-icon" aria-hidden="true"><Icon name="trophy" size={40} /></span>
          <h3>{t('daily.allDoneTitle')}</h3>
          <p>{t('daily.allDoneDesc')}</p>
          <div className="total-reward">
            {t('daily.totalReward')} <strong>+{formatNumber(totalXPEarned + (dailyData?.bonus || 0) + XP_REWARDS.daily_login)} XP</strong>
          </div>
        </div>
      )}

      {onClose && (
        <Button variant="secondary" fullWidth className="close-btn" onClick={onClose}>
          {t('daily.close')}
        </Button>
      )}
    </div>
  );
};

const ChallengeCard = ({ challenge, index, onComplete, isCompleting }) => {
  const { t } = useLanguage();
  const isComplete = challenge.completed;
  const percentage = isComplete ? 100 : toPercent(challenge.current, challenge.target);
  const canComplete = !isComplete && challenge.current >= challenge.target;

  const getTypeLabel = (type) => {
    const key = `daily.type.${type}`;
    const label = t(key);
    return label === key ? t('daily.type.default') : label;
  };

  return (
    <Card 
      className={`challenge-card ${isComplete ? 'completed' : ''} ${canComplete ? 'ready' : ''} ${isCompleting ? 'completing' : ''}`}
      style={{ animationDelay: `${index * 80}ms` }}
      gradient={isComplete}
      glass={isComplete}
    >
      <div className="challenge-header">
        <span className="challenge-icon" aria-hidden="true">
          <Icon name={challengeIcon(challenge.type)} size={22} />
        </span>
        <div className="challenge-info">
          <h3>{challenge.name}</h3>
          <p>{challenge.description}</p>
        </div>
        <div className="challenge-type">{getTypeLabel(challenge.type)}</div>
      </div>

      <div className="challenge-progress">
        <div className="progress-bar-container">
          <div className="progress-bar">
            <div 
              className="progress-fill"
              style={{ width: `${percentage}%` }}
            ></div>
          </div>
        </div>
        <div className="progress-text">
          <span className="progress-count">{challenge.current} / {challenge.target}</span>
          <span className="progress-percent">{percentage}%</span>
        </div>
      </div>

      <div className="challenge-footer">
        <div className="challenge-xp">
          <Icon name="star" size={15} className="xp-icon" />
          <span>+{formatNumber(challenge.xp)} XP</span>
        </div>
        
        {isComplete ? (
          <Button variant="success" size="sm" disabled className="complete-btn">
            <Icon name="check" size={14} strokeWidth={2.6} /> {t('daily.done')}
          </Button>
        ) : canComplete ? (
          <Button variant="primary" size="sm" onClick={onComplete} className="claim-btn">
            {t('daily.claim')}
          </Button>
        ) : (
          <Button variant="ghost" size="sm" disabled className="in-progress-btn">
            {percentage > 0 ? t('daily.inProgress') : t('daily.start')}
          </Button>
        )}
      </div>

      {isCompleting && (
        <div className="completion-animation" aria-hidden="true">
          <Icon name="trophy" size={30} className="confetti" />
          <Icon name="star" size={30} className="confetti" />
          <Icon name="flame" size={30} className="confetti" />
          <Icon name="sparkle" size={30} className="confetti" />
        </div>
      )}
    </Card>
  );
};

export default DailyChallenges;