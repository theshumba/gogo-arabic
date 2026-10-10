import {MOUNTAIN_HEALER_ACTORS as actors,MOUNTAIN_HEALER_SPACES as spaces,MOUNTAIN_HEALER_STOPS as stops} from './mountainHealerPlaces.js';
import {HEALER_DYNAMIC_IDS,healerSame} from './mountainHealerWork.js';
export const HEALER_TOWEL_GRIPS={down:{x:2,y:12,layer:'front'},left:{x:-4,y:10,layer:'front'},right:{x:7,y:10,layer:'front'},up:{x:10,y:12,layer:'behind'}};
export function projectMountainHealerMap(map,s,baseMaps){
 if(!spaces[map?.id]||!s)return map;const people=map.people.filter(p=>!HEALER_DYNAMIC_IDS.includes(p.id));
 for(const[role,a]of Object.entries(s.actors))if(a.map===map.id){
  const row=Object.values(baseMaps).flatMap(m=>m.people).find(p=>p.id===actors[role].person);if(!row)throw new Error('Missing Healer cast row.');
  const seated=role==='visitor'&&s.accepted&&a.phase==='settled'&&healerSame(a,stops.waiting[s.destination]),carrying=role==='steward'&&s.towel.carried;
  people.push({...row,...a,...(seated?{poseAsset:'healer-seated-badr',poseOffsetY:s.destination==='inside'?-26:-24}:{}),...(carrying?{carryAsset:'healer-held-towel',carryGrip:HEALER_TOWEL_GRIPS[a.dir]}:{}),xPx:a.x*16,yPx:a.y*16+(seated?s.destination==='inside'?-26:-24:-8),depth:(a.y+1)*16,frame:Math.floor(row.frame/16)*16+{down:0,left:4,right:8,up:12}[a.dir]});
 }
 const replacement=s.prepared?{[s.destination==='inside'?'healer-quiet-chair':'healer-court-requested-bench']:s.destination==='inside'?'healer-prepared-chair':'healer-prepared-bench'}:{};
 const hidden=p=>p.objectId==='healer-reception-towel-card'&&s.towel.store===0;
 return {...map,people,sprites:map.sprites.filter(p=>!hidden(p)).map(p=>replacement[p.objectId]?{...p,asset:replacement[p.objectId]}:p),interactions:map.interactions.filter(p=>p.id!=='healer-reception-towel-card'||s.towel.store!==0).map(p=>replacement[p.id]?{...p,asset:replacement[p.id]}:p)};
}
