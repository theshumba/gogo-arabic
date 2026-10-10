import {NativeGridWalker,GRID_FEEL} from './NativeGridWalker.js';
import {MOUNTAIN_SHELTER_SPACES as spaces} from '../../data/oasis/mountainShelterPlaces.js';
import {MOUNTAIN_SHELTER_ACTORS as actors,shelterActorMoving,shelterBlocked,shelterRoute,shelterPortals} from '../../data/oasis/mountainShelterWork.js';
import {mountainShelterAvailable,shelterReserved} from '../../data/oasis/mountainShelterWorkCommands.js';
export class MountainShelterWorkers{
 constructor(state,player,command,halted=()=>false,demo=false){this.state=state;this.player=player;this.command=command;this.halted=halted;this.demo=demo;this.walkers=new Map();}
 work(){return this.state().oasisJourney?.mountainShelter?.work;}
 current(role){const a=this.work()?.actors[role],r=this.walkers.get(role);return a&&r&&r.map===a.map&&r.walker.position.x===a.x&&r.walker.position.y===a.y&&(!r.walker.motion||shelterActorMoving(role,this.work()))?r:null;}
 physical(){const p=this.player();return {halted:this.halted(),player:p?{map:p.map,...p.walker.position}:null,playerTarget:p?.walker.motion?{map:p.map,...p.walker.motion.to}:null,entityTargets:Object.keys(actors).flatMap(role=>{const r=this.current(role);return r?.walker.motion?[{role,map:r.map,...r.walker.motion.to}]:[];})};}
 occupied(map,x,y,except=null){const s=this.work();return Boolean(s&&Object.entries(s.actors).some(([role,a])=>role!==except&&a.map===map&&a.x===x&&a.y===y)||this.physical().entityTargets.some(a=>a.role!==except&&a.map===map&&a.x===x&&a.y===y));}
 emit(e){return this.command(e,this.physical());}
 tick(delta){
  if(!this.work()||!mountainShelterAvailable(this.state(),this.demo)||this.state().time?.isPaused||this.halted())return;
  const dt=Number.isFinite(delta)?Math.floor(Math.max(0,Math.min(delta,50))):0;if(!dt)return;
  for(const role of Object.keys(actors)){
   const s=this.work(),a=s.actors[role];if(a.started){this.walkers.delete(role);this.emit({type:'worker-work',role,delta:dt});continue;}
   if(!shelterActorMoving(role,s)){this.walkers.delete(role);continue;}let r=this.current(role);
   if(!r||!r.walker.motion&&r.turn===null&&r.walker.position.dir!==a.dir){r={map:a.map,goal:null,turn:null,walker:new NativeGridWalker(a,(x,y)=>shelterBlocked(a.map,x,y)||shelterReserved(this.state(),this.work(),this.physical(),{map:a.map,x,y},role,this.demo),p=>this.emit({type:'worker-step',role,map:a.map,...p}))};this.walkers.set(role,r);}
   const goal=shelterRoute(role,s),key=JSON.stringify(goal),w=r.walker;if(r.goal!==key){r.goal=key;r.turn=null;w.path=[];}
   if(!w.motion&&!w.path.length&&(w.position.x!==goal.x||w.position.y!==goal.y))w.walkTo(goal,spaces[a.map].w,spaces[a.map].h,(x,y)=>shelterPortals(a.map).some(p=>p.x===x&&p.y===y&&(!goal.warp||x!==goal.x||y!==goal.y)));
   w.tick(dt);
   if(!w.motion&&!w.path.length&&w.position.x===goal.x&&w.position.y===goal.y){
    if(w.position.dir!==goal.dir){r.turn=(r.turn??GRID_FEEL.turnMs)-dt;if(r.turn<=0){r.turn=null;w.position.dir=goal.dir;w.arrived({...w.position});}}
    else if(goal.warp)this.emit({type:'worker-warp',role,map:goal.warp.to,x:goal.warp.x,y:goal.warp.y,dir:goal.warp.dir});else if(!goal.waiting)this.emit({type:'worker-arrived',role});
   }
  }
 }
 display(role,map){const a=this.work()?.actors[role];if(!a||a.map!==map||!mountainShelterAvailable(this.state(),this.demo))return null;const r=this.current(role),pose=r?{...a,...r.walker.display,dir:r.turn!==null?shelterRoute(role,this.work()).dir:r.walker.position.dir}:{...a,frame:0,lift:0};if(this.state().settings?.reducedMotion)pose.frame=0;return pose;}
}
