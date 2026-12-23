import { useState, useEffect } from 'react';
import { Button } from '../../components/UI/Button';
import { Icon } from '../../components/UI/Icon';
import { subscribeToLeaderboard } from '../../services/leaderboard';
import './Leaderboard.css';

export const Leaderboard = () => {
  const [scores, setScores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error] = useState(null);
  const [username, setUsername] = useState(() => localStorage.getItem('learnhub-username') || '');
  const [filterMode, setFilterMode] = useState('all');
  const [period, setPeriod] = useState('all');
  const [showNameModal, setShowNameModal] = useState(() => !localStorage.getItem('learnhub-username'));

  useEffect(() => {
    const unsubscribe = subscribeToLeaderboard((data) => {
      setScores(data);
      setLoading(false);
    }, 200);
    
    return () => unsubscribe();
  }, []);

  const filteredScores = scores.filter(s => {
    if (period === 'weekly') {
      const t = Number(s.timestamp) || 0;
      if (t < Date.now() - 7 * 24 * 60 * 60 * 1000) return false;
    }
    if (filterMode === 'all') return true;
    if (filterMode === 'practice') return s.mode === 'practice';
    if (filterMode.startsWith('game-')) {
      if (s.mode !== 'game') return false;
      return Number(s.level) === parseInt(filterMode.slice('game-'.length), 10);
    }
    return true;
  });

  // Satu baris per pemain: ambil skor terbaiknya, lalu urutkan menurun.
  const rankedScores = (() => {
    const best = new Map();
    for (const entry of filteredScores) {
      const key = (entry.username || 'Anonim').trim().toLowerCase();
      const previous = best.get(key);
      if (!previous || (Number(entry.score) || 0) > (Number(previous.score) || 0)) best.set(key, entry);
    }
    return [...best.values()].sort((a, b) =>
      (Number(b.score) || 0) - (Number(a.score) || 0) ||
      (Number(a.timestamp) || 0) - (Number(b.timestamp) || 0)
    );
  })();

  const myName = (username || '').trim().toLowerCase();
  const myRank = myName ? rankedScores.findIndex((s) => (s.username || '').trim().toLowerCase() === myName) + 1 : 0;

  const handleSaveName = () => {
    if (username.trim()) {
      localStorage.setItem('learnhub-username', username.trim());
      setShowNameModal(false);
    }
  };

  const getModeLabel = (mode, level) => {
    if (mode === 'practice') {
      return <><Icon name="pencil" size={14} /> Latihan</>;
    }
    if (mode === 'game') {
      return <><Icon name="gamepad" size={14} /> Level {level}</>;
    }
    return mode;
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return '-';
    const date = new Date(timestamp);
    return date.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="leaderboard">
      <div className="leaderboard-header">
        <h2><Icon name="trophy" size={22} /> Leaderboard</h2>
        <div className="header-actions">
          <div className="leaderboard-tabs" role="tablist" aria-label="Periode leaderboard">
            <button role="tab" aria-selected={period === 'weekly'} className={`lb-tab ${period === 'weekly' ? 'active' : ''}`} onClick={() => setPeriod('weekly')}>Mingguan</button>
            <button role="tab" aria-selected={period === 'all'} className={`lb-tab ${period === 'all' ? 'active' : ''}`} onClick={() => setPeriod('all')}>Sepanjang Waktu</button>
          </div>
          <select value={filterMode} onChange={(e) => setFilterMode(e.target.value)} className="filter-select" aria-label="Filter mode leaderboard">
            <option value="all">Semua Mode</option>
            <option value="practice">Latihan Soal</option>
            <option value="game-1">Level 1: Pemula</option>
            <option value="game-2">Level 2: Mudah</option>
            <option value="game-3">Level 3: Sedang</option>
            <option value="game-4">Level 4: Sulit</option>
            <option value="game-5">Level 5: Ahli</option>
            <option value="game-6">Level 6: Master</option>
          </select>
          <Button variant="ghost" size="sm" onClick={() => setShowNameModal(true)}>
            <Icon name="pencil" size={15} /> Ganti Nama
          </Button>
        </div>
      </div>
      {myName && (
        <div className="my-rank-banner" aria-live="polite">
          {myRank > 0 ? <>Peringkat kamu: <strong>#{myRank}</strong> ({period === 'weekly' ? 'mingguan' : 'all-time'})</> : <>Kamu belum masuk ranking periode ini.</>}
        </div>
      )}

      {loading && <div className="loading">Memuat leaderboard...</div>}

      {error && <div className="error">Error: {error}</div>}

      {!loading && !error && (
        <div className="leaderboard-table-container">
          <table className="leaderboard-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Nama</th>
                <th>Mode</th>
                <th>Skor</th>
                <th>Detail</th>
                <th>Waktu</th>
              </tr>
            </thead>
            <tbody>
              {rankedScores.length === 0 ? (
                <tr><td colSpan="6" className="empty">{period === 'weekly' ? 'Belum ada skor minggu ini. Coba lihat "Sepanjang Waktu".' : 'Belum ada skor. Main dulu!'}</td></tr>
              ) : (
                rankedScores.map((score, index) => (
                  <tr key={score.id} className={`${index < 3 ? 'top-3' : ''} ${myName && (score.username || '').trim().toLowerCase() === myName ? 'is-me' : ''}`}>
                    <td className={`rank ${index === 0 ? 'gold' : index === 1 ? 'silver' : index === 2 ? 'bronze' : ''}`}>
                      {index === 0 && <Icon name="trophy" size={18} />}
                      {index === 1 && <Icon name="medal" size={18} />}
                      {index === 2 && <Icon name="medal" size={18} />}
                      {index >= 3 && `#${index + 1}`}
                    </td>
                    <td className="username">{score.username || 'Anonim'}</td>
                    <td className="mode">{getModeLabel(score.mode, score.level)}</td>
                    <td className="score">{score.score?.toLocaleString() || 0}</td>
                    <td className="details">
                      {score.correct !== undefined && (
                        <span className="detail-chip"><Icon name="check" size={12} /> {score.correct}</span>
                      )}
                      {score.wrong !== undefined && (
                        <span className="detail-chip"><Icon name="close" size={12} /> {score.wrong}</span>
                      )}
                      {score.accuracy !== undefined && <span className="detail-chip">{score.accuracy}%</span>}
                      {score.livesLeft !== undefined && (
                        <span className="detail-chip"><Icon name="heart" size={12} /> {score.livesLeft}</span>
                      )}
                      {score.time !== undefined && (
                        <span className="detail-chip"><Icon name="timer" size={12} /> {score.time}s</span>
                      )}
                    </td>
                    <td className="timestamp">{formatDate(score.timestamp)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      <Modal isOpen={showNameModal} onClose={() => setShowNameModal(false)} title="Nama Pemain" size="sm">
        <p style={{marginBottom: '16px'}}>Masukkan nama untuk leaderboard:</p>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Nama kamu..."
          className="name-input"
          autoFocus
          maxLength={20}
          onKeyDown={(e) => e.key === 'Enter' && handleSaveName()}
        />
        <div className="modal-actions">
          <Button variant="primary" onClick={handleSaveName} fullWidth>Simpan</Button>
          <Button variant="ghost" onClick={() => setShowNameModal(false)} fullWidth>Nanti</Button>
        </div>
      </Modal>
    </div>
  );
};

const Modal = ({ isOpen, onClose, title, size = 'md', closeOnOverlay = true, showCloseButton = true, children }) => {
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={closeOnOverlay ? onClose : undefined}>
      <div className={`modal-container modal-${size}`} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{title}</h3>
          {showCloseButton && (
            <button className="modal-close" onClick={onClose} aria-label="Tutup">
              <Icon name="close" size={18} />
            </button>
          )}
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
};