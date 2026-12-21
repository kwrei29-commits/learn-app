import { useEffect, useMemo, useRef, useState } from 'react';
import { api } from '../../services/api';
import { LEARNING_CATEGORIES } from '../../data/learningCategories';
import { Icon } from '../UI/Icon';
import { useUserProgress } from '../../hooks/useUserProgress';
import './Social.css';

// Ekstrak pesan error secara aman dari berbagai bentuk respons error (ApiError,
// Error, atau object mentah dari API). Selalu mengembalikan string.
const getErrorMessage = (err) => {
  if (!err) return 'Terjadi kesalahan.';
  if (typeof err.message === 'string' && err.message) return err.message;
  if (typeof err === 'object') {
    if (typeof err.message === 'string' && err.message) return err.message;
    if (typeof err.error === 'string' && err.error) return err.error;
    if (typeof err.detail === 'string' && err.detail) return err.detail;
    return JSON.stringify(err);
  }
  return String(err);
};

const setErrorNotice = (setNotice, err, fallback) => {
  setNotice({ type: 'error', text: getErrorMessage(err) || fallback || 'Terjadi kesalahan.' });
};

const DIFFS = [
  { value: 'easy', label: 'Easy' },
  { value: 'medium', label: 'Medium' },
  { value: 'hard', label: 'Hard' },
];

const Avatar = ({ user, size = 44 }) => (
  <div className="social-avatar" style={{ width: size, height: size }}>
    {user?.avatarUrl ? <img src={user.avatarUrl} alt="" /> : <span>{(user?.fullName || user?.username || '?').charAt(0).toUpperCase()}</span>}
    <span className={`presence-dot ${user?.isOnline ? 'online' : 'offline'}`} aria-label={user?.isOnline ? 'Online' : 'Offline'} />
  </div>
);

