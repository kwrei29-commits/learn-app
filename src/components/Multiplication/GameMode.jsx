import { useState, useEffect } from 'react';
import { Card } from '../../components/UI/Card';
import { Button } from '../../components/UI/Button';
import { Modal } from '../../components/UI/Modal';
import { GAME_LEVELS, ACHIEVEMENTS } from '../../data/multiplication';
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
  startGame 
}) => {
  const [showLevelComplete, setShowLevelComplete] = useState(false);
  const [showGameOver, setShowGameOver] = useState(false);
  const [earnedAchievements, setEarnedAchievements] = useState([]);
  const [timeLeft, setTimeLeft] = useState(level?.timePerQuestion || 10);

  useEffect(() => {
    if (currentQuestion && !isGameOver && !isLevelComplete) {
      setTimeLeft(level.timePerQuestion);
    }
  }, [currentQuestionIndex, level]);

  useEffect(() => {
    if (timeLeft > 0 && currentQuestion && !isGameOver && !isLevelComplete) {
      const timer = setTimeout(() => setTimeLeft(t - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && currentQuestion && !isGameOver) {
      answerQuestion(-1);
    }
  }, [timeLeft, currentQuestion, isGameOver, isLevelComplete, level, answerQuestion]);

  useEffect(() => {
    if (isLevelComplete && !showLevelComplete) {
      setTimeout(() => {
        checkAchievements();
        setShowLevelComplete(true);
      }, 500);
    }
  }, [isLevelComplete]);

  useEffect(() => {
    if (isGameOver && !showGameOver) {
      setTimeout(() => setShowGameOver(true), 500);
    }
  }, [isGameOver]);

  const checkAchievements = () => {
    const newAchievements = [];
    
    if (lives === (level.lives || 3) && score === totalQuestions * 10) {
      const achievement = ACHIEVEMENTS.find(a => a.id === 'perfect_game');
      if (achievement) newAchievements.push(achievement);
    }
    
    if (level.level === 6 && isLevelComplete) {
      const achievement = ACHIEVEMENTS.find(a => a.id === 'master_50');
      if (achievement) newAchievements.push(achievement);
    }
    
    setEarnedAchievements(newAchievements);
  };

  const handleAnswer = (selectedAnswer) => {
    if (feedback) return;
    answerQuestion(selectedAnswer);
  };

  return (
    <div className="game-mode">
      <div className="game-header">
        <div className="level-info">
          <span className="level-badge">Level {level.level}: {level.name}</span>
          <span className="level-range">Angka 1-{level.range}</span>
        </div>
        <div className="game-stats">
          <div className="stat">
            <span className="stat-icon">❤️</span>
            <span className="stat-value">{'❤️'.repeat(lives)}</span>
          </div>
          <div className="stat">
            <span className="stat-icon">⭐</span>
            <span className="stat-value">{score}</span>
          </div>
          <div className="stat">
            <span className="stat-icon">⏱️</span>
            <span className="stat-value">{timeLeft}s</span>
          </div>
        </div>
      </div>

      <div className="progress-ring-container">
        <svg className="progress-ring" viewBox="0 0 100 100">
          <circle 
            className="progress-ring-bg" 
            cx="50" cy="50" r="45" 
            fill="none" stroke="#e2e8f0" strokeWidth="8"
          />
          <circle 
            className="progress-ring-fill" 
            cx="50" cy="50" r="45" 
            fill="none" stroke="#3b82f6" strokeWidth="8"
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
            <span className="question-number">Soal {currentQuestionIndex + 1}</span>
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
                  <span className="feedback-emoji">✅</span>
                  <span>Benar! +{10 + (feedback.isFast ? 5 : 0)} poin</span>
                  {feedback.isFast && <span className="fast-bonus">⚡ Cepat! +5 bonus</span>}
                </>
              ) : (
                <>
                  <span className="feedback-emoji">❌</span>
                  <span>Salah! {currentQuestion.a} × {currentQuestion.b} = {feedback.correctAnswer}</span>
                </>
              )}
            </div>
          )}
        </Card>
      )}

      <Modal isOpen={showLevelComplete} onClose={() => {}} title="" size="lg" closeOnOverlay={false} showCloseButton={false}>
        <div className="modal-content level-complete-modal">
          <div className="celebration">🎉</div>
          <h2>Level {level.level} Selesai!</h2>
          <p className="level-name">{level.name}</p>
          
          <div className="results-summary">
            <div className="result-item">
              <span className="result-value">{score}</span>
              <span className="result-label">Total Skor</span>
            </div>
            <div className="result-item">
              <span className="result-value">{lives}</span>
              <span className="result-label">Nyawa Tersisa</span>
            </div>
            <div className="result-item">
              <span className="result-value">{elapsedTime}s</span>
              <span className="result-label">Waktu</span>
            </div>
            <div className="result-item">
              <span className="result-value">100%</span>
              <span className="result-label">Akurasi</span>
            </div>
          </div>

          {earnedAchievements.length > 0 && (
            <div className="achievements-earned">
              <h4>🏆 Achievement Terbuka!</h4>
              <div className="achievements-list">
                {earnedAchievements.map((ach) => (
                  <div key={ach.id} className="achievement-item">
                    <span className="achievement-icon">{ach.icon}</span>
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
                Level Selanjutnya →
              </Button>
            ) : (
              <Button variant="success" size="lg" onClick={() => { setShowLevelComplete(false); resetGame(); }} fullWidth>
                🎊 Kembali ke Menu
              </Button>
            )}
            <Button variant="ghost" size="md" onClick={() => { setShowLevelComplete(false); resetGame(); }} fullWidth>
              Ulangi Level
            </Button>
          </div>
        </div>
      </Modal>

      <Modal isOpen={showGameOver} onClose={() => {}} title="" size="md" closeOnOverlay={false} showCloseButton={false}>
        <div className="modal-content game-over-modal">
          <div className="game-over-icon">💀</div>
          <h2>Game Over!</h2>
          <p>Nyawa habis. Coba lagi ya!</p>
          
          <div className="final-score">
            <span className="final-score-label">Skor Akhir</span>
            <span className="final-score-value">{score}</span>
          </div>
          
          <div className="modal-actions">
            <Button variant="primary" size="lg" onClick={() => { setShowGameOver(false); resetGame(); }} fullWidth>
              Coba Lagi
            </Button>
            <Button variant="ghost" size="md" onClick={() => { setShowGameOver(false); resetGame(); }} fullWidth>
              Kembali ke Menu
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};