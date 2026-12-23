import { useEffect, useMemo, useRef, useState } from 'react';
import { CATEGORY_CONTENT } from '../../data/categoryContent';
import { localizedModule } from '../../data/contentI18n';
import { LEARNING_CATEGORIES } from '../../data/learningCategories';
import { useUserProgress, formatNumber } from '../../hooks/useUserProgress';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { Icon, categoryIcon } from '../UI/Icon';
import './QuizChallenge.css';

const DIFFICULTIES = {
  easy: { label: 'Easy', count: 5, secondsPerQuestion: 25, color: '#22c55e' },
  medium: { label: 'Medium', count: 8, secondsPerQuestion: 18, color: '#f59e0b' },
  hard: { label: 'Hard', count: 12, secondsPerQuestion: 12, color: '#ef4444' },
};

const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const makeMathPool = (categoryId) => {
  const rand = (min,max)=>Math.floor(Math.random()*(max-min+1))+min;
  const shuffleArr = (arr)=>{ const a=[...arr]; for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]];} return a; };
  const makeOptions = (answer) => {
    const set = new Set([answer]);
    while (set.size < 4) { const delta = rand(-10,10) || 1; set.add(Math.max(0, answer + delta * rand(1,3))); }
    const opts = shuffleArr([...set]);
    return { options: opts.map(String), answer: opts.indexOf(answer) };
  };
  const pool = [];
  for (let i=0;i<20;i++){ const a=rand(2,12), b=rand(2,12), ans=a*b; const {options,answer}=makeOptions(ans); pool.push({id:`matematika:mul:${i}:${a}x${b}`,categoryId,moduleId:'multiplication',moduleName:'Perkalian',q:`Berapa hasil dari ${a} × ${b}?`,options,answer,explain:`${a} × ${b} = ${ans}.`}); }
  for (let i=0;i<15;i++){ const a=rand(10,99), b=rand(10,99), ans=a+b; const {options,answer}=makeOptions(ans); pool.push({id:`matematika:add:${i}:${a}+${b}`,categoryId,moduleId:'addition',moduleName:'Penjumlahan',q:`Berapa hasil dari ${a} + ${b}?`,options,answer,explain:`${a} + ${b} = ${ans}.`}); }
  for (let i=0;i<15;i++){ const a=rand(20,99), b=rand(1,a), ans=a-b; const {options,answer}=makeOptions(ans); pool.push({id:`matematika:sub:${i}:${a}-${b}`,categoryId,moduleId:'subtraction',moduleName:'Pengurangan',q:`Berapa hasil dari ${a} - ${b}?`,options,answer,explain:`${a} - ${b} = ${ans}.`}); }
  for (let i=0;i<10;i++){ const b=rand(2,12), ans=rand(2,12), a=b*ans; const {options,answer}=makeOptions(ans); pool.push({id:`matematika:div:${i}:${a}/${b}`,categoryId,moduleId:'division',moduleName:'Pembagian',q:`Berapa hasil dari ${a} ÷ ${b}?`,options,answer,explain:`${a} ÷ ${b} = ${ans} karena ${b} × ${ans} = ${a}.`}); }
  return pool;
};

const buildQuestionPool = (categoryId, language = 'id') => {
  if (categoryId === 'mixed') {
    // Latihan bebas: gabungkan soal dari semua kategori yang tersedia.
    return LEARNING_CATEGORIES.flatMap((c) => buildQuestionPool(c.id, language));
  }
  if (categoryId === 'matematika') return makeMathPool(categoryId);
  const cat = CATEGORY_CONTENT[categoryId];
  if (!cat?.modules) return [];
  const pool = [];
  Object.entries(cat.modules).forEach(([moduleId, rawMod]) => {
    const mod = localizedModule(categoryId, moduleId, rawMod, language);
    (mod.quiz || []).forEach((q, idx) => {
      if (!q || !Array.isArray(q.options) || typeof q.answer !== 'number') return;
      pool.push({
        id: `${categoryId}:${moduleId}:${idx}`,
        categoryId,
        moduleId,
        moduleName: mod.name || moduleId,
        q: q.q,
        options: q.options,
        answer: q.answer,
        explain: q.explain || 'Tidak ada penjelasan.',
      });
    });
  });
  return pool;
};

