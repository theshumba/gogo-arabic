import { describe, it, expect, vi } from 'vitest';
import { scopedStorage, resolvePlayMode, modeURL } from '../playMode.js';
import { createDemoGuard } from '../../store/demoGuard.js';
import { findSafeArrival } from '../../game/systems/safeArrival.js';
import { configureStore } from '@reduxjs/toolkit';
import battleReducer, { startBattle, endBattle, recordArabicUsed } from '../../store/slices/battleSlice.js';
import demoReducer, { setDemoOpeningPosition, setDemoOpeningFact, resetDemoOpening, resetDemoOasisChecks, completeDemoCheck } from '../../store/slices/demoSlice.js';
import poetryReducer, { startPoetryBattle, endPoetryBattle, submitPlayerAnswer } from '../../store/slices/poetrySlice.js';
import miniGameReducer, { recordNumberScore, selectMiniGameStats } from '../../store/slices/miniGameSlice.js';
import arenaReducer, { startArenaChallenge, completeArenaWave, endArenaChallenge, submitArenaScore, recordPuzzleSolve } from '../../store/slices/arenaSlice.js';

describe('owner demo boundaries', () => {
  it('resets workyard checks without resetting opening facts or unrelated practice', () => {
    let state = demoReducer(undefined, setDemoOpeningFact('roadOpen'));
    for (const id of ['oasis:water', 'oasis:bread', 'opening:trial', 'reading:kept']) state = demoReducer(state, completeDemoCheck(id));
    state = demoReducer(state, resetDemoOasisChecks());
    expect(state.opening.facts.roadOpen).toBe(true);
    expect(Object.keys(state.completedChecks)).toEqual(['opening:trial', 'reading:kept']);
  });
  it('initializes the opening in an older demo and retains unrelated visits on a local reset', () => {
    const older = { version: 1, initialized: true, profile: 'reader', completedChecks: {} };
    let state = demoReducer(older, setDemoOpeningFact('bread'));
    state = demoReducer(state, completeDemoCheck('opening:story:bread'));
    state = demoReducer(state, completeDemoCheck('reading:kept'));
    state = demoReducer(state, setDemoOpeningPosition({ map: 'bakery', position: { x: 6, y: 6, dir: 'up' } }));
    expect(state.opening).toMatchObject({ map: 'bakery', facts: { bread: true } });
    state = demoReducer(state, resetDemoOpening());
    expect(state.opening).toEqual({ map: 'bedroom', position: { x: 7, y: 3, dir: 'down' }, facts: {} });
    expect(state.profile).toBe('reader'); expect(state.completedChecks['reading:kept']).toBeDefined();
    expect(state.completedChecks['opening:story:bread']).toBeUndefined();
  });
  it('refuses unknown opening places, non-square positions and invented story facts', () => {
    const state = demoReducer(undefined, { type: 'init' });
    for (const payload of [
      { map: 'unknown', position: { x: 1, y: 1, dir: 'down' } },
      { map: 'bakery', position: { x: 1.5, y: 1, dir: 'down' } },
      { map: 'bakery', position: { x: 1, y: 1, dir: 'diagonal' } },
    ]) expect(demoReducer(state, setDemoOpeningPosition(payload))).toBe(state);
    expect(demoReducer(state, setDemoOpeningFact('pretend-mastery'))).toBe(state);
  });
  it('keeps normal keys byte-for-byte intact through demo reads, writes and reset', () => {
    const values = new Map([['persist:gogo-arabic', 'normal save'], ['gogo_save_1', 'normal slot']]);
    const raw = { getItem: (k) => values.get(k) ?? null, setItem: (k, v) => values.set(k, v), removeItem: (k) => values.delete(k) };
    const demo = scopedStorage(raw, 'demo');
    expect(demo.getItem('persist:gogo-arabic')).toBeNull();
    demo.setItem('persist:gogo-arabic', 'demo save');
    demo.setItem('gogo_save_1', 'demo slot');
    demo.removeItem('gogo_save_1');
    expect(values.get('persist:gogo-arabic')).toBe('normal save');
    expect(values.get('gogo_save_1')).toBe('normal slot');
    expect(scopedStorage(raw, 'normal').getItem('persist:gogo-arabic')).toBe('normal save');
  });

  it('keeps the mode in this tab across routes, with an explicit normal return', () => {
    const saved = new Map();
    const session = { getItem: (k) => saved.get(k), setItem: (k, v) => saved.set(k, v) };
    expect(resolvePlayMode({ search: '?mode=demo' }, session)).toBe('demo');
    expect(resolvePlayMode({ search: '' }, session)).toBe('demo');
    expect(resolvePlayMode({ search: '?mode=normal' }, session)).toBe('normal');
    expect(resolvePlayMode({ search: '' }, session)).toBe('normal');
  });

  it('keeps the mode separate from an activity or battle query and fragment', () => {
    expect(modeURL('demo', 'demo-practice?activity=reading')).toBe('/demo-practice?activity=reading&mode=demo');
    expect(modeURL('demo', 'battle?boss=oasis_spirit&mode=normal#answers')).toBe('/battle?boss=oasis_spirit&mode=demo#answers');
  });

  it('cannot turn answers or skips into learning, achievements, scores or review sync', () => {
    const next = vi.fn();
    const run = createDemoGuard(true)({})(next);
    for (const type of ['vocabulary/updateFsrsCard', 'alphabetProgress/recordPractice', 'achievements/unlock', 'cefrProgress/setCefrLevel', 'placement/recordPlacementResult', 'player/incrementWordsLearned', 'player/addXP', 'quests/recordQuizPassed', 'analyticsEventQueue/enqueue', 'miniGames/recordNumberScore', 'skillTree/addSkillXP', 'poetry/submitPlayerAnswer']) run({ type });
    expect(next).not.toHaveBeenCalled();
    run({ type: 'quests/completeQuest', payload: 'words_of_oasis' });
    run({ type: 'demo/completeDemoCheck', payload: 'trial:palm-village' });
    expect(next).toHaveBeenCalledTimes(2);
    const normalNext = vi.fn();
    createDemoGuard(false)({})(normalNext)({ type: 'vocabulary/updateFsrsCard' });
    expect(normalNext).toHaveBeenCalledTimes(1);
  });

  it('finds a walkable arrival when the preferred tile is a wall or isolated pocket', () => {
    const blocked = new Set(['2,2', '1,2', '2,1', '3,2', '2,3']);
    const result = findSafeArrival({ width: 7, height: 7, preferred: { x: 2, y: 2 }, isBlocked: (x, y) => blocked.has(`${x},${y}`) });
    const tile = { x: Math.floor(result.x / 64), y: Math.floor(result.y / 64) };
    expect(blocked.has(`${tile.x},${tile.y}`)).toBe(false);
    expect([result.x % 64, result.y % 64]).toEqual([32, 32]);
  });

  it('keeps a demo battle consequence without adding accuracy, typed Arabic or reward history', () => {
    const store = configureStore({ reducer: { battle: battleReducer, demo: demoReducer }, middleware: (getDefault) => getDefault().concat(createDemoGuard(true)) });
    store.dispatch(startBattle({ bossId: 'library_guardian', bossHP: 100 }));
    store.dispatch(recordArabicUsed({ word: 'private typed answer', accuracy: 1 }));
    store.dispatch(endBattle({ victory: true, accuracy: 100, rewards: { xp: 500, dirhams: 300 } }));
    const first = store.getState();
    expect(first.battle.bossesDefeated).toEqual(['library_guardian']);
    expect(first.battle.battleHistory).toEqual([]);
    expect(first.battle.arabicUsedThisBattle).toEqual([]);
    expect(first.demo.completedChecks['battle:library_guardian'].evidence).toBe('demo-only');
    store.dispatch(endBattle({ bossId: 'library_guardian', victory: true, accuracy: 100, rewards: { xp: 500 } }));
    expect(store.getState().demo.completedChecks).toEqual(first.demo.completedChecks);
    expect(store.getState().battle.bossesDefeated).toEqual(['library_guardian']);
  });

  it('refuses a world with no safe arrival', () => {
    expect(() => findSafeArrival({ width: 4, height: 4, preferred: { x: 1, y: 1 }, isBlocked: () => true })).toThrow('no safe arrival');
  });

  it('finishes demo poetry once without answer accuracy or a scored history', () => {
    const store = configureStore({ reducer: { poetry: poetryReducer, demo: demoReducer }, middleware: (getDefault) => getDefault().concat(createDemoGuard(true)) });
    store.dispatch(startPoetryBattle({ poemId: 'poem_mutanabbi_01', poetId: 'demo', blanks: [] }));
    store.dispatch(submitPlayerAnswer({ blankIndex: 0, wordId: 'revealed', isCorrect: true }));
    expect(store.getState().poetry.activeBattle.playerAnswers).toEqual([]);
    store.dispatch(endPoetryBattle({ won: true, playerScore: 100, npcScore: 0 }));
    const first = store.getState();
    expect(first.poetry.activeBattle).toBeNull();
    expect(first.poetry.completedBattles).toEqual([]);
    expect(first.demo.completedChecks['poetry:poem_mutanabbi_01'].evidence).toBe('demo-only');
    store.dispatch(endPoetryBattle({ won: true, playerScore: 100 }));
    expect(store.getState().demo.completedChecks).toEqual(first.demo.completedChecks);
  });

  it('reads the established campaign miniGame save key and blocks demo scores', () => {
    const normal = configureStore({ reducer: { miniGame: miniGameReducer } });
    normal.dispatch(recordNumberScore({ score: 100, correct: 2 }));
    expect(selectMiniGameStats(normal.getState()).totalGamesPlayed).toBe(1);
    const demo = configureStore({ reducer: { miniGame: miniGameReducer }, middleware: (getDefault) => getDefault().concat(createDemoGuard(true)) });
    demo.dispatch(recordNumberScore({ score: 100, correct: 2 }));
    expect(selectMiniGameStats(demo.getState()).totalGamesPlayed).toBe(0);
  });

  it('advances and ends a demo arena without score history, streaks or puzzle mastery', () => {
    const store = configureStore({ reducer: { arena: arenaReducer, demo: demoReducer }, middleware: (getDefault) => getDefault().concat(createDemoGuard(true)) });
    store.dispatch(startArenaChallenge({ mode: 'survival' }));
    store.dispatch(completeArenaWave({ score: 100, accuracy: 1, enemiesDefeated: 3 }));
    expect(store.getState().arena.activeArena).toMatchObject({ currentWave: 2, score: 0, streak: 0, enemiesDefeated: 0 });
    store.dispatch(recordPuzzleSolve({ puzzleId: 'revealed', solved: true }));
    store.dispatch(endArenaChallenge({ victory: true, finalScore: 100 }));
    store.dispatch(submitArenaScore({ mode: 'survival', score: 100, accuracy: 1, wavesCompleted: 1 }));
    const first = store.getState();
    expect(first.arena).toMatchObject({ activeArena: null, completedChallenges: {}, leaderboard: {}, puzzleProgress: {}, totalArenaWins: 0, totalArenaLosses: 0, bestStreak: 0 });
    expect(first.demo.completedChecks['arena:survival'].evidence).toBe('demo-only');
    store.dispatch(endArenaChallenge({ victory: true }));
    expect(store.getState().demo.completedChecks).toEqual(first.demo.completedChecks);
  });
});
