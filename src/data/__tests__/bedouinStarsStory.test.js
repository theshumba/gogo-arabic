import {describe,it,expect} from 'vitest';
import {freshBedouinStars,validateBedouinStars,applyBedouinStarsEvent,bedouinStarsConversation,bedouinStarsTurn,bedouinStarsReadings,BEDOUIN_STARS_LINES} from '../oasis/bedouinStars.js';
import {canonicalBedouinStarsCommand} from '../oasis/bedouinStarsCommands.js';
import {BEDOUIN_STARS_DISTRICT} from '../oasis/bedouinStarsCurriculum.js';
import {projectBedouinStarsSpace} from '../oasis/bedouinStarsProjection.js';
import {validateBedouinStarsWork,starsCurrentStop} from '../oasis/bedouinStarsWork.js';
import {canonicalBedouinStarsWorkCommand} from '../oasis/bedouinStarsWorkCommands.js';
import {BedouinStarsGuide} from '../../game/systems/BedouinStarsGuide.js';
describe('Original Stars source story',()=>{
 for(const profile of ['reader','letters','beginner'])for(const route of ['outward','return'])it(profile+' '+route+' connects complete heard exchanges to the physical guide work without inventing speech',()=>{
  const story=freshBedouinStars(),state={opening:{profile,map:'watchground',position:{x:32,y:29,dir:'up'},facts:{campStoriesPassed:true}},oasisJourney:{campaign:{pages:['farmland']},campStories:{reported:true,work:{reported:true}},campStars:story},time:{isPaused:false,totalGameMinutes:400},settings:{reducedMotion:false}};
  const command=(e,p)=>{const c=canonicalBedouinStarsWorkCommand(state,e,false,p);const changed=c&&applyBedouinStarsEvent(story,c);expect(validateBedouinStars(story)).toEqual(story);return changed;};
  let controller=new BedouinStarsGuide(()=>state,()=>null,command),serial=0,correct=0,writes=0,wrong=0;
  const move=(map,x,y)=>{state.opening.map=map;state.opening.position={x,y,dir:'up'};};
  const wait=phase=>{for(let i=0;i<5000&&story.work.phase!==phase;i++)controller.tick(50);expect(story.work.phase).toBe(phase);expect(validateBedouinStarsWork(story.work)).toEqual(story.work);};
  const talk=()=>{
   const c=bedouinStarsConversation(story);expect(c).toBeTruthy();
   for(let n=0;n<c.turns.length;n++){
    const t=bedouinStarsTurn(story),e={map:c.map,person:c.person,id:c.id,turn:story.turn,revision:story.revision};
    expect(applyBedouinStarsEvent(story,{...e,type:'answer',selected:t.answer,mode:'selected',token:'unheard',at:1})).toBe(false);
    expect(applyBedouinStarsEvent(story,{...e,type:'hear'})).toBe(true);
    const written=profile!=='beginner'&&t.familiarWrite&&t.choices.every(id=>story.practised.includes(id));
    if(!written)for(const id of t.choices)expect(applyBedouinStarsEvent(story,{...e,type:'model',line:id})).toBe(true);
    if(t.repeat)expect(applyBedouinStarsEvent(story,{...e,type:'replay',line:t.repeat})).toBe(true);
    if(n===0&&['comparison','correction'].includes(c.id)){
     for(const id of t.choices)applyBedouinStarsEvent(story,{...e,type:'model',line:id});
     expect(applyBedouinStarsEvent(story,{...e,type:'answer',selected:t.choices.find(id=>id!==t.answer),mode:'selected',token:'wrong-'+serial++,at:1})).toBe(true);expect(story.turn).toBe(0);wrong++;
    }
    expect(applyBedouinStarsEvent(story,{...e,type:'answer',selected:t.answer,mode:written?'written':'selected',token:'correct-'+serial++,at:2})).toBe(true);expect(validateBedouinStars(story)).toEqual(story);correct++;if(written)writes++;
   }
  };
  expect(applyBedouinStarsEvent(story,{type:'start',route})).toBe(true);talk();expect(command({type:'start-guide'},{})).toBe(true);move('charttent',13,12);wait('await-plan');move('watchground',34,26);expect(applyBedouinStarsEvent(story,{type:'meet',person:'mahdiguide'})).toBe(true);talk();
  for(let n=0;n<3;n++){
   move('guidetent',13,12);wait('await-observation');const p=story.work.guide;move(p.map,p.x-1,p.y);expect(applyBedouinStarsEvent(story,{type:'meet',person:'mahdiguide'})).toBe(true);const stop=starsCurrentStop(story.work);expect(bedouinStarsConversation(story).id).toBe('stop-'+stop);talk();
   const restored=JSON.parse(JSON.stringify(story));expect(validateBedouinStarsWork(restored.work)).toEqual(story.work);Object.assign(story,restored);controller=new BedouinStarsGuide(()=>state,()=>null,command);
  }
  for(const[map,person,x,y]of [['observationshelter','lamisobserver',13,11],['charttent','sihamchartkeeper',13,11],['travellerstop','nawfaltraveller',28,23]]){move(map,x,y);expect(applyBedouinStarsEvent(story,{type:'meet',person})).toBe(true);talk();}
  move('guidetent',13,12);wait('await-report');expect(story.reported).toBe(false);move('watchground',32,29);expect(applyBedouinStarsEvent(story,{type:'meet',person:'nafisasurveyor'})).toBe(true);talk();
  expect(story.phase).toBe('reported');expect(story.work.reported).toBe(true);expect(correct).toBe(31);expect(wrong).toBe(2);expect(writes).toBe(profile==='beginner'?0:5);expect(story.repetitions).toBe(3);expect(story.attempts).toHaveLength(33);expect(story.attempts.every(a=>['written','selected'].includes(a.mode)&&a.task==='ridge-landmark-route-description-and-relay')).toBe(true);
  const before=structuredClone(story);expect(applyBedouinStarsEvent(story,{type:'meet',person:'nafisasurveyor'})).toBe(false);expect(command({type:'report-route'},{})).toBe(null);expect(story).toEqual(before);
  // Teaching/model callbacks and player approaches remain explicit source fixtures.
  const mode=profile==='beginner'?'listen':'read';state.opening.words=Object.fromEntries(BEDOUIN_STARS_DISTRICT.words.map(id=>[id,{taughtAt:1,primary:mode,modalities:{[mode]:{taughtAt:1}}}]));
  const readingCommand=e=>{const c=canonicalBedouinStarsCommand(state,e);return c&&applyBedouinStarsEvent(story,c);};
  for(const r of bedouinStarsReadings(story)){
   const map=projectBedouinStarsSpace(r.map,story.work),object=map.objects.find(o=>o.id===r.object),support=object.on?map.objects.find(o=>o.id===object.on):object;
   move(r.map,support.x,support.y+(support.h||1));expect(readingCommand({type:'reading',id:r.id,selected:r.answer})).toBe(false);
   const saved=structuredClone(state.opening.words[r.words[0]]);state.opening.words[r.words[0]].modalities={};expect(readingCommand({type:'reading-model',id:r.id,line:r.models[0]})).toBe(null);state.opening.words[r.words[0]]=saved;
   move(r.map,3,3);expect(readingCommand({type:'reading-model',id:r.id,line:r.models[0],map:r.map,x:support.x,y:support.y})).toBe(null);move(r.map,support.x,support.y+(support.h||1));
   for(const line of r.models)expect(readingCommand({type:'reading-model',id:r.id,line})).toBe(true);
   expect(readingCommand({type:'reading',id:r.id,selected:r.models.find(id=>id!==r.answer)})).toBe(false);expect(readingCommand({type:'reading',id:r.id,selected:r.answer})).toBe(true);
   expect(validateBedouinStars(JSON.parse(JSON.stringify(story)))).toEqual(story);
   const corrupt=structuredClone(story);corrupt.readingModels[r.id].pop();expect(()=>validateBedouinStars(corrupt)).toThrow(/invalid/);
  }
  expect(story.readings).toEqual(['landmark','direction','horizon','route']);
  const retained=structuredClone(story.attempts);move('observationshelter',13,11);
  for(const id of ['horizon','peak']){expect(readingCommand({type:'personal',id})).toBe(true);expect(projectBedouinStarsSpace('charttent',story.work,story.personal).objects.find(o=>o.id==='stars-chart-personal-card').asset).toBe('camp-stars-personal-'+id);}
  expect(story.attempts).toEqual(retained);expect(validateBedouinStars(story)).toEqual(story);
 });
 it('refuses stale and duplicate reply records and excludes learning records in a demo exchange',()=>{
  const s=freshBedouinStars();applyBedouinStarsEvent(s,{type:'start',route:'outward'});const c=bedouinStarsConversation(s),e={id:c.id,map:c.map,person:c.person,turn:0,revision:1};
  expect(applyBedouinStarsEvent(s,{...e,type:'hear',revision:0})).toBe(false);applyBedouinStarsEvent(s,{...e,type:'hear'},{demo:true});for(const id of c.turns[0].choices)applyBedouinStarsEvent(s,{...e,type:'model',line:id},{demo:true});applyBedouinStarsEvent(s,{...e,type:'answer',selected:c.turns[0].answer,mode:'selected',token:'demo',at:1},{demo:true});expect(s.attempts).toEqual([]);expect(s.practised).toEqual([]);expect(applyBedouinStarsEvent(s,{...e,type:'answer',selected:c.turns[0].answer,mode:'selected',token:'demo',at:1},{demo:true})).toBe(false);
 });
 it('retains 45 original Arabic models with vowel marks and explicit pending review',()=>{expect(Object.keys(BEDOUIN_STARS_LINES)).toHaveLength(45);for(const l of Object.values(BEDOUIN_STARS_LINES)){expect(l.ar).toMatch(/[\u064B-\u0652]/);expect(l.review).toBe('pending-native-review');expect(l.en.length).toBeGreaterThan(4);}});
});
