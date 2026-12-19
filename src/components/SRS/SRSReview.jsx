// ============ SRS REVIEW COMPONENT ============
import { useState, useEffect, useCallback } from 'react';
import { useSRS } from '../../hooks/useSRS';
import { Card } from '../UI/Card';
import { Button } from '../UI/Button';
import { Icon } from '../UI/Icon';

const QUALITY_BUTTONS = [
  { quality: 0, label: 'Lagi', color: 'danger', short: '1' },
  { quality: 3, label: 'Sulit', color: 'warning', short: '2' },
  { quality: 4, label: 'Baik', color: 'success', short: '3' },
  { quality: 5, label: 'Mudah', color: 'primary', short: '4' }
];

export function SRSReview({ namespace = 'default', onComplete }) {
  const {
    cards,
    loading,
    reviewQueue,
    currentCard,
    sessionStats,
    dueCount,
    stats,
    startReviewSession,
    resumeSession,
    reviewCard,
    skipCard,
    endSession,
    addCard,
  } = useSRS(namespace);

  const [showAnswer, setShowAnswer] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [lastResult, setLastResult] = useState(null);
  const [sessionStarted, setSessionStarted] = useState(false);
  const [keyboardEnabled, setKeyboardEnabled] = useState(true);

  // Try to resume session on mount
  useEffect(() => {
    const resumed = resumeSession();
    if (resumed && resumed.queue?.length > 0) {
      setSessionStarted(true);
    }
  }, [resumeSession]);

  // Handle keyboard shortcuts
  useEffect(() => {
    if (!keyboardEnabled || !sessionStarted || !currentCard || showResult) return;

    const handleKeyDown = (e) => {
      // Number keys 1-4 for quality ratings
      if (e.key >= '1' && e.key <= '4') {
        const idx = parseInt(e.key) - 1;
        if (QUALITY_BUTTONS[idx]) {
          handleReview(QUALITY_BUTTONS[idx].quality);
        }
      }
      // Space/Enter to show answer
      if ((e.key === ' ' || e.key === 'Enter') && !showAnswer) {
        e.preventDefault();
        setShowAnswer(true);
      }
      // 's' to skip
      if (e.key === 's' || e.key === 'S') {
        handleSkip();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [keyboardEnabled, sessionStarted, currentCard, showAnswer, showResult, resumeSession]);

  const handleReview = useCallback((quality) => {
    if (!currentCard) return;

    const result = reviewCard(quality);
    if (result) {
      setLastResult({
        quality,
        label: QUALITY_LABELS[quality]?.label || 'Unknown',
        color: QUALITY_LABELS[quality]?.color || '#666',
        nextCard: result.nextCard,
        isComplete: result.isComplete,
        stats: result.stats
      });
      setShowAnswer(false);
      setShowResult(true);

      // Auto-advance after 1.5s
      setTimeout(() => {
        setShowResult(false);
        if (result.isComplete) {
          handleSessionComplete();
        }
      }, 1500);
    }
  }, [currentCard, reviewCard, QUALITY_LABELS]);

  const handleSkip = useCallback(() => {
    skipCard();
    setShowAnswer(false);
    setShowResult(false);
  }, [skipCard]);

  const handleSessionComplete = useCallback(() => {
    const finalStats = endSession();
    setSessionStarted(false);
    setKeyboardEnabled(false);
    if (onComplete) onComplete(finalStats);
  }, [endSession, onComplete]);

  const handleStartSession = useCallback(() => {
    const { queue } = startReviewSession({ limit: 20 });
    if (queue.length > 0) {
      setSessionStarted(true);
      setKeyboardEnabled(true);
      setShowAnswer(false);
      setShowResult(false);
    } else {
      alert('Tidak ada kartu yang harus direview saat ini!');
    }
  }, [startReviewSession]);

  const handleShowAnswer = useCallback(() => {
    setShowAnswer(true);
  }, []);

  if (loading) {
    return (
      <div className="srs-review loading">
        <div className="spinner" aria-label="Memuat..." />
      </div>
    );
  }

  // No cards at all
  if (!cards || Object.keys(cards).length === 0) {
    return (
      <div className="srs-review empty">
        <div className="empty-state">
          <span className="empty-icon"><Icon name="book" size={34} /></span>
          <h3>Belum ada kartu SRS</h3>
          <p>Tambahkan kata atau fakta untuk memulai spaced repetition.</p>
          <Button onClick={() => addCard(`card-${Date.now()}`, { front: 'Contoh', back: 'Example' })}>
            Tambah Contoh
          </Button>
        </div>
      </div>
    );
  }

  // Session complete view
  if (sessionStarted && !currentCard && sessionStats.reviewed > 0) {
    return (
      <div className="srs-review complete">
        <div className="complete-card">
          <h2><Icon name="sparkle" size={24} /> Sesi Selesai!</h2>
          <div className="session-summary">
            <div className="stat-row">
              <span>Direview</span>
              <strong>{sessionStats.reviewed}</strong>
            </div>
            <div className="stat-row">
              <span>Benar</span>
              <strong className="session-good">{sessionStats.correct}</strong>
            </div>
            <div className="stat-row">
              <span>Akurasi</span>
              <strong>{sessionStats.reviewed > 0 ? Math.round((sessionStats.correct / sessionStats.reviewed) * 100) : 0}%</strong>
            </div>
            <div className="stat-row">
              <span>Lagi</span>
              <strong className="session-again">{sessionStats.again}</strong>
            </div>
            <div className="stat-row">
              <span>Sulit</span>
              <strong className="session-hard">{sessionStats.hard}</strong>
            </div>
            <div className="stat-row">
              <span>Baik</span>
              <strong className="session-good">{sessionStats.good}</strong>
            </div>
            <div className="stat-row">
              <span>Mudah</span>
              <strong className="session-easy">{sessionStats.easy}</strong>
            </div>
          </div>
          <div className="complete-actions">
            <Button variant="primary" onClick={handleStartSession}>
              Review Lagi
            </Button>
            <Button variant="secondary" onClick={() => { setSessionStarted(false); setKeyboardEnabled(false); }}>
              Selesai
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Review in progress
  if (sessionStarted && currentCard) {
    const progress = reviewQueue.length > 0
      ? Math.round(((reviewQueue.findIndex(c => c.id === currentCard.id) + 1) / reviewQueue.length) * 100)
      : 0;

    return (
      <div className="srs-review active">
        <div className="review-header">
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <div className="progress-text">
            {reviewQueue.findIndex(c => c.id === currentCard.id) + 1} / {reviewQueue.length}
          </div>
        </div>

        <div className="review-card">
          <div className="card-inner" onClick={showAnswer ? null : handleShowAnswer}>
            <div className="card-front">
              <div className="card-content">
                {currentCard.front || currentCard.question || currentCard.word || 'Kartu kosong'}
              </div>
              {!showAnswer && <div className="tap-hint">Klik atau tekan Spasi untuk lihat jawaban</div>}
            </div>
            {showAnswer && (
              <div className="card-back">
                <div className="card-content">
                  {currentCard.back || currentCard.answer || currentCard.definition || currentCard.translation || 'Tidak ada jawaban'}
                </div>
              </div>
            )}
          </div>
        </div>

        {!showAnswer ? (
          <Button variant="primary" size="lg" fullWidth onClick={handleShowAnswer}>
            Tampilkan Jawaban
          </Button>
        ) : (
          <div className="quality-buttons">
            {QUALITY_BUTTONS.map(({ quality, label, color, short }) => (
              <Button
                key={quality}
                variant={color}
                size="lg"
                fullWidth
                onClick={() => handleReview(quality)}
                className={`quality-btn quality-${quality}`}
              >
                <span className="quality-short">{short}</span>
                <span className="quality-label">{label}</span>
              </Button>
            ))}
          </div>
        )}

        {showResult && lastResult && (
          <div className={`result-feedback quality-${lastResult.quality}`}>
            <span className="result-label">{lastResult.label}</span>
            <span className="result-next">
              {lastResult.isComplete ? 'Sesi selesai!' : `Selanjutnya: ${lastResult.nextCard?.front?.slice(0, 20) || '...'}`}
            </span>
          </div>
        )}

        <div className="review-stats">
          <span>Benar: {sessionStats.correct}/{sessionStats.reviewed}</span>
          <span>Akurasi: {sessionStats.reviewed > 0 ? Math.round((sessionStats.correct / sessionStats.reviewed) * 100) : 0}%</span>
        </div>
      </div>
    );
  }

  // Main menu / not started
  return (
    <div className="srs-review menu">
      <div className="menu-header">
        <h2><Icon name="book" size={24} /> Spaced Repetition</h2>
        <p className="menu-subtitle">Review cerdas dengan algoritma SM-2</p>
      </div>

      <div className="stats-grid">
        <Card className="stat-card">
          <div className="stat-value">{dueCount}</div>
          <div className="stat-label">Jatuh Tempo</div>
        </Card>
        <Card className="stat-card">
          <div className="stat-value">{stats?.total || 0}</div>
          <div className="stat-label">Total Kartu</div>
        </Card>
        <Card className="stat-card">
          <div className="stat-value">{stats?.masteryPercent || 0}%</div>
          <div className="stat-label">Kemahiran</div>
        </Card>
        <Card className="stat-card">
          <div className="stat-value">{stats?.avgEase || 2.5}</div>
          <div className="stat-label">Kemudahan Rata-rata</div>
        </Card>
      </div>

      <div className="menu-actions">
        <Button
          variant="primary"
          size="lg"
          fullWidth
          onClick={handleStartSession}
          disabled={dueCount === 0}
        >
          {dueCount > 0 ? `Mulai Review (${dueCount} kartu)` : 'Tidak Ada Yang Direview'}
        </Button>

        <div className="menu-options">
          <Button variant="outline" onClick={() => startReviewSession({ filterState: 'new', limit: 10 })}>
            Kartu Baru
          </Button>
          <Button variant="outline" onClick={() => startReviewSession({ filterState: 'learning', limit: 10 })}>
            Belajar
          </Button>
          <Button variant="outline" onClick={() => startReviewSession({ filterState: 'review', limit: 10 })}>
            Review
          </Button>
        </div>

        <div className="card-management">
          <h4>Kelola Kartu</h4>
          <div className="card-form">
            <AddCardForm onAdd={addCard} namespace={namespace} />
          </div>
        </div>

        {stats && (
          <div className="stats-detail">
            <h4>Detail Statistik</h4>
            <div className="stats-list">
              <div className="stat-item">
                <span>Baru: {stats.new}</span>
                <span>Belajar: {stats.learning}</span>
                <span>Review: {stats.review}</span>
                <span>Ulang: {stats.relearning}</span>
                <span>Mature: {stats.mature}</span>
              </div>
            </div>

            <div className="workload-preview">
              <h4>Proyeksi 14 Hari</h4>
              <div className="workload-bars">
                {Object.entries(stats.workload || {}).slice(0, 14).map(([date, count]) => (
                  <div key={date} className="workload-bar" title={`${date}: ${count} kartu`}>
                    <div className="workload-fill" style={{ height: `${Math.min(100, (count / (dueCount || 1)) * 100)}%` }} />
                    <span className="workload-date">{date.split('-')[2]}</span>
                    <span className="workload-count">{count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Add card form component
function AddCardForm({ onAdd, namespace }) {
  const [front, setFront] = useState('');
  const [back, setBack] = useState('');
  const [extra, setExtra] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!front.trim() || !back.trim()) return;

    const id = `${namespace}-${Date.now()}`;
    onAdd(id, {
      front: front.trim(),
      back: back.trim(),
      ...(extra.trim() ? JSON.parse(extra) : {})
    });
    setFront('');
    setBack('');
    setExtra('');
  };

  return (
    <form onSubmit={handleSubmit} className="add-card-form">
      <div className="form-row">
        <input
          type="text"
          placeholder="Depan (pertanyaan/kata)"
          value={front}
          onChange={(e) => setFront(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Belakang (jawaban/definisi)"
          value={back}
          onChange={(e) => setBack(e.target.value)}
          required
        />
      </div>
      <textarea
        placeholder='Data tambahan (JSON): {"word": "hello", "translation": "halo", "example": "Hello world"}'
        value={extra}
        onChange={(e) => setExtra(e.target.value)}
        rows={2}
      />
      <Button type="submit" variant="primary" size="sm">
        Tambah Kartu
      </Button>
    </form>
  );
}

export default SRSReview;