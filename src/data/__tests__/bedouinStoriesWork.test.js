import {describe,it,expect} from 'vitest';
import {freshBedouinStoriesWork,validateBedouinStoriesWork,applyBedouinStoriesWorkEvent,storiesSame,storiesPortals} from '../oasis/bedouinStoriesWork.js';
import {canonicalBedouinStoriesWorkCommand,bedouinStoriesAvailable} from '../oasis/bedouinStoriesWorkCommands.js';
import {BEDOUIN_STORIES_STATIONS as stations} from '../oasis/bedouinStoriesPlaces.js';
const fixture=()=>({opening:{facts:{campWeaversPassed:true},map:'storycircle',position:{x:32,y:30,dir:'down'}},oasisJourney:{campaign:{pages:['farmland']},campWeavers:{reported:true,work:{reported:true,design:'checks',output:'displayed'}},campStories:{variant:'checks',agreed:true,corrected:false,work:freshBedouinStoriesWork()}},time:{totalGameMinutes:400,isPaused:false}});
const command=(state,event,physical={})=>{const e=canonicalBedouinStoriesWorkCommand(state,event,false,physical);return e&&applyBedouinStoriesWorkEvent(state.oasisJourney.campStories.work,e);};
const arrived=state=>{const w=state.oasisJourney.campStories.work;for(const[id,t]of Object.entries(stations))w.actors[id]={...(t.meeting||t.work)};expect(command(state,{type:'gather-accounts'})).toBe(true);};
describe('Camp Stories guarded finite record work',()=>{
 it('starts only beside the host from the actual displayed cloth and fourth page',()=>{
  const state=fixture();expect(command(state,{type:'start-accounts',variant:'stripes'})).toBe(true);
  expect(state.oasisJourney.campStories.work.variant).toBe('checks');
  for(const mutate of [s=>s.opening.facts.campWeaversPassed=false,s=>s.oasisJourney.campaign.pages=[],s=>s.oasisJourney.campWeavers.reported=false,s=>s.oasisJourney.campWeavers.work.output='carried',s=>s.opening.position.x=10,s=>s.oasisJourney.campStories.agreed=false]){
   const s=fixture();mutate(s);const before=structuredClone(s);expect(command(s,{type:'start-accounts'})).toBe(null);expect(s).toEqual(before);
  }
 });
 it('holds the comparison until both witnesses and the recorder really arrive',()=>{
  const s=fixture();command(s,{type:'start-accounts'});expect(command(s,{type:'gather-accounts'})).toBe(null);
  const w=s.oasisJourney.campStories.work;w.actors.storyteller={...stations.storyteller.meeting};w.actors.witness={...stations.witness.meeting};expect(command(s,{type:'gather-accounts'})).toBe(null);
  w.actors.recorder={...stations.recorder.work};expect(command(s,{type:'gather-accounts'})).toBe(true);expect(w.phase).toBe('await-comparison');expect(validateBedouinStoriesWork(w)).toEqual(w);
 });
 it('accepts adjacent steps and only the authored portal, while reserving people and player targets',()=>{
  const s=fixture();command(s,{type:'start-accounts'});const w=s.oasisJourney.campStories.work;
  expect(command(s,{type:'worker-step',actor:'witness',map:'storyguestshelter',x:14,y:10,dir:'right'})).toBe(true);
  for(const e of [{type:'worker-step',actor:'witness',map:'storyguestshelter',x:18,y:10,dir:'right'},{type:'worker-warp',actor:'witness',map:'storycircle',x:37,y:24,dir:'left'},{type:'worker-step',actor:'unknown',map:'storycircle',x:1,y:1,dir:'up'}])expect(command(s,e)).toBe(null);
  w.actors.witness={map:'storyguestshelter',x:13,y:20,dir:'down'};
  expect(command(s,{type:'worker-warp',actor:'witness',map:'storycircle',x:10,y:38,dir:'down'},{playerTarget:{map:'storycircle',x:10,y:38}})).toBe(null);
  expect(command(s,{type:'worker-warp',actor:'witness',map:'storycircle',x:10,y:38,dir:'down'})).toBe(true);
  expect(storiesPortals('storyguestshelter')).toHaveLength(1);
 });
 it('uses two new clock minutes for the revised record, then a separate physical check and report',()=>{
  const s=fixture();command(s,{type:'start-accounts'});arrived(s);const w=s.oasisJourney.campStories.work;
  expect(command(s,{type:'begin-record'})).toBe(null);s.oasisJourney.campStories.corrected=true;
  expect(command(s,{type:'begin-record'})).toBe(true);expect(command(s,{type:'record-step'})).toBe(null);
  s.time.totalGameMinutes++;expect(command(s,{type:'record-step'})).toBe(true);expect(w.progress).toBe(1);
  expect(validateBedouinStoriesWork(JSON.parse(JSON.stringify(w)))).toEqual(w);
  s.time.totalGameMinutes++;expect(command(s,{type:'record-step'})).toBe(true);expect(w.phase).toBe('await-check');expect(w.inspected).toBe(false);
  expect(command(s,{type:'inspect-record'})).toBe(null);s.opening.position={x:33,y:24,dir:'up'};
  expect(command(s,{type:'inspect-record'})).toBe(true);expect(command(s,{type:'report-record'})).toBe(null);
  w.actors.recorder={...stations.recorder.report};s.opening.position={x:32,y:30,dir:'down'};
  expect(command(s,{type:'report-record'})).toBe(true);expect(w.phase).toBe('reported');expect(storiesSame(w.actors.recorder,stations.recorder.report)).toBe(true);
  const before=structuredClone(w);for(const type of ['inspect-record','report-record','record-step','start-accounts'])expect(command(s,{type})).toBe(null);expect(w).toEqual(before);
 });
 it('holds paused work and rebases a backwards clock without manufacturing a record step',()=>{
  const s=fixture();command(s,{type:'start-accounts'});arrived(s);s.oasisJourney.campStories.corrected=true;command(s,{type:'begin-record'});
  s.time.totalGameMinutes=401;s.time.isPaused=true;expect(command(s,{type:'record-step'})).toBe(null);s.time.isPaused=false;
  expect(command(s,{type:'record-step'},{halted:true})).toBe(null);s.time.totalGameMinutes=399;expect(command(s,{type:'record-step'})).toBe(true);expect(s.oasisJourney.campStories.work.progress).toBe(0);
  s.time.totalGameMinutes=400;expect(command(s,{type:'record-step'})).toBe(true);expect(s.oasisJourney.campStories.work.progress).toBe(1);
 });
 it('rejects impossible imported records and defaults only a missing leaf',()=>{
  expect(validateBedouinStoriesWork(undefined)).toEqual(freshBedouinStoriesWork());
  for(const mutate of [w=>w.progress=2,w=>w.inspected=true,w=>w.reported=true,w=>w.actors.witness={...w.actors.storyteller},w=>w.actors.recorder.x=-1,w=>w.variant='unknown',w=>w.extra='raw reply']){const w=freshBedouinStoriesWork();mutate(w);expect(()=>validateBedouinStoriesWork(w)).toThrow();}
  expect(bedouinStoriesAvailable(fixture())).toBe(true);
 });
});
