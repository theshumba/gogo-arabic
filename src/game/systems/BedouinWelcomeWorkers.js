import {NativeGridWalker,GRID_FEEL} from './NativeGridWalker.js';
import {BEDOUIN_WELCOME_SPACES as spaces,BEDOUIN_WELCOME_STATIONS as stations} from '../../data/oasis/bedouinWelcomePlaces.js';
import {bedouinWelcomeWorkerRoute,bedouinWelcomeWorkerAt} from '../../data/oasis/bedouinWelcomeWork.js';
import {bedouinWelcomeWorkerActive} from '../../data/oasis/bedouinWelcomeCommands.js';
import {bedouinWelcomePose} from '../../data/oasis/bedouinWelcomeProjection.js';
import {nativeSpaceBlocked} from '../../data/oasis/nativePlaceTools.js';

const residents=new Set(Object.values(stations).map(t=>t.person));
const portals=map=>spaces[map].objects.flatMap(o=>[...(o.warp?[{x:o.x,y:o.y}]:[]),...(o.doors||[]).map(d=>({x:d.x,y:d.y}))]);
export class BedouinWelcomeWorkers{
 constructor(state,player,command,halted=()=>false,demo=false){this.state=state;this.player=player;this.command=command;this.halted=halted;this.demo=demo;this.walkers=new Map();this.maps=new Map();this.turns=new Map();this.goals=new Map();this.workElapsed=0;}
 available(){const state=this.state();return this.demo||Boolean(state.opening?.facts?.farmlandMasterPassed&&state.oasisJourney.campaign?.pages.includes('farmland'));}
 snapshot(id){return this.state().oasisJourney.campWelcome.workers[id];}
 currentWalker(id){
  const p=this.snapshot(id),w=this.walkers.get(id);
  return w&&this.maps.get(id)===p.map&&w.position.x===p.x&&w.position.y===p.y&&(!w.motion||bedouinWelcomeWorkerActive(this.state().oasisJourney.campWelcome,id))?w:null;
 }
 physical(){
  const player=this.player();
  return {halted:this.halted(),player:player?{map:player.map,...player.walker.position}:null,playerTarget:player?.walker.motion?{map:player.map,...player.walker.motion.to}:null,
   workerTargets:Object.keys(stations).flatMap(role=>{const w=this.currentWalker(role);return w?.motion?[{role,map:this.maps.get(role),...w.motion.to}]:[];}),
  };
 }
 occupied(map,x,y,except=null){
  if(spaces[map]?.people.some(p=>!residents.has(p.id)&&p.x===x&&p.y===y))return true;
  for(const id of Object.keys(stations)){
   if(id===except)continue;const p=this.snapshot(id),w=this.currentWalker(id);
   if(p.map===map&&(p.x===x&&p.y===y||w?.motion?.to.x===x&&w?.motion?.to.y===y))return true;
  }
  return false;
 }
 blocked(id,map,x,y){
  const player=this.player();
  return nativeSpaceBlocked(spaces[map],x,y)||this.occupied(map,x,y,id)||player?.map===map&&(player.walker.position.x===x&&player.walker.position.y===y||player.walker.motion?.to.x===x&&player.walker.motion?.to.y===y);
 }
 emit(event){return this.command(event,this.physical());}
 tick(delta){
  if(!this.state().oasisJourney.campWelcome||!this.available()||this.state().time?.isPaused||this.halted())return;
  const dt=Number.isFinite(delta)?Math.max(0,Math.min(delta,50)):0;
  if(!dt)return;
  for(const id of Object.keys(stations)){
   const p=this.snapshot(id);let w=this.currentWalker(id);
   if(!w||!w.motion&&!this.turns.has(id)&&w.position.dir!==p.dir){
    this.maps.set(id,p.map);this.turns.delete(id);
    w=new NativeGridWalker(p,(x,y)=>this.blocked(id,p.map,x,y),position=>this.emit({type:'worker-step',role:id,map:p.map,...position}));
    this.walkers.set(id,w);
   }
   const s=this.state().oasisJourney.campWelcome;
   if(!bedouinWelcomeWorkerActive(s,id)){w.path=[];w.motion=null;this.turns.delete(id);this.goals.delete(id);continue;}
   const goal=bedouinWelcomeWorkerRoute(s,id),key=JSON.stringify(goal);
   if(this.goals.get(id)!==key){this.goals.set(id,key);w.path=[];this.turns.delete(id);}
   if(!w.motion&&!w.path.length&&(w.position.x!==goal.x||w.position.y!==goal.y)){
    const map=spaces[p.map];
    w.walkTo(goal,map.w,map.h,(x,y)=>portals(p.map).some(t=>t.x===x&&t.y===y&&(!goal.warp||x!==goal.x||y!==goal.y)));
   }
   w.tick(dt);
   if(!w.motion&&!w.path.length&&w.position.x===goal.x&&w.position.y===goal.y){
    if(w.position.dir!==goal.dir){
     const left=(this.turns.get(id)??GRID_FEEL.turnMs)-dt;
     if(left<=0){this.turns.delete(id);w.position.dir=goal.dir;w.arrived({...w.position});}else this.turns.set(id,left);
    }else if(goal.warp)this.emit({type:'worker-warp',role:id,map:goal.warp.to,x:goal.warp.x,y:goal.warp.y,dir:goal.warp.dir});
   }
  }
  const s=this.state().oasisJourney.campWelcome;
  if(s.phase==='maker-walking'&&bedouinWelcomeWorkerAt(s,'maker'))this.emit({type:'maker-arrived'});
  else if(s.phase==='shade-work'&&bedouinWelcomeWorkerAt(s,'maker'))this.emit({type:'secure-shade',role:'maker'});
  if(s.phase==='guest-walking'&&bedouinWelcomeWorkerAt(s,s.variant,'seat'))this.emit({type:'seat',guest:s.variant});
  this.workElapsed=bedouinWelcomePose(this.state().oasisJourney.campWelcome,'maker')?(this.workElapsed+dt)%(4*GRID_FEEL.stepMs):0;
 }
 display(person,map){
  const id=Object.keys(stations).find(id=>stations[id].person===person);
  if(!id||!this.available())return null;
  const w=this.currentWalker(id);
  const poseAsset=bedouinWelcomePose(this.state().oasisJourney.campWelcome,id);
  return w&&this.maps.get(id)===map?{...w.display,...(poseAsset?{poseAsset,poseFrame:id==='maker'&&!this.state().settings?.reducedMotion?Math.floor(this.workElapsed/GRID_FEEL.stepMs):0}:{}),dir:this.turns.has(id)?bedouinWelcomeWorkerRoute(this.state().oasisJourney.campWelcome,id).dir:w.position.dir}:null;
 }
}
