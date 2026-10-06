import { IS_DEMO } from '../services/playMode.js';

// Demo replies never become language evidence, scores, certificates or rewards for learning.
const EVIDENCE_SLICES = new Set([
  'vocabulary', 'alphabet', 'alphabetProgress', 'coreVocabulary', 'rootKnowledge',
  'foundation', 'achievements', 'dailyGoals', 'dailyQuest', 'grammar', 'cefrProgress',
  'analytics', 'analyticsEventQueue', 'extendedAnalytics', 'placement', 'reading',
  'writing', 'conversation', 'phonetics', 'idiom', 'leaderboard', 'microReview',
]);
const EVIDENCE_ACTIONS = new Set([
  'player/addXP', 'player/incrementWordsLearned', 'player/updateStreak',
  'player/recordLogin', 'player/updateLoginReward', 'player/claimLoginReward', 'quests/recordQuizPassed', 'quests/recordReviewSession',
  'quests/masterLetter', 'quests/incrementWordsLearnedToday',
  'quests/incrementSentenceQuizzes', 'npc/teachWord',
]);

export function createDemoGuard(enabled = IS_DEMO) {
  return () => (next) => (action) => {
    if (enabled && (EVIDENCE_SLICES.has(action.type?.split('/')[0]) || EVIDENCE_ACTIONS.has(action.type))) {
      return action;
    }
    return next(action);
  };
}