export const DuelPage = ({ duelId: initialDuelId = null, onClose, onNavigate }) => {
  const { recordDuelResult } = useUserProgress();
  const [friends, setFriends] = useState([]);
  const [invites, setInvites] = useState([]);
  const [history, setHistory] = useState([]);
  const [summary, setSummary] = useState({ total: 0, wins: 0, losses: 0, draws: 0, winRate: 0 });
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState(null);

  const [opponentId, setOpponentId] = useState('');
  const [categoryId, setCategoryId] = useState('matematika');
  const [difficulty, setDifficulty] = useState('easy');
  const [creating, setCreating] = useState(false);

  const [activeDuelId, setActiveDuelId] = useState(initialDuelId);
  const [duelState, setDuelState] = useState(null);
  const [answering, setAnswering] = useState(false);
  const [nowMs, setNowMs] = useState(Date.now());
  const pollRef = useRef(null);
  const [showVS, setShowVS] = useState(false);
  const lastStatusRef = useRef(null);

  const loadLobby = async () => {
    try {
      const [f, n, d] = await Promise.all([api.listFriends(), api.listNotifications(), api.listDuels()]);
      setFriends(f.friends || []);
      setInvites(n.duelInvites || []);
      setHistory(d.duels || []);
      setSummary(d.summary || { total: 0, wins: 0, losses: 0, draws: 0, winRate: 0 });
      // preselect invite target from route duel-invite-<userId>
      if (!opponentId && initialDuelId && initialDuelId.startsWith('invite-')) {
        const target = initialDuelId.slice('invite-'.length);
        setOpponentId(target);
        setActiveDuelId(null);
      }
    } catch (e) {
      setErrorNotice(setNotice, e, 'Gagal memuat data duel.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadLobby(); }, []);

  // poll lobby for invites/history
  useEffect(() => {
    if (activeDuelId) return;
    const id = setInterval(loadLobby, 8000);
    return () => clearInterval(id);
  }, [activeDuelId]);

  // poll active duel
  useEffect(() => {
    if (!activeDuelId || activeDuelId.startsWith('invite-')) return;
    let stopped = false;
    const load = async () => {
      try {
        const state = await api.getDuel(activeDuelId);
        if (stopped) return;
        setDuelState(state);
        if (lastStatusRef.current === 'pending' && state?.duel?.status === 'active') setShowVS(true);
        lastStatusRef.current = state?.duel?.status || null;
      } catch (e) {
        if (!stopped) setErrorNotice(setNotice, e, 'Gagal memuat duel.');
      }
    };
    load();
    pollRef.current = setInterval(load, 2000);
    return () => { stopped = true; clearInterval(pollRef.current); };
  }, [activeDuelId]);

  useEffect(() => {
    const id = setInterval(() => setNowMs(Date.now()), 250);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!showVS) return;
    const t = setTimeout(() => setShowVS(false), 1800);
    return () => clearTimeout(t);
  }, [showVS]);

  const createInvite = async () => {
    if (!opponentId) { setNotice({ type: 'error', text: 'Pilih teman dulu.' }); return; }
    setCreating(true);
    try {
      const res = await api.createDuel(opponentId ? { opponentId, categoryId, difficulty } : {});
      setNotice({ type: 'success', text: 'Undangan duel dikirim.' });
      setActiveDuelId(res.duelId);
      await loadLobby();
    } catch (e) {
      setErrorNotice(setNotice, e, 'Gagal membuat undangan duel.');
    } finally { setCreating(false); }
  };

  const acceptInvite = async (id) => {
    try { await api.acceptDuel(id); setActiveDuelId(id); setNotice({ type: 'success', text: 'Duel dimulai!' }); }
    catch (e) { setErrorNotice(setNotice, e, 'Gagal menerima duel.'); }
  };
  const rejectInvite = async (id) => {
    try { await api.rejectDuel(id); setNotice({ type: 'info', text: 'Undangan ditolak.' }); await loadLobby(); }
    catch (e) { setErrorNotice(setNotice, e, 'Gagal menolak duel.'); }
  };

  const duel = duelState?.duel;
  const players = duelState?.players || [];
  const me = players.find((p) => p.isMe);
  const opp = players.find((p) => !p.isMe);
  const questions = duelState?.questions || [];

  const currentIndex = useMemo(() => {
    if (!duel) return 0;
    if (duel.status !== 'active' || !duel.startedAt) return duel.currentIndex || 0;
    const elapsed = Math.floor((nowMs - duel.startedAt) / 1000);
    return Math.min(duel.questionCount - 1, Math.max(0, Math.floor(elapsed / duel.timePerQuestion)));
  }, [duel, nowMs]);

  const currentQuestion = questions.find((q) => q.index === currentIndex) || null;
  const myAnswerForCurrent = currentQuestion?.selectedIndex;
  const timeLeft = useMemo(() => {
    if (!duel || duel.status !== 'active' || !duel.startedAt) return duel?.timePerQuestion || 15;
    const qStart = duel.startedAt + currentIndex * duel.timePerQuestion * 1000;
    return Math.max(0, Math.ceil((qStart + duel.timePerQuestion * 1000 - nowMs) / 1000));
  }, [duel, currentIndex, nowMs]);

  const submitAnswer = async (selectedIndex) => {
    if (!duel || !currentQuestion || answering) return;
    if (currentQuestion.selectedIndex !== null && currentQuestion.selectedIndex !== undefined) return;
    setAnswering(true);
    try {
      const res = await api.answerDuel(duel.id, { questionIndex: currentIndex, selectedIndex });
      if (res.state) setDuelState(res.state);
    } catch (e) {
      setErrorNotice(setNotice, e, 'Gagal mengirim jawaban.');
    } finally { setAnswering(false); }
  };

  // When duel finished, refresh lobby/history and record local duel stats for achievements
  useEffect(() => {
    if (duel?.status === 'finished' && duelState) {
      recordDuelResult({ ...duel, players: duelState.players });
      loadLobby();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [duel?.status, duel?.id]);

  const backToLobby = () => { setActiveDuelId(null); setDuelState(null); setNotice(null); loadLobby(); };

  const renderLobby = () => (
    <div className="duel-grid">
      <div className="duel-panel">
        <h2><Icon name="swords" size={18} /> Tantang Teman</h2>
        <div className="duel-setup">
          <label>
            <div className="social-card-meta" style={{ marginBottom: 6 }}>Teman</div>
            <select className="duel-select" value={opponentId} onChange={(e) => setOpponentId(e.target.value)}>
              <option value="">Pilih teman...</option>
              {friends.map((f) => <option key={f.id} value={f.id}>{f.fullName || f.username} (@{f.username}) {f.isOnline ? '• online' : ''}</option>)}
            </select>
          </label>
          <label>
            <div className="social-card-meta" style={{ marginBottom: 6 }}>Kategori</div>
            <select className="duel-select" value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
              {LEARNING_CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </label>
          <label>
            <div className="social-card-meta" style={{ marginBottom: 6 }}>Kesulitan</div>
            <select className="duel-select" value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
              {DIFFS.map((d) => <option key={d.value} value={d.value}>{d.label}</option>)}
            </select>
          </label>
          <button className="quiz-start-btn" onClick={createInvite} disabled={creating || !opponentId}>
            <Icon name="swords" size={18} /> {creating ? 'Mengirim...' : 'Kirim Tantangan'}
          </button>
          {friends.length === 0 && <p className="quiz-auth-note">Kamu belum punya teman. Tambah teman dulu di menu Teman.</p>}
        </div>
      </div>

      <div className="duel-panel">
        <h2><Icon name="sparkle" size={18} /> Undangan Masuk</h2>
        <div className="duel-invite-list">
          {invites.length === 0 ? <div className="social-empty">Belum ada undangan duel.</div> : invites.map((inv) => (
            <div key={inv.id} className="duel-invite-card">
              <Avatar user={inv.from} size={42} />
              <div className="duel-invite-meta">
                <div className="duel-invite-name">{inv.from.fullName || inv.from.username}</div>
                <div className="duel-invite-sub">{inv.categoryId} • {inv.difficulty} • 10 soal</div>
              </div>
              <div className="social-actions">
                <button className="quiz-nav-btn primary" onClick={() => acceptInvite(inv.id)}>Terima</button>
                <button className="quiz-nav-btn secondary" onClick={() => rejectInvite(inv.id)}>Tolak</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="duel-panel" style={{ gridColumn: '1 / -1' }}>
        <h2><Icon name="chart" size={18} /> Riwayat Duel</h2>
        <div className="duel-stats">
          <div className="duel-stat"><span className="v">{summary.total}</span><span className="l">Total</span></div>
          <div className="duel-stat"><span className="v">{summary.wins}</span><span className="l">Menang</span></div>
          <div className="duel-stat"><span className="v">{summary.losses}</span><span className="l">Kalah</span></div>
          <div className="duel-stat"><span className="v">{summary.winRate}%</span><span className="l">Win Rate</span></div>
        </div>
        <div className="duel-history-list">
          {history.length === 0 ? <div className="social-empty">Belum ada riwayat duel.</div> : history.filter((d) => d.status !== 'rejected').map((d) => {
            const label = d.status === 'pending' ? 'Pending' : d.status === 'active' ? 'Aktif' : (!d.winnerId ? 'Seri' : (d.myScore > d.oppScore ? 'Menang' : d.myScore < d.oppScore ? 'Kalah' : 'Seri'));
            const cls = d.status !== 'finished' ? 'draw' : (!d.winnerId ? 'draw' : (d.myScore > d.oppScore ? 'win' : d.myScore < d.oppScore ? 'lose' : 'draw'));
            return (
              <div key={d.id} className="duel-history-item">
                <div className="duel-history-main">
                  <div className="duel-history-name">vs {d.opponent?.fullName || d.opponent?.username || 'Lawan'}</div>
                  <div className="duel-history-sub">{d.categoryId} • {d.difficulty} • Skor {d.myScore}-{d.oppScore}</div>
                </div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  {d.status === 'active' || d.status === 'pending' ? <button className="quiz-nav-btn secondary" onClick={() => setActiveDuelId(d.id)}>Buka</button> : null}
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
    if (!duel) return <div className="badges-loading"><div className="loading-spinner" /><p>Memuat duel...</p></div>;
    const waiting = duel.status === 'pending';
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
              <h3 style={{ margin: 0, color: 'var(--text-primary)' }}>{me?.fullName || 'Kamu'} vs {opp?.fullName || 'Lawan'}</h3>
              <p style={{ marginTop: 8, color: 'var(--text-secondary)' }}>Duel dimulai!</p>
            </div>
          </div>
        )}

        <div className="duel-vs">
          <div className="duel-vs-player">
            <Avatar user={me} size={48} />
            <div>
              <div className="duel-vs-name">{me?.fullName || 'Kamu'}</div>
              <div className="duel-vs-meta">Lv {me?.level || 1} • {me?.isOnline ? 'Online' : 'Offline'}</div>
            </div>
          </div>
          <div className="duel-vs-badge">VS</div>
          <div className="duel-vs-player right">
            <Avatar user={opp} size={48} />
            <div>
              <div className="duel-vs-name">{opp?.fullName || 'Lawan'}</div>
              <div className="duel-vs-meta">Lv {opp?.level || 1} • {opp?.isOnline ? 'Online' : 'Offline'}</div>
            </div>
          </div>
        </div>

        <div className="duel-live-score">
          <div className="duel-score-card me"><span className="duel-score-name">{me?.fullName || 'Kamu'} • {me?.correctCount || 0}/{duel.questionCount} benar</span><span className="duel-score-val">{me?.score || 0}</span></div>
          <div className="duel-score-card"><span className="duel-score-name">{opp?.fullName || 'Lawan'} • {opp?.correctCount || 0}/{duel.questionCount} benar</span><span className="duel-score-val">{opp?.score || 0}</span></div>
        </div>

        {waiting && (
          <div className="duel-wait">
            <h2>Menunggu lawan menerima...</h2>
            <p>Undangan duel sudah dikirim. Halaman ini akan update otomatis.</p>
            <button className="quiz-nav-btn secondary" style={{ marginTop: 16 }} onClick={backToLobby}>Kembali ke Lobby</button>
          </div>
        )}

        {!waiting && !finished && currentQuestion && (
          <div className="quiz-question-card anim-in" key={currentQuestion.index}>
            <div className="duel-q-meta">
              <span>Soal {currentIndex + 1} / {duel.questionCount} • {duel.categoryId} • {duel.difficulty}</span>
              <span className="duel-countdown"><Icon name="timer" size={15} /> {timeLeft}s</span>
            </div>
            <h2 className="quiz-question-text">{currentQuestion.prompt}</h2>
            <div className="quiz-options">
              {currentQuestion.options.map((opt, i) => {
                const selected = myAnswerForCurrent === i;
                const locked = myAnswerForCurrent !== null && myAnswerForCurrent !== undefined;
                const showCorrect = locked && currentQuestion.correctIndex !== null;
                const cls = selected ? (showCorrect ? (i === currentQuestion.correctIndex ? 'selected' : 'selected') : 'selected') : '';
                return (
                  <button key={i} className={`quiz-option ${cls}`} disabled={locked || answering || timeLeft <= 0} onClick={() => submitAnswer(i)}>
                    <span className="quiz-option-letter">{String.fromCharCode(65 + i)}</span>
                    <span className="quiz-option-text">{opt}</span>
                  </button>
                );
              })}
            </div>
            {myAnswerForCurrent !== null && myAnswerForCurrent !== undefined && (
              <p className="quiz-claim-note" style={{ marginTop: 14 }}>
                Jawaban terkunci. {currentQuestion.correctIndex !== null ? (currentQuestion.isCorrect ? 'Benar! ✅' : `Kurang tepat. Jawaban benar: ${currentQuestion.options[currentQuestion.correctIndex]}`) : 'Menunggu hasil soal...'}
              </p>
            )}
            <p className="quiz-claim-note" style={{ marginTop: 8 }}>Skor update real-time (polling server). Soal berganti otomatis mengikuti timer server.</p>
          </div>
        )}

        {finished && (
          <div className={`duel-result-banner ${myWin ? 'duel-result-win' : myLose ? 'duel-result-lose' : ''}`}>
            <div className="duel-vs-badge" style={{ margin: '0 auto 10px' }}>{myWin ? '🏆' : draw ? '🤝' : '⚔️'}</div>
            <h2>{myWin ? 'Victory!' : draw ? 'Seri!' : 'Defeat'}</h2>
            <p>{myWin ? 'Kamu menang duel ini.' : draw ? 'Skor kalian sama.' : 'Kamu kalah, tapi tetap dapat XP partisipasi.'}</p>
            <div className="quiz-result-stats" style={{ marginTop: 20 }}>
              <div className="quiz-result-stat"><span className="v">{me?.score || 0}</span><span className="l">Skor Kamu</span></div>
              <div className="quiz-result-stat"><span className="v">{opp?.score || 0}</span><span className="l">Skor Lawan</span></div>
              <div className="quiz-result-stat reward"><span className="v">+{me?.rewardXP || 0} XP</span><span className="l">+{me?.rewardCoins || 0} koin</span></div>
              <div className="quiz-result-stat"><span className="v">{me?.correctCount || 0}/{duel.questionCount}</span><span className="l">Benar</span></div>
            </div>
            <div className="quiz-result-actions">
              <button className="quiz-nav-btn secondary" onClick={backToLobby}>Kembali ke Lobby</button>
              <button className="quiz-nav-btn primary" onClick={() => onNavigate('friends')}>Lihat Teman</button>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="duel-page">
      <div className="duel-header">
        <button className="back-btn" onClick={() => (activeDuelId && !String(activeDuelId).startsWith('invite-') ? backToLobby() : onClose())}><Icon name="arrowLeft" size={18} /> {activeDuelId && !String(activeDuelId).startsWith('invite-') ? 'Kembali ke Lobby' : 'Kembali'}</button>
        <div className="duel-title-row">
          <div>
            <h1><Icon name="swords" size={24} /> Quiz Duel</h1>
            <p>Tantang teman 1v1. Jawaban & skor divalidasi server secara real-time.</p>
          </div>
          {activeDuelId && !String(activeDuelId).startsWith('invite-') && <button className="quiz-nav-btn secondary" onClick={backToLobby}>Lobby</button>}
        </div>
      </div>

      {notice && <div className={`social-notice ${notice.type}`}>{notice.text}</div>}

      {loading ? <div className="badges-loading"><div className="loading-spinner" /><p>Memuat...</p></div>
        : (activeDuelId && !String(activeDuelId).startsWith('invite-') ? renderMatch() : renderLobby())}
    </div>
  );
};
