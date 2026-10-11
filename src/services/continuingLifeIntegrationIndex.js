import {continuingLifeIntegrationIndex} from '../data/oasis/continuingLifeIntegrationSchema.js';
import { worldContentPacksValidate, worldContentPacksVerifyManifest, worldContentPacksStableJSON, worldContentPacksSHA } from './worldContentPacksManifest.js';
const freeze = value => { if (value && typeof value === 'object') { Object.values(value).forEach(freeze); Object.freeze(value); } return value; };
async function continuingLifeIntegrationBaseIndex(raw) {
  const edition = structuredClone(raw);
  if (edition.schema !== 1 || !['current231','futureBoatyard237'].includes(edition.id)
    || !/^[a-f0-9]{64}$/.test(edition.sourceCohort || '') || !edition.maps || !edition.packs || !edition.models)
    throw Error('Exact native source edition is required');
  const count = edition.id === 'current231' ? [231,217] : [237,223];
  if (Object.keys(edition.maps).length !== count[0] || edition.atlas?.rows?.length !== count[1]) throw Error('Native edition counts changed');
  if (await worldContentPacksSHA(new TextEncoder().encode(worldContentPacksStableJSON(edition.sourceHashes))) !== edition.sourceCohort) throw Error('Source cohort does not match its pins');
  for (const [district, manifest] of Object.entries(edition.packs)) {
    worldContentPacksValidate(manifest); await worldContentPacksVerifyManifest(manifest,manifest.version);
    if (manifest.sourceCohort !== edition.sourceCohort || manifest.district !== district) throw Error('District source changed');
    if (worldContentPacksStableJSON(manifest.nativePeopleAtlas) !== worldContentPacksStableJSON(edition.atlas)) throw Error('Native frame rows changed');
  }
  for (const [id,map] of Object.entries(edition.maps)) {
    const manifest = edition.packs[map.district];
    if (!Number.isInteger(map.width) || !Number.isInteger(map.height) || map.width < 1 || map.height < 1 || !manifest?.maps.includes(id) || map.portals.some(t=>!edition.maps[t.warp?.to])) throw Error('Map index changed');
    for (const model of map.models) if (!edition.models[model]) throw Error('Canonical model resolver changed');
  }
  for (const [id,row] of Object.entries(edition.models)) {
    if (id === 'caUnderstood' || row.id !== id || !row.registeredRow || !row.sha256 || !row.path) throw Error('Canonical resolver contains an alias or incomplete source row');
  }
  return freeze(edition);
}

export const nativeRuntimeEditionIndex=raw=>continuingLifeIntegrationIndex(raw,continuingLifeIntegrationBaseIndex);
