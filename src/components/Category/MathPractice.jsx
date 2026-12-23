import { useState, useCallback } from 'react';

const WRONG_BANK_KEY = 'learnhub-wrong-bank';
const loadWrongBank = (moduleId) => {
  try {
    const bank = JSON.parse(localStorage.getItem(WRONG_BANK_KEY) || '{}');
    return Array.isArray(bank[moduleId]?.questions) ? bank[moduleId].questions : [];
  } catch { return []; }
};
const saveWrongBank = (moduleId, questions) => {
  try {
    const bank = JSON.parse(localStorage.getItem(WRONG_BANK_KEY) || '{}');
    if (questions.length) bank[moduleId] = { questions, updatedAt: Date.now() };
    else delete bank[moduleId];
    localStorage.setItem(WRONG_BANK_KEY, JSON.stringify(bank));
  } catch { /* ignore */ }
};
import { useUserProgress } from '../../hooks/useUserProgress';
import { useLanguage } from '../../context/LanguageContext';
import { Icon, moduleIcon } from '../UI/Icon';
import './LessonView.css';

const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));

const makeNumericQuestion = (type, level = 1) => {
  const max = [10, 20, 50, 100][Math.min(level, 3)];
  let a, b, answer, question;

  switch (type) {
    case 'division': {
      b = rand(2, Math.max(2, Math.min(12, max)));
      const q = rand(1, Math.max(1, Math.floor(max / b)));
      a = b * q;
      answer = q;
      question = `${a} ÷ ${b} = ?`;
      break;
    }
    case 'addition': {
      a = rand(1, max);
      b = rand(1, max);
      answer = a + b;
      question = `${a} + ${b} = ?`;
      break;
    }
    case 'subtraction': {
      a = rand(Math.floor(max / 2), max);
      b = rand(1, a);
      answer = a - b;
      question = `${a} − ${b} = ?`;
      break;
    }
    case 'algebra': {
      const x = rand(1, Math.min(20, max));
      const c = rand(1, Math.min(20, max));
      const op = Math.random() > 0.5 ? 'plus' : 'times';
      if (op === 'plus') {
        answer = x;
        question = `x + ${c} = ${x + c}, maka x = ?`;
      } else {
        answer = x;
        question = `${c}x = ${c * x}, maka x = ?`;
      }
      break;
    }
    default:
      a = rand(1, 10); b = rand(1, 10); answer = a + b; question = `${a} + ${b} = ?`;
  }

  return { question, answer, type: 'numeric' };
};

const makeFractionQuestion = (_level = 1) => {
  const den = [4, 5, 6, 8, 10][rand(0, 4)];
  const n1 = rand(1, den - 1);
  const n2 = rand(1, den - 1);
  const op = Math.random() > 0.5 ? 'add' : 'sub';
  let num;
  if (op === 'add') num = n1 + n2;
  else {
    if (n1 <= n2) return makeFractionQuestion(_level);
    num = n1 - n2;
  }
  const g = gcd(num, den);
  const sn = num / g;
  const sd = den / g;
  const answerStr = sd === 1 ? `${sn}` : `${sn}/${sd}`;
  return {
    question: `${n1}/${den} ${op === 'add' ? '+' : '−'} ${n2}/${den} = ?`,
    answer: answerStr,
    type: 'fraction',
    raw: num / den
  };
};

