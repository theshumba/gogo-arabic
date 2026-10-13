import recipe from '../data/pocket/campaignCompletePocketRecitationsNativeRecipe.json' with {type:'json'};
export const RECITATION_NATIVE_SOURCE=recipe.sourceCohort,RECITATION_NATIVE_INDEX=recipe.indexSHA256;
export function extendCampaignCompletePocketRecitations(parent){
 if(parent.sourceCohort!==recipe.parentSourceCohort)throw Error('Use the exact original full384 native parent');
 return {...parent,id:recipe.id,sourceHashes:{...parent.sourceHashes,...recipe.sourceHashAdditions},sourceCohort:recipe.sourceCohort,packs:Object.fromEntries(Object.entries(parent.packs).map(([id,p])=>[id,{...p,sourceCohort:recipe.sourceCohort,assets:[...p.assets,...recipe.assets],bytes:p.bytes+recipe.audioBytes,version:recipe.packVersions[id]}])),transportAssets:[...parent.transportAssets,...recipe.assets],pocketRecitations:recipe.recitations};
}
export function restoreCampaignCompletePocketRecitationsParent(raw){
 const parent={...raw,id:recipe.parentID,sourceCohort:recipe.parentSourceCohort,sourceHashes:Object.fromEntries(Object.entries(raw.sourceHashes).filter(([key])=>!Object.hasOwn(recipe.sourceHashAdditions,key))),packs:Object.fromEntries(Object.entries(raw.packs).map(([id,p])=>[id,{...p,sourceCohort:recipe.parentSourceCohort,assets:p.assets.slice(0,-recipe.assets.length),bytes:p.bytes-recipe.audioBytes,version:recipe.parentPackVersions[id]}])),transportAssets:raw.transportAssets.slice(0,-recipe.assets.length)};
 delete parent.pocketRecitations;return parent;
}
