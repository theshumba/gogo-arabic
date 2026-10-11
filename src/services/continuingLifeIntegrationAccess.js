import {continuingLifeIntegrationCanEnter,continuingLifeIntegrationRevision} from '../data/oasis/continuingLifeIntegrationNative.js';
import { worldContentPacksStableJSON } from './worldContentPacksManifest.js';
// The checks below are the current OpeningScene.portal checks. Letter/profile conversations
// still run in that original portal method; reachability does not complete either conversation.
export function nativeRuntimeEditionPortalAllowed(target, from, state, demo) {
  if (!target?.warp) return false;
  if (demo) return true;
  const opening = state.opening || {}, facts = opening.facts || {};
  const pages = state.oasisJourney?.campaign?.pages || [];
  if (from === 'bedroom' && !opening.profile) return false;
  if (target.requiresMasterPages?.some(id => !pages.includes(id))) return false;
  if (target.requiresMasterPage && !pages.includes(target.requiresMasterPage)) return false;
  if (target.requires?.some(id => !facts[id])) return false;
  return !target.gate || Boolean(facts[target.gate === 'gotErrand' ? 'errand' : target.gate]);
}
function continuingLifeIntegrationBaseCanEnter(edition, id, state, demo) {
  if (!edition.maps[id]) return false;
  if (demo) return true;
  // Native public restoration has always reopened its valid saved place directly. Preserve that
  // same-place restore/rerender, without granting access to any additional destination.
  if (state.opening?.map === id || id === 'bedroom') return true;
  const visited = new Set(['bedroom']), pending = ['bedroom'];
  while (pending.length) {
    const from = pending.shift();
    for (const target of edition.maps[from]?.portals || []) {
      const to = target.warp.to;
      if (!edition.maps[to] || visited.has(to) || !nativeRuntimeEditionPortalAllowed(target, from, state, false)) continue;
      if (to === id) return true;
      visited.add(to); pending.push(to);
    }
  }
  return false;
}
function continuingLifeIntegrationBaseRevision(state, demo) {
  const opening = demo ? state.demo?.opening : state.opening;
  return worldContentPacksStableJSON({
    profile: (demo ? state.demo?.profile : state.opening?.profile) || 'unassigned',
    map: opening?.map || 'bedroom', position: opening?.position || null,
    initialLifeMinute: state.oasisLife?.town ? null : state.time?.totalGameMinutes ?? null,
    facts: opening?.facts || {}, oasisLife: state.oasisLife || null,
    villageLife: state.villageLife || null, oasisJourney: state.oasisJourney || null,
    // The gate also guards the actual walker pose. Learned-word counters are not projection changes.
  });
}

export const nativeRuntimeEditionCanEnter=(e,id,r,d)=>continuingLifeIntegrationCanEnter(e,id,r,d,continuingLifeIntegrationBaseCanEnter);
export const nativeRuntimeEditionRevision=(r,d)=>continuingLifeIntegrationRevision(r,d,continuingLifeIntegrationBaseRevision);
