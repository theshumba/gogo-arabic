// Construction exercise only: earlier page, taught words, model ends and camera poses are fixtures.
import {buildOpeningPlacements,openingBlocked} from '../src/data/opening/placements.js';
import {BEDOUIN_WELCOME_SPACES as spaces,BEDOUIN_WELCOME_IDS as ids,BEDOUIN_WELCOME_ART as assets,BEDOUIN_WELCOME_CAST as cast,BEDOUIN_WELCOME_STATIONS as stations} from '../src/data/oasis/bedouinWelcomePlaces.js';
import {freshOpeningLearning} from '../src/data/opening/learning.js';
import {freshOasisJourney} from '../src/data/oasis/journey.js';
import {freshBedouinWelcome,applyBedouinWelcomeEvent,validateBedouinWelcome,bedouinWelcomeConversation,bedouinWelcomeTurn} from '../src/data/oasis/bedouinWelcome.js';
import {BEDOUIN_WELCOME_TALK_WORDS,canonicalBedouinWelcomeCommand} from '../src/data/oasis/bedouinWelcomeCommands.js';
import {projectBedouinWelcomeMap,projectBedouinWelcomeSpace} from '../src/data/oasis/bedouinWelcomeProjection.js';
import {bedouinWelcomeWorkerAt} from '../src/data/oasis/bedouinWelcomeWork.js';
import {BedouinWelcomeWorkers} from '../src/game/systems/BedouinWelcomeWorkers.js';
import {NativeGridWalker} from '../src/game/systems/NativeGridWalker.js';
import {nativeSpaceBlocked} from '../src/data/oasis/nativePlaceTools.js';

