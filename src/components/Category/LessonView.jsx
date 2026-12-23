import { useState } from 'react';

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
import { localizedModuleName, localizedModule } from '../../data/contentI18n';
import { CATEGORY_CONTENT, MATH_MODULES } from '../../data/categoryContent';
import { MultiplicationDashboard } from '../Multiplication/MultiplicationDashboard';
import { MathPractice } from './MathPractice';
import { Icon, moduleIcon } from '../UI/Icon';
import './LessonView.css';

export const LessonView = ({ categoryId, moduleId, onBack }) => {
  const { t } = useLanguage();
  const content = CATEGORY_CONTENT[categoryId];
  const isMath = categoryId === 'matematika';
  const moduleMeta = isMath ? MATH_MODULES[moduleId] : content?.modules?.[moduleId];

  if (!moduleMeta) {
    return (
      <div className="lesson-view">
        <div className="lesson-empty">
          <span className="lesson-empty-icon" aria-hidden="true"><Icon name="inbox" size={40} /></span>
          <h2>{t('lesson.notFound')}</h2>
          <button className="back-btn" onClick={onBack}><Icon name="chevronLeft" size={16} /> {t('common.back')}</button>
        </div>
      </div>
    );
  }

  // Special modules reuse existing full-featured views
  if (moduleMeta.special === 'multiplication') {
    return <MultiplicationDashboard onBack={onBack} />;
  }
  if (moduleMeta.generator) {
    return <MathPractice moduleId={moduleId} meta={moduleMeta} categoryId={categoryId} onBack={onBack} />;
  }

  return <MaterialQuizView categoryId={categoryId} moduleId={moduleId} meta={moduleMeta} onBack={onBack} />;
};

