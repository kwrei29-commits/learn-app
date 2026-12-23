import { useState, useMemo, useEffect, useRef } from 'react';
import { Card } from '../../components/UI/Card';
import { Button } from '../../components/UI/Button';
import { Icon } from '../../components/UI/Icon';
import { useLanguage } from '../../context/LanguageContext';
import './InteractiveTable.css';

export const InteractiveTable = ({ 
  highlightedCell, 
  selectedRow, 
  selectedCol, 
  mode, 
  setMode, 
  highlightCell, 
  clearHighlight, 
  getCellClass 
}) => {
  const { t } = useLanguage();
  const [viewSize, setViewSize] = useState(12);
  const [showFull, setShowFull] = useState(false);
  const [quizQuestion, setQuizQuestion] = useState(null);
  const [quizAnswer, setQuizAnswer] = useState('');
  const [quizFeedback, setQuizFeedback] = useState(null);
  const advanceTimerRef = useRef(null);

  const clearAdvanceTimer = () => {
    if (advanceTimerRef.current) {
      clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
  };

  useEffect(() => () => clearAdvanceTimer(), []);

  const switchMode = (nextMode) => {
    if (nextMode === mode) return;
    clearAdvanceTimer();
    setQuizQuestion(null);
    setQuizAnswer('');
    setQuizFeedback(null);
    setMode(nextMode);
  };

  const maxSize = showFull ? 50 : viewSize;

  const tableData = useMemo(() => {
    const data = [];
    for (let i = 1; i <= maxSize; i++) {
      const row = [];
      for (let j = 1; j <= maxSize; j++) {
        row.push(i * j);
      }
      data.push(row);
    }
    return data;
  }, [maxSize]);

  const handleCellClick = (row, col, value) => {
    if (mode === 'quiz' && quizQuestion) return;
    highlightCell(row, col);
    
    if (mode === 'practice') {
      setQuizQuestion({ row, col, answer: value });
      setQuizAnswer('');
      setQuizFeedback(null);
    }
  };

  const handleQuizSubmit = () => {
    if (!quizQuestion) return;
    const userAnswer = parseInt(quizAnswer);
    const isCorrect = userAnswer === quizQuestion.answer;
    setQuizFeedback({ isCorrect, correctAnswer: quizQuestion.answer });
    if (isCorrect) {
      clearAdvanceTimer();
      advanceTimerRef.current = setTimeout(() => {
        advanceTimerRef.current = null;
        setQuizQuestion(null);
        clearHighlight();
      }, 1500);
    }
  };

  const generateQuizQuestion = () => {
    clearAdvanceTimer();
    const row = Math.floor(Math.random() * maxSize) + 1;
    const col = Math.floor(Math.random() * maxSize) + 1;
    setQuizQuestion({ row, col, answer: row * col });
    setQuizAnswer('');
    setQuizFeedback(null);
    highlightCell(row, col);
  };

  return (
    <div className="interactive-table">
      <div className="table-controls">
        <div className="mode-tabs">
          {[
            { id: 'free', label: t('table.mode.free'), icon: 'compass' },
            { id: 'practice', label: t('table.mode.practice'), icon: 'pencil' },
            { id: 'quiz', label: t('table.mode.quiz'), icon: 'target' }
          ].map((tab) => (
            <button
              key={tab.id}
              className={`mode-tab ${mode === tab.id ? 'active' : ''}`}
              onClick={() => switchMode(tab.id)}
            >
              <Icon name={tab.icon} size={16} />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        <div className="size-controls">
          <label>
            {t('table.size')} 
            <select value={viewSize} onChange={(e) => setViewSize(Number(e.target.value))}>
              <option value={10}>10×10</option>
              <option value={12}>12×12</option>
              <option value={15}>15×15</option>
              <option value={20}>20×20</option>
            </select>
          </label>
          <button
            type="button"
            role="switch"
            aria-checked={showFull}
            className={`checkbox-toggle ${showFull ? 'on' : ''}`}
            onClick={() => setShowFull((v) => !v)}
          >
            <span className="toggle-track" aria-hidden="true">
              <span className="toggle-thumb" />
            </span>
            {t('table.showFull')}
          </button>
        </div>
      </div>

      {mode === 'quiz' && !quizQuestion && (
        <Card variant="default" padding="md" className="quiz-start">
          <p>{t('table.quizReady')}</p>
          <Button variant="primary" onClick={generateQuizQuestion} size="lg">
            {t('table.startQuiz')}
          </Button>
        </Card>
      )}

      {quizQuestion && (
        <Card variant="default" padding="md" className="quiz-active">
          <div className="quiz-question">
            <span className="quiz-text">
              {quizQuestion.row} × {quizQuestion.col} = ?
            </span>
            <input
              type="number"
              value={quizAnswer}
              onChange={(e) => setQuizAnswer(e.target.value)}
              placeholder={t('table.answerPlaceholder')}
              className="quiz-input"
              autoFocus
              onKeyDown={(e) => e.key === 'Enter' && handleQuizSubmit()}
            />
            <Button variant="primary" onClick={handleQuizSubmit} disabled={!quizAnswer}>
              {t('table.answer')}
            </Button>
          </div>
          {quizFeedback && (
            <div className={`quiz-feedback ${quizFeedback.isCorrect ? 'correct' : 'wrong'}`}>
              {quizFeedback.isCorrect ? (
                <><Icon name="checkCircle" size={16} /> {t('table.correct')}</>
              ) : (
                <><Icon name="close" size={16} /> {t('table.wrong', { answer: quizFeedback.correctAnswer })}</>
              )}
            </div>
          )}
        </Card>
      )}

      <div className="table-container">
        <table className="multiplication-table">
          <thead>
            <tr>
              <th className="corner-header">×</th>
              {Array.from({ length: maxSize }, (_, i) => i + 1).map((num) => (
                <th 
                  key={num} 
                  className={selectedCol === num ? 'highlighted-col' : ''}
                  onClick={() => highlightCell(0, num)}
                >
                  {num}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tableData.map((row, rowIdx) => (
              <tr key={rowIdx + 1}>
                <th 
                  className={selectedRow === rowIdx + 1 ? 'highlighted-row' : ''}
                  onClick={() => highlightCell(rowIdx + 1, 0)}
                >
                  {rowIdx + 1}
                </th>
                {row.map((value, colIdx) => (
                  <td
                    key={colIdx}
                    className={getCellClass(rowIdx + 1, colIdx + 1)}
                    onClick={() => handleCellClick(rowIdx + 1, colIdx + 1, value)}
                  >
                    {value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {highlightedCell && (
        <Card variant="default" padding="md" className="cell-info">
          <div className="cell-info-content">
            <div className="cell-equation">
              {highlightedCell.row} × {highlightedCell.col} = <strong>{highlightedCell.value}</strong>
            </div>
            <div className="cell-factors">
              {t('table.factors', { factors: getFactors(highlightedCell.value).join(', ') })}
            </div>
            {highlightedCell.value <= 144 && (
              <div className="cell-multiples">
                {t('table.multiples', { multiples: getMultiples(highlightedCell.value).slice(0, 10).join(', ') })}
              </div>
            )}
          </div>
        </Card>
      )}
    </div>
  );
};

const getFactors = (num) => {
  const factors = [];
  for (let i = 1; i <= Math.sqrt(num); i++) {
    if (num % i === 0) {
      factors.push(i);
      if (i !== num / i) factors.push(num / i);
    }
  }
  return factors.sort((a, b) => a - b);
};

const getMultiples = (num) => {
  const multiples = [];
  for (let i = 1; i <= 20; i++) {
    multiples.push(num * i);
  }
  return multiples;
};