const districtId = 'oasis_village:souk';
export const SOUK_MAP_IDS = Object.fromEntries([['souksquare','fountain-lane'],['producelane','produce-lane'],['makerslane','makers-lane'],['soukyard','caravanserai-yard'],['spiceshop','spice-shop'],['weaverworkshop','weaver-workshop'],['smithworkshop','smith-workshop'],['soukbakery','souk-bakery'],['travellersinn','travellers-inn']].map(([key,id]) => [key,`${districtId}:${id}`]));
export const SOUK_PLACE_NAMES = { souksquare:'The Souk fountain',producelane:'The produce lane',makerslane:'The makers’ lane',soukyard:'The caravanserai yard',spiceshop:'The spice shop',weaverworkshop:'Maryam’s weaving room',smithworkshop:'The smith’s workshop',soukbakery:'The meal bakery',travellersinn:'The travellers’ inn' };
export const SOUK_ART = {
  ...Object.fromEntries([['fountain',66,61],['fruit-shop',78,80],['tavern',108,112],['house-b',76,77],['banner',16,61],['crate-fruit-1',16,16]].map(([name,w,h]) => [`souk-${name}`,{ w,h,existing:`public/assets/vectoraith/${name}.png` }])),
  ...Object.fromEntries(['red','green'].map((name) => [`souk-stall-${name}`,{w:48,h:48,existing:`docs/mockups/assets/stall-${name}.png`}])),
  ...Object.fromEntries([['loom',32,32],['forge',32,32],['honey',10,12],['honey-order',18,14],['soap',12,7],['coin',9,9],['price',12,12],['cloth',28,12],['thread',12,12],['key',13,8],['hammer',12,12],['market',48,32],['thanks',32,24]].map(([name,w,h]) => [`souk-${name}`,{w,h,original:'scripts/build-souk-assets.py'}])),
  ...Object.fromEntries(['blank',4,5,8].map((price) => [`souk-price-${price}`,{w:12,h:12,original:'scripts/build-souk-assets.py'}])),
};
function ground(w,h,paths) {
  const rows=Array.from({length:h},(_,y) => Array.from({length:w},(_,x) => x<2||y<2||x>=w-2||y>=h-2?'B':'.'));
  for(const [x,y,a,b] of paths)for(let dy=0;dy<b;dy++)for(let dx=0;dx<a;dx++)rows[y+dy][x+dx]='p';
  return rows.map((r) => r.join(''));
}
const exit=(id,x,y,to,ax,ay,dir,extra={}) => ({id,kind:'exit',x,y,solid:false,warp:{to,x:ax,y:ay,dir},...extra});
const art=(id,asset,x,y,w=1,h=1,extra={}) => ({id,kind:'native-art',asset,x,y,w,h,...extra});
const table=(id,x,y,extra={}) => ({id,kind:'table',x,y,w:2,word:'tawila',...extra});
const item=(id,asset,x,y,on,word,activity='souk-word',offset=9) => ({id,kind:'on-surface',asset,x,y,on,offset,word,activity});
const house=(id,asset,x,y,w,h,dx,dy,to,ax,ay) => art(id,asset,x,y,w,h,{doors:[{x:dx,y:dy,to,ax,ay,dir:'up'}]});
const notes=(x,y,study) => [table(`notes-table:${study}`,x,y),item(`notes:${study}`,'journal',x,y,`notes-table:${study}`,null,'souk-study',10)].map((o) => ({...o,study}));
const interior=(id,w,h,start,objects,people=[]) => ({name:SOUK_PLACE_NAMES[id],districtId,w,h,interior:true,floor:'wood',ground:Array(h).fill('.'.repeat(w)),start,objects,people});
export const SOUK_SPACES = {
  souksquare:{name:SOUK_PLACE_NAMES.souksquare,districtId,w:60,h:40,interior:false,floor:'sand',start:{x:30,y:20,dir:'down'},boundaryOpenings:[{x:0,y:28,w:7,h:5},{x:53,y:28,w:7,h:5}],ground:ground(60,40,[[0,29,60,3],[10,17,40,18],[14,13,4,7],[26,13,5,7],[40,13,4,7]]),objects:[
    house('market-bakery','souk-house-b',14,11,4,4,15,14,'soukbakery',8,10),
    house('produce-front','souk-fruit-shop',26,10,5,5,27,14,'spiceshop',8,9),
    house('inn-front','souk-tavern',38,8,6,7,42,14,'travellersinn',10,12),
    art('market-banner','souk-banner',36,12,1,4,{word:'qumash',activity:'souk-word'}),
    art('fountain','souk-fountain',27,22,4,3,{word:'maa',activity:'souk-word',look:'The fountain marks the centre of the traders’ shared lanes.'}),
    {id:'west-counter',kind:'stall',asset:'souk-stall-red',x:18,y:23,w:3,h:2},
    item('counter-honey','souk-honey',18,24,'west-counter','asal','souk-word',5),
    item('counter-soap','souk-soap',19,24,'west-counter','sabun','souk-word',23),
    {id:'east-counter',kind:'stall',asset:'souk-stall-green',x:37,y:23,w:3,h:2},
    item('counter-fruit','souk-crate-fruit-1',37,24,'east-counter','tamr','souk-word',4),
    ...notes(32,22,'souksquare'),
    table('bread-display',14,18),item('bread-display-loaf','bread',14,18,'bread-display','khubz'),
    ...[[11,12],[47,12],[11,35],[48,35]].map(([x,y],i) => ({id:`market-palm:${i}`,kind:'palm',x,y,w:2,word:'nakhla',activity:'souk-word'})),
    exit('groves-return',3,30,'datefarm',19,5,'down'),exit('spring-return',56,30,'reedbanks',14,23,'up'),
    exit('produce-lane',12,33,'producelane',18,19,'up'),exit('makers-lane',46,33,'makerslane',19,21,'up'),exit('yard-lane',50,22,'soukyard',3,15,'right'),
  ],people:[{id:'hassan',x:33,y:25,dir:'left',activity:'souk-trader'}]},
  producelane:{name:SOUK_PLACE_NAMES.producelane,districtId,w:36,h:28,interior:false,floor:'sand',start:{x:18,y:16,dir:'up'},boundaryOpenings:[{x:16,y:23,w:5,h:5}],ground:ground(36,28,[[16,9,5,19],[6,12,25,9]]),objects:[
    {id:'honey-stall',kind:'stall',asset:'souk-stall-red',x:9,y:12,w:3,h:2},item('honey-left','souk-honey',9,13,'honey-stall','asal','souk-shop',5),item('honey-right','souk-honey',10,13,'honey-stall','asal','souk-shop',22),
    {id:'produce-stall',kind:'stall',asset:'souk-stall-green',x:24,y:12,w:3,h:2},item('produce-crate','souk-crate-fruit-1',24,13,'produce-stall','tamr','souk-word',5),
    table('price-table',13,16),item('price-tag','souk-price',13,16,'price-table','thaman','souk-shop',9),
    ...notes(22,18,'producelane'),{id:'lane-palm',kind:'palm',x:5,y:8,w:2,word:'nakhla',activity:'souk-word'},
    exit('fountain-return',18,21,'souksquare',14,30,'right'),
  ],people:[{id:'zahra',x:12,y:14,dir:'left',activity:'souk-shop'}]},
  makerslane:{name:SOUK_PLACE_NAMES.makerslane,districtId,w:38,h:30,interior:false,floor:'sand',start:{x:19,y:15,dir:'up'},boundaryOpenings:[{x:17,y:25,w:5,h:5}],ground:ground(38,30,[[17,10,5,20],[6,13,27,9]]),objects:[
    house('weaver-house','souk-house-b',8,7,4,4,9,10,'weaverworkshop',8,9),house('smith-house','house-arch',25,7,4,4,26,10,'smithworkshop',8,9),
    table('soap-table',25,17),item('soap-sample','souk-soap',25,17,'soap-table','sabun'),
    table('cloth-table',8,17),item('cloth-sample','souk-cloth',8,17,'cloth-table','qumash','souk-word',2),
    {id:'maker-palm',kind:'palm',x:32,y:9,w:2,word:'nakhla',activity:'souk-word'},exit('fountain-return',19,23,'souksquare',44,30,'left'),
  ],people:[]},
  soukyard:{name:SOUK_PLACE_NAMES.soukyard,districtId,w:42,h:30,interior:false,floor:'sand',start:{x:17,y:16,dir:'up'},boundaryOpenings:[{x:0,y:13,w:6,h:5}],ground:ground(42,30,[[0,14,34,3],[10,8,17,14]]),objects:[
    {id:'resting-camel',kind:'camel',x:29,y:12,w:3,h:2,word:'jamal',activity:'souk-word'},
    {id:'yard-fence',kind:'fence-horizontal',x:28,y:10,w:9,ground:true},
    table('camel-feed',29,17),item('camel-straw','straw',29,17,'camel-feed','tibn','souk-word',4),
    table('meal-table',16,13,{activity:'souk-meal',look:'A clear table waits for the traders’ bread, honey and woven cloth.'}),
    ...notes(11,18,'souksquare'),table('yard-jars',7,9),item('yard-water','jar',7,9,'yard-jars','maa','souk-word',8),
    {id:'shade-rug',kind:'rug',colour:'red',x:16,y:15,w:4,h:2,solid:false},
    exit('fountain-return',2,15,'souksquare',48,22,'left'),
  ],people:[{id:'soukkeeper',x:19,y:14,dir:'left',activity:'souk-meal'}]},
  spiceshop:interior('spiceshop',16,12,{x:8,y:9,dir:'up'},[
    {id:'spice-counter',kind:'counter',x:3,y:5,w:9,activity:'souk-prices'},item('spice-jar','pot',3,5,'spice-counter','jarra','souk-word',8),item('spice-honey','souk-honey',5,5,'spice-counter','asal','souk-word',34),
    item('spice-cloth','souk-cloth',7,5,'spice-counter','qumash','souk-word',66),item('spice-soap','souk-soap',10,5,'spice-counter','sabun','souk-word',114),
    ...[['asal',6,46],['qumash',9,96],['sabun',11,128]].map(([good,x,offset]) => ({...item(`market-card:${good}`,'souk-price-blank',x,5,'spice-counter',null,'souk-prices',offset),good})),
    {id:'spice-stock',kind:'storage-shelf',x:11,y:3,w:2},{id:'spice-stock-jars',kind:'waterjar',x:11,y:3,on:'spice-stock',word:'jarra',activity:'souk-word'},
    ...notes(3,8,'souksquare'),{id:'spice-exit',kind:'doormat',x:8,y:10,solid:false,warp:{to:'souksquare',x:27,y:16,dir:'down'}},
  ],[{id:'soukspicer',x:7,y:4,dir:'down',activity:'souk-prices'}]),
  weaverworkshop:interior('weaverworkshop',16,12,{x:8,y:9,dir:'up'},[
    art('working-loom','souk-loom',6,4,2,2,{activity:'souk-weave'}),table('thread-table',2,4),item('thread-spool','souk-thread',2,4,'thread-table','khayt'),
    ...notes(11,7,'weaverworkshop'),table('woven-shelf',2,8,{activity:'souk-weave'}),item('finished-cloth','souk-cloth',2,8,'woven-shelf','qumash','souk-weave',2),
    {id:'weaver-exit',kind:'doormat',x:8,y:10,solid:false,warp:{to:'makerslane',x:9,y:12,dir:'down'}},
  ],[{id:'maryam',x:9,y:5,dir:'left',activity:'souk-weave'}]),
  smithworkshop:interior('smithworkshop',16,12,{x:8,y:9,dir:'up'},[
    art('working-forge','souk-forge',5,3,2,2,{activity:'souk-smith'}),table('tool-table',10,4),item('smith-key','souk-key',10,4,'tool-table','miftah','souk-word',2),item('smith-hammer','souk-hammer',11,4,'tool-table','haddad','souk-word',18),
    ...notes(3,8,'smithworkshop'),table('washing-table',11,8),item('washing-soap','souk-soap',11,8,'washing-table','sabun'),
    {id:'smith-exit',kind:'doormat',x:8,y:10,solid:false,warp:{to:'makerslane',x:26,y:12,dir:'down'}},
  ],[{id:'souksmith',x:8,y:5,dir:'left',activity:'souk-smith'}]),
  soukbakery:interior('soukbakery',16,14,{x:8,y:10,dir:'up'},[
    {id:'meal-oven',kind:'oven',x:11,y:4,w:2,h:2,activity:'souk-bake'},table('meal-worktable',5,6,{activity:'souk-bake'}),item('meal-flour','sack',5,6,'meal-worktable','daqiq','souk-bake',2),
    table('meal-bread-table',3,9,{activity:'souk-bake'}),item('meal-loaf','bread',3,9,'meal-bread-table','khubz','souk-bake',10),
    ...notes(10,9,'soukbakery'),{id:'bakery-exit',kind:'doormat',x:8,y:12,solid:false,warp:{to:'souksquare',x:15,y:16,dir:'down'}},
  ],[{id:'soukbaker',x:8,y:6,dir:'left',activity:'souk-bake'}]),
  travellersinn:interior('travellersinn',20,16,{x:10,y:12,dir:'up'},[
    ...[2,6,13,17].map((x,i) => ({id:`guest-bed:${i}`,kind:'bed',x,y:4,h:2,word:'dayf',activity:'souk-word'})),
    {id:'guest-shelf',kind:'storage-shelf',x:3,y:9,w:2},item('inn-key','souk-key',3,9,'guest-shelf','miftah','souk-word',9),
    ...notes(13,10,'travellersinn'),table('inn-table',8,9,{activity:'souk-meal'}),{id:'inn-exit',kind:'doormat',x:10,y:14,solid:false,warp:{to:'souksquare',x:42,y:16,dir:'down'}},
  ],[]),
};
