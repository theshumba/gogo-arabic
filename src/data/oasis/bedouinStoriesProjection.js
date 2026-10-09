import {BEDOUIN_STORIES_SPACES as spaces,BEDOUIN_STORIES_STATIONS as stations} from './bedouinStoriesPlaces.js';
import {STORIES_ACTORS,bedouinStoriesRecordAsset} from './bedouinStoriesWork.js';
const moving=new Set(Object.values(stations).map(t=>t.person));
export function projectBedouinStoriesSpace(id,work,personal=null){
 const space=spaces[id];if(!space||!work)return space;
 const objects=space.objects.map(o=>o.id==='stories-shared-account-card'||o.id==='stories-record-home-card'||o.id==='stories-remembered-account-card'?{...o,asset:bedouinStoriesRecordAsset(work)}:o.id==='stories-overlooked-detail-card'&&work.variant?{...o,asset:'camp-stories-detail-'+work.variant}:o.id==='stories-personal-account-card'?{...o,asset:'camp-stories-personal-'+(personal==='material'?'second':'first')}:o);
 const people=[...space.people.filter(p=>!moving.has(p.id)),...STORIES_ACTORS.filter(actor=>work.actors[actor].map===id).map(actor=>({id:stations[actor].person,...work.actors[actor],activity:'camp-stories-account'}))];
 return {...space,objects,people};
}
export function projectBedouinStoriesMap(map,work,baseMaps,personal=null){
 if(!spaces[map?.id]||!work)return map;
 const record=bedouinStoriesRecordAsset(work),people=map.people.filter(p=>!moving.has(p.id));
 for(const actor of STORIES_ACTORS){
  const p=work.actors[actor];if(p.map!==map.id)continue;
  const person=Object.values(baseMaps).flatMap(m=>m.people).find(n=>n.id===stations[actor].person);
  if(!person)throw new Error('Missing native Stories cast row.');
  people.push({...person,...p,xPx:p.x*16,yPx:p.y*16-8,frame:Math.floor(person.frame/16)*16+{down:0,left:4,right:8,up:12}[p.dir],depth:(p.y+1)*16});
 }
 const replacements={'stories-shared-account-card':record,'stories-record-home-card':record,'stories-remembered-account-card':record,'stories-personal-account-card':'camp-stories-personal-'+(personal==='material'?'second':'first'),...(work.variant?{'stories-overlooked-detail-card':'camp-stories-detail-'+work.variant}:{})};
 return {...map,people,sprites:map.sprites.map(s=>replacements[s.objectId]?{...s,asset:replacements[s.objectId]}:s),interactions:map.interactions.map(o=>replacements[o.id]?{...o,asset:replacements[o.id]}:o)};
}
