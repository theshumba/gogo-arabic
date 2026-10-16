import {describe,it,expect} from 'vitest';
import {readFileSync} from 'node:fs';
import {buildOpeningPlacements,OPENING_PLACEMENTS,OPENING_PLACE_IDS,openingBlocked} from '../opening/placements.js';
import {BEDOUIN_WELCOME_SPACES as spaces,BEDOUIN_WELCOME_IDS as ids,BEDOUIN_WELCOME_ART as assets,BEDOUIN_WELCOME_CAST as cast,BEDOUIN_WELCOME_STATIONS as stations} from '../oasis/bedouinWelcomePlaces.js';
import {BEDOUIN_WELCOME_WORDS as words,BEDOUIN_WELCOME_DISTRICT as district} from '../oasis/bedouinWelcomeCurriculum.js';
import {NATIVE_WORDS} from '../oasis/roadCurriculum.js';
const construction=buildOpeningPlacements({spaces,ids,assets,cast});
const nativeMaps=Object.fromEntries(Object.keys(ids).map(id=>[id,construction.maps[id]]));
const lexical=JSON.parse(readFileSync('docs/complete-game/bedouin-welcome-content-draft.json','utf8'));
describe('registered Bedouin welcome places',()=>{
 it('registers the six places once and keeps the construction compiler idempotent',()=>{
  expect((OPENING_PLACE_IDS).length).toBeGreaterThanOrEqual(212);expect((OPENING_PLACEMENTS.peopleRows).length).toBeGreaterThanOrEqual(198);expect((Object.keys(NATIVE_WORDS)).length).toBeGreaterThanOrEqual(478);
  for(const id of Object.keys(ids))expect(OPENING_PLACE_IDS).toContain(id);
  for(const [id,map]of Object.entries(OPENING_PLACEMENTS.maps))expect(construction.maps[id]).toEqual(map);
  expect(construction.peopleRows).toEqual(OPENING_PLACEMENTS.peopleRows);
  expect(new Set(construction.peopleRows).size).toBe(construction.peopleRows.length);
  expect(construction.peopleRows.slice(137,144)).toEqual(cast.map(([id])=>id));
  for(const [id,meta]of Object.entries(OPENING_PLACEMENTS.assets))if(id!=='people')expect(construction.assets[id]).toEqual(meta);
  expect((Object.keys(construction.maps)).length).toBeGreaterThanOrEqual(212);expect((construction.peopleRows).length).toBeGreaterThanOrEqual(198);
 });
 it('uses the actual six planned identities and seven distinct people',()=>{
  expect(Object.values(ids)).toEqual(['welcome-circle','tent-lane','host-tent','guest-tent','supply-tent','meeting-shelter'].map(id=>'bedouin_camp:welcome:'+id));
  expect(new Set(cast.map(p=>p[0])).size).toBe(7);expect(new Set(cast.map(p=>p[2])).size).toBe(7);
  expect(Object.values(nativeMaps).flatMap(m=>m.people.map(p=>p.id)).sort()).toEqual(cast.map(p=>p[0]).sort());
 });
 it('keeps all people, studies and actual doorways reachable and every arrival off a return portal',()=>{
  let portals=0;
  for(const [id,map]of Object.entries(nativeMaps)){
   expect(openingBlocked(map,map.start.x,map.start.y),id+' start').toBe(false);
   const queue=[[map.start.x,map.start.y]],seen=new Set(queue.map(p=>p.join(',')));
   for(let i=0;i<queue.length;i++)for(const [dx,dy]of [[0,1],[0,-1],[1,0],[-1,0]]){
    const p=[queue[i][0]+dx,queue[i][1]+dy],key=p.join(',');
    if(!seen.has(key)&&!openingBlocked(map,...p)){seen.add(key);queue.push(p);}
   }
   for(const target of [...map.interactions.filter(t=>t.activity||t.warp),...map.people]){
    const b=target.bounds||{x:target.x,y:target.y,width:1,height:1};
    expect(queue.some(([x,y])=>Math.max(b.x-x,0,x-(b.x+b.width-1))+Math.max(b.y-y,0,y-(b.y+b.height-1))<=1),id+':'+target.id).toBe(true);
    if(target.warp){
     portals++;const p=target.warp,to=construction.maps[p.to];expect(to,id+':'+target.id+' real destination').toBeTruthy();
     expect(openingBlocked(to,p.x,p.y),id+':'+target.id+' clear arrival').toBe(false);
     expect(to.interactions.some(i=>i.warp&&i.x===p.x&&i.y===p.y),id+':'+target.id+' off return portal').toBe(false);
    }
   }
   for(const sprite of map.sprites.filter(p=>p.supportId))expect(map.supports.some(s=>s.id===sprite.supportId),sprite.objectId+' support').toBe(true);
  }
  expect(portals).toBe(14);
 });
 it('keeps tent fabric solid except actual entrances, mats on the ground and all service poses clear',()=>{
  for(const map of Object.values(nativeMaps)){
   expect(map.ground.some(row=>row.includes('p'))).toBe(false);
   if(map.interior)expect(map.floor.startsWith('woven-')).toBe(true);
   for(const o of map.interactions.filter(i=>i.doors)){
    expect(o.asset.startsWith('camp-welcome-')).toBe(true);
    expect(openingBlocked(map,o.x,o.y,false)).toBe(true);
    for(const d of o.doors)expect(openingBlocked(map,d.x,d.y,false)).toBe(false);
   }
   for(const o of map.interactions.filter(i=>i.kind==='rug'))expect(map.sprites.find(s=>s.objectId===o.id).depth).toBe(0);
  }
  for(const t of Object.values(stations))for(const p of [t.home,t.site||t.seat])expect(openingBlocked(nativeMaps[p.map],p.x,p.y,false),t.person+' pose').toBe(false);
  const shade=nativeMaps.meetingshelter.interactions.find(i=>i.id==='camp-shade-floor');
  for(const id of ['rania','munira']){const p=stations[id].seat;expect(p.x>=shade.x&&p.x<shade.x+shade.w&&p.y>=shade.y&&p.y<shade.y+shade.h,id+' seat under the canopy').toBe(true);}
  const supply=nativeMaps.supplytent;expect(supply.sprites.find(s=>s.objectId==='camp-water-jar').supportId).toBe('camp-water-stand');
 });
 it('registers six exact inspected forms and fourteen unchanged reuses with review status',()=>{
  expect(Object.keys(words)).toHaveLength(6);expect(new Set(district.words).size).toBe(20);expect(district.strong).toBe(.97);
  for(const [id,w]of Object.entries(words)){
   expect(NATIVE_WORDS[id],id+' registered').toEqual(w);expect(w.review).toBe('pending-native-review');
   expect(w.ar).toBe(lexical.words[id].evidence.inspectedForm);expect(w.tr).toBe(lexical.words[id].tr);
  }
  expect(words.mutab.ar).toBe('مُتْعَبٌ');expect(lexical.words.mutab.evidence.selectedRecordIndex).toBe(1);
  expect(new Set(district.words.filter(id=>!words[id]))).toEqual(new Set(lexical.reusedWords));
  for(const id of ['mashghul','tawil'])expect(NATIVE_WORDS[id].ar).toBe(lexical.reuseEvidence[id].evidence.inspectedForm);
  expect(lexical.reusedWords.every(id=>NATIVE_WORDS[id])).toBe(true);
  expect(Object.values(assets).filter(a=>a.crop).every(a=>a.crop[2]===a.w&&a.crop[3]===a.h)).toBe(true);
 });
});
