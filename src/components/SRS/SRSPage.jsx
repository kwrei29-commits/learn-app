// ============ SRS PAGE ============
import { useState } from 'react';
import { SRSReview } from './SRSReview';
import { VocabularyLoader, VocabularyStats } from './VocabularyLoader';
import { FactsLoader, FactsStats } from './FactsLoader';
import { Icon } from '../UI/Icon';
import './SRSReview.css';
import './VocabularyLoader.css';

export function SRSPage({ onClose }) {
  const [namespace, setNamespace] = useState('vocabulary');

  return (
    <div className="srs-page">
      <div className="srs-page-header">
        <h1><Icon name="book" size={26} /> Spaced Repetition</h1>
        <p>Review cerdas dengan algoritma SM-2 untuk hafalan jangka panjang</p>
      </div>

      <div className="srs-tabs">
        <button
          className={`srs-tab ${namespace === 'vocabulary' ? 'active' : ''}`}
          onClick={() => setNamespace('vocabulary')}
        >
          <Icon name="book" size={16} /> Vocabulary
        </button>
        <button
          className={`srs-tab ${namespace === 'facts' ? 'active' : ''}`}
          onClick={() => setNamespace('facts')}
        >
          <Icon name="bulb" size={16} /> Facts &amp; Knowledge
        </button>
        <button
          className={`srs-tab ${namespace === 'multiplication' ? 'active' : ''}`}
          onClick={() => setNamespace('multiplication')}
        >
          <Icon name="x" size={16} /> Perkalian
        </button>
        <button
          className={`srs-tab ${namespace === 'custom' ? 'active' : ''}`}
          onClick={() => setNamespace('custom')}
        >
          <Icon name="settings" size={16} /> Custom
        </button>
      </div>

      {namespace === 'vocabulary' && <VocabularyLoader />}
      {namespace === 'facts' && <FactsLoader />}
      {namespace === 'vocabulary' && <VocabularyStats />}
      {namespace === 'facts' && <FactsStats />}

      <SRSReview namespace={namespace} onComplete={onClose} />
    </div>
  );
}

export default SRSPage;