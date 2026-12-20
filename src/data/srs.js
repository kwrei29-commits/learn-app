// ============ SPACED REPETITION SYSTEM (SM-2 Algorithm) ============

// SM-2 Algorithm constants
const INITIAL_EASE_FACTOR = 2.5;
const MIN_EASE_FACTOR = 1.3;
const DEFAULT_INTERVAL = 1; // days
const MAX_INTERVAL = 365; // days

// Quality ratings (0-5)
export const QUALITY_RATINGS = {
  AGAIN: 0,      // Complete blackout
  HARD: 3,       // Incorrect response, but remembered after some effort
  GOOD: 4,       // Correct response with significant difficulty
  EASY: 5        // Perfect response, no hesitation
};

export const QUALITY_LABELS = {
  [QUALITY_RATINGS.AGAIN]: { label: 'Lagi', color: '#ef4444', description: 'Tidak ingat sama sekali' },
  [QUALITY_RATINGS.HARD]: { label: 'Sulit', color: '#f97316', description: 'Ingat tapi butuh usaha' },
  [QUALITY_RATINGS.GOOD]: { label: 'Baik', color: '#22c55e', description: 'Jawab benar dengan sedikit usaha' },
  [QUALITY_RATINGS.EASY]: { label: 'Mudah', color: '#3b82f6', description: 'Jawab langsung tanpa ragu' }
};

/**
 * SM-2 Algorithm implementation
 * @param {Object} card - Current card state
 * @param {number} quality - Quality rating (0-5)
 * @returns {Object} Updated card state
 */
export function calculateNextReview(card, quality) {
  const now = Date.now();

  // Initialize if new card
  if (!card || !card.easeFactor) {
    return createNewCard(now);
  }

  let { easeFactor, interval, repetitions } = card;

  // Clamp quality
  quality = Math.max(0, Math.min(5, quality));

  if (quality < 3) {
    // Failed - reset repetitions, keep ease factor (or decrease slightly)
    repetitions = 0;
    interval = DEFAULT_INTERVAL;
    easeFactor = Math.max(MIN_EASE_FACTOR, easeFactor - 0.2);
  } else {
    // Passed
    repetitions += 1;

    if (repetitions === 1) {
      interval = 1;
    } else if (repetitions === 2) {
      interval = 6;
    } else {
      interval = Math.round(interval * easeFactor);
    }

    // Cap interval
    interval = Math.min(interval, MAX_INTERVAL);

    // Adjust ease factor based on quality
    // SM-2 formula: EF' = EF + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))
    const q = quality;
    easeFactor = easeFactor + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
    easeFactor = Math.max(MIN_EASE_FACTOR, easeFactor);
  }

  const nextDueDate = now + interval * 24 * 60 * 60 * 1000;

  return {
    ...card,
    easeFactor: Math.round(easeFactor * 100) / 100,
    interval,
    repetitions,
    dueDate: nextDueDate,
    lastReviewed: now,
    lastQuality: quality,
    reviewCount: (card.reviewCount || 0) + 1,
    // Track consecutive correct/incorrect
    consecutiveCorrect: quality >= 3 ? (card.consecutiveCorrect || 0) + 1 : 0,
    consecutiveIncorrect: quality < 3 ? (card.consecutiveIncorrect || 0) + 1 : 0,
    // Track lapses (failures after learning)
    lapses: quality < 3 && card.repetitions > 0 ? (card.lapses || 0) + 1 : (card.lapses || 0)
  };
}

/**
 * Create a new card with initial values
 */
export function createNewCard(now = Date.now()) {
  return {
    easeFactor: INITIAL_EASE_FACTOR,
    interval: DEFAULT_INTERVAL,
    repetitions: 0,
    dueDate: now + DEFAULT_INTERVAL * 24 * 60 * 60 * 1000,
    createdAt: now,
    lastReviewed: null,
    lastQuality: null,
    reviewCount: 0,
    consecutiveCorrect: 0,
    consecutiveIncorrect: 0,
    lapses: 0,
    // Learning state
    state: 'new' // 'new', 'learning', 'review', 'relearning'
  };
}

/**
 * Check if card is due for review
 */
export function isDue(card, now = Date.now()) {
  if (!card) return true;
  return card.dueDate <= now;
}

/**
 * Get cards due for review
 */
export function getDueCards(cards, now = Date.now()) {
  return Object.entries(cards)
    .filter(([_, card]) => isDue(card, now))
    .sort((a, b) => a[1].dueDate - b[1].dueDate)
    .map(([id, card]) => ({ id, ...card }));
}

/**
 * Get count of due cards
 */
export function getDueCount(cards, now = Date.now()) {
  return Object.values(cards).filter(card => isDue(card, now)).length;
}

/**
 * Get card statistics
 */
