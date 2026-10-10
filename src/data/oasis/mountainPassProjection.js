import {MOUNTAIN_PASS_SPACES as spaces,MOUNTAIN_PASS_GUIDE as guide,PASS_HELD_GRIPS} from './mountainPassPlaces.js';
import {passLedger} from './mountainPassWork.js';
export function projectMountainPassMap(map,work,baseMaps){
 if(!spaces[map?.id]||!work)return map;const ledger=passLedger(work),people=map.people.filter(p=>p.id!==guide.person),p=work.guide;
 if(p.map===map.id){
  const row=Object.values(baseMaps).flatMap(m=>m.people).find(n=>n.id===guide.person);if(!row)throw new Error('Missing Departure guide cast row.');const grip=PASS_HELD_GRIPS[p.dir];
  people.push({...row,...p,xPx:p.x*16,yPx:p.y*16-8,depth:(p.y+1)*16,frame:Math.floor(row.frame/16)*16+{down:0,left:4,right:8,up:12}[p.dir],...(ledger.routeBook==='guide'?{carryAsset:'pass-held-route-book',carryGrip:{x:grip.x,y:grip.y,layer:grip.behind?'behind':'front'}}:{})});
 }
 const hidden=id=>id==='pass-station-route-book-card'&&ledger.routeBook!=='station-rack'||id==='pass-landing-corrected-card'&&!work.corrected||id==='pass-landing-earlier-card'&&!work.retellingHeard;
 return {...map,people,sprites:map.sprites.filter(p=>!hidden(p.objectId)),interactions:map.interactions.filter(p=>!hidden(p.id))};
}
