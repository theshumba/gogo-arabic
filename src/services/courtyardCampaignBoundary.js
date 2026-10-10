import { COURTYARD_CAMPAIGN_ORIGINAL_GEOMETRY as geometry } from './courtyardCampaignGeometry.js';
import { makeGrid, walkable } from '../game/living/navigation.js';
import { newTown, restoreTown, dayOf } from '../game/living/simulation.js';
import { previewCourtyardImport, COURTYARD_SOURCE_KEY } from '../data/oasis/life.js';
import { validateOasisLife } from '../data/oasis/save.js';
export const COURTYARD_CAMPAIGN_MAX_BYTES = 100000;
export const COURTYARD_CAMPAIGN_SOURCE_IDS = Object.freeze({ water_1: 'maa', bread_1: 'khubz' });
export const courtyardCampaignMode = (mode) => {
  if (!['normal', 'demo'].includes(mode)) throw Error('Choose a valid play mode.');
  return mode;
};
export const courtyardCampaignSourceKey = (mode) =>
  courtyardCampaignMode(mode) === 'demo'
    ? `gogo-demo:${COURTYARD_SOURCE_KEY}`
    : COURTYARD_SOURCE_KEY;
export function courtyardCampaignText(text) {
  if (
    typeof text !== 'string' ||
    new TextEncoder().encode(text).length > COURTYARD_CAMPAIGN_MAX_BYTES
  )
    throw Error('This courtyard record is too large or is not text.');
  return text;
}
export function courtyardCampaignCanonical(value) {
  if (value === null || typeof value !== 'object') return JSON.stringify(value);
  if (Array.isArray(value)) return '[' + value.map(courtyardCampaignCanonical).join(',') + ']';
  return (
    '{' +
    Object.keys(value)
      .sort()
      .map((k) => JSON.stringify(k) + ':' + courtyardCampaignCanonical(value[k]))
      .join(',') +
    '}'
  );
}
export function courtyardCampaignReadTown(text) {
  courtyardCampaignText(text);
  let raw;
  try {
    raw = JSON.parse(text);
  } catch {
    throw Error('This courtyard record cannot be read.');
  }
  if (
    !raw ||
    Array.isArray(raw) ||
    Object.keys(raw).sort().join() !== Object.keys(newTown()).sort().join()
  )
    throw Error('This is not a standalone courtyard record.');
  if (
    Object.keys(raw.stock || {})
      .sort()
      .join() !== 'bread,flour,water' ||
    Object.keys(raw.bag || {})
      .sort()
      .join() !== 'bread,water'
  )
    throw Error('This courtyard supply record is invalid.');
  const town = restoreTown(raw);
  if (
    !town ||
    town.deliveries > town.batches ||
    town.bag.bread + town.stock.bread > town.batches * 3 ||
    (town.channelRepaired && (!town.deliveries || !town.helpedYasmin)) ||
    (town.batches && !town.helpedYasmin) ||
    (!town.deliveries && town.lastDeliveryDay !== -1) ||
    (town.deliveries && town.lastDeliveryDay < 0)
  )
    throw Error('This courtyard work history conflicts with its supplies.');
  if (!walkable(makeGrid(geometry), town.player))
    throw Error('This original courtyard position is outside its walkable world.');
  return town;
}
export function courtyardCampaignReadFile(text, mode) {
  courtyardCampaignText(text);
  courtyardCampaignMode(mode);
  let value;
  try {
    value = JSON.parse(text);
  } catch {
    throw Error('This courtyard file cannot be read.');
  }
  if (value?.format === 'gogo-courtyard-copy') {
    if (
      Object.keys(value).sort().join() !== 'format,mode,sourceText,version' ||
      value.version !== 1 ||
      value.mode !== mode
    )
      throw Error('This courtyard file belongs to a different mode or version.');
    courtyardCampaignReadTown(value.sourceText);
    return value.sourceText;
  }
  if (mode !== 'normal')
    throw Error(
      'An unlabelled original courtyard file belongs to normal play. Export a demo copy from the demo first.'
    );
  courtyardCampaignReadTown(text);
  return text;
}
export function courtyardCampaignExportCopy(text, mode) {
  courtyardCampaignReadTown(text);
  const out = JSON.stringify({
    format: 'gogo-courtyard-copy',
    version: 1,
    mode: courtyardCampaignMode(mode),
    sourceText: text,
  });
  return courtyardCampaignText(out);
}
export function courtyardCampaignOpening(root, mode) {
  courtyardCampaignMode(mode);
  if (mode === 'demo') {
    if (!root.demo?.opening) throw Error('Open the separate demo before visiting the workyard.');
    return { ...root.demo.opening, profile: root.demo.profile };
  }
  return root.opening;
}
export function courtyardCampaignLifeGuard(root, mode = 'normal') {
  const opening = courtyardCampaignOpening(root, mode);
  return courtyardCampaignCanonical({
    life: validateOasisLife(root.oasisLife),
    facts: opening.facts,
    profile: opening.profile,
  });
}
export function courtyardCampaignPreview(text, root, { mode, origin = 'file' } = {}) {
  courtyardCampaignMode(mode);
  if (!['file', 'device'].includes(origin)) throw Error('Choose the original record or a file.');
  const sourceText =
    origin === 'device' ? courtyardCampaignText(text) : courtyardCampaignReadFile(text, mode);
  const source = courtyardCampaignReadTown(sourceText);
  const copied = previewCourtyardImport(sourceText, root.time.totalGameMinutes);
  const legacyLabelExposure = source.heard.map((id) => ({
    sourceId: id,
    canonicalId: COURTYARD_CAMPAIGN_SOURCE_IDS[id],
    evidence: 'legacy-label-exposed',
    audioEnded: false,
  }));
  // The legacy renderer uses noAudio:true. Its flags never establish actual hearing or teaching.
  copied.town.heard = [];
  return {
    mode,
    origin,
    sourceText,
    sourceKey: courtyardCampaignSourceKey(mode),
    guard: courtyardCampaignLifeGuard(root, mode),
    sourceMinute: source.minute,
    summary: copied.summary,
    legacyLabelExposure,
    town: copied.town,
    deliveredToday: source.lastDeliveryDay === dayOf(source),
    grants: {
      facts: false,
      trials: false,
      pages: false,
      taught: false,
      mastery: false,
      independent: false,
      spoken: false,
    },
  };
}
