// ============ FACTS LOADER FOR SRS ============
import { useEffect, useState } from 'react';
import { useFactsSRS } from '../../hooks/useSRS';
import { ALL_FACTS, factsToSRSCards } from '../../data/facts';
import { Icon } from '../UI/Icon';

export function FactsLoader() {
  const { addCards, cards, loading } = useFactsSRS();
  const [loaded, setLoaded] = useState(false);
  const [loadCount, setLoadCount] = useState(0);

  useEffect(() => {
    if (loading || loaded) return;

    const existingCount = cards ? Object.keys(cards).length : 0;
    if (existingCount > 0) {
      setLoaded(true);
      return;
    }

    const batchSize = 20;
    let totalAdded = 0;

    const loadBatch = async (startIndex) => {
      const batch = ALL_FACTS.slice(startIndex, startIndex + batchSize);
      if (batch.length === 0) {
        setLoaded(true);
        return;
      }

      const srsCards = factsToSRSCards(batch);
      const added = addCards(srsCards);
      totalAdded += added;
      setLoadCount(totalAdded);

      setTimeout(() => loadBatch(startIndex + batchSize), 50);
    };

    loadBatch(0);
  }, [loading, loaded, cards, addCards]);

  if (loading) return null;

  return (
    loadCount > 0 && (
      <div className="vocabulary-loader">
        <div className="loader-toast" role="status" aria-live="polite">
          <Icon name="bulb" size={18} />
          <span>Memuat {loadCount} fakta pengetahuan ke SRS...</span>
        </div>
      </div>
    )
  );
}

export function FactsStats() {
  const { stats, dueCount } = useFactsSRS();

  if (!stats) return null;

  return (
    <div className="vocabulary-stats">
      <h4><Icon name="bulb" size={17} /> Facts &amp; Knowledge SRS</h4>
      <div className="stats-row">
        <div className="stat">
          <span className="stat-value">{stats.total}</span>
          <span className="stat-label">Total Fakta</span>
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

export default FactsLoader;