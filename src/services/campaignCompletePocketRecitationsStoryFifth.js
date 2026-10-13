import {worldContentPacksSHA,worldContentPacksStableJSON as stable} from './worldContentPacksManifest.js';
import * as parent from './campaignCompletePocketRecitationsParent.js';
import {RECITATION_NATIVE_SOURCE as SOURCE,RECITATION_NATIVE_INDEX as INDEX,restoreCampaignCompletePocketRecitationsParent} from './campaignCompletePocketRecitationsNativeIndex.js';
export {SOURCE,INDEX};
export async function validate(raw){if(raw?.schema!==1||raw.sourceCohort!==SOURCE||Object.keys(raw.maps||{}).length!==384||raw.atlas?.rows?.length!==388||await worldContentPacksSHA(new TextEncoder().encode(stable(raw)))!==INDEX||await worldContentPacksSHA(new TextEncoder().encode(stable(raw.sourceHashes)))!==SOURCE)throw Error('Exact full384 Pocket recitation native source required');await parent.validate(restoreCampaignCompletePocketRecitationsParent(raw));for(const pack of Object.values(raw.packs))await parent.verifyManifest(pack,pack.version);return raw;}
export const canEnter=parent.canEnter,revision=parent.revision,verifyManifest=parent.verifyManifest;
