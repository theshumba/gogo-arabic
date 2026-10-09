import {NativeGridWalker,GRID_FEEL} from './NativeGridWalker.js';
import {BEDOUIN_DEPARTURE_SPACES as spaces,BEDOUIN_DEPARTURE_COMPANION as companion} from '../../data/oasis/bedouinDeparturePlaces.js';
import {departureTerrainBlocked,bedouinDepartureWorkerActive,departureWorkerGoal} from '../../data/oasis/bedouinDepartureWork.js';
import {bedouinDepartureAvailable,bedouinDepartureReserved} from '../../data/oasis/bedouinDepartureWorkCommands.js';
export class BedouinDepartureCompanion{
 constructor(state,player,command,halted=()=>false,demo=false){this.state=state;this.player=player;this.command=command;this.halted=halted;this.demo=demo;this.walker=null;this.goal=null;this.turn=null;}
 work(){return this.state().oasisJourney?.campDeparture?.work||null;}
 currentWalker(){const p=this.work()?.companion,w=this.walker;return p&&w&&p.x===w.position.x&&p.y===w.position.y? w:null;}
 physical(){const p=this.player(),w=this.currentWalker();return {halted:this.halted(),player:p?{map:p.map,...p.walker.position}:null,playerTarget:p?.walker.motion?{map:p.map,...p.walker.motion.to}:null,entityTargets:w?.motion?[{id:companion.person,map:'packingroute',...w.motion.to}]:[]};}
 occupied(map,x,y){const s=this.work();return Boolean(s&&(s.companion.map===map&&s.companion.x===x&&s.companion.y===y||this.physical().entityTargets.some(p=>p.map===map&&p.x===x&&p.y===y)));}
 emit(e){return this.command(e,this.physical());}
 tick(delta){
  const s=this.work();if(!s||!bedouinDepartureAvailable(this.state(),this.demo)||this.state().time?.isPaused||this.halted())return;
  const dt=Number.isFinite(delta)?Math.max(0,Math.min(delta,50)):0;if(!dt)return;
  if(!bedouinDepartureWorkerActive(s)){this.walker=null;this.goal=null;this.turn=null;return;}
  const p=s.companion;let w=this.currentWalker();
  if(!w||!w.motion&&this.turn===null&&w.position.dir!==p.dir){this.turn=null;w=new NativeGridWalker(p,(x,y)=>departureTerrainBlocked(p.map,x,y)||bedouinDepartureReserved(this.state(),this.work(),this.physical(),{map:p.map,x,y},companion.person,this.demo),position=>this.emit({type:'companion-step',map:p.map,...position}));this.walker=w;}
  const goal=departureWorkerGoal(s),key=JSON.stringify(goal);
  if(this.goal!==key){this.goal=key;w.path=[];this.turn=null;}
  if(!w.motion&&!w.path.length&&(w.position.x!==goal.x||w.position.y!==goal.y))w.walkTo(goal,spaces.packingroute.w,spaces.packingroute.h,(x,y)=>spaces.packingroute.objects.some(o=>o.warp&&o.x===x&&o.y===y));
  w.tick(dt);
  if(!w.motion&&!w.path.length&&w.position.x===goal.x&&w.position.y===goal.y){
   if(w.position.dir!==goal.dir){this.turn=(this.turn??GRID_FEEL.turnMs)-dt;if(this.turn<=0){this.turn=null;w.position.dir=goal.dir;w.arrived({...w.position});}}
   else this.emit({type:'companion-arrived'});
  }
 }
 displayCompanion(map){const s=this.work(),p=s?.companion;if(!p||p.map!==map||!bedouinDepartureAvailable(this.state(),this.demo))return null;const w=this.currentWalker(),pose=w?{...p,...w.display,dir:this.turn!==null?departureWorkerGoal(s)?.dir||p.dir:w.position.dir}:{...p,frame:0,lift:0};if(this.state().settings?.reducedMotion)pose.frame=0;return pose;}
}
