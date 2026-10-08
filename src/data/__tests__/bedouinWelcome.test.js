import {describe,it,expect} from 'vitest';
import {freshBedouinWelcome,applyBedouinWelcomeEvent,validateBedouinWelcome,bedouinWelcomeConversation,bedouinWelcomeTurn,bedouinWelcomeLine,writtenBedouinWelcomeReply,BEDOUIN_WELCOME_READING,BEDOUIN_WELCOME_LINES} from '../oasis/bedouinWelcome.js';
import {bedouinWelcomeWorkerAt,bedouinWelcomeWorkerRoute,bedouinWelcomeWorkerGoal} from '../oasis/bedouinWelcomeWork.js';
import {BEDOUIN_WELCOME_SPACES as spaces,BEDOUIN_WELCOME_STATIONS as stations} from '../oasis/bedouinWelcomePlaces.js';
import {nativeSpaceBlocked} from '../oasis/nativePlaceTools.js';
import {NativeGridWalker} from '../../game/systems/NativeGridWalker.js';
import {NATIVE_WORDS} from '../oasis/roadCurriculum.js';
import {freshOasisJourney,validateOasisJourney} from '../oasis/journey.js';
import {buildBackup,readBackup} from '../../services/saveManager.js';
let nonce=0;
const emit=(s,e,demo=false)=>{applyBedouinWelcomeEvent(s,e,demo);expect(validateBedouinWelcome(s)).toEqual(s);return s;};
const refused=(s,e,demo=false)=>{const before=structuredClone(s);emit(s,e,demo);expect(s).toEqual(before);};
const talkContext=s=>{const c=bedouinWelcomeConversation(s);return {map:c.map,person:c.person,id:c.id,turn:s.turn};};
const begin=(variant='rania')=>emit(freshBedouinWelcome(),{type:'start',map:'hosttent',person:'sahmhost',variant});
const answer=(s,{wrong=false,written=false,demo=false}={})=>{
 const t=bedouinWelcomeTurn(s),c=talkContext(s);
 emit(s,{type:'hear',...c},demo);
 if(!written||!t.choices.every(id=>s.practised.includes(id)))t.choices.forEach(line=>emit(s,{type:'model',...c,line},demo));
 if(t.repeat)emit(s,{type:'replay',...c,line:t.repeat},demo);
 return emit(s,{type:'answer',...c,selected:wrong?t.choices.find(id=>id!==t.answer):t.answer,mode:written?'written':'selected',token:'camp:'+ ++nonce,at:1700000000000+nonce},demo);
};
const agree=(s,demo=false)=>{const count=bedouinWelcomeConversation(s).turns.length-s.turn;for(let i=0;i<count;i++)answer(s,{written:!!bedouinWelcomeTurn(s).familiarWrite,demo});return s;};
const makerAgreed=(variant='rania',demo=false)=>{
 const s=begin(variant);agree(s,demo);
 emit(s,{type:'meet',map:'guesttent',person:stations[variant].person},demo);agree(s,demo);
 emit(s,{type:'meet',map:'supplytent',person:'nahlacustodian'},demo);agree(s,demo);
 emit(s,{type:'meet',map:'tentlane',person:'qudamamaker'},demo);agree(s,demo);
 return s;
};
const portals=map=>spaces[map].objects.flatMap(o=>[
 ...(o.warp?[{x:o.x,y:o.y}]:[]),...(o.doors||[]).map(d=>({x:d.x,y:d.y})),
]);
// Exercise the actual game's measured square walker over shared source collision and portals.
const walk=(s,id,demo=false)=>{
 let steps=0,warps=0,restores=0;
 for(let leg=0;leg<4;leg++){
  const p=s.workers[id],goal=bedouinWelcomeWorkerRoute(s,id),map=spaces[p.map];
  const residents=new Set(Object.values(stations).map(t=>t.person));
  const blocked=(x,y)=>nativeSpaceBlocked(map,x,y)||map.people.some(n=>!residents.has(n.id)&&n.x===x&&n.y===y)||Object.entries(s.workers).some(([other,q])=>other!==id&&q.map===p.map&&q.x===x&&q.y===y);
  const w=new NativeGridWalker(p,blocked,position=>{
   emit(s,{type:'worker-step',role:id,map:p.map,...position},demo);steps++;
   if(steps===8){Object.assign(s,validateBedouinWelcome(JSON.parse(JSON.stringify(s))));restores++;}
  });
  expect(w.walkTo(goal,map.w,map.h,(x,y)=>portals(p.map).some(t=>t.x===x&&t.y===y&&(!goal.warp||x!==goal.x||y!==goal.y)))).toBe(true);
  let ticks=0;while((w.path.length||w.motion)&&ticks++<20000)w.tick(50);
  expect(ticks).toBeLessThan(20000);
  if(s.workers[id].dir!==goal.dir)emit(s,{type:'worker-step',role:id,map:p.map,x:goal.x,y:goal.y,dir:goal.dir},demo);
  if(goal.warp){emit(s,{type:'worker-warp',role:id,map:goal.warp.to,x:goal.warp.x,y:goal.warp.y,dir:goal.warp.dir},demo);warps++;}
  else return {steps,warps,restores};
 }
 throw new Error('Camp walking did not reach its authored goal.');
};
const shadeReady=(variant='rania')=>{
 const s=makerAgreed(variant);walk(s,'maker');
 emit(s,{type:'maker-arrived',minute:10});
 for(let step=1;step<=2;step++)emit(s,{type:'secure-shade',role:'maker',map:'meetingshelter',step,minute:10+step});
 return s;
};
const full=(variant='rania')=>{
 const s=shadeReady(variant);walk(s,variant);
 emit(s,{type:'seat',guest:variant,map:'meetingshelter'});
 return emit(s,{type:'report',person:'firyalscribe',map:'meetingshelter'});
};

