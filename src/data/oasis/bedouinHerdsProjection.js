import {BEDOUIN_HERDS_SPACES as spaces,BEDOUIN_HERDS_STATIONS as stations,BEDOUIN_HERDS_FEED_GRIPS as grips,herdCamel} from './bedouinHerdsPlaces.js';
import {bedouinHerdsAnimals} from './bedouinHerdsWork.js';
const person=stations.herder.person;
const directions={down:0,left:1,right:2,up:3};
const template=spaces.grazingroute.people.find(p=>p.id===person);
export const bedouinHerdsCarrying=s=>s.collected&&s.waterProgress===0;
export const bedouinHerdsCarry=(s,dir,frame=0)=>bedouinHerdsCarrying(s)?{carryAsset:'camp-herds-held-feed',carryGrip:{...grips[dir][frame]}}:{};
const artFor=s=>({
 'herds-feed-rack':'camp-herds-feed-rack-'+(s.collected?'used':'full'),
 ['herds-water-'+s.variant+'-trough']:'camp-herds-trough-'+(s.waterProgress?'used':'full'),
 'herds-request-record':'camp-herds-group-record-'+(s.reported?'done':'open'),
 'herds-feed-record':'camp-herds-group-record-'+(s.collected?'done':'open'),
 'herds-water-report':'camp-herds-group-record-'+(s.reported?'done':'open'),
});
const objects=s=>bedouinHerdsAnimals(s).map(a=>({...herdCamel(a.id,a.x,a.y,a.dir,s.phase==='escort'&&a.group===s.variant&&s.progress<77?'walk':'idle'),group:a.group,map:a.map,look:'This Kenmi camel stands at its actual saved group position.'}));
const people=(id,s,source)=>[...source.filter(p=>p.id!==person),...(s.herder.map===id?[{...template,...s.herder,...bedouinHerdsCarry(s,s.herder.dir)}]:[])];
export function projectBedouinHerdsSpace(id,s){
 if(!Object.hasOwn(spaces,id))return null;
 const space=structuredClone(spaces[id]),art=artFor(s);
 space.objects=space.objects.filter(o=>!o.herdMember).map(o=>art[o.id]?{...o,asset:art[o.id]}:o);
 space.objects.push(...objects(s).filter(o=>o.map===id));space.people=people(id,s,space.people);return space;
}
export function projectBedouinHerdsMap(source,s,compiledMaps){
 if(!Object.hasOwn(spaces,source.id))return source;
 const map=structuredClone(source),all=objects(s),ids=new Set(all.map(o=>o.id)),art=artFor(s);
 map.sprites=map.sprites.filter(p=>!ids.has(p.objectId)).map(p=>art[p.objectId]?{...p,asset:art[p.objectId]}:p);
 map.collision=map.collision.filter(p=>!ids.has(p.id));map.interactions=map.interactions.filter(p=>!ids.has(p.id)).map(p=>art[p.id]?{...p,asset:art[p.id]}:p);
 for(const o of all.filter(o=>o.map===map.id)){
  const original=compiledMaps.grazingroute.sprites.find(p=>p.objectId===o.id);
  if(!original)throw new Error('Compile the existing native camel templates before projecting a herd.');
  map.sprites.push({...original,asset:o.asset,x:o.x*16,y:(o.y+1)*16-32,depth:(o.y+1)*16,frames:o.frames,animated:false,herdMember:true,group:o.group});
  map.collision.push({id:o.id,x:o.x,y:o.y,width:3,height:1});map.interactions.push({...o,bounds:{x:o.x,y:o.y,width:3,height:1}});
 }
 map.people=people(map.id,s,map.people).map(p=>{
  if(p.id!==person)return p;
  const original=compiledMaps.grazingroute.people.find(n=>n.id===person);
  if(!original)throw new Error('Compile the herd guide before projecting her saved work.');
  return {...original,...p,xPx:p.x*16,yPx:p.y*16-8,depth:(p.y+1)*16,frame:Math.floor(original.frame/16)*16+directions[p.dir]*4};
 });
 return map;
}