const formatTime = (s) => {
  const sec = Math.max(0, Math.floor(s));
  const m = Math.floor(sec / 60);
  const r = sec % 60;
  return `${m}:${String(r).padStart(2, '0')}`;
};

export const QuizChallenge = ({ onClose }) => {
  const { user, openAuth } = useAuth();
  const { claimQuizChallenge } = useUserProgress();
  const { t, language } = useLanguage();

  const availableCategories = useMemo(() => {
    const list = LEARNING_CATEGORIES.map((c) => {
      const pool = buildQuestionPool(c.id, language);
      return { ...c, poolCount: pool.length };
    }).filter((c) => c.poolCount > 0);
    const mixedCount = list.reduce((sum, c) => sum + c.poolCount, 0);
    if (mixedCount === 0) return list;
    return [
      { id: 'mixed', name: 'Campuran', color: '#8b5cf6', poolCount: mixedCount },
      ...list,
    ];
  }, [language]);

  const [categoryId, setCategoryId] = useState(availableCategories[0]?.id || 'matematika');
  const [difficulty, setDifficulty] = useState('easy');
  const [phase, setPhase] = useState('setup'); // setup | playing | result
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({}); // qid -> optionIndex
  const [timeLeft, setTimeLeft] = useState(0);
  const [totalTime, setTotalTime] = useState(0);
  const [startedAt, setStartedAt] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [claimResult, setClaimResult] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [showReviewWrongOnly, setShowReviewWrongOnly] = useState(false);
  const [animatedScore, setAnimatedScore] = useState(0);
  const [transitionKey, setTransitionKey] = useState(0);
  const timerRef = useRef(null);
  const attemptIdRef = useRef('');
  const phaseRef = useRef(phase);
  const questionsRef = useRef(questions);
  const answersRef = useRef(answers);
  const timeLeftRef = useRef(timeLeft);
  const totalTimeRef = useRef(totalTime);

  useEffect(() => { phaseRef.current = phase; }, [phase]);
  useEffect(() => { questionsRef.current = questions; }, [questions]);
  useEffect(() => { answersRef.current = answers; }, [answers]);
  useEffect(() => { timeLeftRef.current = timeLeft; }, [timeLeft]);
  useEffect(() => { totalTimeRef.current = totalTime; }, [totalTime]);

  const selectedCategory = availableCategories.find((c) => c.id === categoryId) || availableCategories[0];
  const pool = useMemo(() => buildQuestionPool(categoryId, language), [categoryId, language]);
  const diff = DIFFICULTIES[difficulty];
  const actualCount = Math.min(diff.count, pool.length);

  useEffect(() => () => { if (timerRef.current) clearInterval(timerRef.current); }, []);

  useEffect(() => {
    if (phase !== 'playing') return;
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          timerRef.current = null;
          // auto submit
          setTimeout(() => handleSubmit(true), 0);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); timerRef.current = null; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, startedAt]);

  const startQuiz = () => {
    if (!user) {
      openAuth('login', { returnTo: 'quiz-challenge' });
      return;
    }
    const picked = shuffle(pool).slice(0, actualCount).map((q) => ({ ...q, options: q.options.map((o, i) => ({ o, i })) }));
    // Keep options order stable but we stored original index; no need to shuffle options to keep answer mapping simple & real
    const normalized = picked.map((q) => ({ ...q, options: q.options.map((x) => x.o) }));
    const t = actualCount * diff.secondsPerQuestion;
    attemptIdRef.current = `qz_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
    questionsRef.current = normalized;
    answersRef.current = {};
    totalTimeRef.current = t;
    timeLeftRef.current = t;
    phaseRef.current = 'playing';
    setQuestions(normalized);
    setIndex(0);
    setAnswers({});
    setTotalTime(t);
    setTimeLeft(t);
    setStartedAt(Date.now());
    setClaimResult(null);
    setShowConfirm(false);
    setShowReviewWrongOnly(false);
    setAnimatedScore(0);
    setPhase('playing');
    setTransitionKey((k) => k + 1);
  };

  const current = questions[index];
  const answeredCount = Object.keys(answers).length;
  const progressPct = questions.length ? ((index + 1) / questions.length) * 100 : 0;

  const selectAnswer = (optIndex) => {
    if (!current || phaseRef.current !== 'playing') return;
    setAnswers((prev) => ({ ...prev, [current.id]: optIndex }));
  };

  const goNext = () => { if (phaseRef.current === 'playing' && index < questions.length - 1) { setIndex((i) => i + 1); setTransitionKey((k) => k + 1); } };
  const goPrev = () => { if (phaseRef.current === 'playing' && index > 0) { setIndex((i) => i - 1); setTransitionKey((k) => k + 1); } };

  const computeResult = () => {
    const qs = questionsRef.current;
    const ans = answersRef.current;
    const tt = totalTimeRef.current;
    const tl = timeLeftRef.current;
    let correct = 0;
    const details = qs.map((q) => {
      const chosen = ans[q.id];
      const isCorrect = chosen === q.answer;
      if (isCorrect) correct++;
      return { ...q, chosen, isCorrect };
    });
    const total = qs.length;
    const score = total ? Math.round((correct / total) * 100) : 0;
    const spent = Math.max(0, Math.min(tt, tt - tl));
    return { correct, total, wrong: total - correct, score, spent, details };
  };

  const handleSubmit = async (auto = false) => {
    if (phaseRef.current !== 'playing') return;
    const qs = questionsRef.current;
    const ans = answersRef.current;
    if (!auto && Object.keys(ans).length < qs.length) {
      setShowConfirm(true);
      return;
    }
    if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }
    phaseRef.current = 'submitting';
    setShowConfirm(false);
    setSubmitting(true);
    const r = computeResult();
    const resultData = {
      attemptId: attemptIdRef.current,
      categoryId,
      categoryName: selectedCategory?.name || categoryId,
      difficulty,
      correctCount: r.correct,
      totalCount: r.total,
      score: r.score,
      timeSpent: r.spent,
    };
    let claim;
    try {
      claim = await claimQuizChallenge(resultData);
    } catch (error) {
      claim = { ok: false, error: 'network', message: error?.message || 'Gagal menyimpan reward.' };
    }
    setClaimResult(claim);
    setPhase('result');
    phaseRef.current = 'result';
    setSubmitting(false);
    // animate score
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    if (reduce) { setAnimatedScore(r.score); return; }
    const start = performance.now();
    const dur = 900;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / dur);
      setAnimatedScore(Math.round(r.score * (1 - Math.pow(1 - t, 3))));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const result = useMemo(() => (phase === 'result' ? computeResult() : null), [phase]); // eslint-disable-line react-hooks/exhaustive-deps

  const reviewList = useMemo(() => {
    if (!result) return [];
    return showReviewWrongOnly ? result.details.filter((d) => !d.isCorrect) : result.details;
  }, [result, showReviewWrongOnly]);

  const resetToSetup = () => {
    if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }
    phaseRef.current = 'setup';
    setPhase('setup');
    setQuestions([]);
    setAnswers({});
    setIndex(0);
    setShowConfirm(false);
    setClaimResult(null);
  };

  return (
    <div className="quiz-challenge-page">
      <div className="quiz-challenge-header">
        <button className="back-btn" onClick={onClose}><Icon name="arrowLeft" size={18} /> {t('common.back')}</button>
        <div className="quiz-challenge-title-wrap">
          <div>
            <h1><Icon name="sparkle" size={24} /> Quiz Challenge</h1>
            <p>{t('quiz.subtitle')}</p>
          </div>
          {phase === 'playing' && (
            <div className={`quiz-timer ${timeLeft <= 10 ? 'danger' : ''}`} aria-live="polite">
              <Icon name="timer" size={16} /> {formatTime(timeLeft)}
            </div>
          )}
        </div>
      </div>

      {phase === 'setup' && (
        <div className="quiz-setup">
          <section className="quiz-setup-section">
            <h2><Icon name="book" size={18} /> {t('quiz.pickCategory')}</h2>
            <div className="quiz-category-grid">
              {availableCategories.map((c) => (
                <button
                  key={c.id}
                  className={`quiz-category-card ${categoryId === c.id ? 'active' : ''}`}
                  style={{ '--cat-color': c.color }}
                  onClick={() => setCategoryId(c.id)}
                >
                  <span className="quiz-category-icon"><Icon name={categoryIcon(c.id)} size={22} /></span>
                  <span className="quiz-category-name">{c.name}</span>
                  <span className="quiz-category-count">{t('quiz.questionsCount', { count: c.poolCount })}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="quiz-setup-section">
            <h2><Icon name="target" size={18} /> {t('quiz.pickDifficulty')}</h2>
            <div className="quiz-difficulty-grid">
              {Object.entries(DIFFICULTIES).map(([key, d]) => {
                const count = Math.min(d.count, pool.length);
                return (
                  <button key={key} className={`quiz-difficulty-card ${difficulty === key ? 'active' : ''}`} style={{ '--diff-color': d.color }} onClick={() => setDifficulty(key)}>
                    <span className="quiz-diff-label">{d.label}</span>
                    <span className="quiz-diff-meta">{t('quiz.difficultyMeta', { count, seconds: d.secondsPerQuestion })}</span>
                    <span className="quiz-diff-reward">{t('quiz.rewardHint')}</span>
                  </button>
                );
              })}
            </div>
          </section>

          <div className="quiz-setup-footer">
            <div className="quiz-setup-summary">
              <span><strong>{selectedCategory?.name}</strong></span>
              <span>{DIFFICULTIES[difficulty].label}</span>
              <span>{t('quiz.questionsCount', { count: actualCount })}</span>
              <span>{t('quiz.totalTime', { time: formatTime(actualCount * DIFFICULTIES[difficulty].secondsPerQuestion) })}</span>
            </div>
            <button className="quiz-start-btn" onClick={startQuiz} disabled={actualCount === 0}>
              <Icon name="play" size={18} /> {user ? t('quiz.start') : t('quiz.loginToStart')}
            </button>
            {!user && <p className="quiz-auth-note">{t('quiz.loginNote')}</p>}
          </div>
        </div>
      )}

      {phase === 'playing' && current && (
        <div className="quiz-play">
          <div className="quiz-progress-row">
            <div className="quiz-progress-meta">
              <span>{t('quiz.questionOf', { n: index + 1, total: questions.length })}</span>
              <span>{t('quiz.answered', { n: answeredCount })}</span>
            </div>
            <div className="quiz-progress-track"><div className="quiz-progress-fill" style={{ width: `${progressPct}%` }} /></div>
          </div>

          <div className={`quiz-question-card anim-in`} key={transitionKey}>
            <div className="quiz-question-top">
              <span className="quiz-question-badge">{selectedCategory?.name} • {DIFFICULTIES[difficulty].label}</span>
              <span className="quiz-question-module">{current.moduleName}</span>
            </div>
            <h2 className="quiz-question-text">{current.q}</h2>
            <div className="quiz-options">
              {current.options.map((opt, i) => {
                const selected = answers[current.id] === i;
                return (
                  <button key={i} className={`quiz-option ${selected ? 'selected' : ''}`} disabled={submitting || timeLeft <= 0} onClick={() => selectAnswer(i)}>
                    <span className="quiz-option-letter">{String.fromCharCode(65 + i)}</span>
                    <span className="quiz-option-text">{opt}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="quiz-nav">
            <button className="quiz-nav-btn secondary" onClick={goPrev} disabled={submitting || index === 0}><Icon name="chevronLeft" size={16} /> {t('quiz.prev')}</button>
            <div className="quiz-nav-center">
              {index < questions.length - 1 ? (
                <button className="quiz-nav-btn primary" onClick={goNext} disabled={submitting}>{t('quiz.next')} <Icon name="arrowRight" size={16} /></button>
              ) : (
                <button className="quiz-nav-btn primary submit" onClick={() => handleSubmit(false)} disabled={submitting}>
                  {submitting ? t('quiz.saving') : t('quiz.submit')}
                </button>
              )}
            </div>
          </div>

          <div className="quiz-dots" aria-label={t('quiz.navDots')}>
            {questions.map((q, i) => (
              <button key={q.id} className={`quiz-dot ${i === index ? 'current' : ''} ${answers[q.id] !== undefined ? 'answered' : ''}`} disabled={submitting} onClick={() => { if (submitting) return; setIndex(i); setTransitionKey((k) => k + 1); }} aria-label={t('quiz.dotLabel', { n: i + 1 })}>
                {i + 1}
              </button>
            ))}
          </div>
        </div>
      )}

      {showConfirm && (
        <div className="quiz-confirm-overlay" role="dialog" aria-modal="true">
          <div className="quiz-confirm-modal">
            <h3>{t('quiz.confirmTitle')}</h3>
            <p>{t('quiz.confirmBody', { answered: answeredCount, total: questions.length })}</p>
            <div className="quiz-confirm-actions">
              <button className="quiz-nav-btn secondary" onClick={() => setShowConfirm(false)}>{t('quiz.confirmBack')}</button>
              <button className="quiz-nav-btn primary submit" onClick={() => handleSubmit(true)}>{t('quiz.confirmYes')}</button>
            </div>
          </div>
        </div>
      )}

      {phase === 'result' && result && (
        <div className="quiz-result">
          <div className="quiz-result-hero">
            <p className="quiz-result-kicker">{t('quiz.kicker')}</p>
            <div className="quiz-score-ring" style={{ '--pct': `${animatedScore}%` }}>
              <div className="quiz-score-ring-inner">
                <span className="quiz-score-num">{animatedScore}</span>
                <span className="quiz-score-label">{t('quiz.score')}</span>
              </div>
            </div>
            <h2>{result.score >= 80 ? t('quiz.resultGreat') : result.score >= 60 ? t('quiz.resultGood') : t('quiz.resultKeep')}</h2>
            <p className="quiz-result-sub">{selectedCategory?.name} • {DIFFICULTIES[difficulty].label}</p>

            <div className="quiz-result-stats">
              <div className="quiz-result-stat"><span className="v">{result.correct}</span><span className="l">{t('quiz.correct')}</span></div>
              <div className="quiz-result-stat"><span className="v wrong">{result.wrong}</span><span className="l">{t('quiz.wrong')}</span></div>
              <div className="quiz-result-stat"><span className="v">{formatTime(result.spent)}</span><span className="l">{t('quiz.time')}</span></div>
              <div className="quiz-result-stat reward"><span className="v">+{formatNumber(claimResult?.rewardXP ?? 0)} XP</span><span className="l">+{formatNumber(claimResult?.rewardCoins ?? 0)} {t('quiz.coins')}</span></div>
            </div>

            {claimResult?.alreadyClaimed && <p className="quiz-claim-note">{t('quiz.alreadyClaimed')}</p>}
            {claimResult?.error === 'auth_required' && <p className="quiz-claim-note">{t('quiz.authRequired')}</p>}
            {claimResult && claimResult.ok === false && claimResult.error !== 'auth_required' && <p className="quiz-claim-note">{t('quiz.claimFailed', { message: claimResult.message || 'Terjadi kesalahan.' })}</p>}
            {claimResult?.ok && !claimResult?.alreadyClaimed && <p className="quiz-claim-note success">{t('quiz.claimSaved')}</p>}
          </div>

          <div className="quiz-review-header">
            <h3><Icon name="book" size={18} /> {t('quiz.review')}</h3>
            <label className="quiz-review-toggle">
              <input type="checkbox" checked={showReviewWrongOnly} onChange={(e) => setShowReviewWrongOnly(e.target.checked)} />
              <span>{t('quiz.onlyWrong')}</span>
            </label>
          </div>

          <div className="quiz-review-list">
            {reviewList.map((d) => (
              <div key={d.id} className={`quiz-review-item ${d.isCorrect ? 'correct' : 'wrong'}`}>
                <div className="quiz-review-q">
                  <span className={`quiz-review-mark ${d.isCorrect ? 'correct' : 'wrong'}`}>{d.isCorrect ? '✓' : '✕'}</span>
                  <span className="quiz-review-num">#{result.details.indexOf(d) + 1}</span>
                  <p>{d.q}</p>
                </div>
                <div className="quiz-review-a">
                  <p><span className="label">{t('quiz.yourAnswer')}</span> <strong className={d.isCorrect ? 'ok' : 'no'}>{d.chosen !== undefined ? d.options[d.chosen] : t('quiz.notAnswered')}</strong></p>
                  {!d.isCorrect && <p><span className="label">{t('quiz.correctAnswer')}</span> <strong className="ok">{d.options[d.answer]}</strong></p>}
                  <p className="quiz-review-explain"><Icon name="bulb" size={14} /> {d.explain}</p>
                </div>
              </div>
            ))}
            {reviewList.length === 0 && <p className="quiz-review-empty">{t('quiz.noWrong')}</p>}
          </div>

          <div className="quiz-result-actions">
            <button className="quiz-nav-btn secondary" onClick={resetToSetup}>{t('quiz.pickOther')}</button>
            <button className="quiz-nav-btn primary" onClick={startQuiz}>{t('quiz.playAgain')}</button>
          </div>
        </div>
      )}
    </div>
  );
};