describe('saved Camp descriptions, invitations and shade work',()=>{
 it('creates independent homes, keeps the target unset before a real host request and tracks review honestly',()=>{
  const a=freshBedouinWelcome(),b=freshBedouinWelcome();a.workers.maker.x++;
  expect(b.variant).toBeNull();expect(b.workers.maker).toEqual(stations.maker.home);
  expect(validateBedouinWelcome(undefined)).toEqual(b);
  expect(Object.keys(BEDOUIN_WELCOME_LINES)).toHaveLength(42);
  for(const l of Object.values(BEDOUIN_WELCOME_LINES))expect(l.review).toBe('pending-native-review');
  for(const variant of ['rania','munira'])for(const phase of ['host-talk','guest-talk','custodian-talk','maker-talk']){
   const c=bedouinWelcomeConversation({phase,variant});
   for(const t of c.turns)for(const id of [t.prompt,...t.choices])expect(bedouinWelcomeLine(id,NATIVE_WORDS)).toBeTruthy();
  }
 });
 it('refuses the wrong person, room or variation before any story consequence',()=>{
  const s=freshBedouinWelcome();
  for(const e of [{map:'welcomecircle',person:'sahmhost',variant:'rania'},{map:'hosttent',person:'suhayrwelcome',variant:'rania'},{map:'hosttent',person:'sahmhost',variant:'unknown'}])refused(s,{type:'start',...e});
  const started=agree(begin('munira'));
  refused(started,{type:'meet',map:'guesttent',person:'raniaguest'});
  refused(started,{type:'meet',map:'tentlane',person:'muniraguest'});
  emit(started,{type:'meet',map:'guesttent',person:'muniraguest'});expect(started.phase).toBe('guest-talk');
 });
 it('keeps long and short descriptions stable across partial conversation restores',()=>{
  for(const variant of ['rania','munira']){
   let s=begin(variant);answer(s);
   s=validateBedouinWelcome(JSON.parse(JSON.stringify(s)));
   expect(bedouinWelcomeTurn(s).prompt).toBe(variant==='rania'?'cwLongGreen':'cwShortGreen');
   expect(s.hostDescribed).toBe(false);agree(s);expect(s.phase).toBe('find-guest');
   expect(s.variant).toBe(variant);expect(s.invited).toEqual([]);
  }
 });
 it('requires hearing and both models and rejects stale callbacks or unfamiliar writing',()=>{
  const s=begin(),c=talkContext(s),t=bedouinWelcomeTurn(s),e={type:'answer',...c,selected:t.answer,mode:'selected',token:'early',at:1};
  refused(s,e);emit(s,{type:'hear',...c});refused(s,e);
  emit(s,{type:'model',...c,line:t.answer});refused(s,e);
  refused(s,{type:'model',...c,turn:99,line:t.choices[1]});
  refused(s,{...e,mode:'written'});emit(s,{type:'model',...c,line:t.choices[1]});
  emit(s,e);expect(s.turn).toBe(1);refused(s,{type:'hear',...c});
 });
 it('advances clarification only after the correct repeated model actually finishes',()=>{
  const s=begin();answer(s);answer(s);const c=talkContext(s),t=bedouinWelcomeTurn(s);
  emit(s,{type:'hear',...c});t.choices.forEach(line=>emit(s,{type:'model',...c,line}));
  const e={type:'answer',...c,selected:t.answer,mode:'selected',token:'clarify',at:1};
  refused(s,e);refused(s,{type:'replay',...c,line:'cwShortGreen'});refused(s,{type:'replay',...c,turn:1,line:t.repeat});
  emit(s,{type:'replay',...c,line:t.repeat});
  const restored=validateBedouinWelcome(JSON.parse(JSON.stringify(s)));emit(restored,e);
  expect(restored.repetitions).toBe(1);expect(restored.turn).toBe(3);
 });
 it('records a recoverable wrong reply once without moving anyone or implying spoken evidence',()=>{
  const s=begin();answer(s,{wrong:true});expect(s.turn).toBe(0);expect(s.workers).toEqual(freshBedouinWelcome().workers);
  const c=talkContext(s),a=s.attempts[0];refused(s,{type:'answer',...c,selected:a.selected,mode:a.mode,token:a.token,at:a.at});
  agree(s);expect(s.attempts.filter(a=>a.correct)).toHaveLength(5);
  expect(s.attempts.some(a=>'text'in a||'transcript'in a||'spoken'in a)).toBe(false);
  expect(writtenBedouinWelcomeReply(begin(),'وشاحها أخضر وطويل',NATIVE_WORDS)).toBe('cwLongGreen');
 });
 it('keeps the invite, availability and maker agreement separate across nineteen turns',()=>{
  for(const variant of ['rania','munira']){
   const s=makerAgreed(variant);
   expect(s.invited).toEqual([variant]);expect(s.workers).toEqual(freshBedouinWelcome().workers);
   expect(s.phase).toBe('maker-walking');expect(s.shadeProgress).toBe(0);
   expect(s.attempts.filter(a=>a.correct)).toHaveLength(19);expect(s.repetitions).toBe(4);
   expect(s.attempts.filter(a=>a.mode==='written')).toHaveLength(3);
   expect(bedouinWelcomeWorkerGoal(s,variant)).toEqual(stations[variant].home);
  }
 });
 it('refuses a teleport, wrong portal, blocked cloth and a premature guest walk',()=>{
  const s=makerAgreed();
  for(const e of [{type:'worker-step',role:'maker',map:'meetingshelter',x:30,y:19,dir:'left'},{type:'worker-step',role:'maker',map:'tentlane',x:32,y:25,dir:'left'},{type:'worker-warp',role:'maker',map:'meetingshelter',x:7,y:25,dir:'right'},{type:'worker-step',role:'rania',map:'guesttent',x:9,y:10,dir:'down'}])refused(s,e);
  expect(()=>validateBedouinWelcome({...s,workers:{...s.workers,maker:{map:'tentlane',x:27,y:14,dir:'up'}}})).toThrow(/invalid/);
 });
 it('walks the maker through the actual lane portal, preserving a mid-route restore',()=>{
  const s=makerAgreed(),result=walk(s,'maker');
  expect(result.steps).toBeGreaterThan(20);expect(result.warps).toBe(1);expect(result.restores).toBe(1);
  expect(bedouinWelcomeWorkerAt(s,'maker')).toBe(true);expect(s.phase).toBe('maker-walking');
  refused(s,{type:'secure-shade',role:'maker',map:'meetingshelter',step:1,minute:11});
 });
 it('secures the shade in two distinct later clock moments with the actual maker present',()=>{
  const s=makerAgreed();refused(s,{type:'maker-arrived',minute:10});walk(s,'maker');emit(s,{type:'maker-arrived',minute:10});
  const base={type:'secure-shade',role:'maker',map:'meetingshelter',step:1,minute:11};
  for(const e of [{...base,role:'rania'},{...base,map:'tentlane'},{...base,step:2},{...base,minute:10},{...base,minute:Infinity}])refused(s,e);
  emit(s,base);const restored=validateBedouinWelcome(JSON.parse(JSON.stringify(s)));
  refused(restored,base);refused(restored,{...base,step:2});
  emit(restored,{...base,step:2,minute:12});expect(restored.phase).toBe('guest-walking');
  refused(restored,{type:'worker-step',role:'maker',map:'meetingshelter',x:31,y:19,dir:'right'});
 });
 it('rebases a restored clock without instantly finishing work',()=>{
  const s=makerAgreed();walk(s,'maker');emit(s,{type:'maker-arrived',minute:100});
  emit(s,{type:'work-clock',minute:5});expect(s.shadeProgress).toBe(0);
  refused(s,{type:'secure-shade',role:'maker',map:'meetingshelter',step:1,minute:5});
  emit(s,{type:'secure-shade',role:'maker',map:'meetingshelter',step:1,minute:6});expect(s.shadeProgress).toBe(1);
 });
 it('walks only the described guest through two real doors and seats her before a separate report',()=>{
  for(const variant of ['rania','munira']){
   const s=shadeReady(variant),other=variant==='rania'?'munira':'rania';
   refused(s,{type:'seat',guest:variant,map:'meetingshelter'});refused(s,{type:'report',person:'firyalscribe',map:'meetingshelter'});
   const result=walk(s,variant);expect(result.warps).toBe(2);expect(result.restores).toBe(1);
   expect(s.workers[other]).toEqual(stations[other].home);
   refused(s,{type:'seat',guest:other,map:'meetingshelter'});emit(s,{type:'seat',guest:variant,map:'meetingshelter'});
   expect(s.reported).toBe(false);refused(s,{type:'report',person:'suhayrwelcome',map:'welcomecircle'});
   emit(s,{type:'report',person:'firyalscribe',map:'meetingshelter'});
   const done=structuredClone(s);refused(s,{type:'report',person:'firyalscribe',map:'meetingshelter'});expect(s).toEqual(done);
   walk(s,'maker');expect(s.workers.maker).toEqual(stations.maker.home);expect(s.workers[variant]).toEqual(stations[variant].seat);
  }
 });
 it('keeps four supported studies and remembered returns separate from story and language strength',()=>{
  const early=begin();refused(early,{type:'reading-model',id:'scarves',map:'tentlane',line:'cwScarfLong'});
  const s=full();
  for(const r of BEDOUIN_WELCOME_READING){
   refused(s,{type:'reading',id:r.id,map:r.map,selected:r.answer});
   for(const line of r.models)emit(s,{type:'reading-model',id:r.id,map:r.map,line});
   refused(s,{type:'reading',id:r.id,map:r.map,selected:r.models.find(m=>m!==r.answer)});
   emit(s,{type:'reading',id:r.id,map:r.map,selected:r.answer});
  }
  for(const id of ['host','guest','custodian','maker','scribe'])emit(s,{type:'return',id});
  emit(s,{type:'personal',id:'visitor'});emit(s,{type:'personal',id:'tired'});emit(s,{type:'rest',map:'welcomecircle'});emit(s,{type:'discover',map:'meetingshelter'});
  expect(s.readings).toHaveLength(4);expect(s.returns).toHaveLength(5);expect(s.personal).toBe('tired');expect(s.rested).toBe(true);expect(s.discovery).toBe(true);
  refused(s,{type:'personal',id:'private-name'});expect('words'in s||'strength'in s||'score'in s).toBe(false);
 });
 it('executes monotonic demo consequences independently, without invented practice or normal attempts',()=>{
  const s=freshBedouinWelcome();
  emit(s,{type:'skip',id:'maker',variant:'munira'},true);expect(s.phase).toBe('maker-walking');
  expect(s.workers.maker).toEqual(stations.maker.home);expect(s.shadeSecured).toBe(false);
  emit(s,{type:'skip',id:'work',minute:20},true);expect(s.phase).toBe('seated');
  expect(s.workers.munira).toEqual(stations.munira.seat);expect(s.workers.rania).toEqual(stations.rania.home);
  refused(s,{type:'skip',id:'host'},true);emit(s,{type:'skip',id:'reading'},true);
  expect(s.reported).toBe(true);expect(s.readings).toHaveLength(4);expect(s.attempts).toEqual([]);expect(s.practised).toEqual([]);
  const normal=freshBedouinWelcome();for(const id of ['host','guest','custodian','maker','work','report','reading'])refused(normal,{type:'skip',id});
 });
 it('allows the demo to follow actual conversations and routes without storing normal learning attempts',()=>{
  const s=makerAgreed('rania',true);walk(s,'maker',true);emit(s,{type:'maker-arrived',minute:0},true);
  for(let step=1;step<=2;step++)emit(s,{type:'secure-shade',role:'maker',map:'meetingshelter',step,minute:step},true);
  walk(s,'rania',true);emit(s,{type:'seat',guest:'rania',map:'meetingshelter'},true);emit(s,{type:'report',person:'firyalscribe',map:'meetingshelter'},true);
  expect(s.reported).toBe(true);expect(s.attempts).toEqual([]);expect(s.practised).toEqual([]);
 });
 it('rejects contradictory imports and strips private text and invented quantities',()=>{
  const s=full();expect(validateBedouinWelcome({...s,text:'private',voice:'private',transcript:'private',spokenScore:100,stock:99})).toEqual(s);
  const attempts=s.attempts.map(a=>({...a,text:'private',spoken:true}));expect(validateBedouinWelcome({...s,attempts})).toEqual(s);
  for(const change of [{shadeProgress:1},{variant:'unknown'},{invited:['rania','munira']},{workMinute:null},{workers:{...s.workers,rania:{...stations.rania.home}}},{readings:['scarves']},{turn:1},{attempts:[...s.attempts,s.attempts[0]]}])expect(()=>validateBedouinWelcome({...s,...change})).toThrow(/invalid/);
  const earlier=begin();expect(()=>validateBedouinWelcome({...earlier,attempts:[s.attempts.find(a=>a.id==='maker')]})).toThrow(/invalid/);
 });
 it('adds only the missing Camp leaf to earlier journeys and preserves partial work in public backups',()=>{
  const prior=freshOasisJourney();delete prior.campWelcome;
  prior.harvest.personal='prepare';prior.farmWorkshops.personal='joinery';prior.campaign.met=['oasis_village','ancient_library','desert_marketplace','farmland'];prior.campaign.pages=[...prior.campaign.met];
  const migrated=validateOasisJourney(prior);
  for(const [key,value]of Object.entries(prior))expect(migrated[key]).toEqual(value);
  expect(migrated.campWelcome).toEqual(freshBedouinWelcome());
  const s=makerAgreed('munira');walk(s,'maker');emit(s,{type:'maker-arrived',minute:10});emit(s,{type:'secure-shade',role:'maker',map:'meetingshelter',step:1,minute:11});
  const opening={facts:{farmlandMasterPassed:true},words:{known:{taughtAt:1,strength:1}},profile:'reader'};
  const state={oasisJourney:{...migrated,campWelcome:s},opening,vocabulary:{legacy:true},ui:{open:true}};
  const restored=readBackup(buildBackup(state)).data;expect(restored.oasisJourney).toEqual(state.oasisJourney);expect(restored.opening).toEqual(opening);expect(restored.vocabulary).toEqual(state.vocabulary);expect(restored.ui).toBeUndefined();
  expect(()=>readBackup(buildBackup({...state,oasisJourney:{...state.oasisJourney,campWelcome:{...s,shadeProgress:2}}}))).toThrow(/invalid/);
 });
});
