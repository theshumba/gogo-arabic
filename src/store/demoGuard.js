import { IS_DEMO } from '../services/playMode.js';

// Demo replies never become language evidence, scores, certificates or rewards for learning.
const EVIDENCE_SLICES = new Set([
  'vocabulary', 'alphabet', 'alphabetProgress', 'coreVocabulary', 'rootKnowledge',
  'foundation', 'achievements', 'dailyGoals', 'dailyQuest', 'grammar', 'cefrProgress',
  'analytics', 'analyticsEventQueue', 'extendedAnalytics', 'placement', 'reading',
  'writing', 'conversation', 'phonetics', 'idiom', 'leaderboard', 'microReview',
  'stats',
]);
const EVIDENCE_ACTIONS = new Set([
  'player/addXP', 'player/incrementWordsLearned', 'player/updateStreak',
  'player/recordLogin', 'player/updateLoginReward', 'player/claimLoginReward', 'quests/recordQuizPassed', 'quests/recordReviewSession',
  'quests/masterLetter', 'quests/incrementWordsLearnedToday',
  'quests/incrementSentenceQuizzes', 'npc/teachWord',
  'battle/recordWordUsed', 'battle/recordArabicUsed',
  'crafting/addProfessionXP',
]);

export function createDemoGuard(enabled = IS_DEMO) {
  return (api) => (next) => (action) => {
    if (enabled && (EVIDENCE_SLICES.has(action.type?.split('/')[0]) || EVIDENCE_ACTIONS.has(action.type))) {
      return action;
    }
    if (enabled && action.type === 'battle/endBattle') {
      const bossId = api.getState().battle.activeBattle || action.payload?.bossId;
      if (bossId && action.payload?.victory) api.dispatch({ type: 'demo/completeDemoCheck', payload: `battle:${bossId}` });
      return next({ ...action, payload: { ...action.payload, demo: true, accuracy: null, rewards: { xp: 0, dirhams: 0 }, wordsUsed: [], maxStreak: 0 } });
    }
    return next(action);
  };
}
