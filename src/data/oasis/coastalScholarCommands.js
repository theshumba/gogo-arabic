import {wordModality} from '../opening/learning.js';
import {nativeSpaceBlocked} from './nativePlaceTools.js';
import {COASTAL_SCHOLAR_SPACES,COASTAL_SCHOLAR_PERSON,COASTAL_SCHOLAR_FOLIO} from './coastalScholarPlaces.js';
import {COASTAL_SCHOLAR_WORLD,COASTAL_SCHOLAR_WORDS} from './coastalScholarCurriculum.js';
import {validateCoastalScholar,coastalScholarPrerequisites,coastalScholarPassed,COASTAL_SCHOLAR_RECAPS} from './coastalScholar.js';
import {coastalScholarReadiness} from './coastalScholarReadiness.js';
// Real actions require a complete fresh scene snapshot, including all worker reservations.
export function coastalScholarNearby(root,target,demo=false,physical={}){
 const o=demo?root.demo?.opening:root.opening,p=o?.position,map=COASTAL_SCHOLAR_SPACES[o?.map],live=physical.player;
 if(!map||!p||!live||live.map!==o.map||live.x!==p.x||live.y!==p.y||live.dir!==p.dir||!Object.hasOwn(physical,'playerTarget')||physical.playerTarget||!Array.isArray(physical.entityTargets)||physical.halted||root.time?.isPaused||!['down','left','right','up'].includes(p.dir)||nativeSpaceBlocked(map,p.x,p.y)||map.people.some(n=>n.x===p.x&&n.y===p.y)||physical.entityTargets.some(n=>n.map===o.map&&(n.x===p.x&&n.y===p.y||n.id===target||n.person===target)))return false;
 let t=[...map.objects,...map.people].find(n=>n.id===target);if(t?.on)t=map.objects.find(n=>n.id===t.on);
 return Boolean(t&&Math.max(t.x-p.x,0,p.x-t.x-(t.w||1)+1)+Math.max(t.y-p.y,0,p.y-t.y-(t.h||1)+1)<=1);
}
export function canonicalCoastalScholarCommand(root,e,{demo=false,physical={}}={}){
 let s;try{s=validateCoastalScholar(root.oasisJourney?.coastalScholar,{demo});}catch{return null;}
 if(!e||e.revision!==s.revision||!coastalScholarPrerequisites(root,demo))return null;
 const context={revision:s.revision},near=id=>coastalScholarNearby(root,id,demo,physical);
 if(e.type==='meet')return !s.met&&near(COASTAL_SCHOLAR_PERSON)?{type:'meet',...context}:null;
 if(!s.met)return null;
 // Meeting the person never substitutes for visiting the physically separate folio.
 if(e.type==='page')return !s.pageVisited&&near(COASTAL_SCHOLAR_FOLIO)&&(demo||coastalScholarPassed(root))?{type:'page',world:COASTAL_SCHOLAR_WORLD,...context}:null;
 if(e.type==='return')return !s.returned&&near(COASTAL_SCHOLAR_PERSON)?{type:'return',...context}:null;
 if(e.type==='skip')return demo&&['trial','page','recaps'].includes(e.id)&&!s.demoSkips.includes(e.id)&&near(e.id==='page'?COASTAL_SCHOLAR_FOLIO:COASTAL_SCHOLAR_PERSON)?{type:'skip',id:e.id,...context}:null;
 const r=COASTAL_SCHOLAR_RECAPS.find(r=>r.id===e.id),o=demo?root.demo?.opening:root.opening;
 if(!r||!near(r.object)||!demo&&!r.words.every(id=>o.words?.[id]?.modalities?.[wordModality(o,id)]?.taughtAt))return null;
 if(e.type==='recap-model')return !s.models.includes(r.id)&&e.line===r.line?{type:e.type,id:r.id,line:r.line,...context}:null;
 return e.type==='recap'&&s.models.includes(r.id)&&!s.readings.includes(r.id)?{type:e.type,id:r.id,...context}:null;
}
export function canonicalCoastalScholarTrial(root,p,{physical={},demo=false}={}){
 if(demo||p?.district!=='coastalMaster'||p.calm!==true||!Number.isFinite(p.at)||typeof p.token!=='string'||!p.token||!Array.isArray(p.words)||p.words.length!==COASTAL_SCHOLAR_WORDS.length||new Set(p.words).size!==p.words.length||p.words.some(id=>!COASTAL_SCHOLAR_WORDS.includes(id))||root.opening?.trial?.status==='active'||!root.oasisJourney?.coastalScholar?.met||!coastalScholarReadiness(root,p.at).ready||!coastalScholarNearby(root,COASTAL_SCHOLAR_PERSON,false,physical))return null;
 return {...p,words:[...p.words]};
}
