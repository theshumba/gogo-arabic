// Native Canal Junction shared placement contracts; the route story and review remain pending.
import {nativeArt as art,nativeTable as table,surfaceItem as item,nativeExit as exit,nativeDoor as door,nativePaths} from './nativePlaceTools.js';
const district='farmland:water';
export const CANAL_NAMES={canaljunction:'Canal Junction',channelroute:'The channel route',sluicehouse:'Sluice house',pumpstore:'Pump store',watergarden:'Water garden',caretakerhome:'Caretaker’s home'};
export const CANAL_IDS=Object.fromEntries(['canal-junction','channel-route','sluice-house','pump-store','water-garden','caretaker-home'].map((id,i)=>[Object.keys(CANAL_NAMES)[i],`${district}:${id}`]));
export const CANAL_CAST=[['hamidcaretaker','Hamid','water_hamid'],['lubnasluicekeeper','Lubna','water_lubna'],['farismechanic','Faris','water_faris'],['hanangardener','Hanan','water_hanan'],['shafichannelkeeper','Shafi','water_shafi'],['ibtisamhouseholder','Ibtisam','water_ibtisam']];
export const CANAL_ART=Object.fromEntries([
 ...['iftahi','aghliqi','wajjihi','aftah','ughliq','uwajjih','awwalan','thumma','yamin','yasar','qanaa','hawd','hadiqa','card-left','card-right','discovery-note'].map(id=>[id,32,24]),
 ...['plan-open','plan-garden','plan-done','pump-bench'].map(id=>[id,80,48]),
 ...['selector-none','selector-left','selector-right'].map(id=>[id,48,32]),
 ...['gate-closed','gate-open','source-post'].map(id=>[id,32,32]),
 ...['basin-empty','basin-full'].map(id=>[id,64,48]),
 ...['flow-h-dry','flow-h-wet','flow-v-dry','flow-v-wet','pipe-h-dry','pipe-h-wet','junction-none','junction-left','junction-right'].map(id=>[id,id.endsWith('wet')?48:16,16]),
].map(([id,w,h])=>['canal-'+id,{w,h,...(id.endsWith('wet')?{frames:3}:{}),original:'scripts/build-canal-junction-assets.py'}]));
const study=(map,x,y)=>[table(`canal-study-table:${map}`,x,y),item(`canal-study:${map}`,'journal',x,y,`canal-study-table:${map}`,'canal-study',{study:map})];
const front=(id,x,y,to)=>art(id,'scholars-house-2story-a',x,y,5,7,{look:CANAL_NAMES[to]+'. Follow the dry path to its doorway.',doors:[{x:x+2,y:y+6,to,ax:14,ay:13,dir:'up'}]});
const palms=(id,points)=>points.map(([x,y],i)=>({id:`${id}:${i}`,kind:'palm',x,y,w:2,look:'A palm beside the dry working bank.'}));
const tufts=(id,points)=>points.map(([x,y],i)=>art(`${id}:${i}`,'tuft',x,y,1,1,{solid:false}));
const channels=(id,segments)=>segments.flatMap(([x,y,n,direction,branch])=>Array.from({length:n},(_,i)=>art(`${id}:${branch}:${direction}:${x+i*(direction==='h')}:${y+i*(direction==='v')}`,`canal-flow-${direction}-${branch==='source'?'wet':'dry'}`,x+i*(direction==='h'),y+i*(direction==='v'),1,1,{ground:true,solid:false,waterBranch:branch,...(branch==='source'?{frames:3,animated:true,frameMs:240}:{})})));
function ground(w,h,paths,segments,bridges=[],pond=[]){const rows=nativePaths(w,h,paths).map(row=>[...row]);for(const[x,y,n,dir]of segments)for(let i=0;i<n;i++)rows[y+i*(dir==='v')][x+i*(dir==='h')]='~';for(const[x,y,ww,hh]of pond)for(let dy=0;dy<hh;dy++)for(let dx=0;dx<ww;dx++)rows[y+dy][x+dx]='~';for(const[x,y,ww,hh]of bridges)for(let dy=0;dy<hh;dy++)for(let dx=0;dx<ww;dx++)rows[y+dy][x+dx]='=';return rows.map(row=>row.join(''));}
const home=(id,objects,people)=>({name:CANAL_NAMES[id],districtId:district,w:30,h:24,interior:true,floor:'wood',start:{x:14,y:12,dir:'up'},ground:Array(24).fill('.'.repeat(30)),objects,people});
const junctionSegments=[[32,12,9,'v','source'],[0,21,32,'h','left'],[33,21,39,'h','right']];
const bridges=[[13,21,3,1],[53,21,3,1]];
const routeSegments=[[0,21,45,'h','right'],[44,11,10,'v','right'],[35,11,9,'h','right']];
const gardenSegments=[[34,17,30,'h','left']];
export const CANAL_SPACES={
 canaljunction:{name:CANAL_NAMES.canaljunction,districtId:district,w:72,h:48,interior:false,floor:'sand',boundaryStyle:'rocks',boundaryOpenings:[{x:0,y:23,w:8,h:7},{x:0,y:30,w:8,h:9},{x:64,y:23,w:8,h:13}],start:{x:32,y:27,dir:'up'},ground:ground(72,48,[[0,23,72,13],[12,13,45,16],[28,11,13,25]],[...junctionSegments,[32,21,1,'h','junction']],bridges,[[30,6,5,6]]),objects:[
  front('canal-sluice-front',12,6,'sluicehouse'),front('canal-caretaker-front',51,6,'caretakerhome'),
  {id:'canal-main-source',kind:'pond',x:30,y:6,w:5,h:6,ground:true,word:'maa',look:'One source feeds the junction. The controls below choose which branch receives the next delivery.'},
  ...channels('canal-junction-flow',junctionSegments).filter(p=>!bridges.some(([x,y,w,h])=>p.x>=x&&p.x<x+w&&p.y>=y&&p.y<y+h)),
  art('canal-junction-node','canal-junction-none',32,21,1,1,{ground:true,solid:false,waterBranch:'junction'}),
  ...bridges.map(([x,y,w,h],i)=>({id:'canal-dry-bridge:'+i,kind:'bridge',x,y,w,h,ground:true,solid:false,look:'A wooden bridge keeps the route to the homes dry.'})),
  art('canal-source-inspection','canal-source-post',36,19,2,2,{activity:'canal-inspect',inspection:'source',look:'A supported source marker beside a dry standing square.'}),
  art('canal-left-control','canal-gate-closed',24,24,2,2,{activity:'canal-control',control:'left',inspection:'left-control'}),
  art('canal-selector','canal-selector-none',34,24,3,2,{activity:'canal-control',control:'selector',inspection:'selector'}),
  art('canal-right-control','canal-gate-closed',44,24,2,2,{activity:'canal-control',control:'right',inspection:'right-control'}),
  art('canal-plan-board','canal-plan-open',29,30,5,3,{activity:'canal-plan'}),...study('canaljunction',42,30),
  ...palms('canal-junction-shade',[[7,9],[21,9],[44,8],[63,9],[9,39],[58,39]]),...tufts('canal-junction-green',[[20,17],[45,17],[20,39],[44,39]]),
  exit('canal-village-return',4,34,'fieldlane',61,29,'left'),exit('canal-garden-path',4,26,'watergarden',59,27,'left'),exit('canal-route-path',67,27,'channelroute',6,27,'right'),
 ],people:[{id:'hamidcaretaker',x:39,y:27,dir:'left',activity:'canal-plan'}]},
 channelroute:{name:CANAL_NAMES.channelroute,districtId:district,w:68,h:44,interior:false,floor:'sand',boundaryStyle:'rocks',boundaryOpenings:[{x:0,y:24,w:9,h:8}],start:{x:29,y:27,dir:'up'},ground:ground(68,44,[[0,24,57,9],[29,13,9,22],[38,9,13,19]],routeSegments),objects:[
  front('canal-pump-front',30,6,'pumpstore'),...channels('canal-route-flow',routeSegments),
  table('canal-route-discovery-table',20,25),item('canal-route-discovery-note','canal-discovery-note',20,25,'canal-route-discovery-table','canal-discover'),...study('channelroute',39,29),
  ...palms('canal-route-shade',[[10,9],[21,7],[51,8],[12,36],[48,36]]),...tufts('canal-route-green',[[9,17],[17,17],[55,17],[20,36],[39,36]]),
  exit('canal-junction-return',4,27,'canaljunction',64,27,'left'),
 ],people:[{id:'shafichannelkeeper',x:27,y:27,dir:'left',activity:'canal-return',returnId:'selector'}]},
 watergarden:{name:CANAL_NAMES.watergarden,districtId:district,w:64,h:44,interior:false,floor:'sand',boundaryStyle:'rocks',boundaryOpenings:[{x:56,y:24,w:8,h:8}],start:{x:34,y:24,dir:'up'},ground:ground(64,44,[[23,21,41,12],[26,9,12,26]],gardenSegments),objects:[
  ...channels('canal-garden-flow',gardenSegments),art('canal-garden-basin','canal-basin-empty',30,17,4,3,{activity:'canal-basin',destination:'garden',inspection:'garden-basin'}),
  ...[[20,10],[37,10],[20,28],[37,28]].map(([x,y],i)=>({id:'canal-garden-bed:'+i,kind:'garden',x,y,w:4,h:3,look:'Established plants surround the receiving basin. Their growth is separate from this route task.'})),
  ...study('watergarden',26,24),...palms('canal-garden-shade',[[12,10],[47,9],[12,33],[48,33]]),...tufts('canal-garden-green',[[15,20],[43,21],[22,36],[39,36]]),
  exit('canal-garden-return',59,27,'canaljunction',7,26,'right'),
 ],people:[{id:'hanangardener',x:36,y:24,dir:'left',activity:'canal-basin',destination:'garden',inspection:'garden-basin'}]},
 sluicehouse:home('sluicehouse',[
  art('canal-sluice-window','window',8,1,2,2),art('canal-control-rack','farm-village-tools-rack',19,4,5,3,{look:'Control handles hang above their bench.'}),
  table('canal-reading-table',8,10),item('canal-instruction-cards','canal-card-left',8,10,'canal-reading-table','canal-reading'),...study('sluicehouse',20,13),door('canal-sluice-return',14,17,'canaljunction',14,14),
 ],[{id:'lubnasluicekeeper',x:13,y:11,dir:'left',activity:'canal-reading'}]),
 pumpstore:home('pumpstore',[
  art('canal-store-window','window',13,1,2,2),art('canal-pump-bench','canal-pump-bench',19,4,5,3,{look:'A stored hand pump and its handles rest on a workbench.'}),
  ...Array.from({length:21},(_,i)=>art('canal-store-conduit:'+i,'canal-pipe-h-dry',8+i,9,1,1,{ground:true,solid:false,waterBranch:'right',waterPipe:true,look:'A closed conduit connects the wall inlet to the receiving basin. The working aisle stays dry.'})),art('canal-store-basin','canal-basin-empty',4,9,4,3,{activity:'canal-basin',destination:'store',inspection:'store-basin',look:'The channel enters a stone receiving basin beside the workshop’s dry aisle.'}),...study('pumpstore',19,14),door('canal-pump-return',14,17,'channelroute',32,14),
 ],[{id:'farismechanic',x:13,y:10,dir:'left',activity:'canal-basin',destination:'store',inspection:'store-basin'}]),
 caretakerhome:home('caretakerhome',[
  art('canal-home-bed','bed',5,2,2,3),art('canal-home-wardrobe','wardrobe',22,2,2,2),art('canal-home-window','window',13,1,2,2),
  table('canal-home-note-table',9,10),item('canal-home-route-card','canal-card-left',9,10,'canal-home-note-table','canal-personal'),...study('caretakerhome',20,14),door('canal-home-return',14,17,'canaljunction',53,14),
 ],[{id:'ibtisamhouseholder',x:13,y:11,dir:'left',activity:'canal-personal'}]),
};
