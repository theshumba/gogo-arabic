import { describe,it,expect,vi } from 'vitest';
import { configureStore } from '@reduxjs/toolkit';
import { freshSpringRoute, validateSpringRoute, SPRING_ROUTE_TALK, SPRING_ROUTE_WORDS, SPRING_OUTLETS } from '../oasis/springRoute.js';
import { freshOasisJourney, validateOasisJourney } from '../oasis/journey.js';
import { freshOpeningLearning } from '../opening/learning.js';
import { getOpeningMap, openingBlocked } from '../opening/placements.js';
import { NativeGridWalker } from '../../game/systems/NativeGridWalker.js';
import opening from '../../store/slices/openingSlice.js';
import journey,{ beginSpringRoute,hearSpringRoute,hearSpringReply,checkSpringRoute,observeSpringOutlet,recordSpringReply,skipDemoSpringRoute } from '../../store/slices/oasisJourneySlice.js';
import { buildBackup,readBackup } from '../../services/saveManager.js';
const learned = () => ({ ...freshOpeningLearning(),map:'springpool',words:Object.fromEntries(SPRING_ROUTE_WORDS.map((id) => [id,{ heardAt:10,taughtAt:11,primary:'listen',modalities:{ listen:{ independent:0 } } }])) });
const store = (map='springpool', j=freshOasisJourney(), o=learned()) => configureStore({ reducer:{ opening, oasisJourney:journey },preloadedState:{ opening:{ ...o,map },oasisJourney:j } });
const attempt = (kind,id,selected,token=`${kind}:${id}:${selected}`) => ({ kind,id,selected,token,at:1000 });
function talk(s) { s.dispatch(beginSpringRoute()); for (const [i,t] of SPRING_ROUTE_TALK.entries()) { s.dispatch(hearSpringRoute(i)); t.choices.forEach((id) => s.dispatch(hearSpringReply(id))); s.dispatch(checkSpringRoute(attempt('talk',String(i),t.answer))); } return s.getState().oasisJourney; }
function surveyed() { let j = talk(store()); for (const o of SPRING_OUTLETS) { const s = store(o.map,j); s.dispatch(observeSpringOutlet(o.id)); j=s.getState().oasisJourney; } return j; }
describe('Spring route conversation and visible outcome',() => {
  it('adds the leaf to old Spring backups and rejects malformed or invented evidence',() => {
    const old = freshOasisJourney(); delete old.spring.route; expect(validateOasisJourney(old).spring.route).toEqual(freshSpringRoute());
    for (const patch of [{ phase:'won' },{ phase:'searching' },{ talkIndex:5 },{ repetitions:21 },{ surveyed:['cave','cave'] },{ repliesHeard:['fake'] },{ openedAt:-1 },{ recorded:{ speechScore:1000 } },{ phase:'opened', openedAt:null },{ attempts:[{ ...attempt('outlet','source','stones'),correct:true,supported:true }] }]) expect(() => validateSpringRoute({ ...freshSpringRoute(),...patch })).toThrow(/route record is invalid/);
    expect(validateSpringRoute({ ...freshSpringRoute(),score:100 })).not.toHaveProperty('score');
  });
  it('requires completed prompt and both model replies, persists partial talk and prevents duplicate advancement',() => {
    const s=store(); s.dispatch(beginSpringRoute()); const a=attempt('talk','0','springRouteHelp'); s.dispatch(checkSpringRoute(a)); expect(s.getState().oasisJourney.spring.route.talkIndex).toBe(0);
    s.dispatch(hearSpringRoute(0)); s.dispatch(hearSpringReply('springRouteHelp')); s.dispatch(checkSpringRoute(a)); expect(s.getState().oasisJourney.spring.route.talkIndex).toBe(0);
    const backup=readBackup(buildBackup({ player:{ name:'Route' },oasisJourney:s.getState().oasisJourney })); expect(backup.data.oasisJourney.spring.route.repliesHeard).toEqual(['springRouteHelp']);
    s.dispatch(hearSpringReply('springRouteThanks')); s.dispatch(checkSpringRoute(a)); s.dispatch(checkSpringRoute(a)); expect(s.getState().oasisJourney.spring.route).toMatchObject({ talkIndex:1,heard:false,repliesHeard:[],attempts:[{ correct:true,supported:true }] });
  });
  it('records a follow-up, actual clarification repeat and wrong recovery apart from word and letter evidence',() => {
    const s=store(), before=structuredClone(s.getState().opening); s.dispatch(beginSpringRoute()); s.dispatch(hearSpringRoute(0)); SPRING_ROUTE_TALK[0].choices.forEach((id) => s.dispatch(hearSpringReply(id)));
    s.dispatch(checkSpringRoute(attempt('talk','0','springRouteThanks'))); expect(s.getState().oasisJourney.spring.route.talkIndex).toBe(0);
    talk(s); expect(s.getState().oasisJourney.spring.route).toMatchObject({ phase:'searching',talkIndex:4,repetitions:1,recorded:{} }); expect(s.getState().opening).toEqual(before);
    s.dispatch(recordSpringReply({ id:'springRouteRepeat',at:1001 })); expect(s.getState().oasisJourney.spring.route.recorded).toEqual({ springRouteRepeat:1001 });
    expect(s.getState().oasisJourney.spring.route.attempts).toHaveLength(5); expect(s.getState().oasisJourney.spring.route.attempts.every((a) => a.task === 'modelled-spring-context')).toBe(true);
  });
  it('requires taught comparison words and the actual map for every outlet observation',() => {
    const j=talk(store()), missing=store('cavepool',j,{ ...learned(),words:{} }); missing.dispatch(observeSpringOutlet('cave')); expect(missing.getState().oasisJourney.spring.route.surveyed).toEqual([]);
    const elsewhere=store('reedbanks',j); elsewhere.dispatch(observeSpringOutlet('cave')); expect(elsewhere.getState().oasisJourney.spring.route.surveyed).toEqual([]);
    const s=store('cavepool',j); s.dispatch(observeSpringOutlet('cave')); s.dispatch(observeSpringOutlet('cave')); s.dispatch(checkSpringRoute(attempt('outlet','source','cave'))); expect(s.getState().oasisJourney.spring.route).toMatchObject({ phase:'searching',surveyed:['cave'],openedAt:null });
  });
  it('keeps wrong outlets closed, opens once and remembers a heard, correct return report',() => {
    const j=surveyed(), wrong=store('springpool',j); wrong.dispatch(checkSpringRoute(attempt('outlet','source','stones'))); expect(wrong.getState().oasisJourney.spring.route.phase).toBe('searching');
    const s=store('cavepool',wrong.getState().oasisJourney), before=structuredClone(s.getState().opening); s.dispatch(checkSpringRoute(attempt('outlet','source','cave'))); s.dispatch(checkSpringRoute(attempt('outlet','source','cave','again')));
    expect(s.getState().oasisJourney.spring.route).toMatchObject({ phase:'opened',openedAt:1000 }); expect(s.getState().opening).toEqual(before);
    const khadija=store('springpool',s.getState().oasisJourney); khadija.dispatch(checkSpringRoute(attempt('report','place','khalf'))); expect(khadija.getState().oasisJourney.spring.route.phase).toBe('opened');
    khadija.dispatch(hearSpringRoute('report')); khadija.dispatch(checkSpringRoute(attempt('report','place','fawq'))); khadija.dispatch(checkSpringRoute(attempt('report','place','khalf'))); khadija.dispatch(checkSpringRoute(attempt('report','place','khalf','again')));
    const complete=khadija.getState().oasisJourney; expect(complete.spring.route.phase).toBe('returned'); expect(complete.spring.route.attempts).toHaveLength(8); expect(complete.spring.supply).toBe('idle'); expect(complete.groves).toEqual(j.groves);
    expect(readBackup(buildBackup({ player:{ name:'Complete' },oasisJourney:complete })).data.oasisJourney).toEqual(complete);
  });
  it('shares reachable outlet bounds, water collision and exact dry/wet projections without changing base maps',() => {
    for (const o of SPRING_OUTLETS) {
      const map=getOpeningMap(o.map), target=map.interactions.find((p) => p.id === `route-outlet:${o.id}`); const walker=new NativeGridWalker(map.start,(x,y) => openingBlocked(map,x,y));
      expect([[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy]) => walker.walkTo({ x:target.x+dx,y:target.y+dy },map.width,map.height)),o.id).toBe(true);
    }
    const j=structuredClone(surveyed()); j.spring.route.phase='opened'; j.spring.route.openedAt=1000;
    expect(getOpeningMap('cavepool',{},null,undefined,j).sprites.find((p) => p.objectId === 'route-outlet:cave').asset).toBe('spring-outlet-blue-open');
    expect(getOpeningMap('reedbanks',{},null,undefined,j).groundState).toBe('wet'); expect(getOpeningMap('reedbanks').groundState).toBe('dry'); expect(openingBlocked(getOpeningMap('reedbanks'),19,20)).toBe(true);
    expect(journey(j,skipDemoSpringRoute('open'))).toEqual(j);
  });
  it('isolates arbitrary demo source opening, comparisons and scoped reset without fabricated attempts',async () => {
    vi.resetModules(); vi.doMock('../../services/playMode.js',() => ({ IS_DEMO:true }));
    const m=await import('../../store/slices/oasisJourneySlice.js'); let s=m.default(undefined,m.skipDemoSpringRoute('open'));
    expect(s.spring.route).toMatchObject({ phase:'opened',talkIndex:0,surveyed:[],attempts:[],recorded:{} }); expect(validateSpringRoute(s.spring.route)).toEqual(s.spring.route);
    s=m.default(s,m.skipDemoSpringRoute('report')); const g=s.groves; s=m.default(s,m.resetDemoSpring()); expect(s.spring.route).toEqual(freshSpringRoute()); expect(s.groves).toEqual(g);
    s=m.default(s,m.skipDemoSpringRoute('survey:ledge')); expect(validateSpringRoute(s.spring.route).surveyed).toEqual(['ledge']);
    vi.doUnmock('../../services/playMode.js'); vi.resetModules();
  });
});
