import {MOUNTAIN_HEARTH_SPACES as spaces,MOUNTAIN_HEARTH_MEAL_TABLE as table} from './mountainHearthPlaces.js';
import {MOUNTAIN_HEARTH_ACTORS as actors,HEARTH_DYNAMIC_IDS,hearthLedger} from './mountainHearthWork.js';
export const HEARTH_WORK_GRIPS={down:{x:0,y:12,layer:'front'},left:{x:-6,y:10,layer:'front'},right:{x:6,y:10,layer:'front'},up:{x:9,y:11,layer:'behind'}};
export function projectMountainHearthMap(map,s,baseMaps){
 if(!spaces[map?.id]||!s)return map;const ledger=hearthLedger(s),c=s.actors.cook,b=s.actors.baker,people=map.people.filter(p=>!HEARTH_DYNAMIC_IDS.includes(p.id));
 for(const[role,a]of Object.entries(s.actors))if(a.map===map.id){
  const row=Object.values(baseMaps).flatMap(m=>m.people).find(p=>p.id===actors[role].person);if(!row)throw new Error('Missing Hearth cast row.');
  const carry=role==='cook'?ledger.rawCarried?'ingredients':c.task===2&&!c.started?'pot':ledger.tray==='carried'?ledger.trayFood?(ledger.trayFood===4?'tray':'tray-'+ledger.trayFood):'tray-empty':null:b.task===1&&!b.started?'flour':b.task===2?'dough':ledger.bakerBread?'bread':null;
  people.push({...row,...a,...(carry?{carryAsset:'hearth-held-'+carry,carryGrip:HEARTH_WORK_GRIPS[a.dir]}:{}),xPx:a.x*16,yPx:a.y*16-8,depth:(a.y+1)*16,frame:Math.floor(row.frame/16)*16+{down:0,left:4,right:8,up:12}[a.dir]});
 }
 const cookActive=c.task===2&&c.started,bakerActive=b.task===3&&b.started;
 const replace={'hearth-pantry-reserve-left':ledger.rawReserve===4?'hearth-pantry-shelf-empty':'hearth-pantry-shelf','hearth-bakery-output':ledger.rackBread?'hearth-bread-rack':'hearth-bread-rack-empty','hearth-bakery-kneading':b.task===1&&b.started?'hearth-kneading-flour':'hearth-kneading-empty','hearth-kitchen-cooking-place':cookActive?'hearth-hearth':'hearth-hearth-idle','hearth-bakery-oven':bakerActive?'hearth-hearth':'hearth-hearth-idle','hearth-kitchen-firewood':cookActive||c.task>=3?'hearth-firewood-rack-empty':'hearth-firewood-rack','hearth-bakery-firewood':bakerActive||b.task>=4?'hearth-firewood-rack-empty':'hearth-firewood-rack','hearth-bakery-flour-card':ledger.flourReserve===1?'hearth-flour-bowl-half':'hearth-flour-bowl'};
 const hidden=p=>p.objectId==='hearth-kitchen-pot-card'&&c.task>=2||p.objectId==='hearth-kitchen-tray-card'&&ledger.tray==='carried';
 const sprites=map.sprites.filter(p=>!hidden(p)).map(p=>replace[p.objectId]?{...p,asset:replace[p.objectId]}:p),interactions=map.interactions.filter(p=>!hidden({objectId:p.id})).map(p=>replace[p.id]?{...p,asset:replace[p.id]}:p);
 if(map.id==='hearthkitchen'){
  if(cookActive||c.task>=3){const parent=sprites.find(p=>p.objectId==='hearth-kitchen-cooking-place'),support=map.interactions.find(p=>p.id===parent.objectId).potSupport;sprites.push({id:'hearth-working-pot',objectId:'hearth-working-pot',supportId:parent.objectId,asset:c.task>=3&&c.task<5?'hearth-pot-cooked':'hearth-pot',x:parent.x+support.x,y:parent.y+support.y,width:support.w,height:support.h,depth:parent.depth+1,frames:1});}
  const parent=sprites.find(p=>p.objectId==='hearth-kitchen-meal-table');
  for(let i=0;i<ledger.served;i++){const slot=table.portionSlots[i];sprites.push({id:'hearth-served:'+i,objectId:'hearth-served:'+i,supportId:parent.objectId,asset:'hearth-serving',x:parent.x+slot.x-8,y:parent.y+slot.y-7,width:16,height:12,depth:parent.depth+1,frames:1});}
 }
 return {...map,people,sprites,interactions};
}
