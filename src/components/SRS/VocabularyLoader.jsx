// ============ VOCABULARY LOADER FOR SRS ============
import { useEffect, useState } from 'react';
import { useVocabularySRS } from '../../hooks/useSRS';
import { ALL_VOCABULARY, vocabularyToSRSCards } from '../../data/vocabulary';
import { Icon } from '../UI/Icon';

export function VocabularyLoader() {
  const { addCards, cards, loading } = useVocabularySRS();
  const [loaded, setLoaded] = useState(false);
  const [loadCount, setLoadCount] = useState(0);

  useEffect(() => {
    if (loading || loaded) return;

    // Check if vocabulary already loaded
    const existingCount = cards ? Object.keys(cards).length : 0;
    if (existingCount > 0) {
      setLoaded(true);
      return;
    }

    // Load vocabulary in batches
    const batchSize = 30;
    let totalAdded = 0;

    const loadBatch = async (startIndex) => {
      const batch = ALL_VOCABULARY.slice(startIndex, startIndex + batchSize);
      if (batch.length === 0) {
        setLoaded(true);
        return;
      }

      const srsCards = vocabularyToSRSCards(batch);
      const added = addCards(srsCards);
      totalAdded += added;
      setLoadCount(totalAdded);

      // Load next batch after a small delay
      setTimeout(() => loadBatch(startIndex + batchSize), 50);
    };

    loadBatch(0);
  }, [loading, loaded, cards, addCards]);

  if (loading) return null;

  return (
    loadCount > 0 && (
      <div className="vocabulary-loader">
        <div className="loader-toast" role="status" aria-live="polite">
          <Icon name="book" size={18} />
          <span>Memuat {loadCount} kata vocabulary ke SRS...</span>
        </div>
      </div>
    )
  );
}

export function VocabularyStats() {
  const { stats, dueCount } = useVocabularySRS();

  if (!stats) return null;

  return (
    <div className="vocabulary-stats">
      <h4><Icon name="book" size={17} /> Vocabulary SRS</h4>
      <div className="stats-row">
        <div className="stat">
          <span className="stat-value">{stats.total}</span>
          <span className="stat-label">Total Kata</span>
        </div>
        <div className="stat">
          <span className="stat-value stat-due">{dueCount}</span>
          <span className="stat-label">Jatuh Tempo</span>
        </div>
        <div className="stat">
          <span className="stat-value stat-mature">{stats.mature}</span>
          <span className="stat-label">Mature (≥21 hari)</span>
        </div>
        <div className="stat">
          <span className="stat-value">{stats.masteryPercent}%</span>
          <span className="stat-label">Kemahiran</span>
        </div>
      </div>
    </div>
  );
}

export default VocabularyLoader;