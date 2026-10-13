import {worldContentPacksSHA,worldContentPacksStableJSON as stable} from './worldContentPacksManifest.js';
import * as sixth from './campaignCompleteNextNativeSixth.js';
import {NEXT_NATIVE_SOURCE as SOURCE,NEXT_NATIVE_INDEX as INDEX,restoreCampaignCompleteNextNativeParent} from './campaignCompleteNextNativeIndex.js';
export {SOURCE,INDEX};
export async function validate(raw){if(raw?.schema!==1||raw.sourceCohort!==SOURCE||Object.keys(raw.maps||{}).length!==384||raw.atlas?.rows?.length!==422||raw.atlas?.pages?.length!==4||await worldContentPacksSHA(new TextEncoder().encode(stable(raw)))!==INDEX||await worldContentPacksSHA(new TextEncoder().encode(stable(raw.sourceHashes)))!==SOURCE)throw Error('Exact seventh native Courtyard source required');await sixth.validate(restoreCampaignCompleteNextNativeParent(raw));for(const pack of Object.values(raw.packs))await sixth.verifyManifest(pack,pack.version);return raw;}
export const canEnter=sixth.canEnter,verifyManifest=sixth.verifyManifest;
export function revision(state,demo){const nativeParentRevision=sixth.revision(state,demo),leaf=state.courtyardCampaign;if(leaf&&leaf.mode!==(demo?'demo':'normal'))throw Error('The actual courtyard mode changed');return stable({nativeParentRevision,courtyardCampaign:leaf});}
