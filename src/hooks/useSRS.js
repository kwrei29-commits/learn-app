// ============ SRS HOOK ============
import { useState, useEffect, useCallback, useRef } from 'react';
import {
  calculateNextReview,
  createNewCard,
  getDueCards,
  getDueCount,
  getCardStats,
  getNextReviewLabel,
  isDue,
  exportCards,
  importCards,
  filterCardsByState,
  getWorkloadProjection,
  QUALITY_RATINGS,
  QUALITY_LABELS
} from '../data/srs';

const SRS_STORAGE_KEY = 'learnhub-srs-cards';
const SRS_SESSION_KEY = 'learnhub-srs-session';

const getDefaultCards = () => ({});

const mergeWithDefaults = (saved) => {
  if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return getDefaultCards();
  return saved;
};

export function useSRS(namespace = 'default') {
  const storageKey = `${SRS_STORAGE_KEY}-${namespace}`;
  const [cards, setCards] = useState(null);
  const [loading, setLoading] = useState(true);
  const [reviewQueue, setReviewQueue] = useState([]);
  const [currentCard, setCurrentCard] = useState(null);
  const [sessionStats, setSessionStats] = useState({
    reviewed: 0,
    correct: 0,
    again: 0,
    hard: 0,
    good: 0,
    easy: 0,
    startedAt: null
  });

  const cardsRef = useRef(null);
  const reviewQueueRef = useRef(null);
  const sessionStatsRef = useRef(null);

  // Load cards from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      const parsed = saved ? JSON.parse(saved) : null;
      const merged = mergeWithDefaults(parsed);
      cardsRef.current = merged;
      setCards(merged);
    } catch (e) {
      console.error('Failed to load SRS cards:', e);
      cardsRef.current = getDefaultCards();
      setCards(getDefaultCards());
    }
    setLoading(false);
  }, [storageKey]);

  // Sync refs
  useEffect(() => {
    cardsRef.current = cards;
  }, [cards]);

  useEffect(() => {
    reviewQueueRef.current = reviewQueue;
  }, [reviewQueue]);

  useEffect(() => {
    sessionStatsRef.current = sessionStats;
  }, [sessionStats]);

  // Save to localStorage
  const saveCards = useCallback((newCards) => {
    cardsRef.current = newCards;
    setCards(newCards);
    try {
      localStorage.setItem(storageKey, JSON.stringify(newCards));
    } catch (e) {
      console.error('Failed to save SRS cards:', e);
    }
  }, [storageKey]);

  // Add a new card (word, fact, etc.)
  const addCard = useCallback((id, data = {}) => {
    if (!cardsRef.current) return;
    const existing = cardsRef.current[id];
    if (existing) return existing; // Don't overwrite

    const newCard = {
      ...createNewCard(),
      ...data,
      id
    };

    const updated = { ...cardsRef.current, [id]: newCard };
    saveCards(updated);
    return newCard;
  }, [saveCards]);

  // Add multiple cards at once
  const addCards = useCallback((cardList) => {
    if (!cardsRef.current) return;
    const updated = { ...cardsRef.current };
    let added = 0;

    for (const { id, ...data } of cardList) {
      if (!updated[id]) {
        updated[id] = { ...createNewCard(), ...data, id };
        added++;
      }
    }

    if (added > 0) {
      saveCards(updated);
    }
    return added;
  }, [saveCards]);

  // Remove a card
  const removeCard = useCallback((id) => {
    if (!cardsRef.current) return;
    const updated = { ...cardsRef.current };
    delete updated[id];
    saveCards(updated);
  }, [saveCards]);

  // Update card data (non-SRS fields)
  const updateCardData = useCallback((id, data) => {
    if (!cardsRef.current || !cardsRef.current[id]) return;
    const updated = { ...cardsRef.current };
    updated[id] = { ...updated[id], ...data };
    saveCards(updated);
  }, [saveCards]);

  // Start a review session
  const startReviewSession = useCallback((options = {}) => {
    if (!cardsRef.current) return { queue: [], stats: null };

    const {
      limit = 20,
      shuffle = true,
      filterState = null // 'due', 'new', 'learning', 'review', 'relearning'
    } = options;

    let queue = getDueCards(cardsRef.current);

    if (filterState) {
      queue = filterCardsByState(cardsRef.current, filterState);
    }

    if (shuffle) {
      queue = [...queue].sort(() => Math.random() - 0.5);
    }

    queue = queue.slice(0, limit);

    const newQueue = queue.map(({ id, ...card }) => ({ id, ...card }));
    const newStats = {
      reviewed: 0,
      correct: 0,
      again: 0,
      hard: 0,
      good: 0,
      easy: 0,
      startedAt: Date.now()
    };

    reviewQueueRef.current = newQueue;
    sessionStatsRef.current = newStats;
    setReviewQueue(newQueue);
    setSessionStats(newStats);
    setCurrentCard(newQueue[0] || null);

    // Save session for recovery
    try {
      localStorage.setItem(SRS_SESSION_KEY, JSON.stringify({
        queue: newQueue,
        stats: newStats,
        currentIndex: 0,
        namespace
      }));
    } catch (e) {
      console.error('Failed to save session:', e);
    }

    return { queue: newQueue, stats: newStats };
  }, []);

  // Resume previous session
  const resumeSession = useCallback(() => {
    try {
      const saved = localStorage.getItem(SRS_SESSION_KEY);
      if (!saved) return null;

      const session = JSON.parse(saved);
      if (session.namespace !== namespace) return null;

      reviewQueueRef.current = session.queue || [];
      sessionStatsRef.current = session.stats || {
        reviewed: 0, correct: 0, again: 0, hard: 0, good: 0, easy: 0, startedAt: Date.now()
      };
      setReviewQueue(session.queue || []);
      setSessionStats(session.stats || {
        reviewed: 0, correct: 0, again: 0, hard: 0, good: 0, easy: 0, startedAt: Date.now()
      });
      setCurrentCard(session.queue?.[session.currentIndex || 0] || null);

      return session;
    } catch (e) {
      console.error('Failed to resume session:', e);
      return null;
    }
  }, [namespace]);

  // Review current card with quality rating
  const reviewCard = useCallback((quality) => {
    if (!cardsRef.current || !currentCard) return null;

    const { id, ...card } = currentCard;
    const updatedCard = calculateNextReview(card, quality);

    // Update cards
    const updatedCards = { ...cardsRef.current, [id]: updatedCard };
    saveCards(updatedCards);

    // Update session stats
    const newStats = { ...sessionStatsRef.current };
    newStats.reviewed += 1;
    if (quality >= 3) newStats.correct += 1;
    if (quality === QUALITY_RATINGS.AGAIN) newStats.again += 1;
    if (quality === QUALITY_RATINGS.HARD) newStats.hard += 1;
    if (quality === QUALITY_RATINGS.GOOD) newStats.good += 1;
    if (quality === QUALITY_RATINGS.EASY) newStats.easy += 1;

    sessionStatsRef.current = newStats;
    setSessionStats(newStats);

    // Move to next card
    const currentQueue = reviewQueueRef.current || [];
    const currentIndex = currentQueue.findIndex(c => c.id === id);
    const nextIndex = currentIndex + 1;
    const nextCard = nextIndex < currentQueue.length ? currentQueue[nextIndex] : null;

    // Update session
    const updatedSession = {
      queue: currentQueue,
      stats: newStats,
      currentIndex: nextIndex,
      namespace
    };

    try {
      localStorage.setItem(SRS_SESSION_KEY, JSON.stringify(updatedSession));
    } catch (e) {
      console.error('Failed to save session:', e);
    }

    setCurrentCard(nextCard);

    // Return result for UI feedback
    return {
      card: updatedCard,
      quality,
      label: QUALITY_LABELS[quality]?.label || 'Unknown',
      nextCard,
      isComplete: !nextCard,
      stats: newStats
    };
  }, [currentCard, saveCards]);

  // Skip current card (mark as "again" but don't count in stats)
  const skipCard = useCallback(() => {
    if (!currentCard) return;
    // Just move to next without updating SRS
    const currentQueue = reviewQueueRef.current || [];
    const currentIndex = currentQueue.findIndex(c => c.id === currentCard.id);
    const nextIndex = currentIndex + 1;
    const nextCard = nextIndex < currentQueue.length ? currentQueue[nextIndex] : null;

    if (nextCard) {
      setCurrentCard(nextCard);

      // Update session index
      const updatedSession = {
        queue: currentQueue,
        stats: sessionStatsRef.current,
        currentIndex: nextIndex,
        namespace
      };
      try {
        localStorage.setItem(SRS_SESSION_KEY, JSON.stringify(updatedSession));
      } catch (e) {
        console.error('Failed to save session:', e);
      }
    }
  }, [currentCard, namespace]);

  // End session and clear
  const endSession = useCallback(() => {
    const finalStats = sessionStatsRef.current;
    reviewQueueRef.current = [];
    sessionStatsRef.current = {
      reviewed: 0, correct: 0, again: 0, hard: 0, good: 0, easy: 0, startedAt: null
    };
    setReviewQueue([]);
    setSessionStats({
      reviewed: 0, correct: 0, again: 0, hard: 0, good: 0, easy: 0, startedAt: null
    });
    setCurrentCard(null);

    try {
      localStorage.removeItem(SRS_SESSION_KEY);
    } catch (e) {
      console.error('Failed to clear session:', e);
    }

    return finalStats;
  }, []);

  // Get due count for badge
  const dueCount = cards ? getDueCount(cards) : 0;
  const stats = cards ? getCardStats(cards) : null;
  const workload = cards ? getWorkloadProjection(cards, 14) : {};

  // Computed values for current card
  const currentCardDueLabel = currentCard ? getNextReviewLabel(currentCard) : null;
  const currentCardState = currentCard ?
    (currentCard.repetitions === 0 ? 'new' :
     currentCard.lastQuality < 3 ? 'relearning' :
     currentCard.repetitions < 2 ? 'learning' : 'review') : null;

  return {
    // State
    cards,
    loading,
    reviewQueue,
    currentCard,
    sessionStats,

    // Counts
    dueCount,
    stats,
    workload,

    // Current card info
    currentCardDueLabel,
    currentCardState,
    progress: reviewQueue.length > 0 ?
      Math.round(((reviewQueue.length - reviewQueue.findIndex(c => c.id === currentCard?.id) - 1) / reviewQueue.length) * 100) : 0,

    // Actions
    addCard,
    addCards,
    removeCard,
    updateCardData,
    startReviewSession,
    resumeSession,
    reviewCard,
    skipCard,
    endSession,
    saveCards,

    // Utils
    calculateNextReview,
    isDue,
    getNextReviewLabel,
    QUALITY_RATINGS,
    QUALITY_LABELS,

    // Export/Import
    exportCards: () => exportCards(cardsRef.current || {}),
    importCards: (data) => {
      const imported = importCards(data, cardsRef.current || {});
      saveCards(imported);
      return imported;
    }
  };
}

// Convenience hook for vocabulary SRS
export function useVocabularySRS() {
  return useSRS('vocabulary');
}

// Convenience hook for facts/knowledge SRS
export function useFactsSRS() {
  return useSRS('facts');
}

// Convenience hook for custom namespace
export function useCustomSRS(namespace) {
  return useSRS(namespace);
}