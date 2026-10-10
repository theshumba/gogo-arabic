import { freshBaghdad, baghdadConversation, baghdadTurn, applyBaghdadEvent, BAGHDAD_PHASES, BAGHDAD_VARIANTS } from './baghdad.js';
import { BAGHDAD_SPACES, BAGHDAD_ARRIVAL } from './baghdadPlaces.js';
import { baghdadNear } from './baghdadCommands.js';
export const BAGHDAD_DEMO_MOMENTS = BAGHDAD_PHASES.map(id => ({ id, name: { idle: 'Receive the copy request', request: 'Clarify the reader’s request', paper: 'Choose dry paper', sort: 'Arrange three numbered pages', copy: 'Question the copyist', compare: 'Compare both samples', correction: 'Keep the older version', collate: 'Check the corrected set', reader: 'Correct the return-time retelling', deliver: 'Deliver the checked copy', report: 'Report the finished commission', remembered: 'Return and new reading requests' }[id], review: 'source-preset-pending-human-review' }));
// Runs the same story consequences once, but marks demo evidence and never touches normal learning.
export function skipBaghdadStep(s) {
  const id = s.phase, fire = e => applyBaghdadEvent(s, { ...e, revision: s.revision });
  if (id === 'idle' || id === 'remembered') return false;
  if (baghdadConversation(s)) {
    while (s.phase === id) {
      const t = baghdadTurn(s);
      if (!s.supported) fire({ type: 'support', turn: s.turn });
      if (!s.heard) fire({ type: 'hear', turn: s.turn, line: t.prompt });
      for (const line of t.choices) if (!s.models.includes(line)) fire({ type: 'model', turn: s.turn, line });
      if (t.clarification && !s.clarified) fire({ type: 'clarify', turn: s.turn, line: t.prompt });
      fire({ type: 'reply', turn: s.turn, selected: t.answer, mode: 'selected-read', demo: true });
    }
  } else {
    const e = { sort: { type: 'sort', paper: 'dry', order: [1, 2, 3] }, collate: { type: 'collate', pageNumber: 2, reader: 'Rawan', note: true, keepOlder: true, order: [1, 2, 3] }, deliver: { type: 'deliver' }, report: { type: 'report' } }[id];
    if (id === 'compare') { for (const sample of ['source', 'copy']) if (s.phase === id && !s.work.compared.includes(sample)) fire({ type: 'compare', sample }); }
    else if (!e || !fire(e)) return false;
  }
  if (!s.demoSkips.includes(id)) s.demoSkips.push(id);
  return true;
}
export function canonicalBaghdadDemoSkip(root, e, demo = false) {
  const s = root?.oasisJourney?.baghdad;
  if (demo !== true || !s || root.time?.isPaused || e?.revision !== s.revision || e.phase !== s.phase || !baghdadNear(root, baghdadDemoTarget(s.phase), true)) return null;
  return { type: 'skip', phase: s.phase, revision: s.revision };
}
export function baghdadDemoMoment(id, variant = 'page-number') {
  if (!BAGHDAD_PHASES.includes(id) || !BAGHDAD_VARIANTS.includes(variant)) throw new Error('Unknown Baghdad source preset.');
  const s = freshBaghdad(); if (id === 'idle') return s;
  applyBaghdadEvent(s, { type: 'start', variant, revision: 0 });
  let budget = 12;
  while (s.phase !== id && budget-- > 0) if (!skipBaghdadStep(s)) throw new Error('Baghdad source preset cannot advance.');
  if (s.phase !== id) throw new Error('Baghdad source preset is unreachable.');
  return s;
}
export function baghdadDemoTarget(phase) {
  return { idle: 'baghdadmaher', request: 'baghdadmaher', paper: 'baghdadlubna', sort: 'baghdad-sort', copy: 'baghdadiman', compare: 'baghdad-source', correction: 'baghdadfawzi', collate: 'baghdad-corrected-copy', reader: 'baghdadrawan', deliver: 'baghdad-reader-desk', report: 'baghdadmaher', remembered: 'baghdadyunus' }[phase];
}
export function baghdadDemoPose(id) {
  const target = baghdadDemoTarget(id);
  for (const [map, space] of Object.entries(BAGHDAD_SPACES)) {
    const p = [...space.people, ...space.objects].find(o => o.id === target);
    if (p) return { map, position: { x: p.x, y: p.y + (p.h || 1), dir: 'up' } };
  }
  return structuredClone(BAGHDAD_ARRIVAL);
}
