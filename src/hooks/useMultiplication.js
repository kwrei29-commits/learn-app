import { useState, useCallback, useEffect, useRef } from 'react';
import { generateQuestion, generateOptions, GAME_LEVELS } from '../data/multiplication';

export const useMultiplicationPractice = (maxNumber = 50) => {
  const [question, setQuestion] = useState(null);
  const [options, setOptions] = useState([]);
  const [score, setScore] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(0);
  const [correctStreak, setCorrectStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [history, setHistory] = useState([]);
  const advanceTimerRef = useRef(null);

  const clearAutoAdvance = useCallback(() => {
    if (advanceTimerRef.current) {
      clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
  }, []);

  const newQuestion = useCallback(() => {
    clearAutoAdvance();
    const q = generateQuestion(maxNumber);
    const opts = generateOptions(q.answer, maxNumber);
    setQuestion(q);
    setOptions(opts);
    setFeedback(null);
  }, [maxNumber, clearAutoAdvance]);

  const answerQuestion = useCallback((selectedAnswer) => {
    if (!question) return;
    
    const isCorrect = selectedAnswer === question.answer;
    const newTotal = totalQuestions + 1;
    const newScore = isCorrect ? score + 1 : score;
    const newStreak = isCorrect ? correctStreak + 1 : 0;
    const newBestStreak = Math.max(bestStreak, newStreak);

    setTotalQuestions(newTotal);
    setScore(newScore);
    setCorrectStreak(newStreak);
    setBestStreak(newBestStreak);

    const feedbackData = {
      isCorrect,
      correctAnswer: question.answer,
      selectedAnswer,
      time: Date.now(),
      submitted: false
    };
    setFeedback(feedbackData);

    setHistory(prev => [...prev, {
      question: question.question,
      userAnswer: selectedAnswer,
      correctAnswer: question.answer,
      isCorrect,
      timestamp: Date.now()
    }]);

    if (isCorrect) {
      clearAutoAdvance();
      advanceTimerRef.current = setTimeout(() => {
        advanceTimerRef.current = null;
        newQuestion();
      }, 1000);
    }

    return isCorrect;
  }, [question, score, totalQuestions, correctStreak, bestStreak, newQuestion, clearAutoAdvance]);

  const reset = useCallback(() => {
    setScore(0);
    setTotalQuestions(0);
    setCorrectStreak(0);
    setBestStreak(0);
    setFeedback(null);
    setHistory([]);
    newQuestion();
  }, [newQuestion]);

  useEffect(() => {
    newQuestion();
  }, [newQuestion]);

  useEffect(() => () => clearAutoAdvance(), [clearAutoAdvance]);

  return {
    question,
    options,
    score,
    totalQuestions,
    correctStreak,
    bestStreak,
    feedback,
    history,
    accuracy: totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0,
    answerQuestion,
    newQuestion,
    reset
  };
};

export const useMultiplicationGame = (initialLevelIndex = 0) => {
  const [levelIndex, setLevelIndex] = useState(initialLevelIndex);
  const level = GAME_LEVELS[levelIndex] || GAME_LEVELS[0];
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [questions, setQuestions] = useState([]);
  const [lives, setLives] = useState(level?.lives || 3);
  const [score, setScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isLevelComplete, setIsLevelComplete] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [startTime, setStartTime] = useState(null);
  const [questionStartTime, setQuestionStartTime] = useState(null);
  const [scoreSubmitted, setScoreSubmitted] = useState(false);
  const advanceTimerRef = useRef(null);

  const clearAdvanceTimer = useCallback(() => {
    if (advanceTimerRef.current) {
      clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
  }, []);

  const generateLevelQuestions = useCallback((levelData) => {
    const qs = [];
    for (let i = 0; i < levelData.questions; i++) {
      const a = Math.floor(Math.random() * levelData.range) + 1;
      const b = Math.floor(Math.random() * levelData.range) + 1;
      qs.push({
        id: i,
        a,
        b,
        answer: a * b,
        question: `${a} × ${b} = ?`,
        options: generateOptions(a * b, levelData.range)
      });
    }
    return qs;
  }, []);

  const startGame = useCallback((levelIdx = levelIndex) => {
    clearAdvanceTimer();
    const safeIdx = Math.max(0, Math.min(GAME_LEVELS.length - 1, levelIdx));
    const levelData = GAME_LEVELS[safeIdx];
    const qs = generateLevelQuestions(levelData);
    setLevelIndex(safeIdx);
    setQuestions(qs);
    setCurrentQuestionIndex(0);
    setLives(levelData.lives);
    setScore(0);
    setIsGameOver(false);
    setIsLevelComplete(false);
    setFeedback(null);
    setScoreSubmitted(false);
    setStartTime(Date.now());
    setQuestionStartTime(Date.now());
  }, [generateLevelQuestions, levelIndex, clearAdvanceTimer]);

  const answerQuestion = useCallback((selectedAnswer) => {
    if (isGameOver || isLevelComplete) return;
    
    const currentQ = questions[currentQuestionIndex];
    if (!currentQ) return;

    const isCorrect = selectedAnswer === currentQ.answer;
    const timeTaken = (Date.now() - questionStartTime) / 1000;
    const isFast = timeTaken < 3;

    let newLives = lives;
    let newScore = score;

    if (isCorrect) {
      newScore += 10 + (isFast ? 5 : 0);
      setFeedback({ isCorrect: true, timeTaken, isFast, correctAnswer: currentQ.answer });
    } else {
      newLives -= 1;
      setFeedback({ isCorrect: false, timeTaken, correctAnswer: currentQ.answer, selectedAnswer });
    }

    setLives(newLives);
    setScore(newScore);

    // Out of lives: game over, don't advance to the next question
    if (newLives <= 0) {
      clearAdvanceTimer();
      advanceTimerRef.current = setTimeout(() => {
        advanceTimerRef.current = null;
        setIsGameOver(true);
      }, 1300);
      return isCorrect;
    }

    const nextIndex = currentQuestionIndex + 1;
    clearAdvanceTimer();
    if (nextIndex >= questions.length) {
      advanceTimerRef.current = setTimeout(() => {
        advanceTimerRef.current = null;
        setIsLevelComplete(true);
      }, 1500);
    } else {
      advanceTimerRef.current = setTimeout(() => {
        advanceTimerRef.current = null;
        setCurrentQuestionIndex(nextIndex);
        setQuestionStartTime(Date.now());
        setFeedback(null);
      }, 1500);
    }

    return isCorrect;
  }, [questions, currentQuestionIndex, lives, score, isGameOver, isLevelComplete, questionStartTime, clearAdvanceTimer]);

  const nextLevel = useCallback(() => {
    if (levelIndex + 1 < GAME_LEVELS.length) {
      startGame(levelIndex + 1);
    }
  }, [levelIndex, startGame]);

  const resetGame = useCallback(() => {
    startGame(levelIndex);
  }, [startGame, levelIndex]);

  useEffect(() => () => clearAdvanceTimer(), [clearAdvanceTimer]);

  return {
    level,
    levelIndex,
    currentQuestion: questions[currentQuestionIndex],
    currentQuestionIndex,
    totalQuestions: questions.length,
    lives,
    score,
    isGameOver,
    isLevelComplete,
    feedback,
    progress: questions.length > 0 ? ((currentQuestionIndex + 1) / questions.length) * 100 : 0,
    elapsedTime: startTime ? Math.floor((Date.now() - startTime) / 1000) : 0,
    answerQuestion,
    nextLevel,
    resetGame,
    startGame,
    scoreSubmitted,
    setScoreSubmitted
  };
};

export const useInteractiveTable = (_maxNumber = 50) => {
  const [highlightedCell, setHighlightedCell] = useState(null);
  const [selectedRow, setSelectedRow] = useState(null);
  const [selectedCol, setSelectedCol] = useState(null);
  const [mode, setMode] = useState('free'); // 'free', 'quiz', 'practice'

  const highlightCell = useCallback((row, col) => {
    setHighlightedCell({ row, col, value: row * col });
    setSelectedRow(row);
    setSelectedCol(col);
  }, []);

  const clearHighlight = useCallback(() => {
    setHighlightedCell(null);
    setSelectedRow(null);
    setSelectedCol(null);
  }, []);

  const getCellClass = useCallback((row, col) => {
    const classes = ['table-cell'];
    if (highlightedCell && highlightedCell.row === row && highlightedCell.col === col) {
      classes.push('highlighted');
    }
    if (selectedRow === row || selectedCol === col) {
      classes.push('related');
    }
    if (row === col) {
      classes.push('diagonal');
    }
    return classes.join(' ');
  }, [highlightedCell, selectedRow, selectedCol]);

  return {
    highlightedCell,
    selectedRow,
    selectedCol,
    mode,
    setMode,
    highlightCell,
    clearHighlight,
    getCellClass
  };
};