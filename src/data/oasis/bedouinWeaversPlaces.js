// Native Weavers construction inputs. Unregistered until the work and learning journey exist.
import {nativeArt as art,nativeTable as table,surfaceItem as item,nativeExit as exit,nativeDoor as door,nativePaths} from './nativePlaceTools.js';
const district='bedouin_camp:weavers';
export const BEDOUIN_WEAVERS_NAMES={weaverscourt:'The weavers’ court',dyerslane:'The dyers’ lane',weavingtent:'The weaving tent',dyestore:'The dye store',clothshelter:'The cloth shelter',weavertent:'The weaver’s tent'};
export const BEDOUIN_WEAVERS_IDS=Object.fromEntries(['weavers-court','dyers-lane','weaving-tent','dye-store','cloth-shelter','weaver-tent'].map((slug,i)=>[Object.keys(BEDOUIN_WEAVERS_NAMES)[i],district+':'+slug]));
export const BEDOUIN_WEAVERS_CAST=[['haniyaweaver','Haniya','weavers_haniya'],['munimcoordinator','Munim','weavers_munim'],['sundusdyer','Sundus','weavers_sundus'],['jalalthreadkeeper','Jalal','weavers_jalal'],['rabiapatternkeeper','Rabia','weavers_rabia'],['humaydhost','Humayd','weavers_humayd']];
const builder='scripts/build-bedouin-weavers-assets.py';
export const BEDOUIN_WEAVERS_ART=Object.fromEntries([
 ['loom-empty',{w:96,h:80}],...['stripes','checks'].flatMap(pattern=>[1,2,3].map(stage=>['loom-'+pattern+'-'+stage,{w:96,h:80}])),
 ...['open','stripes','checks'].map(stage=>['cloth-frame-'+stage,{w:96,h:80}]),
 ...['full','used'].map(stage=>['thread-rack-'+stage,{w:64,h:48}]),
 ...['full','used'].map(stage=>['dye-bench-'+stage,{w:96,h:48}]),
 ...['wool','cotton','thick','thin','smooth','rough','wide','narrow','less','more'].map(sample=>['sample-'+sample,{w:32,h:24}]),
 ['pattern-card',{w:32,h:24}],...['open','done'].map(stage=>['work-record-'+stage,{w:32,h:24}]),
 ['held-thread',{w:13,h:16}],['held-dye',{w:14,h:14}],['held-cloth-stripes',{w:15,h:18}],['held-cloth-checks',{w:15,h:18}],
 ...['wool-one','wool-zero','cotton-one'].map(stock=>['thread-rack-'+stock,{w:64,h:48}]),
 ...['blue','red'].map(colour=>['dye-bench-'+colour+'-used',{w:96,h:48}]),
 ...['blue','red'].map(colour=>['held-dye-'+colour,{w:14,h:14}]),
 ['held-thread-wool',{w:13,h:17,derive:'thread-rack-full',nativeCrop:[17,2,13,17]}],['held-thread-cotton',{w:13,h:17,derive:'thread-rack-full',nativeCrop:[2,2,13,17]}],
 ['working-haniya-right',{w:64,h:24,frames:4}],['loom-pull-cord',{w:24,h:16}],
 ...['stripes','checks'].flatMap(pattern=>{
  const order=pattern==='stripes'?'wool':'cotton';
  return [...[1,2,3].map(stage=>['loom-'+pattern+'-order-'+stage,{w:96,h:80,pattern,order}]),['cloth-frame-'+pattern+'-order',{w:96,h:80,pattern,order}],['held-cloth-'+pattern+'-order',{w:15,h:18,pattern,order}]];
 }),
].map(([id,meta])=>['camp-weavers-'+id,{...meta,original:builder}]));
export const BEDOUIN_WEAVERS_GRIPS=Object.fromEntries(['down','left','right','up'].map(dir=>[dir,[0,1,2,3].map(frame=>({x:dir==='left'?-8:dir==='right'?9:dir==='up'?-7:9,y:5,layer:dir==='up'?'behind':'front',frame}))]));
const paths=(w,h,rects)=>nativePaths(w,h,rects).map(row=>row.replaceAll('p','='));
const person=(id,x,y,activity,dir='left')=>({id,x,y,dir,activity});
const rug=(id,x,y,w,h,colour='green')=>({id,kind:'rug',x,y,w,h,colour,ground:true,solid:false});
const study=(map,x,y)=>[table('weavers-study-table:'+map,x,y),item('weavers-study:'+map,'journal',x,y,'weavers-study-table:'+map,'camp-weavers-study',{study:map})];
const front=(id,asset,x,y,to)=>art(id,'camp-welcome-'+asset,x,y,5,5,{look:'The open cloth doorway meets the passing aisle.',doors:[{x:x+2,y:y+4,to,ax:13,ay:18,dir:'up'}]});
const edge=(id,trees,rocks)=>[...trees.map(([x,y],i)=>art(id+'-tree:'+i,'acacia',x,y,2,1)),...rocks.map(([x,y],i)=>art(id+'-rock:'+i,'caravan-border-rock',x,y,2,1))];
const samples=(id,x,y,left,right)=>[
 table(id+'-left-table',x,y),item(id+'-left-sample','camp-weavers-sample-'+left,x,y,id+'-left-table','camp-weavers-compare',{comparison:id,side:'left'}),
 table(id+'-right-table',x+5,y),item(id+'-right-sample','camp-weavers-sample-'+right,x+5,y,id+'-right-table','camp-weavers-compare',{comparison:id,side:'right'}),
];
const room=(id,floor,objects,people)=>({name:BEDOUIN_WEAVERS_NAMES[id],districtId:district,w:28,h:22,interior:true,floor,nativeGroundLayers:true,start:{x:13,y:12,dir:'up'},ground:Array.from({length:22},(_,y)=>y<2||y===21?'#'.repeat(28):'#'+'.'.repeat(26)+'#'),objects,people});
export const BEDOUIN_WEAVERS_STATIONS={
 weaver:{person:'haniyaweaver',home:{map:'weaverscourt',x:38,y:23,dir:'left'},thread:{map:'clothshelter',x:10,y:9,dir:'up'},dye:{map:'dyestore',x:11,y:9,dir:'up'},loom:{map:'weaverscourt',x:27,y:22,dir:'right'},drying:{map:'dyerslane',x:33,y:25,dir:'up'},display:{map:'weaverscourt',x:20,y:23,dir:'up'},report:{map:'weaverscourt',x:39,y:27,dir:'left'}},
 coordinator:{person:'munimcoordinator',home:{map:'weaverscourt',x:37,y:27,dir:'right'}},
 dyer:{person:'sundusdyer',home:{map:'dyerslane',x:27,y:21,dir:'up'}},
};
export const BEDOUIN_WEAVERS_SPACES={
 weaverscourt:{name:BEDOUIN_WEAVERS_NAMES.weaverscourt,districtId:district,w:70,h:46,interior:false,floor:'sand',boundaryStyle:'rocks',nativeGroundLayers:true,boundaryOpenings:[{x:0,y:23,w:9,h:10},{x:61,y:21,w:9,h:12}],start:{x:33,y:25,dir:'up'},ground:paths(70,46,[[0,24,70,6],[8,12,49,4],[8,15,6,14],[18,15,6,14],[46,15,7,17],[29,15,8,19],[51,28,8,11],[19,32,35,4]]),objects:[
  front('weavers-weaving-front','host-front',8,8,'weavingtent'),front('weavers-dye-front','supply-front',19,8,'dyestore'),front('weavers-cloth-front','supply-front',47,8,'clothshelter'),front('weavers-home-front','guest-front',53,31,'weavertent'),
  {id:'weavers-court-worn-centre',kind:'sand-patch',x:24,y:15,w:20,h:18,ground:true,solid:false},
  art('weavers-court-loom','camp-weavers-loom-empty',28,21,6,2,{activity:'camp-weavers-work',word:'nawl',look:'The upper and lower beams support the warp. Haniya works from the clear west square beside the pull cord.'}),
  art('weavers-court-display','camp-weavers-cloth-frame-open',17,22,6,1,{activity:'camp-weavers-inspect',look:'Both posts have feet. The completed sample hangs from the top crossbar.'}),
  table('weavers-request-table',36,26),item('weavers-request-record','camp-weavers-work-record-open',36,26,'weavers-request-table','camp-weavers-plan'),
  ...study('weaverscourt',29,33),...edge('weavers-court',[[6,18],[43,10],[60,18],[15,36],[44,39]],[[7,6],[27,6],[39,6],[60,8],[8,39],[25,40],[62,39]]),
  exit('weavers-court-stories-road',66,29,'storycircle',7,27,'right',{requires:['campWeaversPassed'],requiresMasterPage:'farmland',gateMessage:'Pass Munim’s Weavers trial before following the eastern road to the story circle.',pageGateMessage:'Collect Akram’s fourth manuscript page before following this Camp road.'}),exit('weavers-court-herds-return',4,27,'herdgate',51,28,'left'),exit('weavers-court-dye-lane',65,25,'dyerslane',7,25,'right'),
 ],people:[person('haniyaweaver',38,23,'camp-weavers-worker'),person('munimcoordinator',37,27,'camp-weavers-plan','right')]},
 dyerslane:{name:BEDOUIN_WEAVERS_NAMES.dyerslane,districtId:district,w:68,h:44,interior:false,floor:'sand',boundaryStyle:'rocks',nativeGroundLayers:true,boundaryOpenings:[{x:0,y:21,w:9,h:12}],start:{x:26,y:22,dir:'up'},ground:paths(68,44,[[0,23,56,6],[23,15,8,17],[32,20,9,13],[11,31,39,5]]),objects:[
  art('weavers-dye-shade','camp-welcome-shade-ready',23,18,9,1,{look:'The tied canopy shades the contained dye bench.'}),
  art('weavers-dye-post-left','camp-welcome-shade-post',23,21),art('weavers-dye-post-right','camp-welcome-shade-post',31,21),
  art('weavers-dyer-bench','camp-weavers-dye-bench-full',25,19,6,2,{activity:'camp-weavers-dye',look:'Red and blue dye remain inside the bowls, on the raised bench.'}),
  art('weavers-drying-frame','camp-weavers-cloth-frame-open',31,24,6,1,{activity:'camp-weavers-inspect',look:'The cloth dries above the sand on a supported crossbar.'}),
  art('weavers-lane-rest-bench','camp-welcome-rest-bench',47,26,3,1,{activity:'camp-weavers-rest'}),
  ...samples('weavers-width',12,32,'wide','narrow'),...study('dyerslane',37,33),...edge('weavers-dye',[[14,16],[45,15],[57,29]],[[8,11],[22,9],[42,8],[57,12],[9,38],[29,39],[49,39],[61,37]]),
  exit('weavers-dye-court-return',4,25,'weaverscourt',62,25,'left'),
 ],people:[person('sundusdyer',27,21,'camp-weavers-dye','up')]},
 weavingtent:room('weavingtent','woven-red',[
  art('weavers-teaching-loom','camp-weavers-loom-stripes-3',10,8,6,2,{activity:'camp-weavers-pattern',word:'tasmeem',look:'The teaching loom holds a striped sample. Its warp stays tied to both beams.'}),
  ...samples('weavers-thickness',9,14,'thick','thin'),
  table('weavers-pattern-table',8,10),item('weavers-pattern-card','camp-weavers-pattern-card',8,10,'weavers-pattern-table','camp-weavers-confirm'),
  ...study('weavingtent',20,15),door('weavers-weaving-return',13,20,'weaverscourt',10,14),
 ],[person('rabiapatternkeeper',13,10,'camp-weavers-confirm')]),
 dyestore:room('dyestore','woven-blue',[
  art('weavers-store-dyes','camp-weavers-dye-bench-full',8,7,6,2,{activity:'camp-weavers-supply',look:'The blue and red bowls sit on the bench. Their contents stay inside the rims.'}),
  art('weavers-dye-spare-rack','camp-welcome-cloth-rack',19,6,4,3,{look:'Clean folded cloth waits on the rack.'}),
  ...samples('weavers-quantity',9,12,'less','more'),...study('dyestore',20,15),door('weavers-store-return',13,20,'weaverscourt',21,14),
 ],[]),
 clothshelter:room('clothshelter','woven-green',[
  art('weavers-thread-rack','camp-weavers-thread-rack-full',8,7,4,2,{activity:'camp-weavers-supply',word:'khayt',look:'Four tied thread bundles sit on the raised shelf. Haniya takes the material agreed with the player.'}),
  art('weavers-cloth-rack','camp-welcome-cloth-rack',19,6,4,3,{word:'qumash',look:'The cloth stays folded on a rack beside the clear aisle.'}),
  ...samples('weavers-material',9,13,'wool','cotton'),...study('clothshelter',20,15),door('weavers-cloth-return',13,20,'weaverscourt',49,14),
 ],[person('jalalthreadkeeper',13,9,'camp-weavers-supply')]),
 weavertent:room('weavertent','woven-green',[
  rug('weavers-home-mat',5,6,6,3),art('weavers-home-bench','camp-welcome-rest-bench',5,6,3,1,{activity:'camp-weavers-rest'}),
  ...samples('weavers-texture',9,7,'smooth','rough'),
  table('weavers-memory-table',7,12),item('weavers-memory-record','camp-weavers-pattern-card',7,12,'weavers-memory-table','camp-weavers-return'),
  ...study('weavertent',20,15),door('weavers-home-return',13,20,'weaverscourt',55,37),
 ],[person('humaydhost',13,10,'camp-weavers-return')]),
};
