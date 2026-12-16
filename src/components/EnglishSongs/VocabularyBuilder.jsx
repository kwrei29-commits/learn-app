import { useState } from 'react';
import { Card } from '../../components/UI/Card';
import { Button } from '../../components/UI/Button';
import './VocabularyBuilder.css';

export const VocabularyBuilder = ({ vocabulary, songTitle }) => {
  const [filter, setFilter] = useState('all');
  const [masteredWords, setMasteredWords] = useState(() => {
    const saved = localStorage.getItem(`vocab-mastered-${songTitle}`);
    return saved ? JSON.parse(saved) : [];
  });
  const [quizMode, setQuizMode] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizAnswer, setQuizAnswer] = useState('');
  const [quizFeedback, setQuizFeedback] = useState(null);
  const [quizScore, setQuizScore] = useState(0);

  const filteredVocab = vocabulary.filter(word => {
    if (filter === 'mastered') return masteredWords.includes(word.word);
    if (filter === 'learning') return !masteredWords.includes(word.word);
    return true;
  });

  const toggleMastered = (word) => {
    setMasteredWords(prev => {
      const newList = prev.includes(word)
        ? prev.filter(w => w !== word)
        : [...prev, word];
      localStorage.setItem(`vocab-mastered-${songTitle}`, JSON.stringify(newList));
      return newList;
    });
  };

  const startQuiz = () => {
    setQuizMode(true);
    setQuizIndex(0);
    setQuizScore(0);
    setQuizFeedback(null);
    setQuizAnswer('');
  };

  const handleQuizSubmit = () => {
    if (!quizAnswer.trim()) return;
    
    const currentWord = filteredVocab[quizIndex];
    const isCorrect = quizAnswer.toLowerCase().trim() === currentWord.meaning.toLowerCase().trim();
    
    setQuizFeedback({ isCorrect, correctMeaning: currentWord.meaning });
    if (isCorrect) setQuizScore(s => s + 1);
    
    setTimeout(() => {
      if (quizIndex < filteredVocab.length - 1) {
        setQuizIndex(i => i + 1);
        setQuizAnswer('');
        setQuizFeedback(null);
      } else {
        setQuizFeedback({ ...quizFeedback, finished: true });
      }
    }, 1500);
  };

  const isMastered = (word) => masteredWords.includes(word.word);

  if (quizMode && filteredVocab.length > 0) {
    const currentWord = filteredVocab[quizIndex];
    const progress = ((quizIndex + 1) / filteredVocab.length) * 100;

    return (
      <Card variant="elevated" padding="lg" className="vocab-quiz">
        <div className="quiz-header">
          <h3>🎯 Kuis Vocabulary: {songTitle}</h3>
          <div className="quiz-progress">
            <div className="quiz-progress-bar">
              <div className="quiz-progress-fill" style={{ width: `${progress}%` }}></div>
            </div>
            <span>{quizIndex + 1} / {filteredVocab.length}</span>
          </div>
        </div>

        <div className="quiz-question">
          <div className="quiz-word">
            <span className="quiz-word-en">{currentWord.word}</span>
            <span className="quiz-word-pronunciation">[{currentWord.pronunciation}]</span>
          </div>
          <p className="quiz-prompt">Artinya apa?</p>
        </div>

        {quizFeedback && !quizFeedback.finished ? (
          <div className={`quiz-feedback ${quizFeedback.isCorrect ? 'correct' : 'wrong'}`}>
            {quizFeedback.isCorrect ? '✅ Benar!' : `❌ Salah! Jawaban: ${quizFeedback.correctMeaning}`}
          </div>
        ) : (
          <>
            <input
              type="text"
              value={quizAnswer}
              onChange={(e) => setQuizAnswer(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleQuizSubmit()}
              placeholder="Ketik arti dalam bahasa Indonesia..."
              className="quiz-input"
              autoFocus
              disabled={!!quizFeedback}
            />
            <Button 
              variant="primary" 
              size="lg" 
              onClick={handleQuizSubmit}
              disabled={!quizAnswer.trim() || !!quizFeedback}
              fullWidth
            >
              {quizFeedback ? 'Selanjutnya →' : 'Jawab'}
            </Button>
          </>
        )}

        {quizFeedback?.finished && (
          <div className="quiz-results">
            <h4>🏁 Kuis Selesai!</h4>
            <div className="final-score">
              Skor: {quizScore} / {filteredVocab.length} ({Math.round((quizScore / filteredVocab.length) * 100)}%)
            </div>
            <div className="quiz-actions">
              <Button variant="primary" onClick={() => { setQuizMode(false); setQuizIndex(0); setQuizScore(0); }} fullWidth>
                Kembali ke Daftar
              </Button>
              <Button variant="secondary" onClick={() => { setQuizIndex(0); setQuizScore(0); setQuizFeedback(null); setQuizAnswer(''); }} fullWidth>
                Ulangi Kuis
              </Button>
            </div>
          </div>
        )}

        <Button variant="ghost" onClick={() => setQuizMode(false)} fullWidth>
          Batal
        </Button>
      </Card>
    );
  }

  return (
    <div className="vocabulary-builder">
      <div className="vocab-header">
        <div>
          <h3>📚 Vocabulary: {songTitle}</h3>
          <p>{vocabulary.length} kata • {masteredWords.length} dikuasai</p>
        </div>
        <Button variant="primary" onClick={startQuiz} disabled={vocabulary.length === 0}>
          🎯 Mulai Kuis
        </Button>
      </div>

      <div className="vocab-filters">
        {['all', 'learning', 'mastered'].map(f => (
          <button
            key={f}
            className={`vocab-filter ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f === 'all' ? '📋 Semua' : f === 'learning' ? '📖 Belajar' : '✅ Dikuasai'}
            <span className="filter-count">
              {f === 'all' ? vocabulary.length : f === 'learning' ? vocabulary.length - masteredWords.length : masteredWords.length}
            </span>
          </button>
        ))}
      </div>

      <div className="vocab-list">
        {filteredVocab.map((word) => (
          <VocabCard 
            key={word.word} 
            word={word} 
            isMastered={isMastered(word.word)}
            onToggle={() => toggleMastered(word.word)}
          />
        ))}
        
        {filteredVocab.length === 0 && (
          <div className="vocab-empty">
            {filter === 'mastered' ? 'Belum ada kata yang dikuasai. Mulai belajar!' : 'Semua kata sudah dikuasai! 🎉'}
          </div>
        )}
      </div>
    </div>
  );
};

const VocabCard = ({ word, isMastered, onToggle }) => (
  <Card variant="default" padding="md" className={`vocab-card ${isMastered ? 'mastered' : ''}`}>
    <div className="vocab-main">
      <div className="vocab-word-info">
        <div className="vocab-word-row">
          <span className="vocab-word-en">{word.word}</span>
          <span className="vocab-pronunciation">[{word.pronunciation}]</span>
          {isMastered && <span className="mastered-badge">✅ Dikuasai</span>}
        </div>
        <div className="vocab-meaning">{word.meaning}</div>
      </div>
      <button
        className={`mastery-toggle ${isMastered ? 'mastered' : ''}`}
        onClick={onToggle}
        aria-label={isMastered ? 'Tandai belum dikuasai' : 'Tandai dikuasai'}
      >
        {isMastered ? '✓' : '○'}
      </button>
    </div>
    
    <div className="vocab-actions">
      <button className="vocab-action-btn" title="Dengarkan pengucapan">
        🔊
      </button>
      <button className="vocab-action-btn" title="Lihat contoh kalimat">
        📝
      </button>
    </div>
  </Card>
);