const MaterialQuizView = ({ categoryId, moduleId, meta, onBack }) => {
  const { progress, recordLessonComplete } = useUserProgress();
  const { t, language } = useLanguage();
  const localized = localizedModule(categoryId, moduleId, meta, language);
  const moduleName = localizedModuleName(moduleId, localized.name, language);
  const [tab, setTab] = useState('materi');
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [finished, setFinished] = useState(false);
  const [result, setResult] = useState(null);
  const [activeQuiz, setActiveQuiz] = useState(localized.quiz || []);
  const [savedWrong, setSavedWrong] = useState(() => loadWrongBank(moduleId));
  const [focusMode, setFocusMode] = useState(false);

  const quiz = activeQuiz;
  const allQuiz = localized.quiz || [];
  const materials = localized.materials || [];
  const savedBest = progress?.modules?.[moduleId]?.quiz?.bestScore || 0;
  const wrongQuestions = quiz.filter((_, i) => answers[i] && !answers[i].correct);

  const resetQuiz = (nextQuiz = allQuiz) => {
    setActiveQuiz(nextQuiz);
    setQIndex(0);
    setSelected(null);
    setAnswers([]);
    setFinished(false);
    setResult(null);
    setTab('kuis');
  };

  const handleSelect = (idx) => {
    if (selected !== null) return;
    setSelected(idx);
    const isCorrect = idx === quiz[qIndex].answer;
    setAnswers(prev => [...prev, { selected: idx, correct: isCorrect }]);
  };

  const handleNext = () => {
    if (qIndex + 1 < quiz.length) {
      setQIndex(qIndex + 1);
      setSelected(null);
    } else {
      const score = answers.filter(a => a.correct).length;
      const wrong = quiz.filter((_, i) => answers[i] && !answers[i].correct);
      saveWrongBank(moduleId, wrong);
      setSavedWrong(wrong);
      const res = recordLessonComplete(categoryId, moduleId, score, quiz.length);
      setResult(res);
      setFinished(true);
    }
  };

  if (tab === 'kuis') {
    return (
      <div className={`lesson-view ${focusMode ? 'focus-mode' : ''}`}>
        <div className="lesson-header">
          <button className="back-btn" onClick={onBack}><Icon name="chevronLeft" size={16} /> {moduleName}</button>
          <div className="lesson-title-row">
            <span className="lesson-icon" aria-hidden="true"><Icon name={moduleIcon(moduleId)} size={24} /></span>
            <div>
              <h1>{t('lesson.quizTitle', { name: moduleName })}</h1>
              <p>{t('lesson.bestScore', { score: savedBest })}</p>
            </div>
          </div>
          <div className="lesson-tabs">
            <button className="lesson-tab" onClick={() => setTab('materi')}><Icon name="book" size={16} /> {t('lesson.tab.material')}</button>
            <button className="lesson-tab active"><Icon name="pencil" size={16} /> {t('lesson.tab.quiz')}</button>
            <button className={`lesson-tab ${focusMode ? 'active' : ''}`} onClick={() => setFocusMode((v) => !v)}><Icon name="target" size={16} /> {t('lesson.tab.focus')}</button>
          </div>
        </div>

        {finished && result ? (
          <div className="quiz-result">
            <span className={`result-emoji ${result.passed ? 'pass' : 'fail'}`} aria-hidden="true">
              <Icon name={result.passed ? 'trophy' : 'flame'} size={44} />
            </span>
            <h2>{result.passed ? t('lesson.passed') : t('lesson.failed')}</h2>
            <p className="result-sub">
              {t('lesson.yourScore')} <strong>{answers.filter(a => a.correct).length}/{quiz.length}</strong> ({result.percentage}%)
            </p>
            <div className="result-bar">
              <div className="result-bar-fill" style={{ width: `${result.percentage}%` }} />
            </div>
            <div className="result-xp" role="status" aria-live="polite">+{result.xp} XP</div>
            <div className="result-review">
              {quiz.map((q, i) => (
                <div key={i} className={`review-item ${answers[i]?.correct ? 'correct' : 'wrong'}`}>
                  <div className="review-q">{i + 1}. {q.q}</div>
                  <div className="review-a">
                    {answers[i]?.correct ? (
                      <><Icon name="checkCircle" size={14} /> {t('lesson.review.correct')}</>
                    ) : (
                      <><Icon name="close" size={14} /> {t('lesson.review.correctAnswer', { answer: q.options[q.answer] })}</>
                    )}
                  </div>
                  <div className="review-explain">{q.explain}</div>
                </div>
              ))}
            </div>
            <div className="result-actions">
              {wrongQuestions.length > 0 && (
                <button className="btn-primary" onClick={() => resetQuiz(wrongQuestions)}><Icon name="refresh" size={16} /> {t('lesson.retryWrong', { count: wrongQuestions.length })}</button>
              )}
              {wrongQuestions.length === 0 && savedWrong.length > 0 && (
                <button className="btn-primary" onClick={() => resetQuiz(savedWrong)}><Icon name="refresh" size={16} /> {t('lesson.practiceSaved', { count: savedWrong.length })}</button>
              )}
              <button className={(wrongQuestions.length > 0 || (wrongQuestions.length === 0 && savedWrong.length > 0)) ? 'btn-outline' : 'btn-primary'} onClick={() => resetQuiz(allQuiz)}><Icon name="refresh" size={16} /> {t('lesson.retryQuiz')}</button>
              <button className="btn-outline" onClick={onBack}><Icon name="chevronLeft" size={16} /> {t('common.back')}</button>
            </div>
          </div>
        ) : quiz.length === 0 ? (
          <div className="lesson-empty">
            <p>{t('lesson.emptyQuiz')}</p>
            <button className="lesson-back" onClick={() => setTab('materi')}><Icon name="book" size={16} /> {t('lesson.readMaterial')}</button>
          </div>
        ) : (
          <div className="quiz-box">
            <div className="quiz-progress-row">
              <span>{t('lesson.questionOf', { n: qIndex + 1, total: quiz.length })}</span>
              <div className="quiz-progress-bar">
                <div className="quiz-progress-fill" style={{ width: `${((qIndex) / quiz.length) * 100}%` }} />
              </div>
            </div>
            <h2 className="quiz-question">{quiz[qIndex].q}</h2>
            <div className="quiz-options">
              {quiz[qIndex].options.map((opt, idx) => {
                let cls = 'quiz-option';
                if (selected !== null) {
                  if (idx === quiz[qIndex].answer) cls += ' correct';
                  else if (idx === selected) cls += ' wrong';
                  else cls += ' dim';
                }
                return (
                  <button key={idx} className={cls} onClick={() => handleSelect(idx)} disabled={selected !== null}>
                    <span className="opt-letter">{String.fromCharCode(65 + idx)}</span>
                    <span className="opt-text">{opt}</span>
                  </button>
                );
              })}
            </div>
            {selected !== null && (
              <div className={`quiz-feedback ${selected === quiz[qIndex].answer ? 'correct' : 'wrong'}`}>
                <strong>
                  {selected === quiz[qIndex].answer
                    ? <><Icon name="checkCircle" size={16} /> {t('lesson.feedback.correct')}</>
                    : <><Icon name="close" size={16} /> {t('lesson.feedback.wrong')}</>}
                </strong>
                <span>{quiz[qIndex].explain}</span>
              </div>
            )}
            {selected !== null && (
              <button className="btn-primary quiz-next" onClick={handleNext}>
                {qIndex + 1 < quiz.length ? t('lesson.nextQuestion') : t('lesson.seeResult')} <Icon name="arrowRight" size={16} />
              </button>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="lesson-view">
      <div className="lesson-header">
        <button className="lesson-back" onClick={onBack}><Icon name="chevronLeft" size={16} /> {moduleName}</button>
        <div className="lesson-title-row">
          <span className="lesson-icon" aria-hidden="true"><Icon name={moduleIcon(moduleId)} size={24} /></span>
          <div>
            <h1>{moduleName}</h1>
            <p>{localized.desc}</p>
          </div>
        </div>
        <div className="lesson-tabs">
          <button className="lesson-tab active"><Icon name="book" size={16} /> {t('lesson.tab.material')}</button>
          <button className="lesson-tab" onClick={() => setTab('kuis')}><Icon name="pencil" size={16} /> {t('lesson.quizCount', { count: quiz.length })}</button>
        </div>
      </div>

      <div className="material-list">
        {materials.map((mat, i) => (
          <article key={i} className="material-card">
            <h2>{mat.title}</h2>
            <pre className="material-content">{mat.content}</pre>
            {mat.tip && (
              <div className="material-tip"><Icon name="bulb" size={16} className="material-tip-icon" /> <span>{mat.tip}</span></div>
            )}
          </article>
        ))}
      </div>

      <div className="lesson-cta">
        <button className="btn-primary" onClick={() => setTab('kuis')}>
          {t('lesson.startQuiz', { count: quiz.length })} <Icon name="arrowRight" size={16} />
        </button>
      </div>
    </div>
  );
};
