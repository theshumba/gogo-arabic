import {describe,it,expect} from 'vitest';
import {freshBedouinStories,validateBedouinStories,applyBedouinStoriesEvent,bedouinStoriesConversation,bedouinStoriesTurn,bedouinStoriesLine} from '../oasis/bedouinStories.js';
import {BEDOUIN_STORIES_STATIONS as stations} from '../oasis/bedouinStoriesPlaces.js';
const answer=(s,{wrong=false,write=false}={})=>{
 const c=bedouinStoriesConversation(s),t=bedouinStoriesTurn(s),ctx={map:c.map,person:c.person,id:c.id,turn:s.turn,revision:s.revision};
 applyBedouinStoriesEvent(s,{type:'hear',...ctx});for(const line of t.choices)applyBedouinStoriesEvent(s,{type:'model',line,...ctx});
 if(t.repeat)applyBedouinStoriesEvent(s,{type:'replay',line:t.repeat,...ctx});
 return applyBedouinStoriesEvent(s,{type:'answer',...ctx,selected:wrong?t.choices.find(id=>id!==t.answer):t.answer,mode:write?'written':'selected',token:'story-source:'+s.attempts.length,at:1+s.attempts.length});
};
const finish=s=>{while(bedouinStoriesTurn(s))expect(answer(s)).toBe(true);};
describe('original Stories accounts and gentle correction',()=>{
 for(const variant of ['stripes','checks'])it(variant+' preserves attempts while the witnesses describe complementary true details and correct the shared account',()=>{
  const s=freshBedouinStories();expect(applyBedouinStoriesEvent(s,{type:'start',variant})).toBe(true);finish(s);
  for(const person of ['yusrastoryteller','arwawitness','burhanrecorder']){expect(applyBedouinStoriesEvent(s,{type:'meet',person})).toBe(true);finish(s);expect(validateBedouinStories(s)).toEqual(s);}
  expect(s.agreed).toBe(true);expect(applyBedouinStoriesEvent(s,{type:'start-accounts',variant})).toBe(true);
  for(const[id,t]of Object.entries(stations))s.work.actors[id]={...(t.meeting||t.work)};
  expect(applyBedouinStoriesEvent(s,{type:'gather-accounts'})).toBe(true);expect(applyBedouinStoriesEvent(s,{type:'meet',person:'burhanrecorder'})).toBe(true);
  const before=s.attempts.length;expect(answer(s,{wrong:true})).toBe(true);expect(s.turn).toBe(0);expect(s.attempts.at(-1).correct).toBe(false);finish(s);expect(s.corrected).toBe(true);expect(s.attempts.length).toBeGreaterThan(before);
  expect(applyBedouinStoriesEvent(s,{type:'begin-record',minute:400})).toBe(true);
  for(const[step,minute]of [[1,401],[2,402]])expect(applyBedouinStoriesEvent(s,{type:'record-step',step,minute})).toBe(true);
  expect(applyBedouinStoriesEvent(s,{type:'inspect-record'})).toBe(true);s.work.actors.recorder={...stations.recorder.report};
  expect(applyBedouinStoriesEvent(s,{type:'meet',person:'husamcirclehost'})).toBe(true);finish(s);expect(s.reported).toBe(true);expect(s.work.reported).toBe(true);expect(validateBedouinStories(s)).toEqual(s);
  const attempts=structuredClone(s.attempts);expect(applyBedouinStoriesEvent(s,{type:'personal',id:'colour'})).toBe(true);expect(applyBedouinStoriesEvent(s,{type:'personal',id:'material'})).toBe(true);expect(s.attempts).toEqual(attempts);
  const final=structuredClone(s);expect(applyBedouinStoriesEvent(s,{type:'report-record'})).toBe(false);expect(s).toEqual(final);
 });
 it('requires the actual question, model acknowledgements and requested replay before advancing',()=>{
  const s=freshBedouinStories();applyBedouinStoriesEvent(s,{type:'start',variant:'checks'});const c=bedouinStoriesConversation(s),t=bedouinStoriesTurn(s),ctx={map:c.map,person:c.person,id:c.id,turn:0,revision:1};
  const attempt={type:'answer',selected:t.answer,mode:'selected',token:'missing-models',at:1,...ctx};expect(applyBedouinStoriesEvent(s,attempt)).toBe(false);
  applyBedouinStoriesEvent(s,{type:'hear',...ctx});expect(applyBedouinStoriesEvent(s,attempt)).toBe(false);
  for(const line of t.choices)applyBedouinStoriesEvent(s,{type:'model',line,...ctx});expect(applyBedouinStoriesEvent(s,{...attempt,revision:0})).toBe(false);expect(applyBedouinStoriesEvent(s,attempt)).toBe(true);
  expect(bedouinStoriesLine(t.answer).review).toBe('pending-native-review');expect(validateBedouinStories(s)).toEqual(s);
 });
 it('rejects invented report/correction/position data and defaults only an absent leaf',()=>{
  expect(validateBedouinStories(undefined)).toEqual(freshBedouinStories());
  for(const mutate of [s=>s.reported=true,s=>s.corrected=true,s=>s.work.progress=2,s=>s.raw='written reply',s=>s.phase='report-talk',s=>s.variant='unknown']){const s=freshBedouinStories();mutate(s);expect(()=>validateBedouinStories(s)).toThrow();}
 });
 it('holds the requested repetition and allows a previously practised frame before current writing help',()=>{
  const s=freshBedouinStories();applyBedouinStoriesEvent(s,{type:'start',variant:'stripes'});finish(s);applyBedouinStoriesEvent(s,{type:'meet',person:'yusrastoryteller'});answer(s);
  let c=bedouinStoriesConversation(s),t=bedouinStoriesTurn(s),ctx={map:c.map,person:c.person,id:c.id,turn:s.turn,revision:s.revision};
  applyBedouinStoriesEvent(s,{type:'hear',...ctx});for(const line of t.choices)applyBedouinStoriesEvent(s,{type:'model',line,...ctx});
  expect(applyBedouinStoriesEvent(s,{type:'answer',...ctx,selected:t.answer,mode:'selected',token:'no-replay',at:10})).toBe(false);expect(s.turn).toBe(1);
  applyBedouinStoriesEvent(s,{type:'replay',line:t.repeat,...ctx});expect(applyBedouinStoriesEvent(s,{type:'answer',...ctx,selected:t.answer,mode:'selected',token:'replayed',at:11})).toBe(true);answer(s);
  c=bedouinStoriesConversation(s);t=bedouinStoriesTurn(s);ctx={map:c.map,person:c.person,id:c.id,turn:s.turn,revision:s.revision};applyBedouinStoriesEvent(s,{type:'hear',...ctx});
  expect(s.models).toEqual([]);expect(applyBedouinStoriesEvent(s,{type:'answer',...ctx,selected:t.answer,mode:'written',token:'familiar-write',at:12})).toBe(true);expect(s.attempts.at(-1).supported).toBe(false);expect(validateBedouinStories(s)).toEqual(s);
 });
});
