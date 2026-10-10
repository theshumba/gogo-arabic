import { BAGHDAD_SPACES } from './baghdadPlaces.js';
import { nativeSpaceBlocked } from './nativePlaceTools.js';
import { baghdadAvailable, baghdadConversation, baghdadTurn, applyBaghdadEvent } from './baghdad.js';
import { baghdadWordsTaught, baghdadCanWrite, writtenBaghdadReply, baghdadProfile } from './baghdadLearning.js';
export function baghdadNear(root, id, demo = false) {
  const o = demo === true ? root.demo?.opening : root.opening, p = o?.position;
  if (!p || nativeSpaceBlocked(BAGHDAD_SPACES[o.map], p.x, p.y)) return false;
  const space = BAGHDAD_SPACES[o.map], target = [...space.people, ...space.objects].find(x => x.id === id);
  if (!target || space.people.some(n => n.x === p.x && n.y === p.y)) return false;
  return Math.max(target.x - p.x, 0, p.x - target.x - (target.w || 1) + 1) + Math.max(target.y - p.y, 0, p.y - target.y - (target.h || 1) + 1) <= 1;
}
// Store integration must pass the real play-mode constant, never a command-supplied demo flag.
export function canonicalBaghdadCommand(root, e, demo = false) {
  const s = root?.oasisJourney?.baghdad;
  if (!e || !s || !baghdadAvailable(root, demo) || root.time?.isPaused || e.revision !== s.revision) return null;
  const base = { type: e.type, revision: s.revision }, c = baghdadConversation(s);
  if (['support', 'hear', 'model', 'clarify', 'reply'].includes(e.type)) {
    if (!c || !baghdadNear(root, c.person, demo) || e.turn !== s.turn) return null;
    const o = demo === true ? { ...root.demo?.opening, profile: root.demo?.profile || root.demo?.opening?.profile } : root.opening;
    if (e.type !== 'support' && !baghdadWordsTaught(o, s, demo)) return null;
    const t = baghdadTurn(s);
    if (['hear', 'clarify'].includes(e.type) && e.line !== t.prompt || e.type === 'model' && !t.choices.includes(e.line)) return null;
    if (e.type === 'reply') {
      const mode = e.mode === 'written' ? 'written' : baghdadProfile(o) === 'beginner' ? 'selected-listen' : 'selected-read';
      if (e.mode && !['selected-listen', 'selected-read', 'written'].includes(e.mode)) return null;
      if (mode === 'written' && !baghdadCanWrite(o, s, demo)) return null;
      const selected = mode === 'written' ? writtenBaghdadReply(s, e.text) : e.selected;
      if (!t.choices.includes(selected) || mode === 'written' && !s.practised.includes(selected)) return null;
      return { ...base, turn: s.turn, selected, mode, demo: demo === true };
    }
    return { ...base, turn: s.turn, ...(['hear', 'model', 'clarify'].includes(e.type) ? { line: e.line } : {}) };
  }
  const actor = { start: 'baghdadmaher', sort: 'baghdad-sort', compare: e.sample === 'source' ? 'baghdad-source' : e.sample === 'copy' ? 'baghdad-working-copy' : null, collate: 'baghdad-corrected-copy', deliver: 'baghdad-reader-desk', report: 'baghdadmaher', discover: 'baghdad-note', commission: 'baghdadyunus', return: e.person }[e.type];
  if (!actor || !baghdadNear(root, actor, demo)) return null;
  const fields = { start: ['variant'], sort: ['paper', 'order'], compare: ['sample'], collate: ['pageNumber', 'reader', 'note', 'keepOlder', 'order'], return: ['person'], commission: ['id', 'selected'] }[e.type] || [];
  return { ...base, ...Object.fromEntries(fields.map(k => [k, e[k]])) };
}
export function executeBaghdadCommand(root, e, demo = false) {
  const command = canonicalBaghdadCommand(root, e, demo);
  return command ? applyBaghdadEvent(root.oasisJourney.baghdad, command) : false;
}
