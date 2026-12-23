import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { api } from '../../services/api';
import { getErrorMessage } from '../../utils/errorMessage';
import { LEARNING_CATEGORIES } from '../../data/learningCategories';
import { Icon } from '../UI/Icon';
import { useUserProgress } from '../../hooks/useUserProgress';
import { useLanguage } from '../../context/LanguageContext';
import './Social.css';

const setErrorNotice = (setNotice, err, fallback) => {
  setNotice({ type: 'error', text: getErrorMessage(err, fallback || 'Terjadi kesalahan.') });
};

const DIFFS = [
  { value: 'easy', label: 'Easy' },
  { value: 'medium', label: 'Medium' },
  { value: 'hard', label: 'Hard' },
];

const Avatar = ({ user, size = 44, onlineLabel = 'Online', offlineLabel = 'Offline' }) => (
  <div className="social-avatar" style={{ width: size, height: size }}>
    {user?.avatarUrl ? <img src={user.avatarUrl} alt="" /> : <span>{(user?.fullName || user?.username || '?').charAt(0).toUpperCase()}</span>}
    <span className={`presence-dot ${user?.isOnline ? 'online' : 'offline'}`} aria-label={user?.isOnline ? onlineLabel : offlineLabel} />
  </div>
);

const isInviteRoute = (duelId) => typeof duelId === 'string' && duelId.startsWith('invite-');
const inviteTargetFromRoute = (duelId) => (isInviteRoute(duelId) ? duelId.slice('invite-'.length) : '');
const prettyCategory = (id) => LEARNING_CATEGORIES.find((c) => c.id === id)?.name || id || 'Kuis';
const prettyDifficulty = (value) => (typeof value === 'string' && value ? value.charAt(0).toUpperCase() + value.slice(1) : '');

