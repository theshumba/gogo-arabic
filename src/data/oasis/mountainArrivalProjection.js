import {MOUNTAIN_ARRIVAL_SPACES as spaces,MOUNTAIN_ARRIVAL_TRAVELLER as traveller} from './mountainArrivalPlaces.js';
export function projectMountainArrivalSpace(id,work){
 const source=spaces[id];if(!source||!work)return source;
 const people=source.people.filter(p=>p.id!==traveller.person);
 if(work.traveller.map===id)people.push({id:traveller.person,...work.traveller,activity:'ridge-arrival-guest'});
 return {...source,people};
}
export function projectMountainArrivalMap(map,work,baseMaps){
 if(!spaces[map?.id]||!work)return map;
 const people=map.people.filter(p=>p.id!==traveller.person),p=work.traveller;
 if(p.map===map.id){
  const row=Object.values(baseMaps).flatMap(m=>m.people).find(n=>n.id===traveller.person);
  if(!row)throw new Error('Missing native Mountain traveller row.');
  people.push({...row,...p,xPx:p.x*16,yPx:p.y*16-8,frame:Math.floor(row.frame/16)*16+{down:0,left:4,right:8,up:12}[p.dir],depth:(p.y+1)*16});
 }
 return {...map,people};
}
