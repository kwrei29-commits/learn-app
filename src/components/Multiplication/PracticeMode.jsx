import { useState, useEffect } from 'react';
import { Card } from '../../components/UI/Card';
import { Button } from '../../components/UI/Button';
import { Modal } from '../../components/UI/Modal';
import { Icon } from '../../components/UI/Icon';
import './PracticeMode.css';

export const PracticeMode = ({ 
  question, 
  options, 
  score, 
  totalQuestions, 
  correctStreak, 
  bestStreak,
  feedback,
  accuracy,
  answerQuestion,
  newQuestion,
  reset 
}) => {
  const [showHint, setShowHint] = useState(false);
  const [answered, setAnswered] = useState(false);

  useEffect(() => {
    setAnswered(false);
    setShowHint(false);
  }, [question]);

  const handleAnswer = (selectedAnswer) => {
    if (answered) return;
    setAnswered(true);
    answerQuestion(selectedAnswer);
  };

  const getOptionClass = (option) => {
    if (!feedback) return 'option-btn';
    if (option === question.answer) return 'option-btn correct';
    if (option === feedback.selectedAnswer && !feedback.isCorrect) return 'option-btn wrong';
    return 'option-btn';
  };

  return (
    <div className="practice-mode">
      <Card variant="elevated" padding="lg" className="question-card">
        <div className="question-header">
          <div className="streak-display">
            <span className="streak-label">Streak: </span>
            <span className={`streak-value ${correctStreak > 0 ? 'active' : ''}`}>
              <Icon name="flame" size={16} /> {correctStreak}
            </span>
            {correctStreak >= 5 && <span className="streak-fire" aria-hidden="true"><Icon name="flame" size={18} /></span>}
            {correctStreak >= 10 && <span className="streak-rocket" aria-hidden="true"><Icon name="rocket" size={18} /></span>}
          </div>
          <div className="accuracy-display">
            Akurasi: <strong>{accuracy}%</strong>
          </div>
        </div>

        <div className="question-display">
          <span className="question-text">{question?.question || 'Memuat...'}</span>
        </div>

        <div className="options-grid">
          {options.map((option, idx) => (
            <button
              key={idx}
              className={getOptionClass(option)}
              onClick={() => handleAnswer(option)}
              disabled={answered}
            >
              <span className="option-number">{idx + 1}</span>
              <span className="option-value">{option}</span>
            </button>
          ))}
        </div>

        {feedback && (
          <div className={`feedback ${feedback.isCorrect ? 'correct' : 'wrong'}`}>
            {feedback.isCorrect ? (
              <>
                <span className="feedback-icon" aria-hidden="true"><Icon name="checkCircle" size={20} /></span>
                <span className="feedback-text">Benar! +1 poin</span>
                {feedback.selectedAnswer === question.answer && (Date.now() - feedback.time) < 3000 && (
                  <span className="feedback-bonus"><Icon name="bolt" size={14} /> Cepat! +5 bonus</span>
                )}
              </>
            ) : (
              <>
                <span className="feedback-icon" aria-hidden="true"><Icon name="close" size={20} /></span>
                <span className="feedback-text">Salah! Jawaban: {feedback.correctAnswer}</span>
              </>
            )}
          </div>
        )}

        <div className="action-buttons">
          {answered && feedback?.isCorrect && (
            <Button variant="success" size="lg" onClick={newQuestion} fullWidth>
              Soal Selanjutnya <Icon name="arrowRight" size={16} />
            </Button>
          )}
          {answered && !feedback?.isCorrect && (
            <Button variant="primary" size="lg" onClick={newQuestion} fullWidth>
              Coba Lagi <Icon name="arrowRight" size={16} />
            </Button>
          )}
          {!answered && (
            <Button variant="ghost" size="lg" onClick={() => setShowHint(true)} fullWidth>
              <Icon name="bulb" size={16} /> Lihat Petunjuk
            </Button>
          )}
        </div>
      </Card>

      <Card variant="default" padding="md" className="progress-card">
        <div className="progress-header">
          <h3>Kemajuan Hari Ini</h3>
          <Button variant="ghost" size="sm" onClick={reset}>Reset</Button>
        </div>
        <div className="progress-stats">
          <div className="stat">
            <span className="stat-value">{score}</span>
            <span className="stat-label">Benar</span>
          </div>
          <div className="stat">
            <span className="stat-value">{totalQuestions - score}</span>
            <span className="stat-label">Salah</span>
          </div>
          <div className="stat">
            <span className="stat-value">{totalQuestions}</span>
            <span className="stat-label">Total</span>
          </div>
          <div className="stat">
            <span className="stat-value">{bestStreak}</span>
            <span className="stat-label">Best Streak</span>
          </div>
        </div>
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${accuracy}%` }}
          ></div>
        </div>
      </Card>

      <Modal 
        isOpen={showHint} 
        onClose={() => setShowHint(false)}
        title="Petunjuk Perkalian"
        size="md"
      >
        <div className="hints-content">
          <div className="hint-item">
            <span className="hint-pattern">× 10</span>
            <span className="hint-tip">Tambahkan 0 di belakang (7 × 10 = 70)</span>
          </div>
          <div className="hint-item">
            <span className="hint-pattern">× 5</span>
            <span className="hint-tip">× 10 lalu bagi 2 (6 × 5 = 30)</span>
          </div>
          <div className="hint-item">
            <span className="hint-pattern">× 9</span>
            <span className="hint-tip">× 10 kurangi angka (9 × 7 = 63)</span>
          </div>
          <div className="hint-item">
            <span className="hint-pattern">× 11</span>
            <span className="hint-tip">Ulangi angka 2x untuk 1-9 (11 × 3 = 33)</span>
          </div>
          <div className="hint-item">
            <span className="hint-pattern">× 12</span>
            <span className="hint-tip">× 10 + × 2 (12 × 4 = 48)</span>
          </div>
          <div className="hint-item">
            <span className="hint-pattern">× 15</span>
            <span className="hint-tip">× 10 + × 5 (15 × 4 = 60)</span>
          </div>
          <div className="hint-item">
            <span className="hint-pattern">Kuadrat</span>
            <span className="hint-tip">12²=144, 15²=225, 20²=400, 25²=625</span>
          </div>
        </div>
      </Modal>
    </div>
  );
};