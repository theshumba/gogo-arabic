import { describe, it, expect } from 'vitest';
import { freshBaghdad, validateBaghdad, baghdadAvailable, BAGHDAD_CAMPAIGN_PAGES, baghdadConversation, baghdadTurn, applyBaghdadEvent, baghdadSamples, BAGHDAD_PHASES } from '../baghdad.js';
import { baghdadDemoMoment, baghdadDemoPose, skipBaghdadStep, canonicalBaghdadDemoSkip } from '../baghdadDemo.js';
import { canonicalBaghdadCommand, executeBaghdadCommand, baghdadNear } from '../baghdadCommands.js';
import { BAGHDAD_SPACES, BAGHDAD_CAST, BAGHDAD_IDS, BAGHDAD_ART } from '../baghdadPlaces.js';
import { nativeSpaceBlocked } from '../nativePlaceTools.js';
import { buildOpeningPlacements } from '../../opening/placements.js';
import { projectBaghdadMap } from '../baghdadProjection.js';
import { BAGHDAD_CONVERSATION_WORDS } from '../baghdadLearning.js';
import { withBaghdadJourney, baghdadCommandAdapter, baghdadTravelEntry, resetBaghdadDemo } from '../baghdadIntegration.js';
const campaign = () => ({ pages: [...BAGHDAD_CAMPAIGN_PAGES], ending: { id: 'manuscript-ending', version: 1, completed: true, pagesObserved: [...BAGHDAD_CAMPAIGN_PAGES] } });
function root(phase = 'idle', variant = 'page-number', demo = false) {
  const s = baghdadDemoMoment(phase, variant);
  // Source-only fixtures can establish normal structural command tests without pretending to earn pages.
  s.demoSkips = []; s.replies = s.replies.map(r => ({ ...r, demo: false }));
  const opening = { ...baghdadDemoPose(phase), profile: 'reader', words: Object.fromEntries([...new Set(Object.values(BAGHDAD_CONVERSATION_WORDS).flat())].map(id => [id, { taughtAt: 1, primary: 'read', modalities: { read: { taughtAt: 1 } } }])) };
  return { opening, demo: { opening: baghdadDemoPose(phase) }, oasisJourney: { baghdad: s, campaign: demo ? { pages: [] } : campaign() }, time: { isPaused: false } };
}
function moveTo(r, id) {
  for (const [map, space] of Object.entries(BAGHDAD_SPACES)) {
    const p = [...space.people, ...space.objects].find(x => x.id === id);
    if (p) { r.opening = { ...r.opening, map, position: { x: p.x, y: p.y + (p.h || 1), dir: 'up' } }; return; }
  }
  throw new Error('Missing Baghdad target.');
}
const fire = (r, e) => executeBaghdadCommand(r, { ...e, revision: r.oasisJourney.baghdad.revision });
describe('Baghdad source contract, distinct from registered/live content', () => {
  it('needs eight distinct canonical pages AND the completed ending, independent of late-world presence', () => {
    const r = root(); expect(baghdadAvailable(r)).toBe(true);
    delete r.oasisJourney.campaign.ending; expect(baghdadAvailable(r)).toBe(false);
    r.oasisJourney.campaign = campaign(); r.oasisJourney.campaign.pages = BAGHDAD_CAMPAIGN_PAGES.slice(0, 5); r.opening.facts = { palaceMasterPassed: true, campaignEnded: true }; expect(baghdadAvailable(r)).toBe(false);
    r.oasisJourney.campaign = campaign(); r.oasisJourney.campaign.pages[7] = 'oasis_village'; expect(baghdadAvailable(r)).toBe(false);
    r.oasisJourney.campaign = campaign(); r.oasisJourney.campaign.ending.completed = 'true'; expect(baghdadAvailable(r)).toBe(false);
    r.oasisJourney.campaign = campaign(); r.oasisJourney.campaign.ending.pagesObserved = BAGHDAD_CAMPAIGN_PAGES.slice(0, 7); expect(baghdadAvailable(r)).toBe(false);
    expect(baghdadAvailable({}, true)).toBe(true); expect(baghdadAvailable({}, 'true')).toBe(false);
  });
  for (const variant of ['page-number', 'reader-name']) it('earns all five four-turn exchanges and the working consequences: ' + variant, () => {
    const r = root(), s = r.oasisJourney.baghdad;
    expect(fire(r, { type: 'start', variant })).toBe(true);
    let replies = 0, clarifications = 0;
    while (s.phase !== 'remembered') {
      const c = baghdadConversation(s), t = baghdadTurn(s);
      if (c) {
        moveTo(r, c.person);
        expect(fire(r, { type: 'reply', turn: s.turn, selected: t.answer })).toBe(false);
        expect(fire(r, { type: 'support', turn: s.turn })).toBe(true);
        expect(fire(r, { type: 'reply', turn: s.turn, selected: t.answer })).toBe(false);
        expect(fire(r, { type: 'hear', turn: s.turn, line: t.prompt })).toBe(true);
        for (const line of t.choices) expect(fire(r, { type: 'model', turn: s.turn, line })).toBe(true);
        if (t.clarification) { expect(fire(r, { type: 'reply', turn: s.turn, selected: t.answer })).toBe(false); expect(fire(r, { type: 'clarify', turn: s.turn, line: t.prompt })).toBe(true); clarifications++; }
        const before = s.phase, turn = s.turn;
        expect(fire(r, { type: 'reply', turn, selected: t.choices.find(x => x !== t.answer) })).toBe(true); expect(s.phase).toBe(before); expect(s.turn).toBe(turn);
        expect(fire(r, { type: 'reply', turn, selected: t.answer })).toBe(true); replies++;
      } else if (s.phase === 'sort') { moveTo(r, 'baghdad-sort'); expect(fire(r, { type: 'sort', paper: 'dry', order: [3, 1, 2] })).toBe(false); expect(fire(r, { type: 'sort', paper: 'dry', order: [1, 2, 3] })).toBe(true); }
      else if (s.phase === 'compare') { for (const [sample, target] of [['source', 'baghdad-source'], ['copy', 'baghdad-working-copy']]) { moveTo(r, target); expect(fire(r, { type: 'compare', sample })).toBe(true); } }
      else if (s.phase === 'collate') { moveTo(r, 'baghdad-corrected-copy'); const e = { type: 'collate', pageNumber: 2, reader: 'Rawan', note: true, order: [1, 2, 3], keepOlder: true }; expect(fire(r, { ...e, keepOlder: false })).toBe(false); expect(fire(r, e)).toBe(true); }
      else if (s.phase === 'deliver') { moveTo(r, 'baghdad-reader-desk'); expect(fire(r, { type: 'deliver' })).toBe(true); }
      else if (s.phase === 'report') { moveTo(r, 'baghdadmaher'); expect(fire(r, { type: 'report' })).toBe(true); }
      else throw new Error('Unknown commission phase');
      expect(validateBaghdad(JSON.parse(JSON.stringify(s)))).toEqual(s);
    }
    expect(replies).toBe(20); expect(clarifications).toBe(2); expect(s.work).toMatchObject({ sourceLocation: 'baghdadcopyroom', copyLocation: 'baghdadreadingcourt', corrected: true, olderRetained: true, delivered: true });
    expect(s.replies.every(r => r.mode === 'selected-read' && r.assisted && !r.demo && !Object.hasOwn(r, 'spoken'))).toBe(true);
    expect(fire(r, { type: 'report' })).toBe(false);
    moveTo(r, 'baghdadyunus'); expect(fire(r, { type: 'commission', id: 'main-text', selected: 'hashiya' })).toBe(false); expect(fire(r, { type: 'commission', id: 'main-text', selected: 'matn' })).toBe(true); expect(fire(r, { type: 'commission', id: 'main-text', selected: 'matn' })).toBe(false);
    expect(s.reward).toBe(true); expect(validateBaghdad(s)).toEqual(s);
  });
  it('rejects remote, blocked, paused, forged-demo, stale and out-of-order commands', () => {
    const r = root(); const e = { type: 'start', revision: 0, variant: 'page-number', demo: true };
    r.oasisJourney.campaign.pages = []; expect(canonicalBaghdadCommand(r, e)).toBeNull();
    r.oasisJourney.campaign = campaign(); r.opening.position = { x: 0, y: 0 }; expect(canonicalBaghdadCommand(r, e)).toBeNull();
    r.opening = baghdadDemoPose('idle'); r.time.isPaused = true; expect(canonicalBaghdadCommand(r, e)).toBeNull();
    r.time.isPaused = false; expect(executeBaghdadCommand(r, e)).toBe(true); expect(executeBaghdadCommand(r, e)).toBe(false); expect(fire(r, { type: 'deliver' })).toBe(false);
    expect(safeDemo(r)).toBe(false);
  });
  function safeDemo(r) { return Boolean(canonicalBaghdadDemoSkip(r, { phase: r.oasisJourney.baghdad.phase, revision: r.oasisJourney.baghdad.revision }, false)); }
  for (const id of BAGHDAD_PHASES) for (const variant of ['page-number', 'reader-name']) it('validates a bounded separate demo preset ' + id + '/' + variant, () => {
    const s = baghdadDemoMoment(id, variant), r = root(id, variant, true); r.oasisJourney.baghdad = s;
    expect(validateBaghdad(s, { demo: true })).toEqual(s); const pose = baghdadDemoPose(id); expect(nativeSpaceBlocked(BAGHDAD_SPACES[pose.map], pose.position.x, pose.position.y)).toBe(false);
    if (s.demoSkips.length) expect(() => validateBaghdad(s)).toThrow();
    const before = JSON.stringify(r.opening); const skip = canonicalBaghdadDemoSkip(r, { phase: id, revision: s.revision }, true);
    if (!['idle', 'remembered'].includes(id)) { expect(skip).not.toBeNull(); expect(skipBaghdadStep(s)).toBe(true); expect(validateBaghdad(s, { demo: true })).toEqual(s); }
    expect(JSON.stringify(r.opening)).toBe(before);
  });
  it('rejects impossible or unbounded saved work without changing the original', () => {
    const cases = [s => { s.work.sourceLocation = 'baghdadreadingcourt'; }, s => { s.replies = Array(97).fill({}); }, s => { s.work.delivered = true; }, s => { s.report = true; }, s => { s.variant = 'unknown'; }, s => { s.turn = 99; }, s => { s.text = 'private raw reply'; }, s => { s.work.extra = true; }];
    for (const change of cases) { const s = freshBaghdad(); change(s); const before = JSON.stringify(s); expect(() => validateBaghdad(s)).toThrow(); expect(JSON.stringify(s)).toBe(before); }
    expect(validateBaghdad()).toEqual(freshBaghdad());
  });
  it('adds only its missing save leaf and keeps old words, quests, pages and normal resets exact', () => {
    const previous = { version: 1, campaign: { pages: ['oasis_village'] }, mountainPass: { reported: true }, retainedEarlierLeaf: { arbitrary: ['old-progress'] } };
    const snapshot = JSON.stringify(previous), extended = withBaghdadJourney(previous);
    expect(JSON.stringify(previous)).toBe(snapshot); expect(extended.baghdad).toEqual(freshBaghdad());
    for (const id of Object.keys(previous)) expect(extended[id]).toBe(previous[id]);
    expect(resetBaghdadDemo(extended)).toBe(extended);
    const reset = resetBaghdadDemo({ ...extended, baghdad: baghdadDemoMoment('remembered') }, true);
    expect(reset.baghdad).toEqual(freshBaghdad()); expect(reset.campaign).toBe(previous.campaign);
    const r = root('reader'); expect(baghdadCommandAdapter(r, { type: 'skip', phase: 'reader', revision: r.oasisJourney.baghdad.revision }, false)).toBe(false);
    r.oasisJourney.campaign.pages = []; expect(baghdadTravelEntry(r).available).toBe(false); expect(baghdadTravelEntry(r, true).available).toBe(true);
  });
  it('compiles five connected native places through production rules without registering them', () => {
    const data = buildOpeningPlacements({ spaces: BAGHDAD_SPACES, cast: BAGHDAD_CAST, ids: BAGHDAD_IDS, assets: BAGHDAD_ART });
    expect(Object.keys(BAGHDAD_SPACES)).toHaveLength(5);
    for (const [id, space] of Object.entries(BAGHDAD_SPACES)) {
      const map = data.maps[id]; expect(map.mapId).toBe(BAGHDAD_IDS[id]); expect(map.squarePx).toBe(16);
      const visited = new Set(), pending = [[space.start.x, space.start.y]];
      while (pending.length) { const [x, y] = pending.pop(), key = x + ',' + y; if (visited.has(key) || nativeSpaceBlocked(space, x, y)) continue; visited.add(key); pending.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]); }
      for (const object of space.objects.filter(o => o.activity)) { const r = root(); r.opening.map = id; expect([...visited].some(key => { const [x, y] = key.split(',').map(Number); r.opening.position = { x, y }; return baghdadNear(r, object.id); })).toBe(true); }
      for (const p of space.people) expect([[p.x - 1, p.y], [p.x + 1, p.y], [p.x, p.y - 1], [p.x, p.y + 1]].some(([x, y]) => visited.has(x + ',' + y))).toBe(true);
      for (const route of map.interactions.filter(o => o.warp)) { const next = BAGHDAD_SPACES[route.warp.to]; expect(next).toBeDefined(); expect(nativeSpaceBlocked(next, route.warp.x, route.warp.y)).toBe(false); }
      for (const sprite of map.sprites.filter(p => p.supportId)) expect(map.supports.some(p => p.id === sprite.supportId)).toBe(true);
    }
    const idle = freshBaghdad(), remembered = baghdadDemoMoment('remembered');
    const before = data.maps.baghdadreadingcourt;
    expect(projectBaghdadMap(before, idle).sprites.find(s => s.objectId === 'baghdad-reader-desk').asset).toBe('catalogue-empty-stand');
    expect(projectBaghdadMap(before, remembered).sprites.find(s => s.objectId === 'baghdad-reader-desk').asset).toBe('baghdad-loan-copy');
    expect(before.sprites.find(s => s.objectId === 'baghdad-reader-desk').asset).toBe('catalogue-empty-stand');
    const revised = baghdadDemoMoment('collate');
    expect(revised.work.collated).toBe(false);
    expect(projectBaghdadMap(data.maps.baghdadcomparisonroom, revised).sprites.some(s => s.objectId === 'baghdad-corrected-copy')).toBe(true);
    expect(baghdadSamples(baghdadDemoMoment('compare', 'reader-name')).copy.reader).toBe('Yunus');
    expect(applyBaghdadEvent(idle, { type: 'report', revision: 0 })).toBe(false);
  });
});
