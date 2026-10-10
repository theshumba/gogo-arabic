import {nativeArt as art,nativeTable as table,surfaceItem as item,nativeExit as exit,nativeDoor as door,nativePaths} from './nativePlaceTools.js';
export const PALACE_GALLERY_DISTRICT_ID='royal_palace:reading_gallery';
export const PALACE_GALLERY_NAMES={palaceGalleryCourt:'The short passage gallery',palaceGalleryEndings:'The word endings room',palaceGalleryComparison:'The three specimen room',palaceGalleryAmendment:'The retained correction room',palaceGallerySource:'The source page court',palaceGalleryProof:'The comparison review room'};
export const PALACE_GALLERY_IDS=Object.fromEntries(Object.keys(PALACE_GALLERY_NAMES).map(id=>[id,PALACE_GALLERY_DISTRICT_ID+':'+id]));
export const PALACE_GALLERY_CAST=[['palaceGalleryHusayn','Husayn','palace_gallery_husayn'],['palaceGalleryRasha','Rasha','palace_gallery_rasha'],['palaceGalleryHasan','Hasan','palace_gallery_hasan'],['palaceGalleryThurayya','Thurayya','palace_gallery_thurayya'],['palaceGalleryRawan','Rawan','palace_gallery_rawan'],['palaceGallerySuhail','Suhail','palace_gallery_suhail']];
const person=(id,x,y,activity)=>({id,x,y,dir:'left',activity:'palace-gallery-'+activity});
const paths=(w,h,rows)=>nativePaths(w,h,rows).map(r=>r.replaceAll('p','='));
const card=(id,x,y,asset,activity,extra={})=>[table(id+'-table',x,y),item(id+'-card','palaceGallery-'+asset,x,y,id+'-table','palace-gallery-'+activity,extra)];
const study=(id,x,y)=>card(id+'-study',x,y,'study','study',{study:id});
const room=(id,objects,people)=>({name:PALACE_GALLERY_NAMES[id],districtId:PALACE_GALLERY_DISTRICT_ID,w:36,h:30,interior:true,floor:'mountain-stone',nativeGroundLayers:true,start:{x:18,y:26,dir:'up'},ground:Array.from({length:30},(_,y)=>y<2||y===29?'#'.repeat(36):'#'+'.'.repeat(34)+'#'),objects,people});
const front=(id,x,y,to)=>art(id,'palaceGallery-office',x,y,6,3,{doors:[{x:x+3,y:y+2,to,ax:18,ay:26,dir:'up'}]});
export const PALACE_GALLERY_SPACES={
 palaceGalleryCourt:{name:PALACE_GALLERY_NAMES.palaceGalleryCourt,districtId:PALACE_GALLERY_DISTRICT_ID,w:72,h:48,interior:false,floor:'mountain-stone',boundaryStyle:'parapet',nativeGroundLayers:true,start:{x:36,y:30,dir:'up'},ground:paths(72,48,[[32,18,8,26],[12,26,48,10]]),objects:[
 front('palaceGallery-ending-front',11,21,'palaceGalleryEndings'),front('palaceGallery-comparison-front',25,17,'palaceGalleryComparison'),front('palaceGallery-amendment-front',43,17,'palaceGalleryAmendment'),front('palaceGallery-proof-front',56,21,'palaceGalleryProof'),...card('palaceGallery-overview',33,27,'overview','overview'),...study('palaceGalleryCourt',39,29),art('palaceGallery-court-bench','ridge-arrival-bench',29,32,3,1,{activity:'palace-gallery-rest'}),
 exit('palaceGallery-chancery-return',36,43,'palaceChanceryCourt',28,40,'down',{requiresIntegration:true,normalRequiresFact:'palaceChanceryPassed'}),exit('palaceGallery-source-path',65,31,'palaceGallerySource',24,26,'right'),
 ],people:[person('palaceGalleryHusayn',36,28,'keeper')]},
 palaceGalleryEndings:room('palaceGalleryEndings',[
 ...card('palaceGallery-book-nominative',9,12,'nominative','ending'),...card('palaceGallery-book-accusative',18,12,'accusative','ending'),...card('palaceGallery-book-genitive',27,12,'genitive','ending'),...study('palaceGalleryEndings',24,22),{id:'palaceGallery-ending-shelf',kind:'bookshelf',x:4,y:4,w:2},door('palaceGallery-ending-return',18,28,'palaceGalleryCourt',14,24),
 ],[person('palaceGalleryRasha',18,16,'ending-reader')]),
 palaceGalleryComparison:room('palaceGalleryComparison',[
 ...card('palaceGallery-declaration',8,18,'declaration','compare',{comparison:'declaration'}),...card('palaceGallery-narrative',17,18,'narrative','compare',{comparison:'narrative'}),...card('palaceGallery-source',27,18,'source-page','compare',{comparison:'source'}),...study('palaceGalleryComparison',24,24),{id:'palaceGallery-comparison-shelf',kind:'bookshelf',x:4,y:4,w:2},door('palaceGallery-comparison-return',18,28,'palaceGalleryCourt',28,20),
 ],[person('palaceGalleryHasan',18,14,'comparer')]),
 palaceGalleryAmendment:room('palaceGalleryAmendment',[
 ...card('palaceGallery-original',12,10,'original','original'),...card('palaceGallery-amended',22,10,'blank','amended'),...card('palaceGallery-revision',16,20,'revision','compare-amendment'),...study('palaceGalleryAmendment',25,24),door('palaceGallery-amendment-return',18,28,'palaceGalleryCourt',46,20),
 ],[person('palaceGalleryThurayya',17,15,'editor')]),
 palaceGallerySource:{name:PALACE_GALLERY_NAMES.palaceGallerySource,districtId:PALACE_GALLERY_DISTRICT_ID,w:64,h:48,interior:false,floor:'mountain-stone',boundaryStyle:'parapet',nativeGroundLayers:true,start:{x:24,y:26,dir:'right'},ground:paths(64,48,[[3,23,49,8],[26,19,8,17]]),objects:[
 ...card('palaceGallery-source-reading',28,23,'source-page','source-reading'),...study('palaceGallerySource',21,29),art('palaceGallery-source-bench','ridge-arrival-bench',33,30,3,1,{activity:'palace-gallery-rest'}),art('palaceGallery-reading-board','palaceGallery-reading-board',38,20,4,2,{look:'Three supported specimens describe short readings, keeping the original and amended versions distinct.'}),exit('palaceGallery-source-return',4,26,'palaceGalleryCourt',64,31,'left'),
 ],people:[person('palaceGalleryRawan',29,27,'source-reader')]},
 palaceGalleryProof:room('palaceGalleryProof',[
 ...card('palaceGallery-proof',16,13,'proof','proof'),...study('palaceGalleryProof',23,22),{id:'palaceGallery-proof-shelf',kind:'bookshelf',x:5,y:4,w:2},art('palaceGallery-proof-bench','ridge-arrival-bench',8,23,3,1,{activity:'palace-gallery-rest'}),door('palaceGallery-proof-return',18,28,'palaceGalleryCourt',59,24),
 ],[person('palaceGallerySuhail',18,15,'proof-reader')]),
};
export const PALACE_GALLERY_RETURNS=Object.fromEntries(PALACE_GALLERY_CAST.map(([id])=>[id,id]));
