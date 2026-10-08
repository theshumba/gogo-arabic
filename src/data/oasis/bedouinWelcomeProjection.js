import {BEDOUIN_WELCOME_SPACES as spaces,BEDOUIN_WELCOME_STATIONS as stations} from './bedouinWelcomePlaces.js';

import {bedouinWelcomeWorkerAt} from './bedouinWelcomeWork.js';

// A remembered arrival never substitutes for the person's actual reserved square.
export function bedouinWelcomePose(s,role){
 if(role==='maker')return s.phase==='shade-work'&&s.makerAgreed&&!s.shadeSecured&&bedouinWelcomeWorkerAt(s,role)?'camp-welcome-working-qudama':null;
 return role===s.variant&&s.guestSeated&&s.invited.includes(role)&&bedouinWelcomeWorkerAt(s,role,'seat')?'camp-welcome-seated-'+role:null;
}

const directions={down:0,left:1,right:2,up:3};
const residents=new Set(Object.values(stations).map(t=>t.person));
const templates=Object.values(spaces).flatMap(m=>m.people);
const artFor=s=>({
 'camp-meeting-shade':'camp-welcome-shade-'+(s.shadeSecured?'ready':s.shadeProgress?'working':'loose'),
 'camp-meeting-record':'camp-welcome-welcome-record-'+(s.reported?'done':s.guestSeated?'ready':'open'),
 'camp-welcome-record':'camp-welcome-welcome-record-'+(s.reported?'done':'open'),
});
const currentPeople=(id,s,people)=>[
 ...people.filter(p=>!residents.has(p.id)),
 ...Object.entries(stations).filter(([role])=>s.workers[role].map===id).map(([role,t])=>({
  ...templates.find(p=>p.id===t.person),...s.workers[role],role,
  ...(bedouinWelcomePose(s,role)?{poseAsset:bedouinWelcomePose(s,role)}:{}),
 })),
];

// Commands, walking and visual projection all read these same saved positions.
export function projectBedouinWelcomeSpace(id,s){
 if(!Object.hasOwn(spaces,id))return null;
 const space=structuredClone(spaces[id]),art=artFor(s);
 for(const object of space.objects)if(art[object.id])object.asset=art[object.id];
 space.people=currentPeople(id,s,space.people);
 return space;
}

// Accept the production compiler's map and cast templates. Never infer guests from ready art.
export function projectBedouinWelcomeMap(source,s,compiledMaps){
 if(!Object.hasOwn(spaces,source.id))return source;
 const map=structuredClone(source),art=artFor(s);
 for(const sprite of map.sprites)if(art[sprite.objectId])sprite.asset=art[sprite.objectId];
 map.people=currentPeople(map.id,s,map.people).map(p=>{
  if(!residents.has(p.id))return p;
  const template=Object.values(compiledMaps).flatMap(m=>m.people).find(t=>t.id===p.id);
  if(!template)throw new Error('The Camp cast must be compiled before projecting its saved welcome.');
  return {...template,...p,xPx:p.x*16,yPx:p.y*16-8,depth:(p.y+1)*16,frame:Math.floor(template.frame/16)*16+directions[p.dir]*4};
 });
 return map;
}
