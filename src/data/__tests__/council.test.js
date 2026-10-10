import {COUNCIL_IDS} from '../oasis/councilPlaces.js';
import {OPENING_PLACEMENTS,getOpeningMap,openingBlocked} from '../opening/placements.js';
import {startOpeningTrial} from '../../store/slices/openingSlice.js';
import demoReducer,{setDemoOpeningFact,completeDemoCheck,resetDemoCouncilChecks} from '../../store/slices/demoSlice.js';
import {describe,it,expect} from 'vitest';
import {configureStore} from '@reduxjs/toolkit';
import {COUNCIL_WORDS,COUNCIL_DISTRICT,COUNCIL_REGIONAL_STUDY} from '../oasis/councilCurriculum.js';
import {MARKET_WORLD_WORDS,MARKET_WORLD_FACTS,MARKET_WORLD_DISTRICTS} from '../oasis/marketWorldCurriculum.js';
import {COUNCIL_LINES,COUNCIL_ORDERS,COUNCIL_READING,COUNCIL_TALK_WORDS,freshCouncil,applyCouncilEvent,validateCouncil,councilOrder,councilTurn,councilAvailable,councilCargo,councilSuitable,councilSpeaker,writtenCouncilReply} from '../oasis/council.js';
import {NATIVE_WORDS} from '../oasis/roadCurriculum.js';
import {freshOasisJourney,validateOasisJourney} from '../oasis/journey.js';
import {freshOpeningLearning} from '../opening/learning.js';
import openingReducer from '../../store/slices/openingSlice.js';
import journeyReducer,{councilCommand,resetDemoCouncil} from '../../store/slices/oasisJourneySlice.js';
const at=1700000000000;
let nonce=0;
const inspected=()=>{const s=freshCouncil();applyCouncilEvent(s,{type:'start'});for(const id of ['stock','cart'])applyCouncilEvent(s,{type:'inspect',id});return s;};
function answer(s,mode='selected',selected=councilTurn(s).answer){
 const spec=councilTurn(s),o=councilOrder(s);applyCouncilEvent(s,{type:'hear',id:o.id,turn:s.turn});
 if(mode==='selected')for(const id of spec.choices)applyCouncilEvent(s,{type:'model',id});
 if(spec.repeat&&selected===spec.answer)applyCouncilEvent(s,{type:'replay'});
 applyCouncilEvent(s,{type:'answer',id:o.id,turn:s.turn,selected,mode,token:'answer:'+(nonce++),at});
}
function propose(s=inspected()){for(let i=0;i<7;i++)answer(s,i===6?'written':'selected');applyCouncilEvent(s,{type:'propose',id:councilOrder(s).proposal});return s;}
function recorded(s=propose()){answer(s,'written');answer(s,'written');answer(s,'written');return s;}
function deliver(s=recorded()){const o=councilOrder(s);for(let i=0;i<o.trips;i++){applyCouncilEvent(s,{type:'load',goods:'ruzz',amount:2});applyCouncilEvent(s,{type:'send',id:o.id});}return s;}
const complete=()=>deliver(recorded(propose(deliver())));
const taught=(map='councilcourt',facts={eveningPassed:true})=>({...freshOpeningLearning(),started:true,profile:'reader',map,facts,words:Object.fromEntries([...Object.keys(NATIVE_WORDS),...Object.keys(COUNCIL_WORDS)].map(id=>[id,{taughtAt:at,heardAt:at,primary:'read',modalities:{read:{taughtAt:at,independent:0,assisted:0}}}]))});
const store=(o=taught(),c=freshCouncil())=>configureStore({reducer:{opening:openingReducer,oasisJourney:journeyReducer},preloadedState:{opening:o,oasisJourney:{...freshOasisJourney(),council:c}}});
describe('Trade Council finite delivery agreements, native places and finite stock',()=>{
 it('authors fourteen new definitions and six reused words in the native bank',()=>{
  expect(Object.keys(COUNCIL_WORDS)).toHaveLength(14);expect(COUNCIL_DISTRICT.words).toHaveLength(20);expect(new Set(COUNCIL_DISTRICT.words).size).toBe(20);
  for(const [id,w] of Object.entries(COUNCIL_WORDS)){expect(NATIVE_WORDS[id]).toEqual(w);expect(w.review).toBe('pending-native-review');expect(w.source).toContain('Kaikki');}
  for(const id of COUNCIL_DISTRICT.words.filter(id=>!COUNCIL_WORDS[id]))expect(NATIVE_WORDS[id]).toBeTruthy();
  expect(COUNCIL_WORDS.ardOffer.ar).not.toBe(NATIVE_WORDS.ard.ar);expect((Object.keys(NATIVE_WORDS)).length).toBeGreaterThanOrEqual(478);
 });
 it('reconciles the actual regional union with exactly 120 authored definitions and six actual pass IDs',()=>{
  const firstFive=[...new Set(MARKET_WORLD_DISTRICTS.slice(0,5).flatMap(d=>d.words))];expect(firstFive).toHaveLength(96);
  const six=[...new Set(MARKET_WORLD_DISTRICTS.flatMap(d=>d.words))];expect(six).toHaveLength(114);
  expect(Object.values(COUNCIL_REGIONAL_STUDY).flatMap(s=>s.words)).toHaveLength(6);expect(MARKET_WORLD_WORDS).toHaveLength(120);
  for(const id of MARKET_WORLD_WORDS)expect({...NATIVE_WORDS,...COUNCIL_WORDS}[id]).toBeTruthy();
  expect(MARKET_WORLD_FACTS).toEqual(['marketArrivalPassed','provisionsPassed','makersPassed','exchangePassed','eveningPassed','councilPassed']);
 });
 it('requires both physical inspections before the first recipient',()=>{
  const s=freshCouncil();applyCouncilEvent(s,{type:'inspect',id:'stock'});expect(s.inspected).toEqual([]);applyCouncilEvent(s,{type:'start'});
  applyCouncilEvent(s,{type:'inspect',id:'stock'});applyCouncilEvent(s,{type:'inspect',id:'stock'});expect(s.phase).toBe('inspecting');
  applyCouncilEvent(s,{type:'inspect',id:'cart'});expect(s.phase).toBe('talking');expect(validateCouncil(s)).toEqual(s);
 });
 it('requires a heard prompt, both reply models and a real repeated question',()=>{
  const s=inspected();applyCouncilEvent(s,{type:'answer',id:'kitchen',turn:0,selected:'cRiceFour',mode:'selected',token:'early',at});expect(s.turn).toBe(0);
  answer(s);answer(s);applyCouncilEvent(s,{type:'hear',id:'kitchen',turn:2});for(const id of councilTurn(s).choices)applyCouncilEvent(s,{type:'model',id});
  const e={type:'answer',id:'kitchen',turn:2,selected:'dpRepeat',mode:'selected',token:'repeat',at};applyCouncilEvent(s,e);expect(s.turn).toBe(2);
  applyCouncilEvent(s,{type:'replay'});applyCouncilEvent(s,e);expect(s.turn).toBe(3);expect(s.repetitions).toBe(1);expect(validateCouncil(s)).toEqual(s);
 });
 it('records wrong replies, recovers and accepts familiar full writing without current help',()=>{
  const s=inspected();answer(s,'selected','cRiceTwo');expect(s.attempts[0].correct).toBe(false);expect(s.turn).toBe(0);
  for(let i=0;i<6;i++)answer(s);expect(writtenCouncilReply(s,COUNCIL_LINES.cFirstTerms.ar,NATIVE_WORDS)).toBe('cFirstTerms');answer(s,'written');
  expect(s.phase).toBe('proposing');expect(s.attempts.at(-1).supported).toBe(false);expect(s.attempts.at(-1)).not.toHaveProperty('text');expect(validateCouncil(s)).toEqual(s);
 });
 it('rejects wrong destination and cart overload before agreeing a proposal',()=>{
  const s=inspected();for(let i=0;i<7;i++)answer(s,i===6?'written':'selected');
  for(const id of ['cFirstOverload','cFirstWrongPlace','cSecondTerms']){expect(councilSuitable(s,id)).toBe(false);applyCouncilEvent(s,{type:'propose',id});}
  expect(s.agreements).toEqual([]);expect(councilSuitable(s,'cFirstTerms')).toBe(true);applyCouncilEvent(s,{type:'propose',id:'cFirstTerms'});expect(s.phase).toBe('confirming');
 });
 it('requires the same terms from buyer and carrier and a separate familiar record',()=>{
  const s=propose();expect(councilSpeaker(s).step).toBe('buyer');answer(s,'written','cFirstOverload');expect(s.agreements[0].confirmed).toEqual([]);
  answer(s,'written');expect(councilSpeaker(s).step).toBe('carrier');expect(councilSpeaker(s).map).toBe('traderoad');
  applyCouncilEvent(s,{type:'load',goods:'ruzz',amount:2});expect(councilAvailable(s)).toBe(6);answer(s,'written');
  expect(s.phase).toBe('recording');expect(councilSpeaker(s).map).toBe('contractroom');expect(s.agreements[0].confirmed).toEqual(['buyer','carrier']);
  applyCouncilEvent(s,{type:'load',goods:'ruzz',amount:2});expect(s.agreements[0].loaded).toBe(0);answer(s,'written');expect(s.phase).toBe('loading');expect(validateCouncil(s)).toEqual(s);
 });
 it('loads only the agreed goods and one two-bag cart at a time',()=>{
  const s=recorded();for(const [goods,amount] of [['adas',2],['ruzz',4],['ruzz',1],['ruzz',-2]])applyCouncilEvent(s,{type:'load',goods,amount});expect(councilAvailable(s)).toBe(6);
  applyCouncilEvent(s,{type:'load',goods:'ruzz',amount:2});expect(s.phase).toBe('sending');expect(councilCargo(s)).toBe(2);expect(councilAvailable(s)).toBe(4);
  applyCouncilEvent(s,{type:'load',goods:'ruzz',amount:2});expect(councilAvailable(s)).toBe(4);expect(councilAvailable(s,'adas')).toBe(4);expect(validateCouncil(s)).toEqual(s);
 });
 it('remembers a partial first trip and does not duplicate dispatch or available goods',()=>{
  const s=recorded();applyCouncilEvent(s,{type:'load',goods:'ruzz',amount:2});const restored=validateCouncil(JSON.parse(JSON.stringify(s)));
  applyCouncilEvent(restored,{type:'send',id:'court'});expect(restored.phase).toBe('sending');applyCouncilEvent(restored,{type:'send',id:'kitchen'});
  expect(restored.phase).toBe('loading');expect(councilCargo(restored)).toBe(0);expect(restored.agreements[0].sent).toBe(2);
  applyCouncilEvent(restored,{type:'send',id:'kitchen'});expect(restored.agreements[0].sent).toBe(2);expect(validateCouncil(restored)).toEqual(restored);
 });
 it('reduces the second offer using the actual remainder after the first delivery',()=>{
  const s=deliver();expect(councilAvailable(s)).toBe(2);expect(s.phase).toBe('talking');expect(councilOrder(s).id).toBe('court');
  for(let i=0;i<7;i++)answer(s,i===6?'written':'selected');for(const id of ['cSecondTooMuch','cSecondWrongTime']){expect(councilSuitable(s,id)).toBe(false);applyCouncilEvent(s,{type:'propose',id});}
  expect(s.phase).toBe('proposing');applyCouncilEvent(s,{type:'propose',id:'cSecondTerms'});recorded(s);deliver(s);
  expect(s.phase).toBe('ready');expect(councilAvailable(s)).toBe(0);expect(s.agreements.map(a=>a.sent)).toEqual([4,2]);expect(s.repetitions).toBe(2);expect(validateCouncil(s)).toEqual(s);
 });
 it('round-trips every genuine partial phase and defaults older journey backups',()=>{
  const s=freshCouncil(),check=()=>expect(validateCouncil(JSON.parse(JSON.stringify(s)))).toEqual(s);check();applyCouncilEvent(s,{type:'start'});check();
  for(const id of ['stock','cart']){applyCouncilEvent(s,{type:'inspect',id});check();}
  for(let n=0;n<2;n++){
   for(let i=0;i<7;i++){answer(s,i===6?'written':'selected');check();}applyCouncilEvent(s,{type:'propose',id:councilOrder(s).proposal});check();
   for(let i=0;i<3;i++){answer(s,'written');check();}const o=councilOrder(s);for(let i=0;i<o.trips;i++){applyCouncilEvent(s,{type:'load',goods:'ruzz',amount:2});check();applyCouncilEvent(s,{type:'send',id:o.id});check();}
  }
  applyCouncilEvent(s,{type:'report'});check();const j=freshOasisJourney();delete j.council;expect(validateOasisJourney(j).council).toEqual(freshCouncil());
  expect(validateOasisJourney({...j,council:s}).council).toEqual(s);
 });
 it('rejects forged quantity, stock consumption, order, signatures, cargo and phases',()=>{
  const cases=[{...freshCouncil(),phase:'ready'}, {...inspected(),agreements:[{id:'court',proposal:'cSecondTerms',confirmed:[],recorded:false,loaded:0,sent:0}]},
   {...propose(),agreements:[{id:'kitchen',proposal:'cFirstOverload',confirmed:[],recorded:false,loaded:0,sent:0}]},
   {...recorded(),agreements:[{id:'kitchen',proposal:'cFirstTerms',confirmed:['buyer'],recorded:true,loaded:0,sent:0}]},
   {...recorded(),agreements:[{id:'kitchen',proposal:'cFirstTerms',confirmed:['buyer','carrier'],recorded:true,loaded:4,sent:0}]},
   {...recorded(),agreements:[{id:'kitchen',proposal:'cFirstTerms',confirmed:['buyer','carrier'],recorded:true,loaded:2,sent:0}]},
   {...complete(),phase:'talking'}, {...freshCouncil(),returns:['warehouse']}, {...inspected(),models:['cFirstTerms']}, {...inspected(),supported:true},
  ];for(const v of cases)expect(()=>validateCouncil(v)).toThrow('Trade Council record');
 });
 it('bounds attempts and rejects duplicate tokens, forged outcomes and future conversation steps',()=>{
  const s=inspected();answer(s);for(const a of [{...s.attempts[0],correct:false},{...s.attempts[0],step:'carrier'},{...s.attempts[0],selected:'cFirstTerms'},{...s.attempts[0],token:''}])expect(()=>validateCouncil({...s,attempts:[a]})).toThrow();
  expect(()=>validateCouncil({...s,attempts:[s.attempts[0],s.attempts[0]]})).toThrow();
  for(let i=0;i<95;i++)answer(s,'selected',councilTurn(s).choices.find(id=>id!==councilTurn(s).answer));expect(s.attempts.length).toBeLessThanOrEqual(80);expect(validateCouncil(s)).toEqual(s);
 });
 it('requires both actual supported models before each example and keeps remembered returns finite',()=>{
  const s=complete();applyCouncilEvent(s,{type:'return',id:'warehouse'});expect(s.returns).toEqual([]);applyCouncilEvent(s,{type:'report'});
  for(const r of COUNCIL_READING){applyCouncilEvent(s,{type:'reading',id:r.id,selected:r.answer});expect(s.readings).not.toContain(r.id);for(const line of r.models)applyCouncilEvent(s,{type:'reading-model',id:r.id,line});applyCouncilEvent(s,{type:'reading',id:r.id,selected:r.answer});}
  for(let n=0;n<3;n++)for(const id of ['council','warehouse','kitchen','court'])applyCouncilEvent(s,{type:'return',id});expect(s.returns).toHaveLength(4);expect(s.readings).toHaveLength(4);expect(validateCouncil(s)).toEqual(s);
 });
 it('does not let a normal event bypass either delivery',()=>{const s=freshCouncil();for(const id of ['inspect','first','second','reading'])applyCouncilEvent(s,{type:'skip',id});expect(s).toEqual(freshCouncil());});
 it('supports independent coherent demo consequences without invented attempts or practised forms',()=>{
  for(const [id,phase] of [['inspect','talking'],['first','talking'],['second','ready'],['reading','idle']]){const s=freshCouncil();applyCouncilEvent(s,{type:'skip',id},true);expect(s.phase).toBe(phase);expect(s.attempts).toEqual([]);expect(s.practised).toEqual([]);expect(validateCouncil(s)).toEqual(s);}
  const s=deliver();answer(s);const old=JSON.stringify(s);applyCouncilEvent(s,{type:'skip',id:'first'},true);expect(JSON.stringify(s)).toBe(old);
  applyCouncilEvent(s,{type:'skip',id:'second'},true);applyCouncilEvent(s,{type:'report'});const end=JSON.stringify(s);applyCouncilEvent(s,{type:'skip',id:'first'},true);applyCouncilEvent(s,{type:'skip',id:'second'},true);expect(JSON.stringify(s)).toBe(end);
 });
 it('enforces the Evening Market pass and physical rooms before normal commands',()=>{
  let s=store(taught('councilcourt',{}));s.dispatch(councilCommand({type:'start'}));expect(s.getState().oasisJourney.council.phase).toBe('idle');
  s=store();s.dispatch(councilCommand({type:'start'}));s.dispatch(councilCommand({type:'inspect',id:'stock'}));expect(s.getState().oasisJourney.council.inspected).toEqual([]);
  s=store(taught('warehouse'),{...freshCouncil(),phase:'inspecting'});s.dispatch(councilCommand({type:'inspect',id:'stock'}));expect(s.getState().oasisJourney.council.inspected).toEqual(['stock']);
  s=store(taught('councilroom'),propose());s.dispatch(councilCommand({type:'hear',id:'kitchen',turn:0}));expect(s.getState().oasisJourney.council.heard).toBe(true);
  const carrier=propose();answer(carrier,'written');s=store(taught('councilroom'),carrier);s.dispatch(councilCommand({type:'hear',id:'kitchen',turn:0}));expect(s.getState().oasisJourney.council.heard).toBe(false);
 });
 it('requires every taught alternative and discards raw writing while leaving learning evidence unchanged',()=>{
  const c=inspected();for(let i=0;i<6;i++)answer(c);applyCouncilEvent(c,{type:'hear',id:'kitchen',turn:6});
  const o=taught('councilroom'),s=store(o,c);s.dispatch(councilCommand({type:'answer',id:'kitchen',turn:6,mode:'written',text:COUNCIL_LINES.cFirstTerms.ar,token:'private-text',at}));
  expect(s.getState().oasisJourney.council.phase).toBe('proposing');expect(s.getState().oasisJourney.council.attempts.at(-1).selected).toBe('cFirstTerms');
  expect(JSON.stringify(s.getState().oasisJourney.council)).not.toContain(COUNCIL_LINES.cFirstTerms.ar);expect(s.getState().opening).toEqual(o);
  for(const id of COUNCIL_TALK_WORDS){const missing=taught('councilroom');delete missing.words[id];const x=store(missing,inspected());x.dispatch(councilCommand({type:'hear',id:'kitchen',turn:0}));expect(x.getState().oasisJourney.council.heard).toBe(false);}
 });
 it('requires the actual story and four supported studies before marking readiness, without fresh strength',()=>{
  const c=complete();applyCouncilEvent(c,{type:'report'});const o=taught('contractroom'),s=store(o,c);
  for(const r of COUNCIL_READING){for(const line of r.models)s.dispatch(councilCommand({type:'reading-model',id:r.id,line}));s.dispatch(councilCommand({type:'reading',id:r.id,selected:r.answer}));}
  expect(s.getState().opening.facts.councilReady).toBe(true);expect(s.getState().opening.words).toEqual(o.words);s.dispatch(startOpeningTrial({district:'council',at}));expect(s.getState().opening.trial).toBe(null);
 });
 it('keeps all six stable place IDs and projected finite stock, cargo and delivered trays in one shared contract',()=>{
  expect(Object.values(COUNCIL_IDS)).toHaveLength(6);expect(new Set(Object.values(OPENING_PLACEMENTS.maps).map(m=>m.mapId)).size).toBe(Object.values(OPENING_PLACEMENTS.maps).length);
  const c=recorded();applyCouncilEvent(c,{type:'load',goods:'ruzz',amount:2});const projected=id=>getOpeningMap(id,{},null,undefined,{council:c});
  expect(projected('warehouse').sprites.find(s=>s.objectId==='council-actual-stock').asset).toBe('council-stock-4');
  expect(projected('traderoad').sprites.find(s=>s.objectId==='council-road-cart').asset).toBe('council-cart-loaded');expect(projected('warehouse').sprites.find(s=>s.objectId==='council-loading-cart').asset).toBe('council-cart-bay');
  applyCouncilEvent(c,{type:'send',id:'kitchen'});expect(projected('traderoad').sprites.find(s=>s.objectId==='council-road-cart').asset).toBe('council-cart-bay');expect(projected('warehouse').sprites.find(s=>s.objectId==='council-loading-cart').asset).toBe('council-cart-empty');expect(projected('provisionkitchen').sprites.find(s=>s.objectId==='council-kitchen-delivery').asset).toBe('council-kitchen-2');
  expect(projected('inncourt').sprites.find(s=>s.objectId==='council-court-delivery').asset).toBe('council-court-0');
  for(const id of Object.keys(COUNCIL_IDS)){const m=projected(id);expect(m.mapId).toBe(COUNCIL_IDS[id]);expect(openingBlocked(m,m.start.x,m.start.y,false)).toBe(false);}
 });
 it('resets only this district’s demo checks and keeps the earlier pass and page checks',()=>{
  let d=demoReducer(undefined,{type:'init'});for(const fact of ['eveningPassed','councilPassed','libraryMasterPassed'])d=demoReducer(d,setDemoOpeningFact(fact));
  for(const id of ['council:first','evening:quiet','campaign:library-page'])d=demoReducer(d,completeDemoCheck(id));d=demoReducer(d,resetDemoCouncilChecks());
  expect(d.opening.facts.councilPassed).toBeUndefined();expect(d.opening.facts.eveningPassed).toBe(true);expect(d.opening.facts.libraryMasterPassed).toBe(true);expect(d.completedChecks['council:first']).toBeUndefined();expect(d.completedChecks['campaign:library-page']).toBeTruthy();expect(d.completedChecks['evening:quiet']).toBeTruthy();
 });
 it('cannot reset Council progress in normal play or alter earlier journey leaves',()=>{
  const s=store(taught(),complete());const old=JSON.stringify(s.getState());s.dispatch(resetDemoCouncil());expect(JSON.stringify(s.getState())).toBe(old);
 });
});
