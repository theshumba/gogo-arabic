export const storyExtensionSource=()=>`import recipe from '../data/pocket/campaignCompletePocketRecitationsStoryNativeRecipe.json' with {type:'json'};
export const STORY_NATIVE_SOURCE=recipe.sourceCohort,STORY_NATIVE_INDEX=recipe.indexSHA256;
export function extendCampaignCompletePocketRecitationsStory(parent){
 if(parent.sourceCohort!==recipe.parentSourceCohort)throw Error('The exact fifth native source is required');
 const sourceHashes={...parent.sourceHashes};for(const [key,p]of Object.entries(recipe.sourceHashPatches)){if((sourceHashes[key]??null)!==p.beforeSHA256)throw Error('Story native source predecessor changed');sourceHashes[key]=p.afterSHA256;}
 return {...parent,id:recipe.id,sourceHashes,sourceCohort:recipe.sourceCohort,atlas:recipe.atlas,packs:Object.fromEntries(Object.entries(parent.packs).map(([id,p])=>[id,{...p,sourceCohort:recipe.sourceCohort,nativePeopleAtlas:recipe.atlas,assets:[...p.assets.map(a=>a.key==='opening:people'?recipe.peopleAsset:a),...recipe.projectionAssets],bytes:recipe.packBytes[id],version:recipe.packVersions[id]}])),transportAssets:[...parent.transportAssets,...recipe.transportAssets],projectionPictures:{...parent.projectionPictures,...Object.fromEntries(recipe.projectionAssets.map(a=>[a.path,a]))},storyConnection:recipe.storyConnection};
}
export function restoreCampaignCompletePocketRecitationsStoryParent(raw){
 const sourceHashes={...raw.sourceHashes};for(const [key,p]of Object.entries(recipe.sourceHashPatches)){if(p.beforeSHA256===null)delete sourceHashes[key];else sourceHashes[key]=p.beforeSHA256;}
 const parent={...raw,id:recipe.parentID,sourceCohort:recipe.parentSourceCohort,sourceHashes,atlas:recipe.parentAtlas,packs:Object.fromEntries(Object.entries(raw.packs).map(([id,p])=>[id,{...p,sourceCohort:recipe.parentSourceCohort,nativePeopleAtlas:recipe.parentAtlas,assets:p.assets.slice(0,-recipe.projectionAssets.length).map(a=>a.key==='opening:people'?recipe.parentPeopleAsset:a),bytes:recipe.parentPackBytes[id],version:recipe.parentPackVersions[id]}])),transportAssets:raw.transportAssets.slice(0,-recipe.transportAssets.length),projectionPictures:Object.fromEntries(Object.entries(raw.projectionPictures).filter(([key])=>!recipe.projectionAssets.some(a=>a.path===key)))};
 delete parent.storyConnection;return parent;
}
`;
export const storyBindingSource=()=>`import {worldContentPacksSHA,worldContentPacksStableJSON as stable} from './worldContentPacksManifest.js';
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
`;
