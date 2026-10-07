const districtId='ancient_library:catalogue';
export const CATALOGUE_IDS=Object.fromEntries([['cataloguehall','catalogue-hall'],['shelfcrossing','shelf-crossing'],['indexroom','index-room'],['copydesk','copy-desk'],['quietstudy','quiet-study'],['cataloguerhome','cataloguer-home']].map(([id,slug])=>[id,districtId+':'+slug]));
export const CATALOGUE_NAMES={cataloguehall:'The Catalogue hall',shelfcrossing:'The shelf crossing',indexroom:'The index room',copydesk:'The copy desk',quietstudy:'The quiet study',cataloguerhome:'Dima’s home'};
export const CATALOGUE_ART=Object.fromEntries([['shelf',80,48],['cabinet',48,48],['cabinet-ready',48,48],['arch',48,48],['dictionary',24,20],['story',24,20],['magazine',24,20],['empty-stand',24,20],...['index','title','author','reader','copy','volume','topic','description','number','sign','list','card','part','far','far-card','list-dictionary','list-story','list-magazine'].map(id=>[id,32,24])].map(([id,w,h])=>['catalogue-'+id,{w,h,original:'scripts/build-catalogue-assets.py'}]));
const art=(id,asset,x,y,w=1,h=1,extra={})=>({id,kind:'native-art',asset:'catalogue-'+asset,x,y,w,h,...extra});
const table=(id,x,y,extra={})=>({id,kind:'table',x,y,w:2,...extra});
const item=(id,asset,x,y,on,activity,extra={})=>({id,kind:'on-surface',asset,x,y,on,offset:0,activity,...extra});
const study=(id,x,y)=>[table('catalogue-notes-table:'+id,x,y),item('catalogue-notes:'+id,'journal',x,y,'catalogue-notes-table:'+id,'catalogue-study',{study:id,offset:8})];
const door=(id,x,y,to,ax,ay,dir='down')=>({id,kind:'doormat',x,y,solid:false,warp:{to,x:ax,y:ay,dir}});
const arch=(id,x,to,ax,ay)=>art(id,'arch',x,0,3,3,{doors:[{x:x+1,y:2,to,ax,ay,dir:'up'}]});
const inside=(id,w,h,objects,people=[])=>({name:CATALOGUE_NAMES[id],districtId,w,h,interior:true,floor:'wood',start:{x:Math.floor(w/2),y:h-4-(id==='cataloguehall'?5:id==='shelfcrossing'?4:0),dir:'up'},ground:Array(h).fill('.'.repeat(w)),objects,people});
const shelf=(id,x,y)=>({id,kind:'bookshelf',x,y,w:2});
const bookcase=(id,x,y)=>art(id,'shelf',x,y,5,3);
export const CATALOGUE_SPACES={
 cataloguehall:inside('cataloguehall',44,32,[
  arch('hall-shelves-arch',21,'shelfcrossing',20,20),arch('hall-index-arch',6,'indexroom',12,14),arch('hall-copy-arch',34,'copydesk',12,14),
  ...[4,10,29,35].flatMap((x,i)=>[bookcase('hall-shelf:'+i,x,5),bookcase('hall-shelf-low:'+i,x,11)]),
  ...[14,27].map((x,i)=>bookcase('hall-working-shelf:'+i,x,14)),
  art('catalogue-index-cabinet','cabinet',21,17,3,3,{activity:'catalogue-intro'}),
  ...study('cataloguehall',27,22),
  table('hall-request-table',16,19,{activity:'catalogue-intro'}),item('hall-request-list','catalogue-list',16,19,'hall-request-table','catalogue-intro'),
  {...door('catalogue-school-path',40,24,'scriptcourt',30,29),requires:['cataloguePassed'],gateMessage:'Finish Dima’s Catalogue word trial before entering Script School.'},
  door('catalogue-binders-return',22,25,'binderyard',32,6),
 ],[{id:'dimacataloguer',x:25,y:20,dir:'left',activity:'catalogue-master'}]),
 shelfcrossing:inside('shelfcrossing',40,28,[
  arch('shelves-study-arch',9,'quietstudy',12,14),arch('shelves-home-arch',29,'cataloguerhome',10,12),
  ...[3,9,25,31].flatMap((x,i)=>[bookcase('crossing-shelf:'+i,x,6),bookcase('crossing-shelf-low:'+i,x,12)]),
  table('catalogue-far-table',15,7,{activity:'catalogue-book',stand:'far'}),item('catalogue-far-book','catalogue-dictionary',15,7,'catalogue-far-table','catalogue-book',{stand:'far'}),
  table('catalogue-near-table',21,17,{activity:'catalogue-book',stand:'near'}),item('catalogue-near-book','catalogue-dictionary',21,17,'catalogue-near-table','catalogue-book',{stand:'near'}),
  ...study('shelfcrossing',27,20),door('shelves-hall-return',20,22,'cataloguehall',22,4),
 ],[{id:'basilindexer',x:19,y:18,dir:'right',activity:'catalogue-search'}]),
 indexroom:inside('indexroom',24,18,[
  ...[2,19].map((x,i)=>shelf('index-shelf:'+i,x,1)),
  table('index-pointing-table',10,7,{activity:'catalogue-pointing'}),item('index-pointing-card','catalogue-far-card',10,7,'index-pointing-table','catalogue-pointing'),
  ...study('indexroom',3,12),door('index-hall-return',12,15,'cataloguehall',7,4),
 ],[]),
 copydesk:inside('copydesk',24,18,[
  ...[2,19].map((x,i)=>shelf('copy-shelf:'+i,x,1)),
  table('copy-record-table',10,7,{activity:'catalogue-copy'}),item('copy-record-list','catalogue-list',10,7,'copy-record-table','catalogue-copy'),
  table('copy-ink-table',17,10),item('copy-ink','binder-ink',17,10,'copy-ink-table','catalogue-copy',{offset:8}),
  ...study('copydesk',3,12),door('copy-hall-return',12,15,'cataloguehall',35,4),
 ],[{id:'hanacopyist',x:14,y:8,dir:'left',activity:'catalogue-copy'}]),
 quietstudy:inside('quietstudy',24,18,[
  {id:'quiet-window',kind:'window',x:11,y:1},...['mujam','qissa','majalla'].flatMap((book,i)=>[table('reader-table:'+book,3+i*7,7,{activity:'catalogue-deliver'}),item('reader-book:'+book,'catalogue-empty-stand',3+i*7,7,'reader-table:'+book,'catalogue-deliver')]),
  ...study('quietstudy',3,12),door('quiet-shelves-return',12,15,'shelfcrossing',10,4),
 ],[{id:'nadimreader',x:5,y:8,dir:'left',activity:'catalogue-deliver'},{id:'saharreader',x:12,y:8,dir:'left',activity:'catalogue-deliver'},{id:'amirreader',x:19,y:8,dir:'left',activity:'catalogue-deliver'}]),
 cataloguerhome:inside('cataloguerhome',20,16,[
  {id:'cataloguer-window',kind:'window',x:3,y:1},shelf('cataloguer-shelf',15,1),{id:'cataloguer-bed',kind:'bed',x:3,y:4,w:2,h:3,word:'sarir'},
  table('home-reading-table',12,7,{activity:'catalogue-list'}),item('home-reading-list','catalogue-list',12,7,'home-reading-table','catalogue-list'),
  ...study('cataloguerhome',3,11),door('home-shelves-return',10,13,'shelfcrossing',30,4),
 ],[]),
};
