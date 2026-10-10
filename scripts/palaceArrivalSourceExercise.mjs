import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {freshPalaceArrival,palaceArrivalConversation,palaceArrivalReadings,palaceArrivalNextPerson,validatePalaceArrival,palaceArrivalLine} from '../src/data/oasis/palaceArrival.js';
import {PALACE_ARRIVAL_SPACES,PALACE_ARRIVAL_CAST} from '../src/data/oasis/palaceArrivalPlaces.js';
import {PALACE_ARRIVAL_STUDY_UNION,PALACE_ARRIVAL_DISTRICT} from '../src/data/oasis/palaceArrivalCurriculum.js';
import {PALACE_ARRIVAL_REQUIRED_PAGES} from '../src/data/oasis/palaceArrivalCommands.js';
import {palaceArrivalFirstOffice,palaceArrivalSecondOffice,palaceArrivalTopic} from '../src/data/oasis/palaceArrivalWork.js';
import {palaceArrivalCommandResult,withPalaceArrivalLeaf} from '../src/data/oasis/palaceArrivalSave.js';
import {nativeSpaceBlocked} from '../src/data/oasis/nativePlaceTools.js';
const copy=x=>JSON.parse(JSON.stringify(x));
// Explicit fabricated source prerequisites. Never exported as a normal/browser predecessor.
export function palaceArrivalSourceFixture(profile='beginner'){
 const modality=profile==='beginner'?'listen':'read';
 return {sourceFixtureOnly:true,opening:{profile,map:'palaceArrivalGate',position:{x:37,y:32,dir:'right'},facts:{coastalMasterPassed:true,earlierSentinel:true},letters:{old:{strength:.5}},words:Object.fromEntries(PALACE_ARRIVAL_STUDY_UNION.map(id=>[id,{taughtAt:1000,primary:modality,modalities:{[modality]:{taughtAt:1000}}}]))},oasisJourney:{campaign:{pages:[...PALACE_ARRIVAL_REQUIRED_PAGES]},earlierLeaf:{intact:['unchanged']},palaceArrival:freshPalaceArrival()}};
}
export function palaceArrivalApproach(state,{map,person,object}){
 let spec=map&&PALACE_ARRIVAL_SPACES[map];if(!spec){for(const[id,s]of Object.entries(PALACE_ARRIVAL_SPACES)){if(s.people.some(p=>p.id===person)){map=id;spec=s;break;}}}
 const obj=spec.people.find(p=>p.id===person)||spec.objects.find(o=>o.id===object),target=obj?.on?spec.objects.find(o=>o.id===obj.on):obj;assert(target,'Known actual source support or person.');
 const candidates=[[target.x-1,target.y,'right'],[target.x,target.y+1,'up'],[target.x,target.y-1,'down'],[target.x+(target.w||1),target.y,'left']];
 const pose=candidates.find(([x,y])=>!nativeSpaceBlocked(spec,x,y)&&!spec.people.some(p=>p.x===x&&p.y===y));assert(pose,'An unoccupied adjacent source pose exists.');state.opening.map=map;state.opening.position={x:pose[0],y:pose[1],dir:pose[2]};return state.opening.position;
}
export function runPalaceArrivalSource({profile='beginner',variant='library-first'}={}){
 const state=palaceArrivalSourceFixture(profile),prior=copy({opening:state.opening,earlierLeaf:state.oasisJourney.earlierLeaf,pages:state.oasisJourney.campaign.pages});let events=0,restores=0,wrongRecoveries=0,writes=0;
 const run=e=>{const next=palaceArrivalCommandResult(state,e);assert(next,JSON.stringify({phase:state.oasisJourney.palaceArrival.phase,event:e}));state.oasisJourney.palaceArrival=next;events++;const restored=withPalaceArrivalLeaf(copy(state.oasisJourney));assert.deepEqual(restored,state.oasisJourney);state.oasisJourney=restored;restores++;};
 run({type:'start',variant});
 while(state.oasisJourney.palaceArrival.phase!=='reported'){
  const s=state.oasisJourney.palaceArrival,c=palaceArrivalConversation(s);
  if(c){palaceArrivalApproach(state,{map:c.map,person:c.person});const t=c.turns[s.turn],ctx={id:c.id,turn:s.turn,revision:s.revision};run({type:'hear',...ctx});for(const line of t.choices)run({type:'model',...ctx,line});
   if(s.turn===0){run({type:'answer',...ctx,selected:t.choices.find(x=>x!==t.answer),mode:'selected',token:'wrong-'+events,at:5000+events});wrongRecoveries++;}
   if(t.repeat)run({type:'replay',...ctx,line:t.repeat});
   if(profile!=='beginner'&&t.familiarWrite){run({type:'answer',...ctx,mode:'written',text:palaceArrivalLine(t.answer).ar,token:'write-'+events,at:5000+events});writes++;}
   else run({type:'answer',...ctx,selected:t.answer,mode:'selected',token:'right-'+events,at:5000+events});continue;
  }
  const person=palaceArrivalNextPerson(s);if(person){palaceArrivalApproach(state,{person});run({type:'meet',person});continue;}
  if(s.phase==='inspect-files'){palaceArrivalApproach(state,{map:'palaceArrivalRegister',object:'palaceArrival-old-register-card'});const firstTopic=palaceArrivalTopic(palaceArrivalFirstOffice(variant)),secondTopic=palaceArrivalTopic(palaceArrivalSecondOffice(variant));assert.equal(palaceArrivalCommandResult(state,{type:'inspect-files',firstTopic:secondTopic,secondTopic:firstTopic}),null);run({type:'inspect-files',firstTopic,secondTopic});continue;}
  if(['file-first','file-second'].includes(s.phase)){const first=s.phase==='file-first',office=first?palaceArrivalFirstOffice(variant):palaceArrivalSecondOffice(variant);palaceArrivalApproach(state,{map:'palaceArrivalRegister',object:first?'palaceArrival-first-form-card':'palaceArrival-second-form-card'});assert.equal(palaceArrivalCommandResult(state,{type:s.phase,office:office==='library'?'garden':'library',topic:palaceArrivalTopic(office)}),null);run({type:s.phase,office,topic:palaceArrivalTopic(office)});continue;}
  throw Error('No authored source continuation.');
 }
 for(const r of palaceArrivalReadings(state.oasisJourney.palaceArrival)){palaceArrivalApproach(state,{map:r.map,object:r.object});for(const line of r.models)run({type:'reading-model',id:r.id,line});assert.equal(palaceArrivalCommandResult(state,{type:'reading',id:r.id,selected:r.models.find(x=>x!==r.answer)}),null);run({type:'reading',id:r.id,selected:r.answer});}
 for(const [person]of PALACE_ARRIVAL_CAST){palaceArrivalApproach(state,{person});run({type:'return',id:person});}
 assert.deepEqual(state.opening.words,prior.opening.words);assert.deepEqual(state.opening.facts,prior.opening.facts);assert.deepEqual(state.opening.letters,prior.opening.letters);assert.deepEqual(state.oasisJourney.earlierLeaf,prior.earlierLeaf);assert.deepEqual(state.oasisJourney.campaign.pages,prior.pages);
 assert.equal(PALACE_ARRIVAL_DISTRICT.words.length,20);validatePalaceArrival(state.oasisJourney.palaceArrival);
 return {state,events,restores,wrongRecoveries,writes,sourceFixtureOnly:true,actualNormalBrowserJourneys:0,actualPublicBrowserJourneys:0,seventhPageEarnedHere:false,learningStrengthAwarded:0};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){const results=[];for(const profile of ['beginner','reader','letters'])for(const variant of ['library-first','garden-first']){const r=runPalaceArrivalSource({profile,variant});results.push({profile,variant,...Object.fromEntries(Object.entries(r).filter(([k])=>k!=='state'))});}console.log(JSON.stringify(results,null,2));}
