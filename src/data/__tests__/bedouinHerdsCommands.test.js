import {describe,it,expect} from 'vitest';
import {freshOpeningLearning} from '../opening/learning.js';
import {NATIVE_WORDS} from '../oasis/roadCurriculum.js';
import {BEDOUIN_HERDS_DISTRICT,BEDOUIN_HERDS_WORDS} from '../oasis/bedouinHerdsCurriculum.js';
import {freshBedouinHerds,validateBedouinHerds,applyBedouinHerdsEvent,bedouinHerdsConversation,bedouinHerdsTurn,bedouinHerdsLine,bedouinHerdsReadings} from '../oasis/bedouinHerds.js';
import {canonicalBedouinHerdsCommand,bedouinHerdsCanWrite} from '../oasis/bedouinHerdsCommands.js';
import {BEDOUIN_HERDS_SPACES as spaces,BEDOUIN_HERDS_IDS as ids,BEDOUIN_HERDS_ART as assets,BEDOUIN_HERDS_CAST as cast,BEDOUIN_HERDS_STATIONS as stations,BEDOUIN_HERDS_GROUPS as groups} from '../oasis/bedouinHerdsPlaces.js';
import {bedouinHerdsAnimals,bedouinHerdsWaterStation,bedouinHerdsLeadStart,herdFeet,herdTerrainBlocked,HERDS_ESCORT_END,herdMoveIsAuthored,herdSamePlace} from '../oasis/bedouinHerdsWork.js';
import {projectBedouinHerdsSpace,projectBedouinHerdsMap,bedouinHerdsCarrying} from '../oasis/bedouinHerdsProjection.js';
import {BedouinHerdsWorkers} from '../../game/systems/BedouinHerdsWorkers.js';
import {NativeGridWalker,GRID_FEEL} from '../../game/systems/NativeGridWalker.js';
import {nativeSpaceBlocked} from '../oasis/nativePlaceTools.js';
import {buildOpeningPlacements,openingBlocked} from '../opening/placements.js';
let nonce=0;
const skipped=(id,variant='tree')=>{const s=freshBedouinHerds();applyBedouinHerdsEvent(s,{type:'skip',id,variant,minute:360},true);return validateBedouinHerds(s);};
// Taught modalities and the earlier Camp/Farmland facts are explicit fixtures.
// This is standalone controller/record proof, not Redux integration or a player/audio journey.
const fixture=(campHerds=freshBedouinHerds(),profile='reader',demo=false)=>{
 const opening=freshOpeningLearning();opening.profile=profile;opening.map='herdgate';opening.position={x:26,y:25,dir:'up'};
 opening.facts={farmlandMasterPassed:true,campWelcomePassed:true};
 const primary=profile==='beginner'?'listen':'read';opening.words=Object.fromEntries(BEDOUIN_HERDS_DISTRICT.words.map(id=>[id,{taughtAt:1,primary,modalities:{[primary]:{taughtAt:1}}}]));
 return {opening,oasisJourney:{campaign:{pages:['farmland']},campHerds},time:{totalGameMinutes:360,isPaused:false},settings:{reducedMotion:false},...(demo?{demo:{opening:structuredClone(opening)}}:{})};
};
const world=(initial=fixture(),demo=false)=>{
 let state=structuredClone(initial),player=null,halted=false;
 const w={state:()=>state,work:()=>state.oasisJourney.campHerds,opening:()=>demo?state.demo.opening:state.opening,halt:v=>{halted=v;},call:(e,physical={})=>{
  const command=canonicalBedouinHerdsCommand(state,e,demo,physical);if(command){applyBedouinHerdsEvent(w.work(),command,demo);expect(validateBedouinHerds(w.work())).toEqual(w.work());}return command;
 },at:(map,position)=>{Object.assign(w.opening(),{map,position});player=null;},reload:()=>{state=JSON.parse(JSON.stringify(state));state.oasisJourney.campHerds=validateBedouinHerds(state.oasisJourney.campHerds);player=null;},
 };
 w.player=()=>player||(player={map:w.opening().map,walker:new NativeGridWalker(w.opening().position,()=>false)});
 w.controller=()=>new BedouinHerdsWorkers(w.state,w.player,w.call,()=>halted,demo);
 w.near=(id,person=false)=>{
  for(const map of Object.keys(ids)){
   const m=projectBedouinHerdsSpace(map,w.work()),p=(person?m.people:m.objects).find(p=>p.id===id);if(!p)continue;
   const t=p.on?m.objects.find(o=>o.id===p.on):p,cells=[];
   for(let x=t.x;x<t.x+(t.w||1);x++)cells.push([x,t.y-1],[x,t.y+(t.h||1)]);
   for(let y=t.y;y<t.y+(t.h||1);y++)cells.push([t.x-1,y],[t.x+(t.w||1),y]);
   const point=cells.find(([x,y])=>!nativeSpaceBlocked(m,x,y)&&!m.people.some(p=>p.x===x&&p.y===y));
   expect(point,id+' clear approach').toBeTruthy();w.at(map,{x:point[0],y:point[1],dir:'up'});return;
  }
  throw new Error('Missing test subject: '+id);
 };
 return w;
};
const refuse=(w,e,physical={})=>{const before=structuredClone(w.state());w.call(e,physical);expect(w.state()).toEqual(before);};
const answer=(w,{wrong=false,token}={})=>{
 const s=w.work(),c=bedouinHerdsConversation(s),t=bedouinHerdsTurn(s),ctx={id:c.id,turn:s.turn};
 w.call({type:'hear',...ctx});for(const line of t.choices)w.call({type:'model',...ctx,line});if(t.repeat)w.call({type:'replay',...ctx,line:t.repeat});
 const selected=wrong?t.choices.find(id=>id!==t.answer):t.answer;
 const write=!wrong&&bedouinHerdsCanWrite(w.opening(),s);
 w.call({type:'answer',...ctx,mode:write?'written':'selected',...(write?{text:bedouinHerdsLine(selected,{...NATIVE_WORDS,...BEDOUIN_HERDS_WORDS}).ar}:{selected}),token:token||'herds:'+ ++nonce,at:nonce+1});
};
const agree=w=>{while(bedouinHerdsTurn(w.work()))answer(w);};
const beforeWork=(variant='tree',profile='reader')=>{
 const w=world(fixture(freshBedouinHerds(),profile));w.call({type:'start',variant});agree(w);
 for(const person of ['burhanroutescribe','anisfeedkeeper','sahlaherder']){w.near(person,true);w.call({type:'meet',person});agree(w);w.reload();}
 return w;
};
const walk=(w,done,{reload=true}={})=>{
 let c=w.controller();const trace=[],held=new Set();
 w.at('resttent',{x:13,y:12,dir:'up'});
 for(let tick=0;tick<2500&&!done(w.work());tick++){
  const before=w.work(),old=[{id:'herder',width:1,...before.herder},...bedouinHerdsAnimals(before)];c.tick(50);
  const entities=[{id:'herder',width:1,...w.work().herder},...bedouinHerdsAnimals(w.work())],taken=new Map();
  for(const p of [...entities,...c.physical().entityTargets])for(const f of herdFeet(p)){
   expect(herdTerrainBlocked(f.map,f.x,f.y),p.id+' terrain').toBe(false);
   const key=f.map+':'+f.x+','+f.y;expect(!taken.has(key)||taken.get(key)===p.id,p.id+' reserved overlap').toBe(true);taken.set(key,p.id);
   expect(c.occupied(f.map,f.x,f.y)).toBe(true);
  }
  for(const p of entities.filter(p=>p.id!=='herder'))expect(herdMoveIsAuthored(old.find(o=>o.id===p.id),p),p.id+' actual route transition').toBe(true);
  trace.push(entities);
  if(reload&&[35,260,650,1100].includes(tick)){w.reload();c=w.controller();held.add(tick);}
 }
 expect(done(w.work())).toBe(true);return {c,trace,reloads:held};
};
describe('bounded Herds conversations and actual escort controller',()=>{
 it('makes all twenty-one exchanges for either group and all three recorded modalities',()=>{
  for(const profile of ['reader','letters','beginner'])for(const variant of ['tree','rock']){
   const w=beforeWork(variant,profile);expect(w.work()).toMatchObject({phase:'fetch-feed',variant,collected:false,stock:{feed:4,water:2},progress:0});
   expect(w.work().attempts.filter(a=>a.correct)).toHaveLength(17);expect(w.work().repetitions).toBe(3);
   expect(w.work().attempts.filter(a=>a.mode==='written')).toHaveLength(profile==='beginner'?0:3);
   const s=skipped('work',variant);s.attempts=w.work().attempts;s.practised=w.work().practised;s.repetitions=w.work().repetitions;
   const end=world(fixture(s,profile));end.near(groups[variant].members[0]);end.call({type:'inspect',member:groups[variant].members[0]});end.near('suadwaterkeeper',true);end.call({type:'meet',person:'suadwaterkeeper'});agree(end);
   expect(end.work().reported).toBe(true);expect(end.work().attempts.filter(a=>a.correct)).toHaveLength(21);expect(end.work().repetitions).toBe(4);
   expect(end.work().attempts.filter(a=>a.mode==='written')).toHaveLength(profile==='beginner'?0:4);
   // The work arrival in this language-only check is an explicit fixture.
  }
 });
 it('requires the actual earlier facts, page, clear approach and taught current modality',()=>{
  for(const edit of [s=>delete s.opening.facts.farmlandMasterPassed,s=>delete s.opening.facts.campWelcomePassed,s=>s.oasisJourney.campaign.pages=[],s=>s.opening.map='resttent',s=>s.opening.position={x:27,y:25,dir:'up'}]){const s=fixture();edit(s);refuse(world(s),{type:'start',variant:'tree'});}
  const w=world();w.call({type:'start',variant:'rock'});
  for(const edit of [s=>delete s.opening.words.qati,s=>delete s.opening.words.qati.modalities.read,s=>s.opening.position={x:7,y:30,dir:'up'}]){const s=structuredClone(w.state());edit(s);refuse(world(s),{type:'hear',id:'gate',turn:0});}
  refuse(w,{type:'hear',id:'gate',turn:1});w.call({type:'hear',id:'gate',turn:0});expect(w.work().heard).toBe(true);
 });
 it('keeps wrong, duplicate and premature answers from moving animals or spending stock',()=>{
  const w=world();w.call({type:'start',variant:'rock'});answer(w,{wrong:true});expect(w.work().turn).toBe(0);expect(w.work().attempts[0].correct).toBe(false);
  const before=structuredClone(w.work());refuse(w,{type:'answer',id:'gate',turn:0,mode:'selected',selected:'chBehindRock',token:before.attempts[0].token,at:100});
  expect(w.work().stock).toEqual({feed:4,water:2});expect(bedouinHerdsAnimals(w.work())).toEqual(bedouinHerdsAnimals(freshBedouinHerds()));
  answer(w);answer(w);w.call({type:'hear',id:'gate',turn:2});for(const line of bedouinHerdsTurn(w.work()).choices)w.call({type:'model',id:'gate',turn:2,line});
  refuse(w,{type:'answer',id:'gate',turn:2,mode:'selected',selected:'dpRepeat',token:'no-repeat',at:100});
  refuse(w,{type:'collect-feed'});refuse(w,{type:'escort-step',progress:1});refuse(w,{type:'water-step',step:1});
 });
 it('resolves familiar writing to an authored ID and never saves raw text or calls it spoken evidence',()=>{
  const w=world();w.call({type:'start',variant:'tree'});for(let i=0;i<4;i++)answer(w);w.call({type:'hear',id:'gate',turn:4});
  const cmd=canonicalBedouinHerdsCommand(w.state(),{type:'answer',id:'gate',turn:4,mode:'written',text:'القطيع قريب من الشجرة',token:'written',at:100});
  expect(cmd).toMatchObject({selected:'chNearTree',mode:'written'});expect(cmd).not.toHaveProperty('text');w.call({...cmd,text:'القطيع قريب من الشجرة'});
  expect(JSON.stringify(w.work())).not.toContain('القطيع');expect(w.work().attempts.every(a=>!Object.hasOwn(a,'spoken')&&!Object.hasOwn(a,'text'))).toBe(true);
 });
 it('walks to the supported feed, spends it once, escorts each member across its real lane and returns the guide',()=>{
  for(const variant of ['tree','rock']){
   const w=beforeWork(variant),other=variant==='tree'?'rock':'tree',otherBefore=bedouinHerdsAnimals(w.work()).filter(a=>a.group===other),{c,trace,reloads}=walk(w,s=>s.phase==='water-work');
   expect(reloads.size).toBeGreaterThan(0);expect(w.work()).toMatchObject({arrived:true,progress:77,collected:true,stock:{feed:3,water:2},waterProgress:0,workMinute:360});
   expect(trace.some(t=>t.find(a=>a.id==='herder').map==='feedshelter')).toBe(true);
   for(const id of groups[variant].members){const places=new Set(trace.map(t=>t.find(a=>a.id===id).map));expect(places).toEqual(new Set(['grazingroute','waterstop']));}
   expect(trace.some(t=>t.find(a=>a.id===groups[variant].members[0]).map!==t.find(a=>a.id===groups[variant].members[1]).map)).toBe(true);
   for(const row of trace)expect(row.filter(a=>a.group===other)).toEqual(otherBefore);
   expect(w.work().herder).toEqual(bedouinHerdsWaterStation(variant));refuse(w,{type:'collect-feed'});refuse(w,{type:'water-step',minute:9999});
   w.state().time.totalGameMinutes++;c.tick(50);expect(w.work()).toMatchObject({waterProgress:1,stock:{feed:3,water:1}});expect(bedouinHerdsCarrying(w.work())).toBe(false);c.tick(50);expect(w.work().waterProgress).toBe(1);w.reload();
   w.state().time.totalGameMinutes++;w.controller().tick(50);expect(w.work().phase).toBe('inspect-herd');
   w.near(groups[variant].members[0]);w.call({type:'inspect',member:groups[variant].members[0]});w.near('suadwaterkeeper',true);w.call({type:'meet',person:'suadwaterkeeper'});agree(w);
   expect(w.work()).toMatchObject({reported:true,stock:{feed:3,water:1}});expect(w.work().attempts.filter(a=>a.correct)).toHaveLength(21);
   walk(w,s=>herdSamePlace(s.herder,stations.herder.home));expect(bedouinHerdsAnimals(w.work()).filter(a=>a.group===other)).toEqual(otherBefore);
  }
 },20000);
 it('reserves all three next feet squares, including the remote destination before a member crosses',()=>{
  const s=skipped('herder');s.collected=true;s.stock.feed=3;s.phase='escort';s.herder=bedouinHerdsLeadStart(s.variant);
  for(const x of [27,28,29]){const w=world(fixture(s));w.at('grazingroute',{x,y:20,dir:'left'});const c=w.controller(),before=structuredClone(w.work());for(let i=0;i<10;i++)c.tick(50);expect(w.work()).toEqual(before);expect(c.currentConvoy()).toBeNull();}
  s.progress=50;s.herder={map:'waterstop',x:9,y:20,dir:'right'};
  const w=world(fixture(s));w.at('waterstop',{x:6,y:20,dir:'left'});const c=w.controller(),before=structuredClone(w.work());for(let i=0;i<10;i++)c.tick(50);expect(w.work()).toEqual(before);
  w.at('resttent',{x:13,y:12,dir:'up'});refuse(w,{type:'escort-step',progress:51},{playerTarget:{map:'waterstop',x:6,y:20}});refuse(w,{type:'escort-step',progress:52});
  c.tick(50);expect(c.currentConvoy()).toBeTruthy();expect(c.occupied('waterstop',6,20)).toBe(true);
 });
 it('holds the same convoy frame, feed and water work under panels, paused time and a long delta',()=>{
  const s=skipped('herder');s.collected=true;s.stock.feed=3;s.phase='escort';s.herder=bedouinHerdsLeadStart(s.variant);const w=world(fixture(s));w.at('resttent',{x:13,y:12,dir:'up'});const c=w.controller();c.tick(50);c.tick(50);
  const before=structuredClone(w.work()),motion=c.currentConvoy(),elapsed=motion.elapsed;w.halt(true);c.tick(5000);expect(w.work()).toEqual(before);expect(motion.elapsed).toBe(elapsed);
  w.halt(false);w.state().time.isPaused=true;c.tick(5000);expect(motion.elapsed).toBe(elapsed);w.state().time.isPaused=false;c.tick(5000);expect(motion.elapsed-elapsed).toBe(50);
  const work=skipped('work');work.phase='water-work';work.watered=false;work.waterProgress=0;work.stock.water=2;work.inspected=false;const end=world(fixture(work));end.state().time.totalGameMinutes=350;end.controller().tick(50);expect(end.work().workMinute).toBe(350);expect(end.work().waterProgress).toBe(0);
  end.halt(true);end.state().time.totalGameMinutes++;end.controller().tick(5000);expect(end.work().waterProgress).toBe(0);end.halt(false);end.controller().tick(50);expect(end.work().waterProgress).toBe(1);
 });
 it('keeps forged coordinates, wrong directions and late demo skips from repeating the outcome',()=>{
  const w=world(fixture(skipped('herder')));const p=w.work().herder;
  for(const e of [{type:'worker-step',map:p.map,x:p.x+2,y:p.y,dir:'right'},{type:'worker-step',map:p.map,x:p.x+1,y:p.y,dir:'left'},{type:'worker-warp',map:'feedshelter',x:8,y:9,dir:'up'},{type:'escort-arrived',minute:9999},{type:'water-step',step:2,minute:9999}])refuse(w,e);
  const end=skipped('reading','rock'),demo=world(fixture(end,'reader',true),true),normal=JSON.stringify(demo.state().opening),before=structuredClone(demo.work());
  for(const id of ['gate','scribe','supply','herder','work','report'])demo.call({type:'skip',id,variant:'tree'});
  expect(demo.work()).toEqual(before);expect(JSON.stringify(demo.state().opening)).toBe(normal);expect(demo.work().attempts).toEqual([]);expect(demo.work().practised).toEqual([]);
 });
 it('drops stale convoy reservations and display after a district reset',()=>{
  const s=skipped('herder');s.collected=true;s.stock.feed=3;s.phase='escort';s.herder=bedouinHerdsLeadStart(s.variant);const w=world(fixture(s));w.at('resttent',{x:13,y:12,dir:'up'});const c=w.controller();c.tick(50);
  expect(c.occupied('grazingroute',29,20)).toBe(true);w.state().oasisJourney.campHerds=freshBedouinHerds();expect(c.currentConvoy()).toBeNull();expect(c.occupied('grazingroute',29,20)).toBe(false);
  c.tick(50);expect(w.work()).toEqual(freshBedouinHerds());expect(c.convoy).toBeNull();
 });
 it('uses all six native walking cells, freezes actual motion and holds the source side until a remote crossing commits',()=>{
  const s=skipped('herder');s.collected=true;s.stock.feed=3;s.phase='escort';s.herder=bedouinHerdsLeadStart(s.variant);
  const w=world(fixture(s));w.at('resttent',{x:13,y:12,dir:'up'});const c=w.controller(),frames=new Set();c.tick(50);
  for(let i=0;i<6;i++){
   const animal=c.displayAnimal('herds-tree-front','grazingroute');frames.add(animal.nativeFrame);
   expect(animal.asset).toBe('camp-herds-camel-walk-right');expect(animal.frames).toBe(6);expect(c.displayWorker('grazingroute').carryAsset).toBe('camp-herds-held-feed');
   if(i<5)c.tick(50);
  }
  expect([...frames]).toEqual([0,1,2,3,4,5]);const held=structuredClone(c.displayAnimal('herds-tree-front','grazingroute'));
  w.halt(true);c.tick(50);expect(c.displayAnimal('herds-tree-front','grazingroute')).toEqual(held);w.halt(false);
  w.state().settings.reducedMotion=true;expect(c.displayAnimal('herds-tree-front','grazingroute').nativeFrame).toBe(0);expect(c.displayWorker('grazingroute').frame).toBe(0);
  s.progress=50;s.herder={map:'waterstop',x:9,y:20,dir:'right'};const crossing=world(fixture(s));crossing.at('resttent',{x:13,y:12,dir:'up'});const transfer=crossing.controller();transfer.tick(50);transfer.tick(50);
  expect(transfer.displayAnimal('herds-tree-front','grazingroute')).toMatchObject({x:76,y:20});expect(transfer.displayAnimal('herds-tree-front','waterstop')).toBeNull();
  for(const x of [4,5,6])expect(transfer.occupied('waterstop',x,20)).toBe(true);
  for(let i=0;i<5;i++)transfer.tick(50);
  expect(crossing.work().progress).toBe(51);expect(transfer.displayAnimal('herds-tree-front','grazingroute')).toBeNull();expect(transfer.displayAnimal('herds-tree-front','waterstop')).toMatchObject({x:4,y:20});
  crossing.reload();const restored=crossing.controller();expect(restored.currentConvoy()).toBeNull();expect(restored.displayAnimal('herds-tree-front','waterstop')).toMatchObject({x:4,y:20});
 });
 it('requires actual arrival inspection, each supported comparison and each remembered person',()=>{
  const w=world(fixture(skipped('work','tree')));refuse(w,{type:'inspect',member:'herds-tree-front'});w.near('herds-tree-front');refuse(w,{type:'inspect',member:'herds-rock-front'});w.call({type:'inspect',member:'herds-tree-front'});w.near('suadwaterkeeper',true);w.call({type:'meet',person:'suadwaterkeeper'});agree(w);
  for(const r of bedouinHerdsReadings(w.work())){
   const obj={shapes:'herds-keeper-confirm',comparison:'herds-request-record',position:'herds-rock-front',water:'herds-tree-front'}[r.id];w.at('resttent',{x:13,y:12,dir:'up'});refuse(w,{type:'reading-model',id:r.id,line:r.models[0]});w.near(obj);
   for(const line of r.models)w.call({type:'reading-model',id:r.id,line});refuse(w,{type:'reading',id:r.id,selected:r.models.find(id=>id!==r.answer)});w.call({type:'reading',id:r.id,selected:r.answer});expect(w.work().readings).toContain(r.id);
  }
  refuse(w,{type:'return',id:'host'});w.near('madihahost',true);w.call({type:'return',id:'host'});expect(w.work().returns).toEqual(['host']);w.call({type:'personal',id:'follow',text:'private name'});expect(w.work().personal).toBe('follow');
  w.near('herds-rest-bench');w.call({type:'rest'});expect(w.work().rested).toBe(true);refuse(w,{type:'discover'});w.near('herds-keeper-discovery');w.call({type:'discover'});expect(w.work().discovery).toBe(true);
 });
 it('projects four animals once across split transfers, with exact current collision and supported stock variants',()=>{
  const compiled=buildOpeningPlacements({spaces,ids,assets,cast}),before=JSON.stringify(compiled.maps);
  for(const variant of ['tree','rock'])for(const progress of [0,44,45,50,51,56,57,77]){
   const s=skipped('herder',variant);s.collected=true;s.stock.feed=3;s.phase='escort';s.progress=progress;s.herder=progress===77?{...bedouinHerdsWaterStation(variant),dir:'up'}:progress===0?bedouinHerdsLeadStart(variant):null;
   if(!s.herder){const end=bedouinHerdsAnimals(s);s.herder=progress<45?{map:'grazingroute',x:32+progress,y:groups[variant].home.y,dir:'right'}:{map:'waterstop',x:progress-41,y:groups[variant].home.y,dir:'right'};}
   const maps=Object.fromEntries(Object.keys(ids).map(id=>[id,projectBedouinHerdsMap(compiled.maps[id],s,compiled.maps)]));
   expect(Object.values(maps).flatMap(m=>m.interactions.filter(o=>o.herdMember))).toHaveLength(4);expect(Object.values(maps).flatMap(m=>m.people.filter(p=>p.id==='sahlaherder'))).toHaveLength(1);
   for(const [id,map]of Object.entries(maps)){
    const space=projectBedouinHerdsSpace(id,s);
    for(let y=0;y<space.h;y++)for(let x=0;x<space.w;x++)expect(openingBlocked(map,x,y,false)).toBe(nativeSpaceBlocked(space,x,y));
   }
  }
  expect(JSON.stringify(compiled.maps)).toBe(before);
 },20000);
 it('rejects inconsistent restored phases, stock, convoy, turns and copied evidence before changing current state',()=>{
  const good=skipped('reading','rock');expect(validateBedouinHerds(undefined)).toEqual(freshBedouinHerds());
  for(const edit of [s=>s.variant='unknown',s=>s.progress=76,s=>s.stock.feed=4,s=>s.waterProgress=1,s=>s.herder={map:'waterstop',x:34,y:30,dir:'right'},s=>s.inspected=false,s=>s.turn=1,s=>s.readingModels={},s=>s.attempts=[{id:'report',turn:0,mode:'spoken'}]]){const bad=structuredClone(good);edit(bad);expect(()=>validateBedouinHerds(bad)).toThrow();}
 });
});