const buildOptions = (question) => {
  const opts = new Set([String(question.answer)]);
  if (question.type === 'numeric') {
    let guard = 0;
    while (opts.size < 4 && guard < 50) {
      guard++;
      const delta = rand(-Math.max(3, Math.round(question.answer * 0.3)), Math.max(3, Math.round(question.answer * 0.3))) || 1;
      const v = question.answer + delta;
      if (v >= 0) opts.add(String(v));
    }
    while (opts.size < 4) opts.add(String(question.answer + opts.size + 1));
  } else {
    // fraction: add wrong variants by perturbing numerator
    const [n, d] = String(question.answer).split('/').map(Number);
    const den = d || 1;
    let guard = 0;
    while (opts.size < 4 && guard < 50) {
      guard++;
      const nn = (n || 1) + rand(-2, 2);
      if (nn > 0) opts.add(den === 1 ? `${nn}` : `${nn}/${den}`);
    }
    while (opts.size < 4) opts.add(`${(n || 1) + opts.size}/${den}`);
  }
  return Array.from(opts).sort(() => Math.random() - 0.5);
};

export const MathPractice = ({ moduleId, meta, categoryId, onBack }) => {
  const { recordLessonComplete } = useUserProgress();
  const { t } = useLanguage();
  const [level, setLevel] = useState(1);
  const [questions, setQuestions] = useState([]);
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [result, setResult] = useState(null);
  const [started, setStarted] = useState(false);
  const [wrongAnswers, setWrongAnswers] = useState([]);
  const [savedWrong, setSavedWrong] = useState(() => loadWrongBank(moduleId));

  const TOTAL = 10;

  const generateSet = useCallback((lvl) => {
    const qs = [];
    for (let i = 0; i < TOTAL; i++) {
      const q = moduleId === 'fractions'
        ? makeFractionQuestion(lvl)
        : makeNumericQuestion(moduleId, lvl);
      q.options = buildOptions(q);
      qs.push(q);
    }
    return qs;
  }, [moduleId]);

  const start = (lvl, presetQuestions = null) => {
    setLevel(lvl);
    setQuestions(presetQuestions || generateSet(lvl));
    setQIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
    setResult(null);
    setWrongAnswers([]);
    setStarted(true);
  };

  const handleSelect = (opt) => {
    if (selected !== null) return;
    setSelected(opt);
    const current = questions[qIndex];
    const correct = opt === String(current.answer);
    if (correct) setScore(s => s + 1);
    else setWrongAnswers((prev) => [...prev, current]);
  };

  const handleNext = () => {
    if (qIndex + 1 < questions.length) {
      setQIndex(qIndex + 1);
      setSelected(null);
    } else {
      const finalScore = score;
      saveWrongBank(moduleId, wrongAnswers);
      setSavedWrong(wrongAnswers);
      const res = recordLessonComplete(categoryId, moduleId, finalScore, questions.length);
      setResult(res);
      setFinished(true);
    }
  };

  if (!started) {
    return (
      <div className="lesson-view">
        <div className="lesson-header">
          <button className="lesson-back" onClick={onBack}><Icon name="chevronLeft" size={16} /> {t('common.back')}</button>
          <div className="lesson-title-row">
            <span className="lesson-icon" aria-hidden="true"><Icon name={moduleIcon(moduleId)} size={24} /></span>
            <div>
              <h1>{meta.name}</h1>
              <p>{meta.desc}</p>
            </div>
          </div>
        </div>
        <div className="level-picker">
          <h2>{t('math.levelTitle')}</h2>
          <div className="level-picker-grid">
            {[1, 2, 3, 4].map(l => (
              <button key={l} className="level-pick-card" onClick={() => start(l)}>
                <span className="lpc-num">{t('math.level', { n: l })}</span>
                <span className="lpc-desc">
                  {[t('math.levelName.beginner'), t('math.levelName.easy'), t('math.levelName.medium'), t('math.levelName.hard')][l - 1]}
                </span>
                <span className="lpc-range">
                  {moduleId === 'fractions' ? t('math.fraction') : t('math.numbersUpTo', { max: [10, 20, 50, 100][l - 1] })}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (finished && result) {
    return (
      <div className="lesson-view">
        <div className="quiz-result">
          <span className={`result-emoji ${result.passed ? 'pass' : 'fail'}`} aria-hidden="true">
            <Icon name={result.passed ? 'trophy' : 'flame'} size={44} />
          </span>
          <h2>{result.passed ? t('math.passed') : t('math.tryAgain')}</h2>
          <p className="result-sub">{t('math.score')} <strong>{score}/{questions.length}</strong> ({result.percentage}%)</p>
          <div className="result-bar">
            <div className="result-bar-fill" style={{ width: `${result.percentage}%` }} />
          </div>
          <div className="result-xp" role="status" aria-live="polite">+{result.xp} XP</div>
          <div className="result-actions">
            {wrongAnswers.length > 0 && (
              <button className="btn-primary" onClick={() => start(level, wrongAnswers)}><Icon name="refresh" size={16} /> {t('lesson.retryWrong', { count: wrongAnswers.length })}</button>
            )}
            {wrongAnswers.length === 0 && savedWrong.length > 0 && (
              <button className="btn-primary" onClick={() => start(level, savedWrong)}><Icon name="refresh" size={16} /> {t('lesson.practiceSaved', { count: savedWrong.length })}</button>
            )}
            <button className={(wrongAnswers.length > 0 || (wrongAnswers.length === 0 && savedWrong.length > 0)) ? 'btn-outline' : 'btn-primary'} onClick={() => start(level)}><Icon name="refresh" size={16} /> {t('math.retry')}</button>
            <button className="btn-outline" onClick={() => setStarted(false)}>{t('math.changeLevel')}</button>
            <button className="btn-outline" onClick={onBack}><Icon name="chevronLeft" size={16} /> {t('common.back')}</button>
          </div>
        </div>
      </div>
    );
  }

  const q = questions[qIndex];

  return (
    <div className="lesson-view">
      <div className="lesson-header">
        <button className="lesson-back" onClick={onBack}><Icon name="chevronLeft" size={16} /> {t('common.back')}</button>
        <div className="lesson-title-row">
          <span className="lesson-icon" aria-hidden="true"><Icon name={moduleIcon(moduleId)} size={24} /></span>
          <div>
            <h1>{meta.name}</h1>
            <p>{t('math.levelScore', { level, score })}</p>
          </div>
        </div>
      </div>
      <div className="quiz-box">
        <div className="quiz-progress-row">
          <span>{t('lesson.questionOf', { n: qIndex + 1, total: TOTAL })}</span>
          <div className="quiz-progress-bar">
            <div className="quiz-progress-fill" style={{ width: `${(qIndex / TOTAL) * 100}%` }} />
          </div>
        </div>
        <h2 className="quiz-question math-question">{q.question}</h2>
        <div className="quiz-options">
          {q.options.map((opt, idx) => {
            let cls = 'quiz-option';
            if (selected !== null) {
              if (opt === String(q.answer)) cls += ' correct';
              else if (opt === selected) cls += ' wrong';
              else cls += ' dim';
            }
            return (
              <button key={idx} className={cls} onClick={() => handleSelect(opt)} disabled={selected !== null}>
                <span className="opt-letter">{String.fromCharCode(65 + idx)}</span>
                <span className="opt-text">{opt}</span>
              </button>
            );
          })}
        </div>
        {selected !== null && (
          <div className={`quiz-feedback ${selected === String(q.answer) ? 'correct' : 'wrong'}`}>
            <strong>
              {selected === String(q.answer)
                ? <><Icon name="checkCircle" size={16} /> {t('lesson.feedback.correct')}</>
                : <><Icon name="close" size={16} /> {t('lesson.feedback.wrong')}</>}
            </strong>
            <span>{t('math.correctAnswer', { answer: q.answer })}</span>
          </div>
        )}
        {selected !== null && (
          <button className="btn-primary quiz-next" onClick={handleNext}>
            {qIndex + 1 < TOTAL ? t('lesson.nextQuestion') : t('lesson.seeResult')} <Icon name="arrowRight" size={16} />
          </button>
        )}
      </div>
    </div>
  );
};

export default MathPractice;