export function getCardStats(cards, now = Date.now()) {
  const values = Object.values(cards);
  const total = values.length;
  const due = values.filter(c => isDue(c, now)).length;
  const newCards = values.filter(c => c.state === 'new' || c.repetitions === 0).length;
  const learning = values.filter(c => c.state === 'learning').length;
  const review = values.filter(c => c.state === 'review').length;
  const relearning = values.filter(c => c.state === 'relearning').length;

  // Average ease factor
  const avgEase = total > 0
    ? values.reduce((sum, c) => sum + (c.easeFactor || INITIAL_EASE_FACTOR), 0) / total
    : INITIAL_EASE_FACTOR;

  // Mastery: cards with interval >= 21 days (3 weeks)
  const mature = values.filter(c => c.interval >= 21).length;

  return {
    total,
    due,
    new: newCards,
    learning,
    review,
    relearning,
    mature,
    avgEase: Math.round(avgEase * 100) / 100,
    masteryPercent: total > 0 ? Math.round((mature / total) * 100) : 0
  };
}

/**
 * Get next review date for display
 */
export function getNextReviewLabel(card, now = Date.now()) {
  if (!card || !card.dueDate) return 'Baru';

  const diff = card.dueDate - now;
  const days = Math.ceil(diff / (24 * 60 * 60 * 1000));

  if (days <= 0) return 'Sekarang';
  if (days === 1) return 'Besok';
  if (days <= 7) return `${days} hari`;
  if (days <= 30) return `${Math.ceil(days / 7)} minggu`;
  if (days <= 365) return `${Math.ceil(days / 30)} bulan`;
  return `${Math.ceil(days / 365)} tahun`;
}

/**
 * Convert quality to state
 */
export function getStateFromQuality(quality, card) {
  if (!card || card.repetitions === 0) return 'new';
  if (quality < 3) return 'relearning';
  if (card.repetitions < 2) return 'learning';
  return 'review';
}

/**
 * Batch process reviews (for sync/import)
 */
export function batchReview(cards, reviews) {
  // reviews: [{ id, quality, timestamp }]
  const updated = { ...cards };

  for (const { id, quality, timestamp } of reviews) {
    if (updated[id]) {
      updated[id] = calculateNextReview(updated[id], quality);
      updated[id].lastReviewed = timestamp || Date.now();
    }
  }

  return updated;
}

/**
 * Reset a card (for debugging or manual reset)
 */
export function resetCard(card) {
  return createNewCard(card?.createdAt || Date.now());
}

/**
 * Manually set card interval (for testing or manual adjustment)
 */
export function setInterval(card, intervalDays) {
  const now = Date.now();
  return {
    ...card,
    interval: Math.max(0, Math.min(MAX_INTERVAL, intervalDays)),
    dueDate: now + intervalDays * 24 * 60 * 60 * 1000
  };
}

/**
 * Export cards for backup
 */
export function exportCards(cards) {
  return {
    version: 1,
    exportedAt: Date.now(),
    cards: Object.entries(cards).map(([id, card]) => ({ id, ...card }))
  };
}

/**
 * Import cards from backup
 */
export function importCards(data, existingCards = {}) {
  if (!data?.cards) return existingCards;

  const imported = {};
  for (const { id, ...card } of data.cards) {
    imported[id] = card;
  }

  // Merge with existing, keeping newer data
  const merged = { ...existingCards };
  for (const [id, card] of Object.entries(imported)) {
    if (!merged[id] || (card.lastReviewed && card.lastReviewed > (merged[id].lastReviewed || 0))) {
      merged[id] = card;
    }
  }

  return merged;
}

/**
 * Get cards sorted by various criteria
 */
export function sortCards(cards, sortBy = 'dueDate') {
  const entries = Object.entries(cards);

  switch (sortBy) {
    case 'dueDate':
      return entries.sort((a, b) => (a[1].dueDate || 0) - (b[1].dueDate || 0));
    case 'easeFactor':
      return entries.sort((a, b) => (b[1].easeFactor || 0) - (a[1].easeFactor || 0));
    case 'interval':
      return entries.sort((a, b) => (b[1].interval || 0) - (a[1].interval || 0));
    case 'repetitions':
      return entries.sort((a, b) => (b[1].repetitions || 0) - (a[1].repetitions || 0));
    case 'createdAt':
      return entries.sort((a, b) => (b[1].createdAt || 0) - (a[1].createdAt || 0));
    case 'lapses':
      return entries.sort((a, b) => (b[1].lapses || 0) - (a[1].lapses || 0));
    default:
      return entries;
  }
}

/**
 * Filter cards by state
 */
export function filterCardsByState(cards, state) {
  return Object.entries(cards)
    .filter(([_, card]) => {
      if (state === 'due') return isDue(card);
      if (state === 'new') return card.repetitions === 0;
      return getStateFromQuality(card.lastQuality, card) === state;
    })
    .map(([id, card]) => ({ id, ...card }));
}

/**
 * Calculate workload projection (cards due per day for next N days)
 */
export function getWorkloadProjection(cards, days = 14) {
  const now = Date.now();
  const projection = {};

  for (let i = 0; i < days; i++) {
    const dayStart = new Date(now);
    dayStart.setHours(0, 0, 0, 0);
    dayStart.setDate(dayStart.getDate() + i);
    const dayEnd = new Date(dayStart);
    dayEnd.setDate(dayEnd.getDate() + 1);

    const count = Object.values(cards).filter(card =>
      card.dueDate >= dayStart.getTime() && card.dueDate < dayEnd.getTime()
    ).length;

    projection[dayStart.toISOString().split('T')[0]] = count;
  }

  return projection;
}