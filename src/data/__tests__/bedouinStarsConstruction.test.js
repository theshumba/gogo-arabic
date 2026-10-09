import {describe,it,expect} from 'vitest';
import {starsConstruction} from '../../../scripts/bedouin-stars-construction.mjs';
import {openingBlocked,OPENING_PLACEMENTS} from '../opening/placements.js';
import {BEDOUIN_STARS_STOPS as stops,BEDOUIN_STARS_ROUTES as routes,BEDOUIN_STARS_GUIDE as guide,BEDOUIN_STARS_SPACES as spaces,BEDOUIN_STARS_CAST as cast} from '../oasis/bedouinStarsPlaces.js';
const {data,states}=starsConstruction();
const key=p=>p.x+','+p.y;
function reachable(map,start){const found=new Set([key(start)]),queue=[start];for(let i=0;i<queue.length;i++)for(const[dx,dy]of [[0,1],[1,0],[0,-1],[-1,0]]){const p={x:queue[i].x+dx,y:queue[i].y+dy};if(!found.has(key(p))&&!openingBlocked(map,p.x,p.y)){found.add(key(p));queue.push(p);}}return found;}
describe('Stars shared native construction and registration',()=>{
 it('registers the six shared native places with unique appended cast rows',()=>{expect(Object.keys(data.maps)).toHaveLength(6);for(const[id]of cast){expect(OPENING_PLACEMENTS.peopleRows).toContain(id);expect(data.peopleRows.filter(row=>row===id)).toHaveLength(1);}expect(OPENING_PLACEMENTS.maps.watchground).toEqual(data.maps.watchground);expect(OPENING_PLACEMENTS.peopleRows.slice(162,168)).toEqual(cast.map(([id])=>id));});
 it('keeps all new scene and voice review explicitly pending',()=>{for(const map of Object.values(data.maps)){expect(map.review.composition).toContain('pending-owner-review');expect(map.review.language).toBe('pending-native-review');expect(map.review.audio).toContain('native-recordings-and-review-pending');}});
 for(const[id,map]of Object.entries(data.maps)){
  it(id+' has collision-valid starts, reachable people, supported cards and safe existing exits',()=>{
   expect(openingBlocked(map,map.start.x,map.start.y)).toBe(false);const found=reachable(map,map.start);
   for(const target of [...map.people,...map.interactions.filter(p=>p.activity||p.warp)]){
    expect([[0,0],[0,1],[1,0],[0,-1],[-1,0]].some(([dx,dy])=>found.has(key({x:target.x+dx,y:target.y+dy})))).toBe(true);
    if(target.warp){const next=data.maps[target.warp.to]||OPENING_PLACEMENTS.maps[target.warp.to];expect(next).toBeTruthy();expect(openingBlocked(next,target.warp.x,target.warp.y)).toBe(false);}
   }
   for(const s of map.sprites.filter(s=>s.asset.startsWith('camp-stars-')&&s.width===32&&s.height===24)){const support=map.supports.find(p=>p.id===s.supportId);expect(support).toBeTruthy();expect(s.x).toBeGreaterThanOrEqual(support.x);expect(s.x+s.width).toBeLessThanOrEqual(support.x+support.width);}
  });
 }
 it('all three reserved landmark stops connect in either route without crossing the valley',()=>{
  const map=data.maps.ridgeroute,found=reachable(map,guide.ridgeEntry);expect(routes.return).toEqual([...routes.outward].reverse());
  for(const p of Object.values(stops)){expect(found.has(key(p))).toBe(true);const landmark=map.interactions.find(o=>o.id===p.landmark);expect(landmark).toBeTruthy();if(p.relation==='north')expect(landmark.y).toBeLessThan(p.y);else expect(landmark.x).toBeGreaterThan(p.x);}
  expect(openingBlocked(map,64,24)).toBe(true);expect(found.has('64,24')).toBe(false);
 });
 it('construction poses use one guide and preserve his home in base scenes',()=>{for(const[route]of Object.entries(routes))for(const stop of Object.keys(stops)){const state=states[route+'-'+stop];expect(state.map.people.filter(p=>p.id===guide.person)).toHaveLength(1);expect(state.map.people.find(p=>p.id===guide.person)).toMatchObject({id:guide.person,x:stops[stop].x,y:stops[stop].y,dir:stops[stop].dir});expect(state.constructionOnly).toBe(true);}expect(spaces.guidetent.people.filter(p=>p.id===guide.person)).toHaveLength(1);});
});
