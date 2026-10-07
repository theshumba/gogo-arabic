const districtId='ancient_library:archives';
export const ARCHIVES_NAMES={archivegate:'Archive gate',archivegallery:'Archive gallery',archivesource:'Source room',archiveconservation:'Conservation room',archivestudy:'Scholar study',librarymarketroad:'Library market road'};
export const ARCHIVES_IDS=Object.fromEntries(['archive-gate','archive-gallery','source-room','conservation-room','scholar-study','market-road'].map((id,i)=>[Object.keys(ARCHIVES_NAMES)[i],districtId+':'+id]));
export const ARCHIVES_ART=Object.fromEntries([
 ['cabinet',64,80],['cabinet-filed',64,80],...['bench-covered','bench-open','bench-restored','timeline-empty','timeline-house','timeline-ready'].map(id=>[id,64,48]),
 ...['source','evidence','document','register','date','report','original','seal','signature','preservation','box','fact','correct','error','complete','incomplete','yesterday','day','before','after','source-house','source-house-restored','source-library','stamp-blue','stamp-red','folio-closed','folio-open'].map(id=>[id,32,24]),
].map(([id,w,h])=>['archives-'+id,{w,h,original:'scripts/build-archives-assets.py'}]));
const art=(id,asset,x,y,w=1,h=1,extra={})=>({id,kind:'native-art',asset,x,y,w,h,...extra});
const table=(id,x,y,extra={})=>({id,kind:'table',x,y,w:2,...extra});
const item=(id,asset,x,y,on,activity,extra={})=>({id,kind:'on-surface',asset,x,y,on,offset:8,activity,...extra});
const study=(map,x,y,regional=false)=>[table((regional?'archive-region-table:':'archive-study-table:')+map,x,y),item((regional?'archive-region:':'archive-study:')+map,'journal',x,y,(regional?'archive-region-table:':'archive-study-table:')+map,'archives-study',{study:map,regional})];
const door=(id,x,y,to,ax,ay)=>({id,kind:'doormat',x,y,solid:false,warp:{to,x:ax,y:ay,dir:'up'}});
const front=(id,x,y,to,ax,ay,big=false)=>art(id,big?'scholars-house-2story-a':'scholars-house-small',x,y,big?5:4,big?7:5,{doors:[{x:x+(big?2:1),y:y+(big?6:4),to,ax,ay,dir:'up'}]});
const inside=(id,w,h,objects,people=[])=>({name:ARCHIVES_NAMES[id],districtId,w,h,interior:true,floor:'wood',start:{x:Math.floor(w/2),y:h-6,dir:'up'},ground:Array(h).fill('.'.repeat(w)),objects,people});
function ground(w,h,paths){const a=Array.from({length:h},(_,y)=>Array.from({length:w},(_,x)=>x<2||y<2||x>=w-2||y>=h-2?'B':'.'));for(const[x,y,ww,hh]of paths)for(let dy=0;dy<hh;dy++)for(let dx=0;dx<ww;dx++)a[y+dy][x+dx]='p';return a.map(r=>r.join(''));}
export const ARCHIVES_SPACES={
 archivegate:{name:ARCHIVES_NAMES.archivegate,districtId,w:64,h:44,interior:false,floor:'sand',boundaryStyle:'rocks',start:{x:31,y:30,dir:'up'},boundaryOpenings:[{x:0,y:28,w:7,h:8},{x:57,y:28,w:7,h:8}],ground:ground(64,44,[[0,30,64,5],[28,13,8,25],[14,13,35,5],[11,22,42,10]]),objects:[
  front('archive-gallery-front',14,6,'archivegallery',17,18,true),front('archive-source-front',44,7,'archivesource',12,14),front('archive-conservation-front',10,22,'archiveconservation',13,14),front('archive-study-front',44,23,'archivestudy',12,14),
  art('archive-return-cabinet','archives-cabinet',28,23,4,5,{activity:'archives-keeper'}),...study('archivegate',38,30),
  art('archive-west-bench','scholars-bench',21,28,2),art('archive-east-bench','scholars-bench',37,25,2),
  ...[[6,8],[29,5],[54,15],[21,38],[48,38]].map(([x,y],i)=>({id:'archive-palm:'+i,kind:'palm',x,y,w:2})),
  {id:'archive-observatory-return',kind:'exit',x:4,y:32,solid:false,warp:{to:'observatorycourt',x:54,y:32,dir:'left'}},
  {id:'archive-market-road',kind:'exit',x:57,y:32,solid:false,warp:{to:'librarymarketroad',x:8,y:29,dir:'right'}},
 ],people:[{id:'latifkeeper',x:32,y:29,dir:'left',activity:'archives-keeper'}]},
 archivegallery:inside('archivegallery',34,26,[
  ...[[3,2],[7,2],[23,2],[27,2],[3,8],[27,8]].map(([x,y],i)=>({id:'archive-gallery-shelf:'+i,kind:'bookshelf',x,y,w:2})),
  table('archive-library-source-table',22,8,{activity:'archives-source',source:'library'}),item('archive-source:library','archives-source-library',22,8,'archive-library-source-table','archives-source',{source:'library'}),
  art('archive-timeline','archives-timeline-empty',14,12,4,3,{activity:'archives-order'}),
  ...study('archivegallery',5,17),...study('archivegallery',25,17,true),door('archive-gallery-return',17,19,'archivegate',16,14),
 ],[{id:'hishamreader',x:20,y:16,dir:'left',activity:'archives-read'}]),
 archivesource:inside('archivesource',24,20,[
  {id:'archive-source-shelf',kind:'bookshelf',x:3,y:1,w:2},{id:'archive-source-window',kind:'window',x:18,y:1},
  table('archive-house-source-table',10,8,{activity:'archives-source',source:'house'}),item('archive-source:house','archives-source-house',10,8,'archive-house-source-table','archives-source',{source:'house'}),
  ...study('archivesource',3,13),...study('archivesource',17,13,true),door('archive-source-return',12,15,'archivegate',45,13),
 ],[{id:'faraharchivist',x:13,y:9,dir:'left',activity:'archives-source',source:'house'}]),
 archiveconservation:inside('archiveconservation',26,20,[
  {id:'archive-conservation-shelf',kind:'bookshelf',x:3,y:1,w:2},art('archive-restoration-bench','archives-bench-covered',10,7,4,3,{activity:'archives-restore'}),
  ...study('archiveconservation',3,13),table('archive-stamp-table',19,12,{activity:'archives-stamp'}),item('archive-personal-stamp','archives-seal',19,12,'archive-stamp-table','archives-stamp'),
  door('archive-conservation-return',13,15,'archivegate',11,28),
 ],[{id:'abirconservator',x:15,y:10,dir:'left',activity:'archives-restore'}]),
 archivestudy:inside('archivestudy',24,20,[
  {id:'archive-scholar-shelf',kind:'bookshelf',x:3,y:1,w:2},{id:'archive-scholar-window',kind:'window',x:18,y:1},
  table('archive-reading-table',9,7,{activity:'archives-reading'}),item('archive-reading-page','archives-register',9,7,'archive-reading-table','archives-reading'),
  table('library-master-folio-table',16,9),item('library-master-folio','archives-folio-closed',16,9,'library-master-folio-table','archives-scholar'),
  ...study('archivestudy',3,13),door('archive-study-return',12,15,'archivegate',45,29),
 ],[{id:'ilyasscholar',x:12,y:9,dir:'left',activity:'archives-reading'}]),
 librarymarketroad:{name:ARCHIVES_NAMES.librarymarketroad,districtId,w:64,h:42,interior:false,floor:'sand',boundaryStyle:'rocks',start:{x:8,y:29,dir:'right'},boundaryOpenings:[{x:0,y:26,w:9,h:8},{x:57,y:26,w:7,h:8}],ground:ground(64,42,[[0,27,64,5],[26,12,5,20],[20,12,20,8]]),objects:[
  ...[[19,13],[34,13]].map(([x,y],i)=>({id:'library-road-stone:'+i,kind:'rock',x,y,w:1,h:1})),
  art('library-road-rest-bench','scholars-bench',25,22,2),...study('librarymarketroad',27,18),...study('librarymarketroad',38,24,true),
  table('archive-margin-table',17,25),item('archive-margin-note','archives-before',17,25,'archive-margin-table','archives-discover'),
  {id:'library-market-arrival',kind:'exit',x:58,y:29,solid:false,requires:['libraryMasterPassed'],requiresMasterPage:'ancient_library',pageGateMessage:'Collect the Library page from Ilyas’s folio before taking the Marketplace road.',gateMessage:'Pass Ilyas’s Library scholar challenge before following this road.',warp:{to:'marketarrival',x:30,y:28,dir:'up'}},
  {id:'library-road-return',kind:'exit',x:4,y:29,solid:false,warp:{to:'archivegate',x:54,y:32,dir:'left'}},
 ],people:[{id:'nadacourier',x:29,y:23,dir:'left',activity:'archives-road'}]},
};
