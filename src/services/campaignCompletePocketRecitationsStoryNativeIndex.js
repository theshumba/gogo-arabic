import recipe from '../data/pocket/campaignCompletePocketRecitationsStoryNativeRecipe.json' with {type:'json'};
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
