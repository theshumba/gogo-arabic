import {describe,it,expect} from 'vitest';
import {freshBedouinStars,validateBedouinStars,applyBedouinStarsEvent,bedouinStarsConversation} from '../oasis/bedouinStars.js';
describe('Stars strict source save validation',()=>{
 it('defaults only an absent leaf and retains a partial heard exchange without raw text',()=>{
  expect(validateBedouinStars(undefined)).toEqual(freshBedouinStars());const s=freshBedouinStars();expect(validateBedouinStars(s)).toEqual(s);
  applyBedouinStarsEvent(s,{type:'start',route:'return'});const c=bedouinStarsConversation(s),ctx={map:c.map,person:c.person,id:c.id,turn:0,revision:1};
  applyBedouinStarsEvent(s,{type:'hear',...ctx});for(const line of c.turns[0].choices)applyBedouinStarsEvent(s,{type:'model',line,...ctx});applyBedouinStarsEvent(s,{type:'answer',...ctx,selected:c.turns[0].choices[1],mode:'selected',token:'actual-wrong-first-route',at:1});
  const before=structuredClone(s);expect(validateBedouinStars(JSON.parse(JSON.stringify(s)))).toEqual(s);expect(s).toEqual(before);expect(s.attempts[0].correct).toBe(false);expect(Object.hasOwn(s,'text')).toBe(false);
  for(const change of [a=>a.mode='spoken',a=>a.variant='outward',a=>a.revision=9,a=>a.correct=true,a=>a.text='raw dictated reply']){const v=structuredClone(s);change(v.attempts[0]);if(Object.hasOwn(v.attempts[0],'text')){expect(validateBedouinStars(v).attempts[0]).not.toHaveProperty('text');}else expect(()=>validateBedouinStars(v)).toThrow(/invalid/);}
 });
 it('rejects extra fields, fake stage flags, future route evidence, impossible revision and spoken attempts',()=>{
  for(const change of [s=>s.extra='text',s=>s.agreed=true,s=>s.route='outward',s=>s.revision=1,s=>s.variant='outward',s=>s.stopReplies=['hill'],s=>s.work.phase='reported',s=>s.personal='peak',s=>s.returns=['guide'],s=>s.readings=['sky'],s=>s.readingModels.sky=['stObservationSky']]){const s=freshBedouinStars();change(s);expect(()=>validateBedouinStars(s)).toThrow(/invalid/);}
  const s=freshBedouinStars();applyBedouinStarsEvent(s,{type:'start',route:'outward'});
  for(const change of [s=>s.revision=2,s=>s.route='return',s=>s.briefed=true,s=>s.work.route='outward']){const v=structuredClone(s);change(v);expect(()=>validateBedouinStars(v)).toThrow(/invalid/);}
 });
 it('requires demo dialogue evidence to remain empty',()=>{
  const s=freshBedouinStars();applyBedouinStarsEvent(s,{type:'start',route:'outward'});const c=bedouinStarsConversation(s),ctx={map:c.map,person:c.person,id:c.id,turn:0,revision:1};applyBedouinStarsEvent(s,{type:'hear',...ctx},{demo:true});for(const line of c.turns[0].choices)applyBedouinStarsEvent(s,{type:'model',line,...ctx},{demo:true});applyBedouinStarsEvent(s,{type:'answer',...ctx,selected:c.turns[0].answer,mode:'selected',token:'demo-source',at:1},{demo:true});expect(validateBedouinStars(s,{demo:true})).toEqual(s);s.practised.push(c.turns[0].answer);expect(()=>validateBedouinStars(s,{demo:true})).toThrow(/invalid/);
 });
});
