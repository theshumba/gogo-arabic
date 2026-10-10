import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {freshPalaceChancery,palaceChanceryConversation,palaceChanceryReadings,palaceChanceryNextPerson,validatePalaceChancery,palaceChanceryLine} from '../src/data/oasis/palaceChancery.js';
import {PALACE_CHANCERY_SPACES,PALACE_CHANCERY_CAST} from '../src/data/oasis/palaceChanceryPlaces.js';
import {PALACE_CHANCERY_STUDY_UNION,PALACE_CHANCERY_DISTRICT} from '../src/data/oasis/palaceChanceryCurriculum.js';
import {PALACE_CHANCERY_REQUIRED_PAGES} from '../src/data/oasis/palaceChanceryCommands.js';
import {palaceChanceryParts,palaceChanceryPartSlot,PALACE_CHANCERY_ATTACHMENTS,PALACE_CHANCERY_RECIPIENTS} from '../src/data/oasis/palaceChanceryWork.js';
import {palaceChanceryCommandResult,withPalaceChanceryLeaf} from '../src/data/oasis/palaceChancerySave.js';
import {nativeSpaceBlocked} from '../src/data/oasis/nativePlaceTools.js';
const copy=x=>JSON.parse(JSON.stringify(x));
// Explicit fabricated source prerequisites. Never exported as a normal/browser predecessor.
export function palaceChancerySourceFixture(profile='beginner'){
 const modality=profile==='beginner'?'listen':'read';
 return {sourceFixtureOnly:true,opening:{profile,map:'palaceChanceryCourt',position:{x:35,y:28,dir:'right'},facts:{palaceArrivalPassed:true,earlierSentinel:true},letters:{old:{strength:.5}},words:Object.fromEntries(PALACE_CHANCERY_STUDY_UNION.map(id=>[id,{taughtAt:1000,primary:modality,modalities:{[modality]:{taughtAt:1000}}}]))},oasisJourney:{campaign:{pages:[...PALACE_CHANCERY_REQUIRED_PAGES]},earlierLeaf:{intact:['unchanged']},palaceChancery:freshPalaceChancery()}};
}
export function palaceChanceryApproach(state,{map,person,object}){
 let spec=map&&PALACE_CHANCERY_SPACES[map];if(!spec){for(const[id,s]of Object.entries(PALACE_CHANCERY_SPACES)){if(s.people.some(p=>p.id===person)){map=id;spec=s;break;}}}
 const obj=spec.people.find(p=>p.id===person)||spec.objects.find(o=>o.id===object),target=obj?.on?spec.objects.find(o=>o.id===obj.on):obj;assert(target,'Known actual source support or person.');
 const candidates=[[target.x-1,target.y,'right'],[target.x,target.y+1,'up'],[target.x,target.y-1,'down'],[target.x+(target.w||1),target.y,'left']];
 const pose=candidates.find(([x,y])=>!nativeSpaceBlocked(spec,x,y)&&!spec.people.some(p=>p.x===x&&p.y===y));assert(pose,'An unoccupied adjacent source pose exists.');state.opening.map=map;state.opening.position={x:pose[0],y:pose[1],dir:pose[2]};return state.opening.position;
}
export function runPalaceChancerySource({profile='beginner',variant='morning-to-evening'}={}){
 const state=palaceChancerySourceFixture(profile),prior=copy({opening:state.opening,earlierLeaf:state.oasisJourney.earlierLeaf,pages:state.oasisJourney.campaign.pages});let events=0,restores=0,wrongRecoveries=0,writes=0;
 const run=e=>{const next=palaceChanceryCommandResult(state,e);assert(next,JSON.stringify({phase:state.oasisJourney.palaceChancery.phase,event:e}));state.oasisJourney.palaceChancery=next;events++;const restored=withPalaceChanceryLeaf(copy(state.oasisJourney));assert.deepEqual(restored,state.oasisJourney);state.oasisJourney=restored;restores++;};
 run({type:'start',variant});
 while(state.oasisJourney.palaceChancery.phase!=='reported'){
  const s=state.oasisJourney.palaceChancery,c=palaceChanceryConversation(s);
  if(c){palaceChanceryApproach(state,{map:c.map,person:c.person});const t=c.turns[s.turn],ctx={id:c.id,turn:s.turn,revision:s.revision};run({type:'hear',...ctx});for(const line of t.choices)run({type:'model',...ctx,line});
   if(s.turn===0){run({type:'answer',...ctx,selected:t.choices.find(x=>x!==t.answer),mode:'selected',token:'wrong-'+events,at:5000+events});wrongRecoveries++;}
   if(t.repeat)run({type:'replay',...ctx,line:t.repeat});
   if(profile!=='beginner'&&t.familiarWrite){run({type:'answer',...ctx,mode:'written',text:palaceChanceryLine(t.answer).ar,token:'write-'+events,at:5000+events});writes++;}
   else run({type:'answer',...ctx,selected:t.answer,mode:'selected',token:'right-'+events,at:5000+events});continue;
  }
  const person=palaceChanceryNextPerson(s);if(person){palaceChanceryApproach(state,{person});run({type:'meet',person});continue;}
  if(s.phase.endsWith('-writing')){const letter=s.phase==='first-writing'?'one':'two',l=s.work[letter];
   if(l.parts.length<3){palaceChanceryApproach(state,{map:'palaceChanceryWriting',object:'palaceChancery-letter-'+letter+'-card'});const slot=palaceChanceryPartSlot(l),line=palaceChanceryParts(s.work,letter)[l.parts.length];if(profile==='beginner')run({type:'compose-part',letter,slot,line,mode:'selected'});else{run({type:'compose-part',letter,slot,mode:'written',text:palaceChanceryLine(line).ar});writes++;}continue;}
   if(l.attachments.length<PALACE_CHANCERY_ATTACHMENTS[letter].length){const attachment=PALACE_CHANCERY_ATTACHMENTS[letter][l.attachments.length];palaceChanceryApproach(state,{map:'palaceChanceryCollation',object:'palaceChancery-'+attachment+'-card'});assert.equal(palaceChanceryCommandResult(state,{type:'attach',letter,attachment:letter==='one'?'garden-plan':'reading-map'}),null);run({type:'attach',letter,attachment});continue;}
   palaceChanceryApproach(state,{map:'palaceChanceryCollation',object:'palaceChancery-collation-card'});assert.equal(palaceChanceryCommandResult(state,{type:'collate',letter,recipient:PALACE_CHANCERY_RECIPIENTS[letter],attachmentCount:3-l.attachments.length}),null);run({type:'collate',letter,recipient:PALACE_CHANCERY_RECIPIENTS[letter],attachmentCount:l.attachments.length});continue;
  }
  if(s.phase.endsWith('-despatch')){const letter=s.phase==='first-despatch'?'one':'two';palaceChanceryApproach(state,{map:'palaceChanceryCourt',object:'palaceChancery-despatch-card'});assert.equal(palaceChanceryCommandResult(state,{type:'despatch',letter,recipient:letter==='one'?'garden':'library'}),null);run({type:'despatch',letter,recipient:PALACE_CHANCERY_RECIPIENTS[letter]});continue;}
  throw Error('No authored source continuation.');
 }
 for(const r of palaceChanceryReadings(state.oasisJourney.palaceChancery)){palaceChanceryApproach(state,{map:r.map,object:r.object});for(const line of r.models)run({type:'reading-model',id:r.id,line});assert.equal(palaceChanceryCommandResult(state,{type:'reading',id:r.id,selected:r.models.find(x=>x!==r.answer)}),null);run({type:'reading',id:r.id,selected:r.answer});}
 for(const [person]of PALACE_CHANCERY_CAST){palaceChanceryApproach(state,{person});run({type:'return',id:person});}
 assert.deepEqual(state.opening.words,prior.opening.words);assert.deepEqual(state.opening.facts,prior.opening.facts);assert.deepEqual(state.opening.letters,prior.opening.letters);assert.deepEqual(state.oasisJourney.earlierLeaf,prior.earlierLeaf);assert.deepEqual(state.oasisJourney.campaign.pages,prior.pages);
 assert.equal(PALACE_CHANCERY_DISTRICT.words.length,20);validatePalaceChancery(state.oasisJourney.palaceChancery);
 return {state,events,restores,wrongRecoveries,writes,sourceFixtureOnly:true,actualNormalBrowserJourneys:0,actualPublicBrowserJourneys:0,seventhPageEarnedHere:false,learningStrengthAwarded:0};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){const results=[];for(const profile of ['beginner','reader','letters'])for(const variant of ['morning-to-evening','evening-to-morning']){const r=runPalaceChancerySource({profile,variant});results.push({profile,variant,...Object.fromEntries(Object.entries(r).filter(([k])=>k!=='state'))});}console.log(JSON.stringify(results,null,2));}
