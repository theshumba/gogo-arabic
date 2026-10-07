import { createEmptyCard, fsrs, generatorParameters, Rating } from 'ts-fsrs';
import { shuffle } from '../utils/shuffle.js';
import { selectNewCardsByPath } from '../store/slices/vocabularySlice.js';
import vocabulary from '../data/vocabularyAll.js';
import { getFrequencyWeightedNewCards } from './frequencyWeighting.js';

const params = generatorParameters();
const scheduler = fsrs(params);

export function createNewCard() {
  return createEmptyCard();
}

export function reviewCard(card, rating) {
  // rating: 1=Again, 2=Hard, 3=Good, 4=Easy
  const ratingMap = { 1: Rating.Again, 2: Rating.Hard, 3: Rating.Good, 4: Rating.Easy };
  const result = scheduler.repeat(card, new Date());
  const selectedRating = ratingMap[rating] || Rating.Good;
  return result[selectedRating];
}

export function getDueCards(cards) {
  // cards: { wordId: { card, log } }
  // Returns array of wordIds whose cards are due for review (due date <= now)
  const now = new Date();
  return Object.entries(cards)
    .filter(([_, data]) => {
      if (!data.card || !data.card.due) return true; // New cards are always due
      return new Date(data.card.due) <= now;
    })
    .map(([wordId]) => wordId);
}

export function getSessionCards(cards, maxCards = 20) {
  const due = getDueCards(cards);
  // Shuffle and take up to maxCards
  return shuffle(due).slice(0, maxCards);
}

/**
 * Get new (unseen) cards ordered by frequency-weighted selection then path affinity.
 * FEAT-047: frequency weighting is applied before path ordering — high-frequency
 * words (rank 1-500) are 3× more likely to be selected than rank-2000+ words.
 * PATH-03: Scholar and Traveler see different first-encounter word sequences.
 * @param {number} maxCards - Maximum new cards to return (default 5)
 * @returns {string[]} Array of wordIds
 */
// State must be passed in by caller (component uses useSelector).
// Avoids circular dep: middlewares import fsrs.js; store.js imports middlewares.
export function getNewCardsForSession(state, maxCards = 5) {
  const cards = state.vocabulary?.fsrsCards ?? {};

  // Step 1: collect all unseen vocabulary words
  const unseenWords = vocabulary.filter((w) => !cards[w.id]);

  // Step 2: frequency weighting — bias candidate pool toward high-frequency words
  const candidatePool = getFrequencyWeightedNewCards(unseenWords, maxCards * 4);

  // Step 3: path ordering on the frequency-weighted candidate pool
  const pathOrdered = selectNewCardsByPath(
    { ...state, vocabulary: { ...state.vocabulary, fsrsCards: {} } },
    candidatePool,
    maxCards
  );

  return pathOrdered.map((w) => w.id);
}

/**
 * Get FSRS retrievability for a card as a 0-1 float.
 * Unreviewed or malformed cards return zero, not observed retention.
 * @param {Object} card - FSRS card object from vocabulary state
 * @param {Date} [now] - reference date (defaults to current time)
 * @returns {number} 0-1 float (1 = perfectly retained)
 */
export function getRetrievability(card, now = new Date()) {
  if (!card || !(Number(card.reps) > 0) || !(Number(card.stability) > 0) || !Number.isFinite(Number(card.stability))) return 0;
  const reviewedAt = new Date(card.last_review);
  if (!card.last_review || !Number.isFinite(reviewedAt.getTime()) || !Number.isFinite(now.getTime()) || reviewedAt > now) return 0;
  try {
    const retention = scheduler.get_retrievability(card, now, false);
    return Number.isFinite(retention) ? Math.max(0, Math.min(1, retention)) : 0;
  } catch { return 0; }
}

export { Rating };
