import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {BEDOUIN_STORIES_DISTRICT} from '../src/data/oasis/bedouinStoriesCurriculum.js';
import {BEDOUIN_STORIES_IDS as ids,BEDOUIN_STORIES_STATIONS as stations} from '../src/data/oasis/bedouinStoriesPlaces.js';
import {nativeSpaceBlocked} from '../src/data/oasis/nativePlaceTools.js';
import {freshBedouinStories,validateBedouinStories,applyBedouinStoriesEvent,bedouinStoriesConversation,bedouinStoriesTurn,bedouinStoriesLine,bedouinStoriesReadings,STORIES_RETURNS} from '../src/data/oasis/bedouinStories.js';
import {canonicalBedouinStoriesCommand,bedouinStoriesCanWrite} from '../src/data/oasis/bedouinStoriesCommands.js';
import {projectBedouinStoriesSpace} from '../src/data/oasis/bedouinStoriesProjection.js';
import {storiesSame} from '../src/data/oasis/bedouinStoriesWork.js';
import {BedouinStoriesWorkers} from '../src/game/systems/BedouinStoriesWorkers.js';
// Prior completion, teaching, media acknowledgements, approach/camera squares and
// two new clock minutes are source fixtures, not earned normal learning or browser play.
export function storiesStoryFixture(variant='stripes',profile='reader'){
 const modality=profile==='beginner'?'listen':'read';
 return {opening:{profile,map:'storycircle',position:{x:32,y:30,dir:'down'},facts:{campWeaversPassed:true},words:Object.fromEntries(BEDOUIN_STORIES_DISTRICT.words.map(id=>[id,{taughtAt:1,primary:modality,modalities:{[modality]:{taughtAt:1}}}]))},oasisJourney:{campaign:{pages:['farmland']},campWeavers:{reported:true,work:{reported:true,design:variant,output:'displayed'}},campStories:freshBedouinStories()},time:{totalGameMinutes:400,isPaused:false},settings:{reducedMotion:false}};
}
export function exerciseStoriesStory(variant='stripes',profile='reader',{wrong=true}={}){
 let state=storiesStoryFixture(variant,profile),controller,ticks=0,nonce=0;
 const snapshots={},trace=[],restores=[],earlierWeavers=structuredClone(state.oasisJourney.campWeavers),earlierWords=structuredClone(state.opening.words);
 const s=()=>state.oasisJourney.campStories,o=()=>state.opening;
 const command=(e,physical={})=>{
  const event=canonicalBedouinStoriesCommand(state,e,false,physical);
  if(!event||!applyBedouinStoriesEvent(s(),event))return false;
  assert.deepEqual(validateBedouinStories(s()),s());return true;
 };
 const at=(map,p)=>Object.assign(o(),{map,position:{...p}});
 const near=(id,person=false)=>{
  for(const map of Object.keys(ids)){
   const place=projectBedouinStoriesSpace(map,s().work,s().personal),target=(person?place.people:place.objects).find(p=>p.id===id);if(!target)continue;
   const t=target.on?place.objects.find(p=>p.id===target.on):target,cells=[];
   for(let x=t.x;x<t.x+(t.w||1);x++)cells.push([x,t.y-1],[x,t.y+(t.h||1)]);
   for(let y=t.y;y<t.y+(t.h||1);y++)cells.push([t.x-1,y],[t.x+(t.w||1),y]);
   const p=cells.find(([x,y])=>!nativeSpaceBlocked(place,x,y)&&!place.people.some(n=>n.x===x&&n.y===y));assert(p,id+' approach');at(map,{x:p[0],y:p[1],dir:'up'});return;
  }
  throw Error('Missing source account subject '+id);
 };
 const restore=reason=>{const old=structuredClone(s());state=JSON.parse(JSON.stringify(state));state.oasisJourney.campStories=validateBedouinStories(s());controller=new BedouinStoriesWorkers(()=>state,()=>null,command);assert.deepEqual(s(),old);restores.push({reason,phase:s().phase,workPhase:s().work.phase,turn:s().turn,progress:s().work.progress,ticks});};
 const reply=(wrongReply=false)=>{
  const c=bedouinStoriesConversation(s()),t=bedouinStoriesTurn(s()),ctx={id:c.id,turn:s().turn,revision:s().revision};assert(c&&t);
  assert(command({type:'hear',...ctx}));const written=bedouinStoriesCanWrite(o(),s());
  if(!written)for(const line of t.choices)assert(command({type:'model',line,...ctx}));
  if(t.repeat)assert(command({type:'replay',line:t.repeat,...ctx}));
  const selected=wrongReply?t.choices.find(id=>id!==t.answer):t.answer;
  assert(command({type:'answer',mode:written?'written':'selected',...(written?{text:bedouinStoriesLine(selected).ar}:{selected}),token:'source-stories:'+ ++nonce,at:nonce+1,...ctx}));
 };
 const agree=()=>{while(bedouinStoriesTurn(s()))reply();};
 const capture=(id,map='storycircle',player={x:33,y:27,dir:'up'})=>snapshots[id]={story:structuredClone(s()),map,player,evidence:'Actual canonical source accounts/work; prior pass/display/page, teaching, media acknowledgements, approach/camera squares and two new minutes are fixtures, not normal browser or human learning.'};
 near('husamcirclehost',true);assert(command({type:'start'}));
 if(wrong){reply(true);restore('wrong description remains before a corrected reply');}agree();
 for(const person of ['yusrastoryteller','arwawitness','burhanrecorder']){
  near(person,true);assert(command({type:'meet',person}));reply();restore('partial '+person+' exchange');agree();
 }
 assert.equal(s().phase,'ready-to-gather');near('husamcirclehost',true);assert(command({type:'start-accounts'}));capture('gathering');at('quietstorytent',{x:13,y:12,dir:'up'});controller=new BedouinStoriesWorkers(()=>state,()=>null,command);
 const tick=()=>{const before=structuredClone(s().work);controller.tick(50);ticks++;assert.deepEqual(validateBedouinStories(s()),s());if(JSON.stringify(before)!==JSON.stringify(s().work))trace.push({tick:ticks,phase:s().phase,work:structuredClone(s().work)});};
 while(s().work.phase==='gathering'&&ticks<3000){tick();if([70,150,230].includes(ticks))restore('reserved witness/recorder commute');}
 assert.equal(s().work.phase,'await-comparison');near('burhanrecorder',true);assert(command({type:'meet',person:'burhanrecorder'}));
 if(wrong){reply(true);restore('wrong account owner remains before its correction');}agree();capture('corrected');
 at('quietstorytent',{x:13,y:12,dir:'up'});tick();assert.equal(s().work.phase,'recording');
 state.time.totalGameMinutes++;tick();assert.equal(s().work.progress,1);capture('partial-record');restore('one of two record steps');state.time.totalGameMinutes++;tick();assert.equal(s().work.phase,'await-check');capture('revised');
 near('stories-shared-account-card');assert(command({type:'inspect-record'}));capture('checked','storycircle',{...o().position});restore('player check before recorder return');at('quietstorytent',{x:13,y:12,dir:'up'});
 for(let i=0;i<100&&!storiesSame(s().work.actors.recorder,stations.recorder.report);i++)tick();
 assert(storiesSame(s().work.actors.recorder,stations.recorder.report));capture('at-report');near('husamcirclehost',true);assert(command({type:'meet',person:'husamcirclehost'}));agree();assert(s().reported);capture('reported');
 for(const r of bedouinStoriesReadings(s())){near(r.object);for(const line of r.models)assert(command({type:'reading-model',id:r.id,line}));assert(command({type:'reading',id:r.id,selected:r.answer}));}
 for(const[id,person]of Object.entries(STORIES_RETURNS)){near(person,true);assert(command({type:'return',id}));}
 near('nabilareflector',true);assert(command({type:'personal',id:'colour'}));const attempts=structuredClone(s().attempts);assert(command({type:'personal',id:'material'}));assert.deepEqual(s().attempts,attempts);
 near('stories-quiet-bench');assert(command({type:'rest'}));near('stories-overlooked-detail-card');assert(command({type:'discover'}));restore('finished examples, changed personal focus and remembered people');capture('remembered','quietstorytent',{x:13,y:12,dir:'up'});capture('personal','recordtent',{x:13,y:12,dir:'up'});
 assert.equal(s().readings.length,4);assert.equal(s().returns.length,6);assert.equal(s().work.progress,2);assert.deepEqual(state.oasisJourney.campWeavers,earlierWeavers);assert.deepEqual(state.opening.words,earlierWords);
 return {sourceExerciseOnly:true,variant,profile,state,snapshots,trace,restores,ticks,correctReplies:s().attempts.filter(a=>a.correct).length,wrongReplies:s().attempts.filter(a=>!a.correct).length,writtenReplies:s().attempts.filter(a=>a.mode==='written').length,repetitions:s().repetitions,earlierWeaversAndTeachingUnchanged:true};
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const branches={};for(const profile of ['reader','letters','beginner'])for(const variant of ['stripes','checks'])branches[profile+'-'+variant]=exerciseStoriesStory(variant,profile);
 process.stdout.write(JSON.stringify({sourceExerciseOnly:true,branches}));
}
