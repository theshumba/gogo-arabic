import {NativeGridWalker,GRID_FEEL} from './NativeGridWalker.js';
import {BEDOUIN_WEAVERS_SPACES as spaces,BEDOUIN_WEAVERS_STATIONS as stations} from '../../data/oasis/bedouinWeaversPlaces.js';
import {bedouinWeaversWorkerActive,bedouinWeaversWorkerRoute,weaversPortals,weaversSame,weaversTerrainBlocked} from '../../data/oasis/bedouinWeaversWork.js';
import {bedouinWeaversWorkAvailable,bedouinWeaversReserved} from '../../data/oasis/bedouinWeaversWorkCommands.js';
import {bedouinWeaversCarry,bedouinWeaversPose} from '../../data/oasis/bedouinWeaversProjection.js';
export class BedouinWeaversWorkers{
 constructor(state,player,command,halted=()=>false,demo=false){this.state=state;this.player=player;this.command=command;this.halted=halted;this.demo=demo;this.walker=null;this.walkerMap=null;this.goal=null;this.turnRemaining=null;this.poseElapsed=0;}
 work(){return this.state().oasisJourney?.campWeavers?.work||null;}
 available(){return bedouinWeaversWorkAvailable(this.state(),this.demo);}
 currentWalker(){
  const s=this.work(),w=this.walker;
  return s&&w&&this.walkerMap===s.maker.map&&w.position.x===s.maker.x&&w.position.y===s.maker.y&&(!w.motion||bedouinWeaversWorkerActive(s))?w:null;
 }
 physical(){
  const p=this.player(),w=this.currentWalker();
  return {halted:this.halted(),player:p?{map:p.map,...p.walker.position}:null,playerTarget:p?.walker.motion?{map:p.map,...p.walker.motion.to}:null,entityTargets:w?.motion?[{id:'weaver',map:this.walkerMap,...w.motion.to}]:[]};
 }
 occupied(map,x,y){const s=this.work();return Boolean(s&&(s.maker.map===map&&s.maker.x===x&&s.maker.y===y||this.physical().entityTargets.some(p=>p.map===map&&p.x===x&&p.y===y)));}
 blocked(map,x,y){return weaversTerrainBlocked(map,x,y)||bedouinWeaversReserved(this.state(),this.work(),this.physical(),{map,x,y},true,this.demo);}
 emit(e){return this.command(e,this.physical());}
 tick(delta){
  if(!this.work()||!this.available()||this.state().time?.isPaused||this.halted())return;
  const dt=Number.isFinite(delta)?Math.max(0,Math.min(delta,50)):0;if(!dt)return;
  this.poseElapsed=(this.poseElapsed+dt)%800;
  let s=this.work();
  if(bedouinWeaversWorkerActive(s)){
   const p=s.maker;let w=this.currentWalker();
   if(!w||!w.motion&&this.turnRemaining===null&&w.position.dir!==p.dir){
    this.walkerMap=p.map;this.turnRemaining=null;
    w=new NativeGridWalker(p,(x,y)=>this.blocked(p.map,x,y),position=>this.emit({type:'worker-step',map:p.map,...position}));this.walker=w;
   }
   const goal=bedouinWeaversWorkerRoute(s),key=JSON.stringify(goal);
   if(this.goal!==key){this.goal=key;w.path=[];this.turnRemaining=null;}
   if(!w.motion&&!w.path.length&&(w.position.x!==goal.x||w.position.y!==goal.y))w.walkTo(goal,spaces[p.map].w,spaces[p.map].h,(x,y)=>weaversPortals(p.map).some(t=>t.x===x&&t.y===y&&(!goal.warp||x!==goal.x||y!==goal.y)));
   w.tick(dt);
   if(!w.motion&&!w.path.length&&w.position.x===goal.x&&w.position.y===goal.y){
    if(w.position.dir!==goal.dir){
     this.turnRemaining=(this.turnRemaining??GRID_FEEL.turnMs)-dt;
     if(this.turnRemaining<=0){this.turnRemaining=null;w.position.dir=goal.dir;w.arrived({...w.position});}
    }else if(goal.warp)this.emit({type:'worker-warp',map:goal.warp.to,x:goal.warp.x,y:goal.warp.y,dir:goal.warp.dir});
   }
  }else{this.walker=null;this.walkerMap=null;this.goal=null;this.turnRemaining=null;}
  s=this.work();
  const t=stations.weaver,actions={
   'fetch-thread':['take-thread',t.thread],'thread-return':['place-thread',t.loom],
   'fetch-dye':['take-dye',t.dye],'dye-return':['place-dye',t.loom],
   'cloth-ready':['take-cloth',t.loom],'carry-cloth':['hang-cloth',t.drying],
   'collect-output':['take-output',t.drying],'bring-output':['display-cloth',t.display],
  };
  const action=actions[s.phase];if(action&&weaversSame(s.maker,action[1]))this.emit({type:action[0]});
  s=this.work();
  if(s.phase==='weave')this.emit({type:'weave-step'});
  else if(s.phase==='drying')this.emit({type:'dry-step'});
 }
 displayWorker(map){
  const s=this.work();if(!s||!this.available()||s.maker.map!==map)return null;
  const w=this.currentWalker();let p={...s.maker,frame:0,lift:0};
  if(w)p={...p,...w.display,dir:this.turnRemaining!==null?bedouinWeaversWorkerRoute(s).dir:w.position.dir};
  if(this.state().settings?.reducedMotion)p.frame=0;
  const poseFrame=this.state().settings?.reducedMotion?0:Math.floor(this.poseElapsed/200);
  return {...p,...bedouinWeaversCarry(s,p.dir,p.frame),...bedouinWeaversPose(s,poseFrame)};
 }
}
