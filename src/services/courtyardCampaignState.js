import {courtyardTransferRead,courtyardTransferSHA256} from './campaignCompleteCourtyardTransfer.js';
import {
  courtyardCampaignMode,
  courtyardCampaignReadTown,
  courtyardCampaignCanonical,
  courtyardCampaignSourceKey,
} from './courtyardCampaignBoundary.js';
export const freshCourtyardCampaign = (mode) => ({
  version: 1,
  mode: courtyardCampaignMode(mode),
  revision: 0,
  copy: null,
  visit: null,
});
const pose = (p) =>
  p &&
  Object.keys(p).sort().join() === 'dir,x,y' &&
  Number.isInteger(p.x) &&
  p.x >= 0 &&
  p.x <= 1000 &&
  Number.isInteger(p.y) &&
  p.y >= 0 &&
  p.y <= 1000 &&
  ['up', 'down', 'left', 'right'].includes(p.dir);
export function validateCourtyardCampaign(value, mode) {
  if (
    !value ||
    Object.keys(value).sort().join() !== 'copy,mode,revision,version,visit' ||
    value.version !== 1 ||
    value.mode !== courtyardCampaignMode(mode) ||
    !Number.isSafeInteger(value.revision) ||
    value.revision < 0 ||
    value.revision > 1e8
  )
    throw Error('This courtyard campaign record is invalid.');
  if (value.copy !== null) {
    const c = value.copy;
    if (
      !c ||
      Object.keys(c).sort().join() !== 'at,legacyLabelExposure,origin,sourceKey,sourceText,transfer' ||
      !['device', 'file'].includes(c.origin) ||
      c.sourceKey !== courtyardCampaignSourceKey(mode) ||
      !Number.isSafeInteger(c.at) ||
      c.at <= 0
    )
      throw Error('This courtyard copy provenance is invalid.');
    if(c.origin==='file'){const transfer=courtyardTransferRead({...c.transfer,sourceText:c.sourceText},mode);if(transfer.sourceKey!==c.sourceKey)throw Error('The copied courtyard source key changed.');}
    else if(!c.transfer||Object.keys(c.transfer).sort().join()!=='format,mode,sourceKey,sourceOrigin,sourceSHA256,version'||c.transfer.format!=='gogo-courtyard-device'||c.transfer.version!==1||c.transfer.mode!==mode||c.transfer.sourceKey!==c.sourceKey||c.transfer.sourceOrigin!=='same-origin-device'||c.transfer.sourceSHA256!==courtyardTransferSHA256(c.sourceText))throw Error('The local courtyard source binding changed.');
    const source = courtyardCampaignReadTown(c.sourceText);
    const expected = source.heard.map((id) => ({
      sourceId: id,
      canonicalId: { water_1: 'maa', bread_1: 'khubz' }[id],
      evidence: 'legacy-label-exposed',
      audioEnded: false,
    }));
    if (courtyardCampaignCanonical(c.legacyLabelExposure) !== courtyardCampaignCanonical(expected))
      throw Error('Legacy label exposure cannot be upgraded into learning evidence.');
  }
  if (value.visit !== null) {
    const v = value.visit;
    if (
      !v ||
      Object.keys(v).sort().join() !== 'from,phase,profile,to' ||
      !['entering', 'visiting', 'returning'].includes(v.phase) ||
      !['beginner', 'letters', 'reader', null].includes(v.profile) ||
      v.to !== 'backlanes' ||
      typeof v.from?.map !== 'string' ||
      v.from.map.length > 100 ||
      !pose(v.from.position) ||
      Object.keys(v.from).sort().join() !== 'map,position'
    )
      throw Error('This courtyard return point is invalid.');
  }
  return JSON.parse(JSON.stringify(value));
}
