import {worldContentPacksSHA,worldContentPacksStableJSON as stable} from './worldContentPacksManifest.js';
import * as fifth from './campaignCompletePocketRecitationsStoryFifth.js';
import {STORY_NATIVE_SOURCE as SOURCE,STORY_NATIVE_INDEX as INDEX,restoreCampaignCompletePocketRecitationsStoryParent} from './campaignCompletePocketRecitationsStoryNativeIndex.js';
export {SOURCE,INDEX};
export async function validate(raw){
 if(raw?.schema!==1||raw.sourceCohort!==SOURCE||Object.keys(raw.maps||{}).length!==384||raw.atlas?.rows?.length!==422||raw.atlas?.pages?.length!==4||await worldContentPacksSHA(new TextEncoder().encode(stable(raw)))!==INDEX||await worldContentPacksSHA(new TextEncoder().encode(stable(raw.sourceHashes)))!==SOURCE)throw Error('The exact full384 Story422 native source is required');
 let at=0;for(const [i,p]of raw.atlas.pages.entries()){if(p.peoplePage!==i||p.startRow!==at||p.height!==p.rowCount*24||p.height>4080||p.width!==256||p.frameWidth!==16||p.frameHeight!==24)throw Error('The retained cast page ranges changed');at+=p.rowCount;}if(at!==422||raw.atlas.pages[3].startRow!==388||raw.atlas.pages[3].rowCount!==34)throw Error('The actual appended cast page is required');
 await fifth.validate(restoreCampaignCompletePocketRecitationsStoryParent(raw));for(const [id,pack]of Object.entries(raw.packs)){await fifth.verifyManifest(pack,pack.version);if(id!==pack.district||pack.sourceCohort!==SOURCE||stable(pack.nativePeopleAtlas)!==stable(raw.atlas))throw Error('Story pack/cast source changed');}return raw;
}
export const canEnter=fifth.canEnter,verifyManifest=fifth.verifyManifest;
export function revision(state,demo){return stable({nativeParentRevision:fifth.revision(state,demo),storyConnection:state.storyConnection});}
