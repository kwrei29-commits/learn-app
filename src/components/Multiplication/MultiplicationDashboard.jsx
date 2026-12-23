import { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { Card, StatCard } from '../../components/UI/Card';
import { Button } from '../../components/UI/Button';
import { Modal } from '../../components/UI/Modal';
import { useMultiplicationPractice, useMultiplicationGame, useInteractiveTable } from '../../hooks/useMultiplication';
import { PracticeMode } from './PracticeMode';
import { InteractiveTable } from './InteractiveTable';
import { GameMode } from './GameMode';
import { useUserProgress } from '../../hooks/useUserProgress';
import { useAuth } from '../../context/AuthContext';
import { submitScore } from '../../services/leaderboard';
import { useLanguage } from '../../context/LanguageContext';
import { Icon } from '../UI/Icon';
import './MultiplicationDashboard.css';

// The leaderboard is the only consumer of the Firebase SDK; keep it out of the
// initial module bundle until the tab is actually opened.
const Leaderboard = lazy(() => import('./Leaderboard').then((mod) => ({ default: mod.Leaderboard })));

export const MultiplicationDashboard = ({ onBack }) => {
  const { t } = useLanguage();
  const [activeMode, setActiveMode] = useState('practice');
  const [showLevelSelect, setShowLevelSelect] = useState(false);
  
  const { progress: _progress, recordAnswer, recordGameComplete } = useUserProgress();
  const { user } = useAuth();
  
  const practice = useMultiplicationPractice(50);
  const game = useMultiplicationGame(0);
  const table = useInteractiveTable(50);

  // Record practice answers once per feedback object (never mutate hook state).
  const recordedPracticeRef = useRef(null);
  useEffect(() => {
    const feedback = practice.feedback;
    if (!feedback || recordedPracticeRef.current === feedback) return;
    recordedPracticeRef.current = feedback;
    recordAnswer(feedback.isCorrect, 'multiplication', 'practice');
  }, [practice.feedback, recordAnswer]);

  // Record game answers once per feedback object.
  const recordedGameRef = useRef(null);
  useEffect(() => {
    const feedback = game.feedback;
    if (!feedback || recordedGameRef.current === feedback) return;
    recordedGameRef.current = feedback;
    recordAnswer(feedback.isCorrect, 'multiplication', 'game');
  }, [game.feedback, recordAnswer]);

  // Record game completion (only once per session, and only when a level is actually completed)
  const {
    isLevelComplete: gameLevelComplete,
    isGameOver: gameOver,
    score: gameScore,
    lives: gameLives,
    elapsedTime: gameElapsedTime,
    level: gameLevel,
    scoreSubmitted,
    setScoreSubmitted,
  } = game;
  useEffect(() => {
    if (!((gameLevelComplete || gameOver) && !scoreSubmitted)) return;
    if (gameLevelComplete) {
      const perfect = gameLives === (gameLevel?.lives || 3);
      recordGameComplete('multiplication', gameLevel?.level || 1, gameScore, perfect, gameLives, gameElapsedTime);
      // Kirim skor ke leaderboard supaya daftar peringkat berisi data nyata.
      submitScore({
        username: user?.fullName || user?.username || 'Anonim',
        score: gameScore,
        mode: 'game',
        level: gameLevel?.level || 1,
        livesLeft: gameLives,
        time: gameElapsedTime,
      }).catch(() => {});
    }
    setScoreSubmitted(true);
  }, [gameLevelComplete, gameOver, gameScore, gameLives, gameElapsedTime, gameLevel, scoreSubmitted, setScoreSubmitted, recordGameComplete, user]);

  const modes = [
    { id: 'practice', label: t('mul.mode.practice'), icon: 'pencil', desc: t('mul.mode.practiceDesc') },
    { id: 'table', label: t('mul.mode.table'), icon: 'grid', desc: t('mul.mode.tableDesc') },
    { id: 'game', label: t('mul.mode.game'), icon: 'gamepad', desc: t('mul.mode.gameDesc') },
    { id: 'leaderboard', label: t('mul.mode.leaderboard'), icon: 'trophy', desc: t('mul.mode.leaderboardDesc') }
  ];

  return (
    <div className="multiplication-dashboard">
      {/* Header */}
      <div className="module-header">
        {onBack && (
          <Button variant="ghost" size="sm" onClick={onBack} className="back-btn">
            <Icon name="chevronLeft" size={16} /> {t('mul.back')}
          </Button>
        )}
        <div className="header-content">
          <div className="header-icon" aria-hidden="true"><Icon name="x" size={30} /></div>
          <div>
            <h1>{t('mul.title')}</h1>
            <p className="subtitle">{t('mul.subtitle')}</p>
          </div>
        </div>
      </div>

      {/* Mode Selector */}
      <div className="mode-selector" role="tablist">
        {modes.map((mode) => (
          <Card
            key={mode.id}
            variant="default"
            hover
            onClick={() => {
              if (mode.id === 'game') setShowLevelSelect(true);
              else setActiveMode(mode.id);
            }}
            className={`mode-card ${activeMode === mode.id ? 'active' : ''}`}
            role="tab"
            aria-selected={activeMode === mode.id}
          >
            <div className="mode-icon" aria-hidden="true"><Icon name={mode.icon} size={22} /></div>
            <div className="mode-info">
              <h3>{mode.label}</h3>
              <p>{mode.desc}</p>
            </div>
            {activeMode === mode.id && (
              <div className="mode-check" aria-hidden="true"><Icon name="check" size={13} strokeWidth={2.6} /></div>
            )}
          </Card>
        ))}
      </div>

      {/* Stats Bar */}
      {activeMode !== 'leaderboard' && (
        <div className="stats-bar">
          <StatCard label={t('mul.totalQuestions')} value={practice.totalQuestions} icon="clipboard" />
          <StatCard label={t('mul.correct')} value={practice.score} icon="checkCircle" variant="default" color="success" />
          <StatCard label={t('mul.accuracy')} value={`${practice.accuracy}%`} icon="target" color="warning" />
          <StatCard label={t('mul.bestStreak')} value={practice.bestStreak} icon="flame" color="danger" />
        </div>
      )}

      {/* Mode Content */}
      <div className="mode-content" role="tabpanel">
        {activeMode === 'practice' && <PracticeMode {...practice} />}
        {activeMode === 'table' && <InteractiveTable {...table} />}
        {activeMode === 'game' && <GameMode {...game} />}
        {activeMode === 'leaderboard' && (
          <Suspense fallback={<div className="loading">{t('mul.loadingLeaderboard')}</div>}>
            <Leaderboard />
          </Suspense>
        )}
      </div>

      {/* Level Select Modal */}
      <Modal 
        isOpen={showLevelSelect} 
        onClose={() => setShowLevelSelect(false)}
        title={t('mul.levelSelectTitle')}
        size="md"
      >
        <GameLevelSelector 
          currentLevel={game.levelIndex}
          onSelect={(level) => {
            game.startGame(level);
            setActiveMode('game');
            setShowLevelSelect(false);
          }}
          onCancel={() => setShowLevelSelect(false)}
        />
      </Modal>
    </div>
  );
};

const GameLevelSelector = ({ currentLevel, onSelect, onCancel }) => {
  const { t } = useLanguage();
  const levels = [
    { level: 1, name: 'Pemula', range: '1-10', questions: 5, time: '15s', lives: 3, color: '#22c55e' },
    { level: 2, name: 'Mudah', range: '1-12', questions: 7, time: '12s', lives: 3, color: '#84cc16' },
    { level: 3, name: 'Sedang', range: '1-15', questions: 10, time: '10s', lives: 3, color: '#eab308' },
    { level: 4, name: 'Sulit', range: '1-20', questions: 12, time: '8s', lives: 2, color: '#f97316' },
    { level: 5, name: 'Ahli', range: '1-30', questions: 15, time: '6s', lives: 2, color: '#ef4444' },
    { level: 6, name: 'Master', range: '1-50', questions: 20, time: '5s', lives: 1, color: '#a855f7' },
  ];

  return (
    <div className="level-selector">
      <div className="level-grid">
        {levels.map((lvl) => (
          <button
            key={lvl.level}
            className={`level-card ${currentLevel === lvl.level - 1 ? 'current' : ''} ${lvl.level - 1 > currentLevel + 1 ? 'locked' : ''}`}
            onClick={() => onSelect(lvl.level - 1)}
            disabled={lvl.level - 1 > currentLevel + 1}
            style={{ '--level-color': lvl.color }}
          >
            <div className="level-badge">{t('mul.level', { n: lvl.level })}</div>
            <div className="level-name">{lvl.name}</div>
            <div className="level-stats">
              <span><Icon name="grid" size={13} /> {lvl.range}</span>
              <span><Icon name="help" size={13} /> {t('mul.questions', { count: lvl.questions })}</span>
              <span><Icon name="timer" size={13} /> {t('mul.timePerQuestion', { time: lvl.time })}</span>
              <span><Icon name="heart" size={13} /> {t('mul.lives', { count: lvl.lives })}</span>
            </div>
            {lvl.level - 1 > currentLevel + 1 && (
              <div className="level-locked"><Icon name="lock" size={13} /> {t('mul.locked')}</div>
            )}
            {currentLevel === lvl.level - 1 && (
              <div className="level-current"><Icon name="play" size={12} /> {t('mul.playing')}</div>
            )}
          </button>
        ))}
      </div>
      <Button variant="ghost" onClick={onCancel} fullWidth>{t('mul.cancel')}</Button>
    </div>
  );
};

export default MultiplicationDashboard;