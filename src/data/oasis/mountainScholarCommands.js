import {wordModality} from '../opening/learning.js';
import {nativeSpaceBlocked} from './nativePlaceTools.js';
import {MOUNTAIN_SCHOLAR_MAP,MOUNTAIN_SCHOLAR_PERSON,MOUNTAIN_SCHOLAR_FOLIO,MOUNTAIN_SCHOLAR_SPACES} from './mountainScholarPlaces.js';
import {MOUNTAIN_SCHOLAR_WORLD} from './mountainScholarCurriculum.js';
import {freshMountainScholar,validateMountainScholar,MOUNTAIN_SCHOLAR_RECAPS,mountainScholarPrerequisites} from './mountainScholar.js';
import {mountainScholarReadiness} from './mountainScholarReadiness.js';

export function mountainScholarNearby(root,target,demo=false,physical={}){
 const o=demo?root.demo?.opening:root.opening,p=o?.position,space=MOUNTAIN_SCHOLAR_SPACES[o?.map];
 if(!space||!p||!['up','down','left','right'].includes(p.dir)||physical.halted||root.time?.isPaused||nativeSpaceBlocked(space,p.x,p.y)||space.people.some(n=>n.x===p.x&&n.y===p.y)||physical.entityTargets?.some(n=>n.map===o.map&&n.x===p.x&&n.y===p.y))return false;
 let t=[...space.objects,...space.people].find(n=>n.id===target);if(t?.on)t=space.objects.find(n=>n.id===t.on);
 return Boolean(t&&Math.max(t.x-p.x,0,p.x-t.x-(t.w||1)+1)+Math.max(t.y-p.y,0,p.y-t.y-(t.h||1)+1)<=1);
}
export function canonicalMountainScholarCommand(root,event,demo=false,physical={}){
 if(!event||event.world!==MOUNTAIN_SCHOLAR_WORLD||!['meet','page'].includes(event.type)||!mountainScholarPrerequisites(root,demo))return null;
 if(!mountainScholarNearby(root,MOUNTAIN_SCHOLAR_PERSON,demo,physical)&&!mountainScholarNearby(root,MOUNTAIN_SCHOLAR_FOLIO,demo,physical))return null;
 if(event.type==='page'&&!demo&&root.opening?.facts?.mountainMasterPassed!==true)return null;
 return {type:event.type,world:MOUNTAIN_SCHOLAR_WORLD};
}
export function canonicalMountainScholarRecapCommand(root,event,demo=false,physical={}){
 if(!event||!['recap-model','recap','return'].includes(event.type)||!mountainScholarPrerequisites(root,demo))return null;
 let s;try{s=validateMountainScholar(root.oasisJourney?.mountainScholar||freshMountainScholar());}catch{return null;}
 if(!s.met)return null;
 if(event.type==='return')return !s.returned&&mountainScholarNearby(root,MOUNTAIN_SCHOLAR_PERSON,demo,physical)?{type:'return'}:null;
 const r=MOUNTAIN_SCHOLAR_RECAPS.find(r=>r.id===event.id),o=demo?root.demo?.opening:root.opening;
 if(!r||!mountainScholarNearby(root,r.object,demo,physical)||!demo&&!r.words.every(id=>o.words?.[id]?.taughtAt&&o.words[id].modalities?.[wordModality(o,id)]?.taughtAt))return null;
 if(event.type==='recap-model')return event.line===r.line?{type:event.type,id:r.id,line:r.line}:null;
 return s.models.includes(r.id)&&!s.readings.includes(r.id)?{type:event.type,id:r.id}:null;
}
export function canonicalMountainScholarTrialStart(root,payload,demo=false,physical={}){
 if(demo||payload?.district!=='mountainMaster'||!Number.isFinite(payload.at)||!mountainScholarReadiness(root,payload.at).ready||!mountainScholarNearby(root,MOUNTAIN_SCHOLAR_PERSON,false,physical))return null;
 return payload;
}
