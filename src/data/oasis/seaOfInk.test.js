import { describe, it, expect } from 'vitest';
import {
  runSeaOfInkSource,
  seaOfInkSourceFixture,
  seaOfInkSourceApproach,
} from '../../../scripts/seaOfInkSourceExercise.mjs';
import { freshSeaOfInk, validateSeaOfInk, seaOfInkAvailable } from './seaOfInk.js';
import { seaOfInkCommandResult } from './seaOfInkCommands.js';
import {
  seaOfInkLedger,
  validateSeaOfInkWork,
  seaOfInkWorkApply,
  freshSeaOfInkWork,
} from './seaOfInkWork.js';
import {
  seaOfInkDemoPreset,
  seaOfInkDemoAdvance,
  SEA_OF_INK_DEMO_CHAPTERS,
  resetSeaOfInkDemo,
} from './seaOfInkDemo.js';
import { seaOfInkReduce, SEA_OF_INK_COMMAND, seaOfInkResetDemoChecks } from './seaOfInkStore.js';
import {
  seaOfInkPreflight,
  validateSeaOfInkPredecessor,
} from '../../../scripts/seaOfInkPreflight.mjs';
describe('Sea of Ink source preparation, never played parents', () => {
  it('completes both distinct witnessed orders for all three profiles without changing inherited learning', () => {
    for (const p of ['beginner', 'reader', 'letters'])
      for (const v of ['workshop-first', 'islet-first']) {
        const r = runSeaOfInkSource(p, v),
          s = r.root.oasisJourney.seaOfInk;
        expect(r.actualJourneys).toBe(0);
        expect(s.originalDraft).not.toBe(s.proof);
        expect(s.proof).toBe(s.witness);
        expect(s.work.actions).toHaveLength(24);
        expect(s.work.edition).toEqual(['copy-1', 'copy-2', 'copy-3']);
        expect(s.readings).toHaveLength(4);
        expect(s.returns).toHaveLength(6);
        expect(s.repetitions).toBe(1);
        expect(s.attempts.filter((a) => !a.correct)).toHaveLength(4);
        expect(r.writes).toBe(p === 'beginner' ? 0 : 4);
        expect(s.rested && s.discovered).toBe(true);
        expect(seaOfInkLedger(s.work)).toEqual({ paper: 6, ink: 3, cord: 3, finished: 3 });
      }
  });
  it('rejects absent pages, incomplete ending and copied campaign claims', () => {
    const r = seaOfInkSourceFixture();
    expect(seaOfInkAvailable(r)).toBe(true);
    for (const k of ['pages', 'ending']) {
      const bad = structuredClone(r);
      delete bad.oasisJourney.campaign[k];
      expect(seaOfInkAvailable(bad)).toBe(false);
    }
    const bad = structuredClone(r);
    bad.oasisJourney.palaceEnding.work.acknowledged = false;
    expect(seaOfInkAvailable(bad)).toBe(false);
    expect(seaOfInkAvailable({}, true)).toBe(true);
  });
  it('rejects stale, walking, reserved, paused, remote and wrong-facing commands before reducer mutation', () => {
    const r = seaOfInkSourceFixture(),
      e = { type: 'start', variant: 'workshop-first', revision: 0 },
      p = seaOfInkSourceApproach(r, e);
    expect(seaOfInkCommandResult(r, e, { physical: p })).toBeTruthy();
    for (const delta of [
      { revision: 1 },
      { player: { ...p.player, dir: 'down' } },
      { player: { ...p.player, moving: true } },
      { playerTarget: { x: 1, y: 1 } },
      { entityTargets: [{ map: p.player.map, x: p.player.x, y: p.player.y }] },
      { entityTargets: [{ id: 'seaOfInkNadia', map: p.player.map, x: 1, y: 1 }] },
      { halted: true },
    ]) {
      const physical = { ...p, ...delta };
      expect(seaOfInkCommandResult(r, e, { physical })).toBe(null);
      expect(
        seaOfInkReduce(r, {
          type: SEA_OF_INK_COMMAND,
          payload: { event: e, physical, demo: false },
        })
      ).toBe(r);
    }
    const paused = { ...r, time: { isPaused: true } };
    expect(seaOfInkCommandResult(paused, e, { physical: p })).toBe(null);
  });
  it('requires exact prompt and witnessed physical art, preserving original draft', () => {
    const r = seaOfInkSourceFixture(),
      e = { type: 'start', variant: 'workshop-first', revision: 0 };
    r.oasisJourney.seaOfInk = seaOfInkCommandResult(r, e, {
      physical: seaOfInkSourceApproach(r, e),
    });
    const bad = { type: 'hear', line: 'siRest', revision: r.oasisJourney.seaOfInk.revision };
    expect(seaOfInkCommandResult(r, bad, { physical: seaOfInkSourceApproach(r, bad) })).toBe(null);
    const full = runSeaOfInkSource(),
      pose = full.poses.find((p) => p.leaf.phase === 'witness');
    r.oasisJourney.seaOfInk = pose.leaf;
    const a = { type: 'witness-model', line: 'siWorkshopFirst', revision: pose.leaf.revision },
      p = seaOfInkSourceApproach(r, a);
    p.modelAssets['seaOfInk-witness-sign'] = 'seaOfInk-witness-islet-first';
    expect(seaOfInkCommandResult(r, a, { physical: p })).toBe(null);
  });
  it('conserves actual stock, rejects early drying, duplicates, future steps and forged save counts', () => {
    const w = freshSeaOfInkWork();
    for (const [type, i] of ['supply', 'copy', 'lift-wet', 'seat-wet'].map((t, i) => [t, i]))
      expect(seaOfInkWorkApply(w, { type, at: 1000 + i * 100, token: 'work-' + i })).toBe(true);
    expect(seaOfInkWorkApply(w, { type: 'dry', at: 1400, token: 'dry' })).toBe(false);
    expect(seaOfInkWorkApply(w, { type: 'bind', at: 4000, token: 'bind' })).toBe(false);
    expect(seaOfInkWorkApply(w, { type: 'dry', at: 2800, token: 'dry' })).toBe(true);
    expect(validateSeaOfInkWork(Object.fromEntries(Object.entries(w).reverse()))).toEqual(w);
    expect(() => validateSeaOfInkWork({ ...w, paper: 6 })).toThrow();
    const done = runSeaOfInkSource().root.oasisJourney.seaOfInk;
    expect(seaOfInkWorkApply(done.work, { type: 'supply', at: 900000, token: 'extra' })).toBe(
      false
    );
    expect(() => validateSeaOfInk({ ...done, proof: done.originalDraft })).toThrow();
  });
  it('executes all chapters and finite continuous skips only in demo, keeping normal checks intact', () => {
    for (const v of ['workshop-first', 'islet-first'])
      for (const c of SEA_OF_INK_DEMO_CHAPTERS) {
        const s = seaOfInkDemoPreset(c, v);
        expect(s).toBeTruthy();
        let n = 0;
        while (s.phase !== 'complete' && n++ < 64) expect(seaOfInkDemoAdvance(s)).toBe(true);
        expect(s.phase).toBe('complete');
        expect(s.work.edition).toHaveLength(3);
        expect(s.practised).toHaveLength(0);
        expect(s.attempts).toHaveLength(0);
        expect(() => validateSeaOfInk(s)).toThrow();
      }
    const old = { seaOfInk: seaOfInkDemoPreset('copy'), other: { keep: true } };
    expect(resetSeaOfInkDemo(old, false)).toBe(old);
    expect(resetSeaOfInkDemo(old, true).other).toEqual(old.other);
    const checks = {
      completedChecks: { 'seaOfInk:word:tibaa': true, 'campaign:page:oasis_village': true },
      opening: { words: { tibaa: { taughtAt: 1 }, kitab: { taughtAt: 1 } } },
    };
    expect(seaOfInkResetDemoChecks(checks, false)).toBe(checks);
    expect(seaOfInkResetDemoChecks(checks, true).opening.words.kitab).toEqual({ taughtAt: 1 });
  });
  it('rejects every source fixture or missing genuine parent before any browser could open', async () => {
    for (const p of ['beginner', 'reader', 'letters'])
      await expect(seaOfInkPreflight(p)).rejects.toThrow('No browser');
    const r = seaOfInkSourceFixture();
    expect(() =>
      validateSeaOfInkPredecessor(
        r,
        { predecessorFixture: false },
        'beginner',
        Buffer.from('{}'),
        Buffer.from('{}')
      )
    ).toThrow('Source fixtures');
  });
});