export const DuelPage = ({ duelId: initialDuelId = null, onClose, onNavigate }) => {
  const { recordDuelResult } = useUserProgress();
  const { t } = useLanguage();
  const [friends, setFriends] = useState([]);
  const [invites, setInvites] = useState([]);
  const [history, setHistory] = useState([]);
  const [summary, setSummary] = useState({ total: 0, wins: 0, losses: 0, draws: 0, winRate: 0 });
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState(null);

  const [opponentId, setOpponentId] = useState(() => inviteTargetFromRoute(initialDuelId));
  const [categoryId, setCategoryId] = useState('matematika');
  const [difficulty, setDifficulty] = useState('easy');
  const [creating, setCreating] = useState(false);

  const [activeDuelId, setActiveDuelId] = useState(() => (initialDuelId && !isInviteRoute(initialDuelId) ? initialDuelId : null));
  const [duelState, setDuelState] = useState(null);
  const [answering, setAnswering] = useState(false);
  const [showReview, setShowReview] = useState(false);
  const [rematching, setRematching] = useState(false);
  const [nowMs, setNowMs] = useState(0);
  const [showVS, setShowVS] = useState(false);
  const pollRef = useRef(null);
  const lastStatusRef = useRef(null);
  const lobbySeqRef = useRef(0);
  const answeringRef = useRef(false);
  const serverOffsetRef = useRef(0);

  const loadLobby = useCallback(async () => {
    const seq = ++lobbySeqRef.current;
    try {
      const [f, n, d] = await Promise.all([api.listFriends(), api.listNotifications(), api.listDuels()]);
      if (seq !== lobbySeqRef.current) return;
      setFriends(Array.isArray(f?.friends) ? f.friends : []);
      setInvites(Array.isArray(n?.duelInvites) ? n.duelInvites : []);
      setHistory(Array.isArray(d?.duels) ? d.duels : []);
      setSummary(d?.summary || { total: 0, wins: 0, losses: 0, draws: 0, winRate: 0 });
    } catch (e) {
      if (seq === lobbySeqRef.current) setErrorNotice(setNotice, e, t('duel.errorLoadLobby'));
    } finally {
      if (seq === lobbySeqRef.current) setLoading(false);
    }
  }, [t]);

  const applyDuelState = useCallback((state) => {
    if (!state?.duel) return;
    if (typeof state.duel.serverTime === 'number') {
      serverOffsetRef.current = state.duel.serverTime - Date.now();
      setNowMs(state.duel.serverTime);
    }
    if (lastStatusRef.current === 'pending' && state.duel.status === 'active') setShowVS(true);
    lastStatusRef.current = state.duel.status || null;
    setDuelState(state);
  }, []);

  // Keep route-driven prefill/open in sync if the page is reused for another route.
  useEffect(() => {
    if (!initialDuelId) return;
    setDuelState(null);
    setShowVS(false);
    lastStatusRef.current = null;
    if (isInviteRoute(initialDuelId)) {
      setOpponentId(inviteTargetFromRoute(initialDuelId));
      setActiveDuelId(null);
    } else {
      setActiveDuelId(initialDuelId);
    }
  }, [initialDuelId]);

  useEffect(() => { loadLobby(); }, [loadLobby]);

  // poll lobby for invites/history
  useEffect(() => {
    if (activeDuelId) return;
    const id = setInterval(loadLobby, 8000);
    return () => clearInterval(id);
  }, [activeDuelId, loadLobby]);

  // poll active duel
  useEffect(() => {
    if (!activeDuelId || isInviteRoute(activeDuelId)) return;
    let stopped = false;
    lastStatusRef.current = null;
    const load = async () => {
      try {
        const state = await api.getDuel(activeDuelId);
        if (stopped) return;
        applyDuelState(state);
      } catch (e) {
        if (!stopped) setErrorNotice(setNotice, e, t('duel.errorLoad'));
      }
    };
    load();
    pollRef.current = setInterval(load, 2000);
    return () => { stopped = true; clearInterval(pollRef.current); };
  }, [activeDuelId, applyDuelState, t]);

  useEffect(() => {
    const id = setInterval(() => setNowMs(Date.now() + serverOffsetRef.current), 250);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!showVS) return;
    const t = setTimeout(() => setShowVS(false), 1800);
    return () => clearTimeout(t);
  }, [showVS]);

  const openDuel = (id) => {
    setDuelState(null);
    lastStatusRef.current = null;
    setShowReview(false);
    setActiveDuelId(id);
  };

  const createInvite = async () => {
    if (!opponentId) { setNotice({ type: 'error', text: t('duel.pickFriendFirst') }); return; }
    setCreating(true);
    try {
      const res = await api.createDuel({ opponentId, categoryId, difficulty });
      setNotice({ type: 'success', text: t('duel.inviteSent') });
      openDuel(res.duelId);
      await loadLobby();
    } catch (e) {
      setErrorNotice(setNotice, e, t('duel.errorCreate'));
    } finally { setCreating(false); }
  };

  const acceptInvite = async (id) => {
    try { await api.acceptDuel(id); setNotice({ type: 'success', text: t('duel.startedNotice') }); openDuel(id); }
    catch (e) { setErrorNotice(setNotice, e, t('duel.errorAccept')); }
  };
  const rejectInvite = async (id) => {
    try { await api.rejectDuel(id); setNotice({ type: 'info', text: t('duel.rejectedNotice') }); await loadLobby(); }
    catch (e) { setErrorNotice(setNotice, e, t('duel.errorReject')); }
  };

  const duel = duelState?.duel;
  const players = duelState?.players || [];
  const me = players.find((p) => p.isMe);
  const opp = players.find((p) => !p.isMe);
  const questions = duelState?.questions || [];

  const currentIndex = useMemo(() => {
    if (!duel) return 0;
    if (duel.status !== 'active' || !duel.startedAt) return duel.currentIndex || 0;
    const perQuestion = Math.max(1, Number(duel.timePerQuestion) || 15);
    const elapsed = Math.max(0, Math.floor((nowMs - duel.startedAt) / 1000));
    return Math.min(Math.max(0, (duel.questionCount || 1) - 1), Math.floor(elapsed / perQuestion));
  }, [duel, nowMs]);

  const currentQuestion = questions.find((q) => q.index === currentIndex) || null;
  const myAnswerForCurrent = currentQuestion?.selectedIndex;
  const currentAnswered = Boolean(currentQuestion?.answered) || (myAnswerForCurrent !== null && myAnswerForCurrent !== undefined);
  const timeLeft = useMemo(() => {
    if (!duel || duel.status !== 'active' || !duel.startedAt) return duel?.timePerQuestion || 15;
    const perQuestion = Math.max(1, Number(duel.timePerQuestion) || 15);
    const qStart = duel.startedAt + currentIndex * perQuestion * 1000;
    const remaining = Math.ceil((qStart + perQuestion * 1000 - nowMs) / 1000);
    return Math.min(perQuestion, Math.max(0, remaining));
  }, [duel, currentIndex, nowMs]);

  const submitAnswer = async (selectedIndex) => {
    if (!duel || duel.status !== 'active' || !currentQuestion || answeringRef.current) return;
    if (currentAnswered) return;
    answeringRef.current = true;
    setAnswering(true);
    try {
      const res = await api.answerDuel(duel.id, { questionIndex: currentIndex, selectedIndex });
      if (res.state) applyDuelState(res.state);
    } catch (e) {
      setErrorNotice(setNotice, e, t('duel.errorAnswer'));
    } finally {
      answeringRef.current = false;
      setAnswering(false);
    }
  };

  // When duel finished, refresh lobby/history and record local duel stats for achievements
  useEffect(() => {
    if (duel?.status === 'finished' && duelState) {
      recordDuelResult({ ...duel, players: duelState.players });
      loadLobby();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [duel?.status, duel?.id]);

  const backToLobby = () => {
    setActiveDuelId(null);
    setDuelState(null);
    setNotice(null);
    setShowVS(false);
    setShowReview(false);
    lastStatusRef.current = null;
    loadLobby();
  };

  const rematch = async () => {
    if (!duel || !opp?.userId || rematching) return;
    setRematching(true);
    try {
      const res = await api.createDuel({ opponentId: opp.userId, categoryId: duel.categoryId, difficulty: duel.difficulty });
      setNotice({ type: 'success', text: t('duel.rematchSent') });
      openDuel(res.duelId);
    } catch (e) {
      setErrorNotice(setNotice, e, t('duel.errorRematch'));
    } finally {
      setRematching(false);
    }
  };

  const renderLobby = () => (
    <div className="duel-grid">
      <div className="duel-panel">
        <h2><Icon name="swords" size={18} /> {t('duel.challengeFriend')}</h2>
        <div className="duel-setup">
          <label>
            <div className="social-card-meta" style={{ marginBottom: 6 }}>{t('duel.friend')}</div>
            <select className="duel-select" value={opponentId} onChange={(e) => setOpponentId(e.target.value)}>
              <option value="">{t('duel.pickFriend')}</option>
              {friends.map((f) => <option key={f.id} value={f.id}>{f.fullName || f.username} (@{f.username}) {f.isOnline ? '• online' : ''}</option>)}
            </select>
          </label>
          <label>
            <div className="social-card-meta" style={{ marginBottom: 6 }}>{t('duel.category')}</div>
            <select className="duel-select" value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
              {LEARNING_CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </label>
          <label>
            <div className="social-card-meta" style={{ marginBottom: 6 }}>{t('duel.difficulty')}</div>
            <select className="duel-select" value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
              {DIFFS.map((d) => <option key={d.value} value={d.value}>{t(`duel.difficulty.${d.value}`)}</option>)}
            </select>
          </label>
          <button className="quiz-start-btn" onClick={createInvite} disabled={creating || !opponentId}>
            <Icon name="swords" size={18} /> {creating ? t('duel.sending') : t('duel.sendChallenge')}
          </button>
          {friends.length === 0 && <p className="quiz-auth-note">{t('duel.noFriends')}</p>}
        </div>
      </div>

      <div className="duel-panel">
        <h2><Icon name="sparkle" size={18} /> {t('duel.incomingInvites')}</h2>
        <div className="duel-invite-list">
          {invites.length === 0 ? <div className="social-empty duel-empty"><Icon name="sparkle" size={20} /><span>{t('duel.noInvites')}</span></div> : invites.map((inv) => (
            <div key={inv.id} className="duel-invite-card">
              <Avatar user={inv.from} size={42} onlineLabel={t('friends.status.online')} offlineLabel={t('friends.status.offline')} />
              <div className="duel-invite-meta">
                <div className="duel-invite-name">{inv.from.fullName || inv.from.username}</div>
                <div className="duel-invite-sub">{prettyCategory(inv.categoryId)} • {prettyDifficulty(inv.difficulty)} • {t('duel.questionsShort', { count: 10 })}</div>
              </div>
              <div className="social-actions">
                <button className="quiz-nav-btn primary" onClick={() => acceptInvite(inv.id)}>{t('duel.accept')}</button>
                <button className="quiz-nav-btn secondary" onClick={() => rejectInvite(inv.id)}>{t('duel.reject')}</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="duel-panel" style={{ gridColumn: '1 / -1' }}>
        <h2><Icon name="chart" size={18} /> {t('duel.history')}</h2>
        <div className="duel-stats">
          <div className="duel-stat"><span className="v">{summary.total}</span><span className="l">{t('duel.total')}</span></div>
          <div className="duel-stat"><span className="v">{summary.wins}</span><span className="l">{t('duel.wins')}</span></div>
          <div className="duel-stat"><span className="v">{summary.losses}</span><span className="l">{t('duel.losses')}</span></div>
          <div className="duel-stat"><span className="v">{summary.winRate}%</span><span className="l">{t('duel.winRate')}</span></div>
        </div>
        <div className="duel-history-list">
          {history.length === 0 ? <div className="social-empty duel-empty"><Icon name="chart" size={20} /><span>{t('duel.noHistory')}</span></div> : history.filter((d) => d.status !== 'rejected').map((d) => {
            const label = d.status === 'pending' ? t('duel.pending') : d.status === 'active' ? t('duel.active') : (!d.winnerId ? t('duel.draw') : (d.myScore > d.oppScore ? t('duel.win') : d.myScore < d.oppScore ? t('duel.lose') : t('duel.draw')));
            const cls = d.status !== 'finished' ? 'draw' : (!d.winnerId ? 'draw' : (d.myScore > d.oppScore ? 'win' : d.myScore < d.oppScore ? 'lose' : 'draw'));
            return (
              <div key={d.id} className="duel-history-item">
                <div className="duel-history-main">
                  <div className="duel-history-name">{t('duel.vsName', { name: d.opponent?.fullName || d.opponent?.username || t('duel.opponent') })}</div>
                  <div className="duel-history-sub">{prettyCategory(d.categoryId)} • {prettyDifficulty(d.difficulty)} • {t('duel.scoreLine', { mine: d.myScore, theirs: d.oppScore })}</div>
                </div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  {d.status === 'active' || d.status === 'pending' ? <button className="quiz-nav-btn secondary" onClick={() => openDuel(d.id)}>{t('duel.open')}</button> : null}
                  <span className={`duel-history-result ${cls}`}>{label}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  const renderMatch = () => {
    if (!duel) return <div className="badges-loading"><div className="loading-spinner" /><p>{t('duel.loadingMatch')}</p></div>;
    const waiting = duel.status === 'pending';
    const rejected = duel.status === 'rejected';
    const finished = duel.status === 'finished';

    const myWin = finished && duel.winnerId && me && duel.winnerId === me.userId;
    const myLose = finished && duel.winnerId && me && duel.winnerId !== me.userId;
    const draw = finished && !duel.winnerId;

    return (
      <div className="duel-match">
        {showVS && (
          <div className="quiz-confirm-overlay" style={{ zIndex: 1300 }}>
            <div className="quiz-confirm-modal" style={{ textAlign: 'center' }}>
              <div className="duel-vs-badge" style={{ margin: '0 auto 14px', width: 72, height: 72, fontSize: '1.2rem' }}>VS</div>
              <h3 style={{ margin: 0, color: 'var(--text-primary)' }}>{me?.fullName || t('duel.me')} vs {opp?.fullName || t('duel.opponent')}</h3>
              <p style={{ marginTop: 8, color: 'var(--text-secondary)' }}>{t('duel.duelStarted')}</p>
            </div>
          </div>
        )}

        <div className="duel-vs">
          <div className="duel-vs-player">
            <Avatar user={me} size={48} onlineLabel={t('friends.status.online')} offlineLabel={t('friends.status.offline')} />
            <div>
              <div className="duel-vs-name">{me?.fullName || t('duel.me')}</div>
              <div className="duel-vs-meta">Lv {me?.level || 1} • {me?.isOnline ? t('friends.status.online') : t('friends.status.offline')}</div>
            </div>
          </div>
          <div className="duel-vs-badge">VS</div>
          <div className="duel-vs-player right">
            <Avatar user={opp} size={48} onlineLabel={t('friends.status.online')} offlineLabel={t('friends.status.offline')} />
            <div>
              <div className="duel-vs-name">{opp?.fullName || t('duel.opponent')}</div>
              <div className="duel-vs-meta">Lv {opp?.level || 1} • {opp?.isOnline ? t('friends.status.online') : t('friends.status.offline')}</div>
            </div>
          </div>
        </div>

        <div className="duel-live-score">
          <div className="duel-score-card me"><span className="duel-score-name">{me?.fullName || t('duel.me')} • {t('duel.correctShort', { correct: me?.correctCount || 0, total: duel.questionCount })}</span><span className="duel-score-val">{me?.score || 0}</span></div>
          <div className="duel-score-card"><span className="duel-score-name">{opp?.fullName || t('duel.opponent')} • {t('duel.correctShort', { correct: opp?.correctCount || 0, total: duel.questionCount })}</span><span className="duel-score-val">{opp?.score || 0}</span></div>
        </div>

        {waiting && (
          <div className="duel-wait">
            <h2>{t('duel.waitingTitle')}</h2>
            <p>{t('duel.waitingDesc')}</p>
            <button className="quiz-nav-btn secondary" style={{ marginTop: 16 }} onClick={backToLobby}>{t('duel.backToLobby')}</button>
          </div>
        )}

        {rejected && (
          <div className="duel-wait">
            <h2>{t('duel.rejectedTitle')}</h2>
            <p>{t('duel.rejectedDesc')}</p>
            <button className="quiz-nav-btn secondary" style={{ marginTop: 16 }} onClick={backToLobby}>{t('duel.backToLobby')}</button>
          </div>
        )}

        {!waiting && !rejected && !finished && currentQuestion && (
          <div className="quiz-question-card anim-in" key={currentQuestion.index}>
            <div className="duel-q-meta">
              <span>{t('duel.questionOf', { n: currentIndex + 1, total: duel.questionCount })} • {prettyCategory(duel.categoryId)} • {prettyDifficulty(duel.difficulty)}</span>
              <span className="duel-countdown"><Icon name="timer" size={15} /> {timeLeft}s</span>
            </div>
            <h2 className="quiz-question-text">{currentQuestion.prompt}</h2>
            <div className="quiz-options">
              {currentQuestion.options.map((opt, i) => {
                const selected = myAnswerForCurrent === i;
                const locked = currentAnswered;
                return (
                  <button key={i} className={`quiz-option ${selected ? 'selected' : ''}`} disabled={locked || answering || timeLeft <= 0} onClick={() => submitAnswer(i)}>
                    <span className="quiz-option-letter">{String.fromCharCode(65 + i)}</span>
                    <span className="quiz-option-text">{opt}</span>
                  </button>
                );
              })}
            </div>
            {currentAnswered && (
              <p className="quiz-claim-note" style={{ marginTop: 14 }}>
                {t('duel.answerLocked')} {currentQuestion.correctIndex !== null ? (currentQuestion.isCorrect ? t('duel.correctExclaim') : t('duel.wrongExclaim', { answer: currentQuestion.options[currentQuestion.correctIndex] })) : t('duel.waitingResult')}
              </p>
            )}
            <p className="quiz-claim-note" style={{ marginTop: 8 }}>{t('duel.realtimeNote')}</p>
          </div>
        )}

        {finished && (
          <div className={`duel-result-banner ${myWin ? 'duel-result-win' : myLose ? 'duel-result-lose' : ''}`}>
            <div className="duel-vs-badge" style={{ margin: '0 auto 10px' }}>{myWin ? '🏆' : draw ? '🤝' : '⚔️'}</div>
            <h2>{myWin ? t('duel.victory') : draw ? t('duel.drawTitle') : t('duel.defeat')}</h2>
            <p>{myWin ? t('duel.winDesc') : draw ? t('duel.drawDesc') : t('duel.loseDesc')}</p>
            <div className="quiz-result-stats" style={{ marginTop: 20 }}>
              <div className="quiz-result-stat"><span className="v">{me?.score || 0}</span><span className="l">{t('duel.yourScore')}</span></div>
              <div className="quiz-result-stat"><span className="v">{opp?.score || 0}</span><span className="l">{t('duel.oppScore')}</span></div>
              <div className="quiz-result-stat reward"><span className="v">+{me?.rewardXP || 0} XP</span><span className="l">+{me?.rewardCoins || 0} {t('duel.coins')}</span></div>
              <div className="quiz-result-stat"><span className="v">{me?.correctCount || 0}/{duel.questionCount}</span><span className="l">{t('duel.correctCount')}</span></div>
            </div>
            <div className="quiz-result-actions">
              <button className="quiz-nav-btn secondary" onClick={backToLobby}>{t('duel.backToLobby')}</button>
              <button className="quiz-nav-btn primary" onClick={rematch} disabled={rematching || !opp?.userId}>
                <Icon name="swords" size={16} /> {rematching ? t('duel.rematching') : t('duel.rematch')}
              </button>
              <button className="quiz-nav-btn secondary" onClick={() => setShowReview((value) => !value)}>
                <Icon name="clipboard" size={16} /> {showReview ? t('duel.closeReview') : t('duel.review')}
              </button>
            </div>
          </div>
        )}

        {finished && showReview && (
          <div className="duel-review">
            <h3><Icon name="clipboard" size={18} /> {t('duel.reviewTitle')}</h3>
            {questions.length === 0 ? (
              <p className="social-empty">{t('duel.noQuestionsReview')}</p>
            ) : questions.map((q) => {
              const myIndex = q.selectedIndex;
              const myText = myIndex === null || myIndex === undefined ? t('duel.notAnswered') : q.options[myIndex];
              const correctText = q.correctIndex === null || q.correctIndex === undefined ? '-' : q.options[q.correctIndex];
              return (
                <div key={q.index} className={`duel-review-item ${q.isCorrect ? 'correct' : 'wrong'}`}>
                  <div className="duel-review-head">
                    <span className="duel-review-num">{t('duel.questionLabel', { n: q.index + 1 })}</span>
                    <span className={`duel-review-status ${q.isCorrect ? 'correct' : 'wrong'}`}>
                      {q.isCorrect ? t('quiz.correct') : myIndex === null || myIndex === undefined ? t('duel.emptyLabel') : t('quiz.wrong')}
                    </span>
                  </div>
                  <p className="duel-review-prompt">{q.prompt}</p>
                  <p className="duel-review-line">{t('duel.yourAnswer')} <strong>{myText}</strong></p>
                  <p className="duel-review-line">{t('duel.correctAnswer')} <strong>{correctText}</strong></p>
                  {q.explanation && <p className="duel-review-note">{q.explanation}</p>}
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  const inMatch = Boolean(activeDuelId && !isInviteRoute(activeDuelId));

  return (
    <div className="duel-page">
      <div className="duel-header">
        <button className="back-btn" onClick={() => (inMatch ? backToLobby() : onClose())}><Icon name="arrowLeft" size={18} /> {inMatch ? t('duel.backToLobby') : t('common.back')}</button>
        <div className="duel-title-row">
          <div>
            <h1><Icon name="swords" size={24} /> Quiz Duel</h1>
            <p>{t('duel.subtitle')}</p>
          </div>
          {inMatch && <button className="quiz-nav-btn secondary" onClick={backToLobby}>{t('duel.lobby')}</button>}
        </div>
      </div>

      {notice && <div className={`social-notice ${notice.type}`}>{notice.text}</div>}

      {loading ? <div className="badges-loading"><div className="loading-spinner" /><p>{t('duel.loading')}</p></div>
        : (inMatch ? renderMatch() : renderLobby())}
    </div>
  );
};
