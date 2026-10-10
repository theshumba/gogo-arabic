import { baghdadTalks } from './baghdadLines.js';
export { BAGHDAD_LINES } from './baghdadLines.js';
export const BAGHDAD_CAMPAIGN_PAGES = ['oasis_village', 'ancient_library', 'desert_marketplace', 'farmland', 'bedouin_camp', 'mountain_village', 'coastal_port', 'royal_palace'];
export const BAGHDAD_VARIANTS = ['page-number', 'reader-name'];
export const BAGHDAD_PHASES = ['idle', 'request', 'paper', 'sort', 'copy', 'compare', 'correction', 'collate', 'reader', 'deliver', 'report', 'remembered'];
// Proposed ending contract. No current five-page save can satisfy this by arriving in a late world.
export function baghdadAvailable(root, demo = false) {
  if (demo === true) return true;
  const campaign = root?.oasisJourney?.campaign, pages = campaign?.pages, ending = campaign?.ending;
  return Boolean(Array.isArray(pages) && pages.length === 8 && new Set(pages).size === 8 && BAGHDAD_CAMPAIGN_PAGES.every(id => pages.includes(id)) && ending?.id === 'manuscript-ending' && ending.version === 1 && ending.completed === true && Array.isArray(ending.pagesObserved) && ending.pagesObserved.length === 8 && new Set(ending.pagesObserved).size === 8 && BAGHDAD_CAMPAIGN_PAGES.every(id => ending.pagesObserved.includes(id)));
}
export const freshBaghdad = () => ({ version: 2, phase: 'idle', variant: null, revision: 0, turn: 0, supported: false, heard: false, models: [], clarified: false, repetitions: 0, practised: [], replies: [], work: { paper: null, order: [], compared: [], corrected: false, collated: false, delivered: false, sourceLocation: 'baghdadcopyroom', copyLocation: 'unmade', olderRetained: false }, report: false, reward: false, discovery: false, returns: [], commissions: [], demoSkips: [] });
export const baghdadConversation = s => baghdadTalks(s?.variant)[s?.phase] || null;
export const baghdadTurn = s => baghdadConversation(s)?.turns[s.turn] || null;
export function baghdadObjective(s = freshBaghdad()) {
  return {
    idle: 'Maher waits beside the request desk. Ask whose copy is needed.', request: 'Clarify the loan request with Maher. The source must stay with the copyist.',
    paper: 'Find Lubna at the paper stall and ask for three usable pages.', sort: 'At the sorting desk, arrange the three dry teaching slips by number.',
    copy: 'Speak to Iman in the workroom about the source, copy and missing note.', compare: 'Look at both supported samples. Their marked detail differs, and the copy lacks its note.',
    correction: 'Find Fawzi in the comparison room. Keep the earlier copy with the correction.', collate: 'Check the corrected three-page set at Fawzi’s desk, including its marginal note.',
    reader: 'Speak to Rawan in the readers’ courtyard and correct her return-time retelling.', deliver: 'Place the checked copy on Rawan’s reading desk.',
    report: 'Return to Maher with the completed commission record.', remembered: 'The checked copy is with Rawan. Revisit the earlier versions or help Yunus with a short new request.',
  }[s.phase];
}
export function baghdadSamples(s) {
  const number = s.variant === 'page-number';
  return { source: { pageNumber: 2, reader: 'Rawan', note: true }, copy: { pageNumber: number ? 3 : 2, reader: number ? 'Rawan' : 'Yunus', note: false }, corrected: { pageNumber: 2, reader: 'Rawan', note: true } };
}
export function applyBaghdadEvent(s, e) {
  if (!s || !e || e.revision !== s.revision) return false;
  let applied = false;
  const advance = phase => { s.phase = phase; s.turn = 0; s.supported = false; s.heard = false; s.models = []; s.clarified = false; };
  if (e.type === 'start' && s.phase === 'idle' && BAGHDAD_VARIANTS.includes(e.variant)) { s.variant = e.variant; advance('request'); applied = true; }
  const t = baghdadTurn(s), c = baghdadConversation(s);
  if (e.type === 'hear' && t && e.turn === s.turn && e.line === t.prompt && !s.heard) { s.heard = true; applied = true; }
  if (e.type === 'model' && t && s.heard && e.turn === s.turn && t.choices.includes(e.line) && !s.models.includes(e.line)) { s.models.push(e.line); applied = true; }
  if (e.type === 'support' && t && e.turn === s.turn && !s.supported) { s.supported = true; applied = true; }
  if (e.type === 'clarify' && t && e.turn === s.turn && s.heard && e.line === t.prompt) { s.clarified = true; s.repetitions += 1; applied = true; }
  if (e.type === 'reply' && t && s.heard && s.models.length === 2 && e.turn === s.turn && t.choices.includes(e.selected) && ['selected-listen', 'selected-read', 'written'].includes(e.mode) && (e.mode !== 'written' || t.familiarWrite && s.practised.includes(e.selected)) && (!t.clarification || s.clarified)) {
    const correct = e.selected === t.answer;
    s.replies = [...s.replies, { phase: s.phase, turn: s.turn, selected: e.selected, correct, assisted: true, mode: e.mode, demo: e.demo === true }].slice(-96);
    if (!s.practised.includes(e.selected)) s.practised.push(e.selected);
    if (correct) {
      s.turn += 1; s.supported = false; s.heard = false; s.models = []; s.clarified = false;
      if (s.turn === c.turns.length) {
        if (c.next === 'collate') Object.assign(s.work, { corrected: true, olderRetained: true, copyLocation: 'baghdadcomparisonroom' });
        advance(c.next);
      }
    }
    applied = true;
  }
  if (e.type === 'sort' && s.phase === 'sort' && e.paper === 'dry' && Array.isArray(e.order) && e.order.join(',') === '1,2,3') { s.work.paper = 'dry'; s.work.order = [1, 2, 3]; s.work.copyLocation = 'baghdadcopyroom'; advance('copy'); applied = true; }
  if (e.type === 'compare' && s.phase === 'compare' && ['source', 'copy'].includes(e.sample) && !s.work.compared.includes(e.sample)) {
    s.work.compared.push(e.sample); if (s.work.compared.length === 2) advance('correction'); applied = true;
  }
  if (e.type === 'collate' && s.phase === 'collate' && e.pageNumber === 2 && e.reader === 'Rawan' && e.note === true && e.keepOlder === true && Array.isArray(e.order) && e.order.join(',') === '1,2,3') { Object.assign(s.work, { corrected: true, collated: true, olderRetained: true, copyLocation: 'baghdadcomparisonroom' }); advance('reader'); applied = true; }
  if (e.type === 'deliver' && s.phase === 'deliver' && s.work.collated && s.work.olderRetained) { Object.assign(s.work, { delivered: true, copyLocation: 'baghdadreadingcourt' }); advance('report'); applied = true; }
  if (e.type === 'report' && s.phase === 'report' && s.work.delivered) { s.report = true; s.reward = true; advance('remembered'); applied = true; }
  if (e.type === 'discover' && s.report && !s.discovery) { s.discovery = true; applied = true; }
  if (e.type === 'return' && s.report && ['baghdadmaher', 'baghdadlubna', 'baghdadiman', 'baghdadfawzi', 'baghdadrawan', 'baghdadyunus'].includes(e.person) && !s.returns.includes(e.person)) { s.returns.push(e.person); applied = true; }
  if (e.type === 'commission' && s.report && ['main-text', 'margin-note'].includes(e.id) && e.selected === (e.id === 'main-text' ? 'matn' : 'hashiya') && !s.commissions.includes(e.id)) { s.commissions.push(e.id); applied = true; }
  if (applied) s.revision += 1;
  return applied;
}
// Recover only validated, bounded authored state. No save becomes accepted by truthy coercion.
export function validateBaghdad(value, { demo = false } = {}) {
  if (value === undefined) return freshBaghdad();
  const fail = () => { throw new Error('This Baghdad commission record is invalid. Your current game has not changed.'); };
  // Upgrade only the owned source leaf. Earlier supported-reading actions never become heard models.
  const s = value?.version === 1 ? { ...value, version: 2, heard: false, models: [], clarified: false, repetitions: 0, practised: [] } : value;
  if (Object.keys(s || {}).some(k => !Object.hasOwn(freshBaghdad(), k))) fail();
  if (!s || s.version !== 2 || !BAGHDAD_PHASES.includes(s.phase) || !Number.isSafeInteger(s.revision) || s.revision < 0 || !Number.isInteger(s.turn) || s.turn < 0 || typeof s.supported !== 'boolean' || typeof s.clarified !== 'boolean' || typeof s.heard !== 'boolean' || !Number.isSafeInteger(s.repetitions) || s.repetitions < 0 || s.repetitions > 100000) fail();
  if (s.phase === 'idle' ? s.variant !== null : !BAGHDAD_VARIANTS.includes(s.variant)) fail();
  const c = baghdadConversation(s);
  if (c ? s.turn >= c.turns.length : s.turn !== 0 || s.supported || s.clarified || s.heard || s.models?.length) fail();
  const unique = (a, allowed) => Array.isArray(a) && a.length <= allowed.length && new Set(a).size === a.length && a.every(id => allowed.includes(id));
  const choices = baghdadTurn(s)?.choices || [];
  const possibleReplies = [...new Set(Object.values(baghdadTalks(s.variant)).flatMap(c => c.turns.flatMap(t => t.choices)))];
  if (!unique(s.models, choices) || !unique(s.practised, possibleReplies) || s.models.length && !s.heard || s.clarified && !s.heard) fail();
  if (!Array.isArray(s.replies) || s.replies.length > 96 || s.replies.some(a => { const t = baghdadTalks(s.variant)[a.phase]?.turns[a.turn]; return !t || Object.keys(a).some(k => !['phase', 'turn', 'selected', 'correct', 'assisted', 'mode', 'demo'].includes(k)) || !t.choices.includes(a.selected) || a.correct !== (a.selected === t.answer) || typeof a.assisted !== 'boolean' || !['selected-reading', 'selected-read', 'selected-listen', 'written'].includes(a.mode) || a.mode === 'written' && !t.familiarWrite || typeof a.demo !== 'boolean' || !demo && a.demo; })) fail();
  const w = s.work;
  if (!w || w.sourceLocation !== 'baghdadcopyroom' || !['unmade', 'baghdadcopyroom', 'baghdadcomparisonroom', 'baghdadreadingcourt'].includes(w.copyLocation) || ![null, 'dry'].includes(w.paper)) fail();
  if (Object.keys(w).some(k => !Object.hasOwn(freshBaghdad().work, k))) fail();
  const list = (a, allowed) => Array.isArray(a) && a.length <= allowed.length && new Set(a).size === a.length && a.every(x => allowed.includes(x));
  if (!Array.isArray(w.order) || !['', '1,2,3'].includes(w.order.join(',')) || !list(w.compared, ['source', 'copy']) || !list(s.returns, ['baghdadmaher', 'baghdadlubna', 'baghdadiman', 'baghdadfawzi', 'baghdadrawan', 'baghdadyunus']) || !list(s.commissions, ['main-text', 'margin-note']) || !list(s.demoSkips, ['request', 'paper', 'sort', 'copy', 'compare', 'correction', 'collate', 'reader', 'deliver', 'report']) || !demo && s.demoSkips.length) fail();
  if ([s.report, s.reward, s.discovery, w.corrected, w.collated, w.delivered, w.olderRetained].some(x => typeof x !== 'boolean')) fail();
  const phase = BAGHDAD_PHASES.indexOf(s.phase);
  if ((phase >= 4) !== (w.paper === 'dry' && w.order.join(',') === '1,2,3') || (phase < 4 && (w.paper !== null || w.order.length)) || (phase >= 6) !== (w.compared.length === 2) || (phase < 5 && w.compared.length)) fail();
  if ((phase >= 7) !== w.corrected || (phase >= 8) !== w.collated || w.corrected !== w.olderRetained || (phase >= 10) !== w.delivered || (s.phase === 'remembered') !== s.report || s.report !== s.reward) fail();
  if (w.copyLocation !== (phase < 4 ? 'unmade' : phase < 7 ? 'baghdadcopyroom' : phase < 10 ? 'baghdadcomparisonroom' : 'baghdadreadingcourt')) fail();
  if (!s.report && (s.discovery || s.returns.length || s.commissions.length)) fail();
  return structuredClone(s);
}
