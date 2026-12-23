import { useState, useEffect } from 'react';
import { Card } from '../../components/UI/Card';
import { Button } from '../../components/UI/Button';
import { Modal } from '../../components/UI/Modal';
import { useLanguage } from '../../context/LanguageContext';
import { GAME_LEVELS, ACHIEVEMENTS } from '../../data/multiplication';
import { Icon, achievementIcon } from '../UI/Icon';
import './GameMode.css';

export const GameMode = ({ 
  level, 
  currentQuestion, 
  currentQuestionIndex, 
  totalQuestions, 
  lives, 
  score, 
  isGameOver, 
  isLevelComplete, 
  feedback, 
  progress, 
  elapsedTime, 
  answerQuestion, 
  nextLevel, 
  resetGame, 
  startGame: _startGame 
}) => {
  const { t } = useLanguage();
  const [showLevelComplete, setShowLevelComplete] = useState(false);
  const [showGameOver, setShowGameOver] = useState(false);
  const [earnedAchievements, setEarnedAchievements] = useState([]);
  const [timeLeft, setTimeLeft] = useState(level?.timePerQuestion || 10);

  useEffect(() => {
    if (currentQuestion && !isGameOver && !isLevelComplete) {
      setTimeLeft(level.timePerQuestion);
    }
  }, [currentQuestion, currentQuestionIndex, level, isGameOver, isLevelComplete]);

  useEffect(() => {
    if (feedback) return; // pause countdown while answer feedback is shown
    if (timeLeft > 0 && currentQuestion && !isGameOver && !isLevelComplete) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && currentQuestion && !isGameOver && !isLevelComplete) {
      answerQuestion(-1);
    }
  }, [timeLeft, currentQuestion, isGameOver, isLevelComplete, level, feedback, answerQuestion]);

  useEffect(() => {
    if (!isLevelComplete || showLevelComplete) return undefined;
    const timer = setTimeout(() => {
      const earned = [];
      // Perfect game = tidak kehilangan satu nyawa pun (bonus kecepatan tidak
      // boleh menggagalkan achievement seperti pada pengecekan skor lama).
      if (lives === (level?.lives || 3)) {
        const achievement = ACHIEVEMENTS.find(a => a.id === 'perfect_game');
        if (achievement) earned.push(achievement);
      }
      if (level?.level === 6) {
        const achievement = ACHIEVEMENTS.find(a => a.id === 'master_50');
        if (achievement) earned.push(achievement);
      }
      setEarnedAchievements(earned);
      setShowLevelComplete(true);
    }, 500);
    return () => clearTimeout(timer);
  }, [isLevelComplete, showLevelComplete, lives, level]);

  useEffect(() => {
    if (!isGameOver || showGameOver) return undefined;
    const timer = setTimeout(() => setShowGameOver(true), 500);
    return () => clearTimeout(timer);
  }, [isGameOver, showGameOver]);

  const handleAnswer = (selectedAnswer) => {
    if (feedback) return;
    answerQuestion(selectedAnswer);
  };

  return (
    <div className="game-mode">
      <div className="game-header">
        <div className="level-info">
          <span className="level-badge">{t('game.levelBadge', { level: level.level, name: level.name })}</span>
          <span className="level-range">{t('game.range', { range: level.range })}</span>
        </div>
        <div className="game-stats">
          <div className="stat stat-lives" aria-label={t('game.livesLeftAria', { lives })}>
            <span className="stat-icon" aria-hidden="true"><Icon name="heart" size={17} /></span>
            <span className="stat-value" aria-label={t('game.livesAria', { lives })}>{lives}</span>
          </div>
          <div className="stat stat-score" aria-label={t('game.scoreAria', { score })}>
            <span className="stat-icon" aria-hidden="true"><Icon name="star" size={17} /></span>
            <span className="stat-value">{score}</span>
          </div>
          <div className={`stat stat-time ${timeLeft <= 3 ? 'urgent' : ''}`} aria-label={t('game.timeLeftAria', { seconds: timeLeft })}>
            <span className="stat-icon" aria-hidden="true"><Icon name="timer" size={17} /></span>
            <span className="stat-value">{timeLeft}s</span>
          </div>
        </div>
      </div>

      {/* Timer bar for at-a-glance time */}
      <div className={`game-timer-bar ${timeLeft <= 3 ? 'urgent' : ''}`} aria-hidden="true">
        <div
          className="game-timer-fill"
          style={{ width: `${Math.max(0, Math.min(100, (timeLeft / (level?.timePerQuestion || 10)) * 100))}%` }}
        />
      </div>

      <div className="progress-ring-container">
        <svg className="progress-ring" viewBox="0 0 100 100">
          <circle 
            className="progress-ring-bg" 
            cx="50" cy="50" r="45" 
            fill="none" stroke="var(--bg-tertiary)" strokeWidth="8"
          />
          <circle 
            className="progress-ring-fill" 
            cx="50" cy="50" r="45" 
            fill="none" stroke="var(--color-primary)" strokeWidth="8"
            strokeDasharray="283"
            strokeDashoffset={283 - (283 * progress / 100)}
            style={{ transition: 'stroke-dashoffset 0.3s ease' }}
          />
        </svg>
        <div className="progress-center">
          <span className="progress-percent">{Math.round(progress)}%</span>
          <span className="progress-text">{currentQuestionIndex + 1} / {totalQuestions}</span>
        </div>
      </div>

      {currentQuestion && !isGameOver && !isLevelComplete && (
        <Card variant="elevated" padding="xl" className="question-card">
          <div className="question-display">
            <span className="question-number">{t('game.question', { n: currentQuestionIndex + 1 })}</span>
            <div className="question-math">
              <span className="math-part">{currentQuestion.a}</span>
              <span className="math-operator">×</span>
              <span className="math-part">{currentQuestion.b}</span>
              <span className="math-operator">=</span>
            </div>
          </div>

          <div className="options-grid">
            {currentQuestion.options.map((option, idx) => (
              <button
                key={idx}
                className={`game-option ${feedback?.selectedAnswer === option ? 'selected' : ''} ${feedback?.isCorrect === false && option === currentQuestion.answer ? 'correct-answer' : ''} ${feedback?.isCorrect === false && feedback?.selectedAnswer === option ? 'wrong-answer' : ''}`}
                onClick={() => handleAnswer(option)}
                disabled={!!feedback}
              >
                {option}
              </button>
            ))}
          </div>

          {feedback && (
            <div className={`game-feedback ${feedback.isCorrect ? 'correct' : 'wrong'}`}>
              {feedback.isCorrect ? (
                <>
                  <span className="feedback-emoji" aria-hidden="true"><Icon name="checkCircle" size={18} /></span>
                  <span>{t('game.feedback.correct', { points: 10 + (feedback.isFast ? 5 : 0) })}</span>
                  {feedback.isFast && (
                    <span className="fast-bonus"><Icon name="bolt" size={14} /> {t('game.feedback.fast')}</span>
                  )}
                </>
              ) : (
                <>
                  <span className="feedback-emoji" aria-hidden="true"><Icon name="close" size={18} /></span>
                  <span>{t('game.feedback.wrong', { a: currentQuestion.a, b: currentQuestion.b, answer: feedback.correctAnswer })}</span>
                </>
              )}
            </div>
          )}
        </Card>
      )}

      <Modal isOpen={showLevelComplete} onClose={() => {}} title="" size="lg" closeOnOverlay={false} showCloseButton={false}>
        <div className="modal-content level-complete-modal">
          <div className="celebration" aria-hidden="true"><Icon name="trophy" size={44} /></div>
          <h2>{t('game.levelComplete', { level: level.level })}</h2>
          <p className="level-name">{level.name}</p>
          
          <div className="results-summary">
            <div className="result-item">
              <span className="result-value">{score}</span>
              <span className="result-label">{t('game.totalScore')}</span>
            </div>
            <div className="result-item">
              <span className="result-value">{lives}</span>
              <span className="result-label">{t('game.livesLeft')}</span>
            </div>
            <div className="result-item">
              <span className="result-value">{elapsedTime}s</span>
              <span className="result-label">{t('game.time')}</span>
            </div>
            <div className="result-item">
              <span className="result-value">100%</span>
              <span className="result-label">{t('game.accuracy')}</span>
            </div>
          </div>

          {earnedAchievements.length > 0 && (
            <div className="achievements-earned">
              <h4><Icon name="trophy" size={16} /> {t('game.achievementsEarned')}</h4>
              <div className="achievements-list">
                {earnedAchievements.map((ach) => (
                  <div key={ach.id} className="achievement-item">
                    <span className="achievement-icon" aria-hidden="true">
                      <Icon name={achievementIcon(ach.id)} size={20} />
                    </span>
                    <div>
                      <strong>{ach.name}</strong>
                      <br />
                      <small>{ach.desc}</small>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="modal-actions">
            {level.level < GAME_LEVELS.length ? (
              <Button variant="primary" size="lg" onClick={() => { setShowLevelComplete(false); nextLevel(); }} fullWidth>
                {t('game.nextLevel')} <Icon name="arrowRight" size={16} />
              </Button>
            ) : (
              <Button variant="success" size="lg" onClick={() => { setShowLevelComplete(false); resetGame(); }} fullWidth>
                <Icon name="check" size={16} /> {t('game.backToMenu')}
              </Button>
            )}
            <Button variant="ghost" size="md" onClick={() => { setShowLevelComplete(false); resetGame(); }} fullWidth>
              {t('game.retryLevel')}
            </Button>
          </div>
        </div>
      </Modal>

      <Modal isOpen={showGameOver} onClose={() => {}} title="" size="md" closeOnOverlay={false} showCloseButton={false}>
        <div className="modal-content game-over-modal">
          <div className="game-over-icon" aria-hidden="true"><Icon name="flame" size={38} /></div>
          <h2>{t('game.gameOver')}</h2>
          <p>{t('game.gameOverDesc')}</p>
          
          <div className="final-score">
            <span className="final-score-label">{t('game.finalScore')}</span>
            <span className="final-score-value">{score}</span>
          </div>
          
          <div className="modal-actions">
            <Button variant="primary" size="lg" onClick={() => { setShowGameOver(false); resetGame(); }} fullWidth>
              {t('game.tryAgain')}
            </Button>
            <Button variant="ghost" size="md" onClick={() => { setShowGameOver(false); resetGame(); }} fullWidth>
              {t('game.backToMenu')}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};