const full=buildOpeningPlacements({spaces,ids,assets,cast}),data={...full,maps:Object.fromEntries(Object.keys(ids).map(id=>[id,full.maps[id]]))},states={},traces={};
const assert=(condition,message)=>{if(!condition)throw new Error(message);};
const capture=(id,s,mapId,point)=>{
 const map=projectBedouinWelcomeMap(data.maps[mapId],s.oasisJourney.campWelcome,data.maps);
 assert(!openingBlocked(map,point.x,point.y),'Unsafe construction camera pose: '+id);
 map.review={composition:'saved-state construction with real physical controller; pending owner review',language:'pending-native-review',audio:'not-authored'};
 states[id]={map,player:point,constructionOnly:true};
};
let nonce=0;
for(const variant of ['rania','munira']){
 const opening=freshOpeningLearning();opening.profile='reader';opening.facts.farmlandMasterPassed=true;
 opening.words=Object.fromEntries(BEDOUIN_WELCOME_TALK_WORDS.map(id=>[id,{taughtAt:1,primary:'read',modalities:{read:{taughtAt:1}}}]));
 const oasisJourney=freshOasisJourney();oasisJourney.campaign.met=['oasis_village','ancient_library','desert_marketplace','farmland'];oasisJourney.campaign.pages=[...oasisJourney.campaign.met];
 const state={opening,oasisJourney,time:{totalGameMinutes:360,isPaused:false}};
 const emit=(e,physical)=>{
  const canonical=canonicalBedouinWelcomeCommand(state,e,false,physical);
  if(canonical){applyBedouinWelcomeEvent(state.oasisJourney.campWelcome,canonical);state.oasisJourney.campWelcome=validateBedouinWelcome(state.oasisJourney.campWelcome);}
  if(canonical&&['worker-step','worker-warp'].includes(e.type))traces[variant].push({type:canonical.type,role:canonical.role,map:canonical.map,x:canonical.x,y:canonical.y,dir:canonical.dir});
 };
 traces[variant]=[];
 const near=person=>{
  for(const mapId of Object.keys(ids)){
   const m=projectBedouinWelcomeSpace(mapId,state.oasisJourney.campWelcome),p=m.people.find(p=>p.id===person);
   if(!p)continue;
   const point=[{x:p.x,y:p.y+1,dir:'up'},{x:p.x+1,y:p.y,dir:'left'},{x:p.x,y:p.y-1,dir:'down'},{x:p.x-1,y:p.y,dir:'right'}].find(q=>!nativeSpaceBlocked(m,q.x,q.y)&&!m.people.some(p=>p.x===q.x&&p.y===q.y));
   assert(point,'No clear conversation position');Object.assign(opening,{map:mapId,position:point});return;
  }
  throw new Error('Missing current Camp person');
 };
 near('sahmhost');emit({type:'start',variant});
 for(const role of ['host','guest','custodian','maker']){
  if(role!=='host'){const person={guest:stations[variant].person,custodian:'nahlacustodian',maker:'qudamamaker'}[role];near(person);emit({type:'meet',person});}
  const c=bedouinWelcomeConversation(state.oasisJourney.campWelcome);assert(c.id===role,'Unexpected conversation');
  for(let n=c.turns.length;n>0;n--){const s=state.oasisJourney.campWelcome,t=bedouinWelcomeTurn(s),context={id:c.id,turn:s.turn};emit({type:'hear',...context});for(const line of t.choices)emit({type:'model',...context,line});if(t.repeat)emit({type:'replay',...context,line:t.repeat});emit({type:'answer',...context,mode:'selected',selected:t.answer,token:'construction:'+ ++nonce,at:1700000000000+nonce});}
 }
 Object.assign(opening,{map:'welcomecircle',position:{x:39,y:23,dir:'down'}});
 const controller=new BedouinWelcomeWorkers(()=>state,()=>({map:opening.map,walker:new NativeGridWalker(opening.position,()=>false)}),emit);
 let makerPose=false,guestPose=false;
 const walk=done=>{
  for(let tick=0;tick<1800&&!done();tick++){
   controller.tick(50);
   const s=state.oasisJourney.campWelcome,moves=role=>traces[variant].filter(e=>e.role===role&&e.type==='worker-step').length;
   for(const [role,name]of [['maker','maker-route'],[variant,'guest-route']]){
    if(variant!=='munira'||(role==='maker'?makerPose:guestPose)||moves(role)<8)continue;
    const p=s.workers[role],map=projectBedouinWelcomeSpace(p.map,s),q=[{x:p.x,y:p.y+2,dir:'up'},{x:p.x+2,y:p.y,dir:'left'},{x:p.x-2,y:p.y,dir:'right'}].find(q=>!nativeSpaceBlocked(map,q.x,q.y)&&!map.people.some(n=>n.x===q.x&&n.y===q.y));
    assert(q,'No clear saved-route view');capture(name,state,p.map,q);if(role==='maker')makerPose=true;else guestPose=true;
   }
  }
  assert(done(),'Camp physical controller did not finish its reserved route');
 };
 walk(()=>state.oasisJourney.campWelcome.phase==='shade-work');
 if(variant==='munira')capture('shade-loose',state,'meetingshelter',{x:26,y:20,dir:'up'});
 state.time.totalGameMinutes++;controller.tick(50);
 assert(state.oasisJourney.campWelcome.shadeProgress===1,'First shade stage missing');
 if(variant==='munira')capture('shade-working',state,'meetingshelter',{x:26,y:20,dir:'up'});
 state.time.totalGameMinutes++;controller.tick(50);
 walk(()=>state.oasisJourney.campWelcome.phase==='seated');
 capture('gathering-'+variant,state,'meetingshelter',{x:26,y:20,dir:'up'});
 near('firyalscribe');emit({type:'report'});assert(state.oasisJourney.campWelcome.reported,'Separate report missing');
 walk(()=>bedouinWelcomeWorkerAt(state.oasisJourney.campWelcome,'maker','home'));
 if(variant==='munira')capture('reported',state,'meetingshelter',{x:26,y:20,dir:'up'});
 const s=state.oasisJourney.campWelcome;
 assert(s.attempts.length===19&&s.repetitions===4,'Conversation events missing');
 assert(s.workers[variant==='rania'?'munira':'rania'].map==='guesttent','An uninvited guest moved');
}
const proof={scope:'unregistered physical controller and saved-state scene construction, not browser play',fixtures:['four prior pages/master pass','reader word teaching','completed model events','construction camera/player poses'],variants:Object.fromEntries(Object.entries(traces).map(([variant,trace])=>[variant,{workerSteps:trace.filter(e=>e.type==='worker-step').length,workerWarps:trace.filter(e=>e.type==='worker-warp').length,correctConversationTurns:19,replayAcknowledgements:4,chosenGuestOnly:true,makerReturnedHome:true}])),constructionStates:Object.keys(states),releaseReady:false};
console.log(JSON.stringify({data,states,proof}));
