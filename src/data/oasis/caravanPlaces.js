const districtId='oasis_village:caravan_road';
export const CARAVAN_MAP_IDS=Object.fromEntries([['dunewest','dune-route-west'],['duneeast','dune-route-east'],['camelcamp','camel-pens'],['fortruins','old-fort-ruins'],['libraryborder','library-border'],['travellertent','traveller-tent'],['caravantent','caravan-tent'],['fortcellar','fort-cellar']].map(([id,slug])=>[id,`${districtId}:${slug}`]));
export const CARAVAN_PLACE_NAMES={dunewest:'The western dune road',duneeast:'The eastern dunes',camelcamp:'The caravan camel pens',fortruins:'The old fort ruins',libraryborder:'The library border',travellertent:'The traveller’s tent',caravantent:'The route tent',fortcellar:'The fort cellar'};
export const CARAVAN_ART={
  ...Object.fromEntries([['obelisk',32,80,'docs/mockups/assets/obelisk.png'],['tent',80,96,'docs/mockups/assets/tent.png'],['camel',48,32,'docs/mockups/assets/camel.png'],['cart',46,31,'public/assets/vectoraith/cart-covered.png'],['dead-tree',48,64,'public/assets/kenmi/desert/props/dead-tree.png']].map(([name,w,h,existing])=>[`caravan-${name}`,{w,h,existing}])),
  ...Object.fromEntries([['fort-gate',32,48,[48,16,32,48]],['fort-wall',80,32,[0,48,80,32]],['fort-door',32,41,[48,87,32,41]]].map(([name,w,h,crop])=>[`caravan-${name}`,{w,h,crop,existing:'public/assets/kenmi/desert/temple/temple-house-interior.png'}])),
  'caravan-border-rock':{w:32,h:32,crop:[0,0,32,32],existing:'public/assets/kenmi/desert/props/desert-rocks.png'},
  'caravan-horse':{w:32,h:32,crop:[0,0,32,32],existing:'public/assets/kenmi/base/animals/horse/horse-01.png'},
  ...Object.fromEntries([['dune',64,24],['rope',16,16],['compass',32,32],['sun',24,24],['wind',32,24],['rain',24,24],['cloud',32,24],['hot',24,24],['journey',32,32],['traveller',24,32],['north',32,32],['south',32,32],['east',32,32],['west',32,32],['marker-blank',12,12],['marker-checked',12,12],['route-blank',32,24],['route-ready',32,24],['plan-blank',32,24],['plan-water',32,24],['plan-rope',32,24],['plan-tent',32,24],['plan-complete',32,24]].map(([name,w,h])=>[`caravan-${name}`,{w,h,original:'scripts/build-caravan-assets.py'}])),
};
const art=(id,asset,x,y,w=1,h=1,extra={})=>({id,kind:'native-art',asset,x,y,w,h,...extra});
const table=(id,x,y,extra={})=>({id,kind:'table',x,y,w:2,...extra});
const item=(id,asset,x,y,on,word,activity='caravan-word',offset=8)=>({id,kind:'on-surface',asset,x,y,on,word,activity,offset});
const notes=(x,y,study)=>[table(`notes-table:${study}`,x,y),{...item(`notes:${study}`,'journal',x,y,`notes-table:${study}`,null,'caravan-study'),study}];
const exit=(id,x,y,to,ax,ay,dir,extra={})=>({id,kind:'exit',x,y,solid:false,warp:{to,x:ax,y:ay,dir},...extra});
const tent=(id,x,y,to)=>art(id,'caravan-tent',x,y,5,6,{word:'khayma',activity:'caravan-word',doors:[{x:x+2,y:y+5,to,ax:8,ay:9,dir:'up'}]});
const dunes=(points)=>points.map(([x,y],i)=>art(`dune:${i}`,'caravan-dune',x,y,4,2,{solid:false,ground:true,word:'raml',activity:'caravan-word'}));
function ground(w,h,paths){const rows=Array.from({length:h},(_,y)=>Array.from({length:w},(_,x)=>x<2||y<2||x>=w-2||y>=h-2?'B':'.'));for(const[x,y,a,b]of paths)for(let dy=0;dy<b;dy++)for(let dx=0;dx<a;dx++)rows[y+dy][x+dx]='=';return rows.map(r=>r.join(''));}
const outside=(id,w,h,start,paths,objects,people=[],openings=[])=>({name:CARAVAN_PLACE_NAMES[id],districtId,w,h,interior:false,floor:'sand',boundaryStyle:'rocks',start,ground:ground(w,h,paths),boundaryOpenings:openings,objects,people});
const inside=(id,w,h,objects,people=[])=>({name:CARAVAN_PLACE_NAMES[id],districtId,w,h,interior:true,floor:id==='fortcellar'?'tile':'wood',start:{x:Math.floor(w/2),y:h-3,dir:'up'},ground:Array(h).fill('.'.repeat(w)),objects,people});
const marker=(id,x,y)=>[table(`route-table:${id}`,x,y),{...item(`route-marker:${id}`,'caravan-marker-blank',x,y,`route-table:${id}`,null,'caravan-marker'),marker:id}];
export const CARAVAN_SPACES={
  dunewest:outside('dunewest',64,44,{x:31,y:33,dir:'up'},[[29,0,5,44],[12,24,45,4],[14,13,4,14],[22,15,5,10],[30,28,5,9]],[
    art('western-standing-stone','caravan-obelisk',27,8,2,5),art('eastern-standing-stone','caravan-obelisk',35,8,2,5),
    tent('traveller-tent-front',12,10,'travellertent'),tent('route-tent-front',22,9,'caravantent'),
    art('caravan-cart','caravan-cart',38,23,3,2,{look:'The caravan cart waits beside the road. Rashid checks the route before it leaves.'}),
    table('departure-table',42,23,{activity:'caravan-departure'}),item('departure-plan','caravan-plan-blank',42,23,'departure-table',null,'caravan-departure',0),
    table('route-board-table',34,19,{activity:'caravan-captain'}),item('route-board','caravan-route-blank',34,19,'route-board-table',null,'caravan-captain',0),
    ...marker('camp',18,24),...notes(25,30,'dunewest'),...dunes([[7,29],[42,15],[48,33],[17,34]]),
    ...[[6,11],[46,7],[55,28]].map(([x,y],i)=>art(`dead-tree:${i}`,'caravan-dead-tree',x,y,3,4)),
    exit('quarter-return',31,37,'scholarscourtyard',59,29,'left'),exit('border-road',31,3,'libraryborder',24,22,'up'),exit('eastern-road',59,26,'duneeast',4,24,'right'),exit('pens-path',4,26,'camelcamp',42,20,'left'),
  ],[{id:'captainrashid',x:33,y:21,dir:'down',activity:'caravan-captain'}],[{x:29,y:0,w:5,h:5},{x:29,y:39,w:5,h:5},{x:0,y:24,w:7,h:5},{x:57,y:24,w:7,h:5}]),
  duneeast:outside('duneeast',60,40,{x:4,y:24,dir:'right'},[[0,23,60,4],[27,0,5,25]],[
    ...dunes([[7,10],[15,31],[37,10],[44,30],[50,14]]),...notes(20,25,'duneeast'),...marker('fort',34,18),
    table('weather-table',38,25),item('wind-notes','caravan-wind',38,25,'weather-table','rih'),
    ...[[13,17],[41,17],[50,28]].map(([x,y],i)=>({id:`east-rock:${i}`,kind:'rock',x,y,word:'sakhra',activity:'caravan-word'})),
    exit('western-return',3,24,'dunewest',57,26,'left'),exit('fort-path',29,3,'fortruins',22,26,'up'),
  ],[{id:'suhayb',x:37,y:26,dir:'left',activity:'caravan-guide'}],[{x:0,y:22,w:7,h:6},{x:26,y:0,w:7,h:6}]),
  camelcamp:outside('camelcamp',48,32,{x:42,y:20,dir:'left'},[[35,18,13,5],[16,20,21,3],[18,13,4,10]],[
    {id:'pen-back',kind:'fence-horizontal',x:9,y:7,w:22,h:1,ground:true},{id:'pen-west',kind:'fence-vertical',x:9,y:8,w:1,h:13,ground:true},{id:'pen-east',kind:'fence-vertical',x:30,y:8,w:1,h:13,ground:true},{id:'pen-front-left',kind:'fence-horizontal',x:9,y:21,w:9,h:1,ground:true},{id:'pen-front-right',kind:'fence-horizontal',x:22,y:21,w:9,h:1,ground:true},
    {id:'resting-camel',kind:'camel',x:12,y:11,w:3,h:2,word:'jamal',activity:'caravan-word'},art('standing-camel','caravan-camel',21,12,3,2,{word:'jamal',activity:'caravan-word'}),
    art('caravan-horse','caravan-horse',24,17,2,2,{word:'hisan',activity:'caravan-word'}),
    {id:'feed-shelf',kind:'storage-shelf',x:13,y:17,w:2},item('pen-straw','straw',13,17,'feed-shelf','tibn'),table('water-stand',25,10),item('pen-water','jar',25,10,'water-stand','maa'),
    ...notes(35,24,'camelcamp'),...dunes([[5,25],[35,6]]),exit('camp-return',44,20,'dunewest',6,26,'right'),
  ],[{id:'amina',x:19,y:19,dir:'up',activity:'caravan-guide'}],[{x:40,y:18,w:8,h:5}]),
  fortruins:outside('fortruins',46,36,{x:22,y:26,dir:'up'},[[20,17,5,19],[11,16,25,4],[18,11,10,8]],[
    art('fort-gate','caravan-fort-gate',21,6,2,3,{word:'hisn',activity:'caravan-word'}),art('fort-wall-west','caravan-fort-wall',11,12,5,2),art('fort-wall-east','caravan-fort-wall',28,12,5,2),
    art('fort-door','caravan-fort-door',21,14,2,3,{word:'bab',activity:'caravan-word',doors:[{x:22,y:16,to:'fortcellar',ax:9,ay:11,dir:'up'}]}),
    ...notes(29,22,'fortruins'),...dunes([[6,23],[31,28]]),...[[5,7],[36,9]].map(([x,y],i)=>art(`fort-tree:${i}`,'caravan-dead-tree',x,y,3,4)),
    exit('dunes-return',22,28,'duneeast',29,5,'down'),
  ],[],[{x:20,y:29,w:6,h:7}]),
  libraryborder:outside('libraryborder',48,32,{x:24,y:22,dir:'up'},[[22,0,5,32],[14,15,20,5]],[
    art('border-stone-west','caravan-obelisk',19,9,2,5),art('border-stone-east','caravan-obelisk',28,9,2,5),
    ...notes(31,19,'libraryborder'),art('border-road-word','caravan-journey',23,13,2,2,{solid:false,ground:true,word:'rihla',activity:'caravan-word'}),
    exit('camp-road-return',24,24,'dunewest',31,5,'down'),{id:'next-world-post',kind:'signpost',x:24,y:10,activity:'caravan-border',look:'Nabil’s folio opens the road to the Ancient Library entrance court.'},
    table('master-desk',17,17),item('master-folio','scholars-folio-closed',17,17,'master-desk',null,'campaign-folio'),
    table('world-journey-desk',18,21),item('world-journey-board','scholars-world-route',18,21,'world-journey-desk',null,'campaign-worlds'),
    exit('library-path',24,4,'librarycourt',19,26,'up',{requiresMasterPage:'oasis_village'}),
    ...dunes([[6,21],[34,24]]),
  ],[{id:'nabilmaster',x:19,y:18,dir:'down',activity:'campaign-master'}],[{x:22,y:26,w:6,h:6},{x:22,y:0,w:5,h:5}]),
  travellertent:inside('travellertent',16,12,[
    {id:'rest-mat',kind:'rug',colour:'green',x:3,y:5,w:4,h:2,solid:false},...notes(10,4,'travellertent'),
    table('traveller-water-table',3,8),item('traveller-water','jar',3,8,'traveller-water-table','maa'),table('traveller-rope-table',10,8),item('traveller-rope','caravan-rope',10,8,'traveller-rope-table','habl'),
    {id:'traveller-exit',kind:'doormat',x:8,y:10,solid:false,warp:{to:'dunewest',x:14,y:17,dir:'down'}},
  ],[{id:'safiya',x:5,y:4,dir:'down',activity:'caravan-guide'}]),
  caravantent:inside('caravantent',16,12,[
    table('compass-table',3,4),item('route-compass','caravan-compass',3,4,'compass-table','jiha', 'caravan-word',0),...notes(10,4,'caravantent'),
    table('supply-table',3,8),item('supply-rope','caravan-rope',3,8,'supply-table','habl'),{id:'route-rug',kind:'rug',colour:'blue',x:9,y:7,w:4,h:2,solid:false},
    {id:'caravan-tent-exit',kind:'doormat',x:8,y:10,solid:false,warp:{to:'dunewest',x:24,y:16,dir:'down'}},
  ]),
  fortcellar:inside('fortcellar',18,14,[
    {id:'cellar-shelf',kind:'bookshelf',x:2,y:1,w:2},{id:'cellar-sacks',kind:'sacks',x:13,y:2,w:2},...notes(12,8,'fortcellar'),...marker('return',4,6),
    table('cellar-lamp-table',12,5),item('cellar-lamp','lamp',12,5,'cellar-lamp-table',null,'caravan-guide'),
    {id:'cellar-exit',kind:'stairs-up',x:9,y:12,solid:false,warp:{to:'fortruins',x:22,y:18,dir:'down'}},
  ]),
};
