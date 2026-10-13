import assert from 'node:assert/strict';
import {ROOT,OUT,PINS,sha,stable,read,ref,pin,capacity,writeNew,once} from './campaignCompletePocketRecitationsCore.mjs';
export {ROOT,OUT,PINS,sha,stable,read,ref,pin,capacity,writeNew,once};
export const STORY_NATIVE_PINS=Object.freeze({
 recitationsReady:{path:OUT+'/ready.json',sha256:'2ab791bdc2fa33a10d14916bc21608c8c686cb4266fdcb8eaf6c3ccf92caf77c',bytes:5785},
 recitationsPreparation:{path:OUT+'/preparations/pocket-recitations-01/recitations-preparation.json',sha256:'30f8914d692fae02661ce57a008f13a87ee8cc7abb060c537383d5ff4c4371f9',bytes:21245},
 appliedRecitationLayer:{path:'.local/campaignCompletePocketProduct/media-abi-v1/layer-overlay.json',sha256:'9e21ae49bd7cd670dec30ad01a2a4f7e208d39aa612f566f4878dfb04ff11d14',bytes:51059},
 fifthBinder:{path:'scripts/campaignCompletePocketRecitationsBind.mjs',sha256:'1865ecfb5be4036aa773199b38a181cedaddb35ec43714d156cba16a2716d87c',bytes:17786},
 parentRequest:{path:'.local/campaignCompletePlayableProduct/requests/complete384-pocket-v6.json',sha256:'844ff8b09673b59adb46328d9b873c9831d4434f6e0b827d87a969237786330f'},
 storyDescriptor:{path:'.local/campaignCompleteStoryConnection/compositions/story-pocket-v2/source-descriptor.json',sha256:'4ffa1364211f79818c8a1a83d80098e98d417ff60300392ca8c4f7201bc14740'},
 storyLayer:{path:'.local/campaignCompleteStoryConnection/compositions/story-pocket-v2/layer-overlay.json',sha256:'5801eafc7e4839e1cea611dbfefc750ccfa9a80b4ceca78f486253263cc442e2',bytes:16487},
 storyFiniteMedia:{path:'.local/campaignCompleteStoryConnection/compositions/story-pocket-v2/finite-media.json',sha256:'79d20d6a171a7bf366f1ed1fd19e550210701078bc3c87fb65b38ad9ea8cf5d5',bytes:3184},
 storyArt:{path:'.local/campaignCompleteStoryConnection/story-source-v3/art-evidence.json',sha256:'377044679ff94f14c6206e7b8c0cfc4268eb7465b2ddef8385113f006fd05a24'},
 continuityLayer:{path:'.local/campaignCompleteStoryConnection/continuity-successor-v2/layer-overlay.json',sha256:'14e26fca83cfe134fd90cdd37cc24262b69d63e8dd51d9ccdf254f2ba2d87b81'},
 continuityDescriptor:{path:'.local/campaignCompleteStoryConnection/continuity-successor-v2/source-successor.json',sha256:'436f6d1d1513f663eadc289f1cf16347fa84045a161547cbbe8504080f01a77d'},
 fifthSource:'57a4ffe71ccf44f5817df18cc7e7d00c296c5135ec17f16ec744928d2521e988',
 fifthIndex:'cba1fce95ea50cf422de0f4cb50db2ac91845fb35e45d591f3d000fc250d5291',
});
export const STORY_NATIVE_DIR=OUT+'/story-native-six-v1';
export const STORY_RENDER_FILES=Object.freeze([
 'src/data/oasis/campaignCompleteStoryConnectionCatalog.json',
 'src/data/oasis/campaignCompleteStoryConnectionPlacement.json',
 'src/data/oasis/campaignCompleteStoryConnection.js',
 'src/data/oasis/campaignCompleteStoryConnectionPlaces.js',
 'src/services/campaignCompleteStoryConnectionRuntime.js',
 'src/game/systems/CampaignCompleteStoryConnectionParty.js',
 'src/data/opening/placements.js',
 'src/services/campaignStreamingCompletePreviewMedia.json',
 'src/services/campaignStreamingCompletePreview.js',
 'src/game/scenes/OpeningScene.js',
]);
export async function loadStoryNativeSources(){
 await capacity();
 const ready=JSON.parse(await pin(STORY_NATIVE_PINS.recitationsReady));for(const row of ready.files)await pin(row);await pin(ready.privateInventory);
 const rec=JSON.parse(await pin(STORY_NATIVE_PINS.recitationsPreparation));assert.deepEqual(ready.preparation,STORY_NATIVE_PINS.recitationsPreparation);assert.equal(rec.sourceCohort,STORY_NATIVE_PINS.fifthSource);assert.equal(rec.indexSHA256,STORY_NATIVE_PINS.fifthIndex);
 const parent=JSON.parse(await pin(rec.index));assert.equal(sha(stable(parent)),STORY_NATIVE_PINS.fifthIndex);assert.equal(parent.sourceCohort,STORY_NATIVE_PINS.fifthSource);assert.equal(parent.atlas.rows.length,388);assert.equal(parent.atlas.pages.length,3);assert.equal(Object.keys(parent.maps).length,384);assert.equal(Object.keys(parent.models).length,2904);assert.equal(parent.unresolvedMeanings.length,439);
 const descriptor=JSON.parse(await pin(STORY_NATIVE_PINS.storyDescriptor)),layer=JSON.parse(await pin(STORY_NATIVE_PINS.storyLayer)),media=JSON.parse(await pin(STORY_NATIVE_PINS.storyFiniteMedia)),art=JSON.parse(await pin(STORY_NATIVE_PINS.storyArt));
 assert.equal(descriptor.parentRequest.sha256,STORY_NATIVE_PINS.parentRequest.sha256);assert.deepEqual(descriptor.layer,STORY_NATIVE_PINS.storyLayer);assert.deepEqual(descriptor.finiteMedia,STORY_NATIVE_PINS.storyFiniteMedia);assert.equal(descriptor.art.sha256,STORY_NATIVE_PINS.storyArt.sha256);assert.equal(descriptor.nativeRows,422);assert.equal(descriptor.characters,34);assert.equal(descriptor.episodes,169);assert.equal(descriptor.existingMaps,384);assert.equal(descriptor.additionalMaps,0);assert.equal(descriptor.published,false);
 await pin(STORY_NATIVE_PINS.parentRequest);await pin(STORY_NATIVE_PINS.appliedRecitationLayer);await pin(STORY_NATIVE_PINS.fifthBinder);await pin(STORY_NATIVE_PINS.continuityLayer);await pin(STORY_NATIVE_PINS.continuityDescriptor);
 const sourceRows=new Map(layer.files.map(row=>[row.file,row]));assert.equal(sourceRows.size,layer.files.length);for(const row of layer.files)await pin({path:row.candidate,sha256:row.afterSHA256,bytes:row.bytes});
 const renderingRows=STORY_RENDER_FILES.map(file=>{const row=sourceRows.get(file);assert(row,file);return row;});
 const sourceJSON=async file=>JSON.parse(await pin({path:sourceRows.get(file).candidate,sha256:sourceRows.get(file).afterSHA256}));
 const streaming=await sourceJSON('src/services/campaignStreamingCompletePreviewMedia.json'),placement=await sourceJSON('src/data/oasis/campaignCompleteStoryConnectionPlacement.json'),catalog=await sourceJSON('src/data/oasis/campaignCompleteStoryConnectionCatalog.json');
 assert.equal(Object.keys(catalog.episodes).length,169);assert.equal(Object.keys(catalog.characters).length,34);assert.deepEqual(placement.parentRows,parent.atlas.rows);assert.equal(placement.rows.length,34);assert.deepEqual(art.oldRoleOrder,parent.atlas.rows);assert.deepEqual(art.newRoleOrder,[...placement.parentRows,...placement.rows]);assert.equal(art.newPrefixRGBA_SHA256,art.oldRGBA_SHA256);assert.equal(art.oldRGBA_SHA256,parent.atlas.fullRGBA_SHA256);assert.equal(art.newRoleOrder.length,422);
 assert.equal(media.rows.length,4);assert.equal(new Set(media.rows.map(r=>r.file)).size,4);for(const row of media.rows){await pin(row);assert(row.file.startsWith('assets/opening/')&&!Object.hasOwn(parent.projectionPictures,row.file));}
 const [full,page,paper,filed]=media.rows;assert.equal(full.file,'assets/opening/people-cohort-422.png');assert.equal(page.file,'assets/opening/people-story-supplement-page-3.png');assert.equal(paper.file,'assets/opening/storyConnection-paper.png');assert.equal(filed.file,'assets/opening/storyConnection-filed.png');assert.equal(page.startRow,388);assert.equal(page.rowCount,34);assert.equal(page.width,256);assert.equal(page.height,816);assert.equal(page.frameWidth,16);assert.equal(page.frameHeight,24);assert.equal(full.width,256);assert.equal(full.height,422*24);
 assert.equal(streaming.nativePeopleAtlas.sourcePNG_SHA256,full.sha256);assert.equal(streaming.nativePeopleAtlas.fullRGBA_SHA256,art.fullRGBA_SHA256);assert.deepEqual(streaming.nativePeopleAtlas.rows,art.newRoleOrder);
 const atlas={...streaming.nativePeopleAtlas,pages:streaming.nativePeopleAtlas.pages.map(page=>{const asset=streaming.assets.find(a=>a.key===page.key);assert(asset&&asset.sha256===page.sha256&&asset.bytes===page.bytes);return{...page,path:asset.path};})};
 assert.deepEqual(atlas.pages.slice(0,3),parent.atlas.pages);assert.equal(atlas.pages.length,4);assert.equal(atlas.pages[3].path,page.file);assert.equal(atlas.pages[3].sha256,page.sha256);assert.equal(atlas.pages[3].startRow,388);assert.equal(atlas.pages[3].rowCount,34);assert(atlas.pages.every(p=>p.height<=4080&&p.height===p.rowCount*24));
 assert.deepEqual(streaming.maps.slice().sort(),Object.keys(parent.maps).sort());const changedMaps=Object.keys(placement.maps);assert.equal(changedMaps.length,8);assert(changedMaps.every(id=>parent.maps[id]));
 return{ready,rec,parent,descriptor,layer,media,art,sourceRows,renderingRows,streaming,placement,catalog,atlas,changedMaps};
}
