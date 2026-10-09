import {describe,it,expect} from 'vitest';
import {canonicalBedouinStoriesCommand as canonical,bedouinStoriesCanWrite} from '../oasis/bedouinStoriesCommands.js';
import {freshBedouinStories,applyBedouinStoriesEvent,bedouinStoriesConversation,bedouinStoriesTurn,bedouinStoriesLine} from '../oasis/bedouinStories.js';
import {BEDOUIN_STORIES_DISTRICT as district,BEDOUIN_STORIES_WORDS as words,BEDOUIN_STORIES_STUDY as study} from '../oasis/bedouinStoriesCurriculum.js';
import {NATIVE_WORDS} from '../oasis/roadCurriculum.js';
import {exerciseStoriesStory} from '../../../scripts/exercise-bedouin-stories-story.mjs';
import {projectBedouinStoriesMap} from '../oasis/bedouinStoriesProjection.js';
import {BEDOUIN_STORIES_SPACES as spaces,BEDOUIN_STORIES_IDS as ids,BEDOUIN_STORIES_ART as assets,BEDOUIN_STORIES_CAST as cast} from '../oasis/bedouinStoriesPlaces.js';
import {buildOpeningPlacements} from '../opening/placements.js';
import lexicalDraft from '../../../docs/complete-game/bedouin-stories-content-draft.json';
const fixture=(profile='reader')=>({opening:{profile,map:'storycircle',position:{x:32,y:30,dir:'down'},facts:{campWeaversPassed:true},words:Object.fromEntries(district.words.map(id=>[id,{taughtAt:1,primary:profile==='beginner'?'listen':'read',modalities:{[profile==='beginner'?'listen':'read']:{taughtAt:1}}}]))},oasisJourney:{campaign:{pages:['farmland']},campWeavers:{reported:true,work:{reported:true,design:'checks',output:'displayed'}},campStories:freshBedouinStories()},time:{totalGameMinutes:400,isPaused:false}});
const send=(s,e)=>{const c=canonical(s,e);return c&&applyBedouinStoriesEvent(s.oasisJourney.campStories,c);};
const ctx=s=>{const c=bedouinStoriesConversation(s.oasisJourney.campStories);return {id:c.id,turn:s.oasisJourney.campStories.turn,revision:s.oasisJourney.campStories.revision};};
describe('Stories source physical and teaching boundaries',()=>{
 it('declares ten new inspected definitions and ten reuses, without registering the source bank',()=>{
  expect(Object.keys(words)).toHaveLength(10);expect(district.words).toHaveLength(20);expect(new Set(district.words).size).toBe(20);expect(district.strong).toBe(.97);
  expect(new Set(Object.values(study).flatMap(s=>s.words))).toEqual(new Set(district.words));
  for(const[id,w]of Object.entries(words)){expect(NATIVE_WORDS[id]).toBeUndefined();expect(w).toMatchObject({ar:lexicalDraft.words[id].ar,tr:lexicalDraft.words[id].tr,en:lexicalDraft.words[id].en});expect(w.review).toBe('pending-native-review');expect(w.source).toContain('bedouin-stories-content-draft.json');}
 });
 it('uses the actual completed Weavers design, refusing a missing pass/page/display or remote host',()=>{
  const state=fixture();expect(send(state,{type:'start',variant:'stripes'})).toBe(true);expect(state.oasisJourney.campStories.variant).toBe('checks');
  for(const damage of [s=>s.opening.position.x=12,s=>s.opening.map='recordtent',s=>s.opening.facts.campWeaversPassed=false,s=>s.oasisJourney.campaign.pages=[],s=>s.oasisJourney.campWeavers.work.output='carried']){const s=fixture();damage(s);const before=structuredClone(s);expect(send(s,{type:'start'})).toBe(null);expect(s).toEqual(before);}
 });
 it('rejects unknown question/turn/revision, wrong person approach and untaught active modalities',()=>{
  const state=fixture();send(state,{type:'start'});const good={type:'hear',...ctx(state)};
  for(const change of [{id:'report'},{turn:2},{revision:0}])expect(send(state,{...good,...change})).toBe(null);
  state.opening.position.x=12;expect(send(state,good)).toBe(null);state.opening.position.x=32;
  state.opening.words.hikaya.modalities.read.taughtAt=0;expect(send(state,good)).toBe(null);state.opening.words.hikaya.modalities.read.taughtAt=1;expect(send(state,good)).toBe(true);
 });
 it('keeps a beginner in selected replies even when words also carry reading evidence',()=>{
  const state=fixture('beginner');for(const w of Object.values(state.opening.words))w.modalities.read={taughtAt:1};send(state,{type:'start'});const s=state.oasisJourney.campStories;
  while(bedouinStoriesTurn(s)){
   const t=bedouinStoriesTurn(s),c=ctx(state);send(state,{type:'hear',...c});for(const line of t.choices)send(state,{type:'model',line,...c});send(state,{type:'answer',mode:'selected',selected:t.answer,token:'beginner:'+s.attempts.length,at:1+s.attempts.length,...c});
  }
  state.opening.map='storytellertent';state.opening.position={x:13,y:11,dir:'up'};expect(send(state,{type:'meet',person:'yusrastoryteller'})).toBe(true);
  for(let i=0;i<3;i++){const t=bedouinStoriesTurn(s),c=ctx(state);send(state,{type:'hear',...c});for(const line of t.choices)send(state,{type:'model',line,...c});if(t.repeat)send(state,{type:'replay',line:t.repeat,...c});send(state,{type:'answer',mode:'selected',selected:t.answer,token:'beginner:'+s.attempts.length,at:1+s.attempts.length,...c});}
  expect(bedouinStoriesCanWrite(state.opening,s)).toBe(false);expect(canonical(state,{type:'answer',mode:'written',text:bedouinStoriesLine(bedouinStoriesTurn(s).answer).ar,token:'forbidden-write',at:20,...ctx(state)})).toBe(null);
 });
 it('holds early gathering/report, direct reporting and premature personal changes',()=>{
  const state=fixture();send(state,{type:'start'});for(const e of [{type:'start-accounts'},{type:'meet',person:'burhanrecorder'},{type:'report-record'},{type:'personal',id:'colour'},{type:'discover'},{type:'skip',id:'report'}])expect(canonical(state,e)).toBe(null);
 });
 for(const profile of ['reader','letters','beginner'])for(const variant of ['stripes','checks'])it(profile+' '+variant+' completes all canonical accounts/work, four examples and remembered returns with fixtures explicit',()=>{
  const r=exerciseStoriesStory(variant,profile),s=r.state.oasisJourney.campStories;
  expect(r.correctReplies).toBe(24);expect(r.wrongReplies).toBe(2);expect(r.repetitions).toBe(3);expect(r.writtenReplies).toBe(profile==='beginner'?0:5);expect(r.restores).toHaveLength(11);
  expect(s.reported).toBe(true);expect(s.work.reported).toBe(true);expect(s.work.progress).toBe(2);expect(s.readings).toHaveLength(4);expect(s.returns).toHaveLength(6);expect(s.personal).toBe('material');expect(r.earlierWeaversAndTeachingUnchanged).toBe(true);
  const before=structuredClone(s);expect(canonical(r.state,{type:'report-record'})).toBe(null);expect(s).toEqual(before);
  const maps=buildOpeningPlacements({spaces,ids,assets,cast}).maps,projected=projectBedouinStoriesMap(maps.recordtent,s.work,maps,s.personal);
  expect(projected.sprites.find(o=>o.objectId==='stories-personal-account-card').asset).toBe('camp-stories-personal-second');
  expect(projected.sprites.find(o=>o.objectId==='stories-personal-account-card').supportId).toBe('stories-personal-account-table');
 });
});
