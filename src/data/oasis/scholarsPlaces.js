const districtId='oasis_village:scholars_quarter';
export const SCHOLARS_MAP_IDS=Object.fromEntries([['scholarscourtyard','mosque-courtyard'],['schoolgarden','school-garden'],['kuttab','kuttab'],['ibrahimlibrary','ibrahim-library'],['scholarhome','scholar-house'],['writingroom','writing-room']].map(([id,slug]) => [id,`${districtId}:${slug}`]));
export const SCHOLARS_PLACE_NAMES={scholarscourtyard:'The Scholars’ courtyard',schoolgarden:'The school garden',kuttab:'The letter school',ibrahimlibrary:'Ibrahim’s library',scholarhome:'Ibrahim’s home',writingroom:'The town-record writing room'};
export const SCHOLARS_ART={
  'scholars-gazelle':{w:128,h:32,original:'scripts/build-scholars-assets.py',review:'pending-owner-review; original native pixel grids, not Kenmi art'},
  ...Object.fromEntries([['bench',32,16],['mosque',80,112],['minaret',32,111],['house-small',60,75],['house-2story-a',76,107]].map(([name,w,h]) => [`scholars-${name}`,{w,h,existing:`public/assets/vectoraith/${name}.png`}])),
  ...Object.fromEntries([['folio-closed',24,16],['folio-page',24,16],['folio-empty',24,16],['folio-registered',24,16],['world-route',32,24],['board',80,40],['gold',12,10],['book',12,10],['pen',12,10],['globe',24,28],['road',48,32],['shade',48,32],['label-blank',12,10],['label-book',12,10],['label-pen',12,10],['label-gold',12,10],['paper',12,10],['name',12,10],['record-well',12,10],['record-market',12,10],['record-school',12,10]].map(([name,w,h]) => [`scholars-${name}`,{w,h,original:'scripts/build-scholars-assets.py'}])),
};
const art=(id,asset,x,y,w=1,h=1,extra={}) => ({id,kind:'native-art',asset,x,y,w,h,...extra});
const table=(id,x,y,extra={}) => ({id,kind:'table',x,y,w:2,...extra});
const item=(id,asset,x,y,on,word,activity='scholars-word',offset=8) => ({id,kind:'on-surface',asset,x,y,on,word,activity,offset});
const notes=(x,y,study) => [table(`notes-table:${study}`,x,y),{...item(`notes:${study}`,'journal',x,y,`notes-table:${study}`,null,'scholars-study'),study}];
const exit=(id,x,y,to,ax,ay,dir,extra={}) => ({id,kind:'exit',x,y,solid:false,warp:{to,x:ax,y:ay,dir},...extra});
const home=(id,asset,x,y,w,h,dx,dy,to,ax,ay) => art(id,asset,x,y,w,h,{doors:[{x:dx,y:dy,to,ax,ay,dir:'up'}]});
function ground(w,h,paths) {
  const rows=Array.from({length:h},(_,y) => Array.from({length:w},(_,x) => x<2||y<2||x>=w-2||y>=h-2?'B':'.'));
  for(const [x,y,a,b] of paths)for(let dy=0;dy<b;dy++)for(let dx=0;dx<a;dx++)rows[y+dy][x+dx]='p';
  return rows.map((r) => r.join(''));
}
const inside=(id,w,h,start,objects,people=[]) => ({name:SCHOLARS_PLACE_NAMES[id],districtId,w,h,interior:true,floor:'wood',start,ground:Array(h).fill('.'.repeat(w)),objects,people});
export const SCHOLARS_SPACES={
  scholarscourtyard:{name:SCHOLARS_PLACE_NAMES.scholarscourtyard,districtId,w:64,h:42,interior:false,floor:'sand',start:{x:33,y:17,dir:'down'},boundaryOpenings:[{x:0,y:27,w:6,h:5}],ground:ground(64,42,[[0,28,50,3],[17,17,31,15],[18,14,5,6],[39,14,5,6],[27,14,7,6],[44,22,12,3]]),objects:[
    home('school-front','scholars-house-small',18,11,4,5,19,15,'kuttab',8,9),
    art('mosque','scholars-mosque',28,10,5,7,{word:'masjid',activity:'scholars-word',look:'The white dome faces the shared courtyard. The school and library doors are on either side.'}),
    art('minaret','scholars-minaret',25,10,2,7,{word:'zill',activity:'scholars-word'}),
    home('library-front','scholars-house-2story-a',39,9,5,7,40,15,'ibrahimlibrary',9,11),
    art('courtyard-fountain','souk-fountain',29,19,4,3,{word:'maa',activity:'scholars-word'}),
    {id:'courtyard-road',kind:'signpost',x:22,y:28,word:'tariq',activity:'scholars-word'},
    art('minaret-shade','scholars-shade',25,18,3,2,{solid:false,ground:true,word:'zill',activity:'scholars-word'}),
    ...notes(36,24,'scholarscourtyard'),
    art('courtyard-bench','scholars-bench',19,24,2),
    ...[[15,13],[47,13],[16,34],[46,34],[55,18]].map(([x,y],i) => ({id:`courtyard-palm:${i}`,kind:'palm',x,y,w:2,word:'nakhla',activity:'scholars-word'})),
    exit('souk-return',3,29,'souksquare',30,31,'up'),exit('garden-path',54,23,'schoolgarden',3,16,'right'),
  ],people:[{id:'sami',x:23,y:24,dir:'right',activity:'scholars-guide'}]},
  schoolgarden:{name:SCHOLARS_PLACE_NAMES.schoolgarden,districtId,w:40,h:30,interior:false,floor:'sand',start:{x:3,y:16,dir:'right'},boundaryOpenings:[{x:0,y:14,w:5,h:5}],ground:ground(40,30,[[0,15,34,3],[14,8,4,15],[25,10,5,12]]),objects:[
    home('scholar-home-front','souk-house-b',25,6,4,5,26,10,'scholarhome',7,9),
    {id:'school-bed:0',kind:'garden',x:8,y:8,w:5,h:3},{id:'school-bed:1',kind:'garden',x:8,y:20,w:5,h:3},
    ...[[5,7],[18,6],[34,20],[18,23]].map(([x,y],i) => ({id:`garden-palm:${i}`,kind:'palm',x,y,w:2,word:'nakhla',activity:'scholars-word'})),
    ...notes(20,18,'schoolgarden'),table('garden-earth-table',15,11),item('garden-earth-globe','scholars-globe',15,11,'garden-earth-table','ard'),
    art('garden-bench','scholars-bench',30,14,2),exit('courtyard-return',2,16,'scholarscourtyard',52,23,'left'),
    {id:'gazelle-plants',kind:'flowers',x:23,y:23,solid:false},
    art('garden-gazelle','scholars-gazelle',24,23,2,1,{frames:4,animated:true,frameMs:1600,word:'ghazal',activity:'scholars-word',look:'A gazelle pauses beside the garden’s low plants. Leave it space as you look.'}),
  ],people:[]},
  kuttab:inside('kuttab',16,12,{x:8,y:9,dir:'up'},[
    art('letter-board','scholars-board',5,1,5,3,{solid:false,ground:true,activity:'scholars-board'}),
    {id:'school-window',kind:'window',x:2,y:1},{id:'school-books',kind:'bookshelf',x:13,y:1,w:2},
    ...[3,10].flatMap((x,i) => [{id:`school-rug:${i}`,kind:'rug',colour:'blue',x,y:6,w:3,h:2,solid:false},table(`school-desk:${i}`,x,5),item(`school-book:${i}`,'scholars-book',x,5,`school-desk:${i}`,'kitab'),item(`school-pen:${i}`,'scholars-pen',x+1,5,`school-desk:${i}`,'qalam','scholars-word',18)]),
    ...notes(3,9,'kuttab'),table('writing-desk',11,9,{activity:'scholars-writing'}),item('writing-paper','journal',11,9,'writing-desk',null,'scholars-writing'),
    table('town-school-table',13,7),{...item('town-record:school','scholars-paper',13,7,'town-school-table',null,'scholars-record-site'),record:'school'},
    {id:'school-exit',kind:'doormat',x:8,y:10,solid:false,warp:{to:'scholarscourtyard',x:19,y:17,dir:'down'}},
  ],[{id:'samira',x:11,y:4,dir:'left',activity:'scholars-teacher'}]),
  ibrahimlibrary:inside('ibrahimlibrary',18,14,{x:9,y:11,dir:'up'},[
    ...[2,7,13].map((x,i) => ({id:`library-shelf:${i}`,kind:'bookshelf',x,y:1,w:2})),
    table('library-globe-table',3,5),item('library-globe','scholars-globe',3,5,'library-globe-table','ard'),
    ...[['book','kitab',3],['pen','qalam',8],['gold','dhahab',13]].flatMap(([label,word,x]) => [table(`catalogue-table:${label}`,x,8,{activity:'scholars-catalogue',label}),{...item(`catalogue-object:${label}`,`scholars-${label}`,x,8,`catalogue-table:${label}`,word,'scholars-catalogue'),label},{...item(`catalogue-label:${label}`,'scholars-label-blank',x+1,8,`catalogue-table:${label}`,null,'scholars-catalogue',18),label}]),
    ...notes(12,5,'ibrahimlibrary'),table('verse-table',6,5,{activity:'scholars-quran'}),item('verse-notes','journal',6,5,'verse-table',null,'scholars-quran'),
    {id:'writing-room-stairs',kind:'stairs-up',x:15,y:11,solid:false,warp:{to:'writingroom',x:9,y:11,dir:'up'}},
    {id:'library-exit',kind:'doormat',x:9,y:12,solid:false,warp:{to:'scholarscourtyard',x:40,y:17,dir:'down'}},
  ],[{id:'ibrahim',x:10,y:5,dir:'left',activity:'scholars-librarian'}]),
  scholarhome:inside('scholarhome',14,12,{x:7,y:9,dir:'up'},[
    {id:'scholar-bed',kind:'bed',x:3,y:3,h:2},{id:'scholar-shelf',kind:'bookshelf',x:10,y:1,w:2},{id:'scholar-window',kind:'window',x:4,y:1},
    {id:'scholar-rug',kind:'rug',colour:'green',x:5,y:6,w:4,h:2,solid:false},...notes(9,5,'scholarhome'),
    table('home-water-table',3,8),item('home-water','jar',3,8,'home-water-table','maa'),
    {id:'home-exit',kind:'doormat',x:7,y:10,solid:false,word:'bayt',activity:'scholars-word',warp:{to:'schoolgarden',x:26,y:12,dir:'down'}},
  ]),
  writingroom:inside('writingroom',18,14,{x:9,y:11,dir:'up'},[
    art('record-board','scholars-board',6,1,5,3,{solid:false,ground:true,activity:'scholars-records'}),
    {id:'record-window',kind:'window',x:2,y:1},{id:'record-shelf',kind:'bookshelf',x:13,y:1,w:2},
    ...[['well',3],['market',8],['school',13]].flatMap(([record,x]) => [table(`record-desk:${record}`,x,6,{activity:'scholars-records',record}),{...item(`record-page:${record}`,'scholars-paper',x,6,`record-desk:${record}`,null,'scholars-records',2),record},item(`record-pen:${record}`,'scholars-pen',x+1,6,`record-desk:${record}`,'qalam','scholars-word',18)]),
    {id:'record-rug',kind:'rug',colour:'green',x:7,y:8,w:4,h:2,solid:false},
    ...notes(12,10,'writingroom'),table('name-desk',3,10,{activity:'scholars-writing'}),item('name-paper','scholars-name',3,10,'name-desk',null,'scholars-writing'),
    {id:'writing-room-exit',kind:'stairs-down',x:9,y:12,solid:false,warp:{to:'ibrahimlibrary',x:15,y:12,dir:'left'}},
  ]),
};
