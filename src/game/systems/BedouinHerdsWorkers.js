import {freshBedouinHerds} from '../../data/oasis/bedouinHerds.js';
import {NativeGridWalker,GRID_FEEL} from './NativeGridWalker.js';
import {BEDOUIN_HERDS_SPACES as spaces,BEDOUIN_HERDS_STATIONS as stations} from '../../data/oasis/bedouinHerdsPlaces.js';
import {bedouinHerdsAnimals,bedouinHerdsWorkerActive,bedouinHerdsWorkerRoute,bedouinHerdsLeadStart,bedouinHerdsEscortNext,bedouinHerdsWaterStation,herdSamePlace,herdFeet,herdTerrainBlocked,HERDS_ESCORT_END} from '../../data/oasis/bedouinHerdsWork.js';
import {bedouinHerdsReserved} from '../../data/oasis/bedouinHerdsCommands.js';
import {bedouinHerdsCarry} from '../../data/oasis/bedouinHerdsProjection.js';

const portals=id=>spaces[id].objects.flatMap(o=>[...(o.warp?[{x:o.x,y:o.y}]:[]),...(o.doors||[]).map(d=>({x:d.x,y:d.y}))]);
export class BedouinHerdsWorkers{
 constructor(state,player,command,halted=()=>false,demo=false){this.state=state;this.player=player;this.command=command;this.halted=halted;this.demo=demo;this.walker=null;this.walkerMap=null;this.goal=null;this.turnRemaining=null;this.convoy=null;this.idleElapsed=0;}
 work(){return this.state().oasisJourney?.campHerds??freshBedouinHerds();}
 opening(){return this.demo?this.state().demo?.opening:this.state().opening;}
 available(){const state=this.state();return Boolean(this.demo||state.opening?.facts?.farmlandMasterPassed&&state.opening?.facts?.campWelcomePassed&&state.oasisJourney.campaign?.pages.includes('farmland'));}
 currentWalker(){
  const s=this.work(),w=this.walker;
  return w&&s&&this.walkerMap===s.herder.map&&w.position.x===s.herder.x&&w.position.y===s.herder.y&&(!w.motion||bedouinHerdsWorkerActive(s))?w:null;
 }
 currentConvoy(){const s=this.work();return this.convoy&&s?.phase==='escort'&&s.progress===this.convoy.progress?this.convoy:null;}
 physical(){
  const player=this.player(),w=this.currentWalker(),convoy=this.currentConvoy();
  return {halted:this.halted(),player:player?{map:player.map,...player.walker.position}:null,playerTarget:player?.walker.motion?{map:player.map,...player.walker.motion.to}:null,
   entityTargets:[...(w?.motion?[{id:'herder',width:1,map:this.walkerMap,...w.motion.to}]:[]),...(convoy?[{id:'herder',width:1,...convoy.next.herder},...convoy.next.animals]:[])],
  };
 }
 occupied(map,x,y,except=[]){
  const s=this.work();if(!s)return false;
  const entities=[{id:'herder',width:1,...s.herder},...bedouinHerdsAnimals(s),...this.physical().entityTargets].filter(p=>!except.includes(p.id));
  return entities.some(p=>herdFeet(p).some(f=>f.map===map&&f.x===x&&f.y===y));
 }
 blocked(map,x,y,except=['herder']){return herdTerrainBlocked(map,x,y)||bedouinHerdsReserved(this.opening(),this.work(),this.physical(),{map,x,y},except);}
 emit(e){return this.command(e,this.physical());}
 tick(delta){
  if(!this.work()||!this.available()||this.state().time?.isPaused||this.halted())return;
  const dt=Number.isFinite(delta)?Math.max(0,Math.min(delta,50)):0;if(!dt)return;
  this.idleElapsed=(this.idleElapsed+dt)%1200;
  let s=this.work();
  if(s.phase==='escort'){
   this.walker=null;this.walkerMap=null;this.goal=null;
   if(s.progress<HERDS_ESCORT_END){
    this.turnRemaining=null;
    let motion=this.currentConvoy();
    if(!motion){
     this.convoy=null;const next=bedouinHerdsEscortNext(s),targets=[{id:'herder',width:1,...next.herder},...next.animals],except=targets.map(p=>p.id);
     if(targets.some(p=>herdFeet(p).some(f=>this.blocked(f.map,f.x,f.y,except))))return;
     this.convoy={progress:s.progress,next,elapsed:0,duration:GRID_FEEL.stepMs};return;
    }
    motion.elapsed=Math.min(motion.duration,motion.elapsed+dt);
    if(motion.elapsed>=motion.duration){this.emit({type:'escort-step',progress:motion.next.progress});this.convoy=null;}
   }else{
    this.convoy=null;
    if(s.herder.dir!=='down'){
     this.turnRemaining=(this.turnRemaining??GRID_FEEL.turnMs)-dt;
     if(this.turnRemaining<=0){this.turnRemaining=null;this.emit({type:'worker-step',...s.herder,dir:'down'});}
    }
    s=this.work();if(herdSamePlace(s.herder,bedouinHerdsWaterStation(s.variant)))this.emit({type:'escort-arrived'});
   }
   return;
  }
  this.convoy=null;
  if(bedouinHerdsWorkerActive(s)){
   const p=s.herder;let w=this.currentWalker();
   if(!w||!w.motion&&this.turnRemaining===null&&w.position.dir!==p.dir){
    this.walkerMap=p.map;this.turnRemaining=null;
    w=new NativeGridWalker(p,(x,y)=>this.blocked(p.map,x,y),position=>this.emit({type:'worker-step',map:p.map,...position}));this.walker=w;
   }
   const goal=bedouinHerdsWorkerRoute(s),key=JSON.stringify(goal);
   if(this.goal!==key){this.goal=key;w.path=[];this.turnRemaining=null;}
   if(!w.motion&&!w.path.length&&(w.position.x!==goal.x||w.position.y!==goal.y))w.walkTo(goal,spaces[p.map].w,spaces[p.map].h,(x,y)=>portals(p.map).some(t=>t.x===x&&t.y===y&&(!goal.warp||x!==goal.x||y!==goal.y)));
   w.tick(dt);
   if(!w.motion&&!w.path.length&&w.position.x===goal.x&&w.position.y===goal.y){
    if(w.position.dir!==goal.dir){
     this.turnRemaining=(this.turnRemaining??GRID_FEEL.turnMs)-dt;
     if(this.turnRemaining<=0){this.turnRemaining=null;w.position.dir=goal.dir;w.arrived({...w.position});}
    }else if(goal.warp)this.emit({type:'worker-warp',map:goal.warp.to,x:goal.warp.x,y:goal.warp.y,dir:goal.warp.dir});
   }
   s=this.work();
   if(s.phase==='fetch-feed'&&herdSamePlace(s.herder,stations.herder.source))this.emit({type:'collect-feed'});
   else if(s.phase==='feed-return'&&herdSamePlace(s.herder,bedouinHerdsLeadStart(s.variant)))this.emit({type:'escort-start'});
  }else{this.walker=null;this.walkerMap=null;this.goal=null;this.turnRemaining=null;}
  if(this.work().phase==='water-work')this.emit({type:'water-step'});
 }
 displayWorker(map){
  const s=this.work();if(!s||!this.available()||s.herder.map!==map)return null;
  const w=this.currentWalker(),convoy=this.currentConvoy();let p={...s.herder,frame:0,lift:0};
  if(convoy){
   const ratio=convoy.elapsed/convoy.duration,target=convoy.next.herder,moves=!herdSamePlace(s.herder,target);
   if(target.map===map)p={...p,x:p.x+(target.x-p.x)*ratio,y:p.y+(target.y-p.y)*ratio,dir:target.dir};
   p.frame=moves?Math.floor(ratio*4)%4:0;
  }else if(w)p={...p,...w.display,dir:this.turnRemaining!==null?bedouinHerdsWorkerRoute(s).dir:w.position.dir};
  if(this.state().settings?.reducedMotion)p.frame=0;
  return {...p,...bedouinHerdsCarry(s,p.dir,p.frame)};
 }
 displayAnimal(id,map){
  const s=this.work();if(!s||!this.available())return null;
  const p=bedouinHerdsAnimals(s).find(a=>a.id===id);if(!p||p.map!==map)return null;
  const convoy=this.currentConvoy(),target=convoy?.next.animals.find(a=>a.id===id),moving=Boolean(target);
  let x=p.x,y=p.y,frame=Math.floor(this.idleElapsed/600);
  if(target){const ratio=convoy.elapsed/convoy.duration;if(target.map===map){x+=(target.x-x)*ratio;y+=(target.y-y)*ratio;}frame=Math.floor(ratio*6)%6;}
  if(this.state().settings?.reducedMotion)frame=0;
  return {...p,x,y,nativeFrame:frame,asset:'camp-herds-camel-'+(moving?'walk':'idle')+'-'+p.dir,frames:moving?6:2};
 }
}
