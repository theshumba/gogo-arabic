import {runPalaceChancerySource} from './palaceChancerySourceExercise.mjs';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {freshPalaceGallery,palaceGalleryConversation,palaceGalleryReadings,palaceGalleryNextPerson,palaceGalleryReturnSpecs,validatePalaceGallery,palaceGalleryLine} from '../src/data/oasis/palaceGallery.js';
import {PALACE_GALLERY_SPACES,PALACE_GALLERY_CAST} from '../src/data/oasis/palaceGalleryPlaces.js';
import {PALACE_GALLERY_STUDY_UNION,PALACE_GALLERY_DISTRICT} from '../src/data/oasis/palaceGalleryCurriculum.js';
import {PALACE_GALLERY_REQUIRED_PAGES} from '../src/data/oasis/palaceGalleryCommands.js';
import {palaceGalleryComparisons,palaceGalleryRevision,palaceGalleryComparisonModels} from '../src/data/oasis/palaceGalleryWork.js';
import {palaceGalleryCommandResult,withPalaceGalleryLeaf} from '../src/data/oasis/palaceGallerySave.js';
import {nativeSpaceBlocked} from '../src/data/oasis/nativePlaceTools.js';
const copy=x=>JSON.parse(JSON.stringify(x));
// Explicit invented source prerequisites, including a source-generated Chancery report/pass. Never an actual normal/browser predecessor.
export function palaceGallerySourceFixture(profile='beginner'){
 const modality=profile==='beginner'?'listen':'read',predecessor=runPalaceChancerySource({profile}).state;
 return {sourceFixtureOnly:true,opening:{...predecessor.opening,map:'palaceGalleryCourt',position:{x:35,y:28,dir:'right'},facts:{...predecessor.opening.facts,palaceChanceryPassed:true},words:{...predecessor.opening.words,...Object.fromEntries(PALACE_GALLERY_STUDY_UNION.map(id=>[id,{taughtAt:1000,primary:modality,modalities:{[modality]:{taughtAt:1000}}}]))}},oasisJourney:{...predecessor.oasisJourney,palaceGallery:freshPalaceGallery()}};
}
export function palaceGalleryApproach(state,{map,person,object}){
 let spec=map&&PALACE_GALLERY_SPACES[map];if(!spec){for(const[id,s]of Object.entries(PALACE_GALLERY_SPACES)){if(s.people.some(p=>p.id===person)){map=id;spec=s;break;}}}
 const obj=spec.people.find(p=>p.id===person)||spec.objects.find(o=>o.id===object),target=obj?.on?spec.objects.find(o=>o.id===obj.on):obj;assert(target,'Known actual source support or person.');
 const candidates=[[target.x-1,target.y,'right'],[target.x,target.y+1,'up'],[target.x,target.y-1,'down'],[target.x+(target.w||1),target.y,'left']];
 const pose=candidates.find(([x,y])=>!nativeSpaceBlocked(spec,x,y)&&!spec.people.some(p=>p.x===x&&p.y===y));assert(pose,'An unoccupied adjacent source pose exists.');state.opening.map=map;state.opening.position={x:pose[0],y:pose[1],dir:pose[2]};return state.opening.position;
}
export function runPalaceGallerySource({profile='beginner',variant='book-to-line'}={}){
 const state=palaceGallerySourceFixture(profile),prior=copy({opening:state.opening,earlierLeaf:state.oasisJourney.earlierLeaf,chancery:state.oasisJourney.palaceChancery,pages:state.oasisJourney.campaign.pages});let events=0,restores=0,wrongRecoveries=0,writes=0;
 const run=e=>{const next=palaceGalleryCommandResult(state,e);assert(next,JSON.stringify({phase:state.oasisJourney.palaceGallery.phase,event:e}));state.oasisJourney.palaceGallery=next;events++;const restored=withPalaceGalleryLeaf(copy(state.oasisJourney));assert.deepEqual(restored,state.oasisJourney);state.oasisJourney=restored;restores++;};
 run({type:'start',variant});
 while(state.oasisJourney.palaceGallery.phase!=='reported'){
  const s=state.oasisJourney.palaceGallery,c=palaceGalleryConversation(s);
  if(c){palaceGalleryApproach(state,{map:c.map,person:c.person});const t=c.turns[s.turn],ctx={id:c.id,turn:s.turn,revision:s.revision};run({type:'hear',...ctx});for(const line of t.choices)run({type:'model',...ctx,line});
   if(s.turn===0){run({type:'answer',...ctx,selected:t.choices.find(x=>x!==t.answer),mode:'selected',token:'wrong-'+events,at:5000+events});wrongRecoveries++;}
   if(t.repeat)run({type:'replay',...ctx,line:t.repeat});
   if(profile!=='beginner'&&t.familiarWrite){run({type:'answer',...ctx,mode:'written',text:palaceGalleryLine(t.answer).ar,token:'write-'+events,at:5000+events});writes++;}
   else run({type:'answer',...ctx,selected:t.answer,mode:'selected',token:'right-'+events,at:5000+events});continue;
  }
  const person=palaceGalleryNextPerson(s);if(person){palaceGalleryApproach(state,{person});run({type:'meet',person});continue;}
  if(['compare-originals','compare-amendment'].includes(s.phase)){const spec=s.phase==='compare-originals'?palaceGalleryComparisons(s.work)[s.work.comparisons.length]:palaceGalleryRevision(s.work),type=s.phase==='compare-originals'?'compare':'compare-amendment';palaceGalleryApproach(state,{map:spec.map,object:spec.object});
   assert.equal(palaceGalleryCommandResult(state,{type,id:spec.id,...spec,mode:'selected'}),null,'No comparison before all models end.');
   for(const line of palaceGalleryComparisonModels(spec))run({type:'compare-model',id:spec.id,line});
   assert.equal(palaceGalleryCommandResult(state,{type,id:spec.id,...spec,ending:palaceGalleryComparisonModels(spec).slice(2).find(x=>x!==spec.ending),mode:'selected'}),null,'Wrong ending cannot fit correct passage.');
   assert.equal(palaceGalleryCommandResult(state,{type,id:spec.id,...spec,meaning:spec.meaning==='book-read'?'line-read':'book-read',mode:'selected'}),null,'Meaning is separately checked.');
   if(profile==='beginner')run({type,id:spec.id,...spec,mode:'selected'});else{run({type,id:spec.id,ending:spec.ending,meaning:spec.meaning,mode:'written',text:palaceGalleryLine(spec.passage).ar});writes++;}continue;
  }
  throw Error('No authored source continuation.');
 }
 for(const r of palaceGalleryReadings(state.oasisJourney.palaceGallery)){palaceGalleryApproach(state,{map:r.map,object:r.object});for(const line of r.models)run({type:'reading-model',id:r.id,line});assert.equal(palaceGalleryCommandResult(state,{type:'reading',id:r.id,selected:r.models.find(x=>x!==r.answer)}),null);run({type:'reading',id:r.id,selected:r.answer});}
 for(const ret of palaceGalleryReturnSpecs(state.oasisJourney.palaceGallery)){palaceGalleryApproach(state,{map:ret.map,person:ret.id});assert.equal(palaceGalleryCommandResult(state,{type:'return',id:ret.id,selected:ret.answer}),null,'No generic visit grants a meaningful return.');for(const line of ret.models)run({type:'return-model',id:ret.id,line});assert.equal(palaceGalleryCommandResult(state,{type:'return',id:ret.id,selected:ret.models.find(x=>x!==ret.answer)}),null);run({type:'return',id:ret.id,selected:ret.answer});}
 palaceGalleryApproach(state,{map:'palaceGalleryProof',person:'palaceGallerySuhail'});run({type:'personal',id:'compare'});palaceGalleryApproach(state,{map:'palaceGalleryProof',object:'palaceGallery-proof-bench'});run({type:'rest'});
 assert.deepEqual(state.opening.words,prior.opening.words);assert.deepEqual(state.opening.facts,prior.opening.facts);assert.deepEqual(state.opening.letters,prior.opening.letters);assert.deepEqual(state.oasisJourney.earlierLeaf,prior.earlierLeaf);assert.deepEqual(state.oasisJourney.palaceChancery,prior.chancery);assert.deepEqual(state.oasisJourney.campaign.pages,prior.pages);
 assert.equal(PALACE_GALLERY_DISTRICT.words.length,20);validatePalaceGallery(state.oasisJourney.palaceGallery);
 return {state,events,restores,wrongRecoveries,writes,sourceFixtureOnly:true,actualNormalBrowserJourneys:0,actualPublicBrowserJourneys:0,seventhPageEarnedHere:false,learningStrengthAwarded:0};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){const results=[];for(const profile of ['beginner','reader','letters'])for(const variant of ['book-to-line','line-to-book']){const r=runPalaceGallerySource({profile,variant});results.push({profile,variant,...Object.fromEntries(Object.entries(r).filter(([k])=>k!=='state'))});}console.log(JSON.stringify(results,null,2));}
