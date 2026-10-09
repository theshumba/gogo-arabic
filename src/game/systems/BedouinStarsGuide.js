import {NativeGridWalker,GRID_FEEL} from './NativeGridWalker.js';
import {BEDOUIN_STARS_SPACES as spaces,BEDOUIN_STARS_GUIDE as guide} from '../../data/oasis/bedouinStarsPlaces.js';
import {starsTerrainBlocked,bedouinStarsGuideActive,bedouinStarsGuideRoute,starsPortals} from '../../data/oasis/bedouinStarsWork.js';
import {bedouinStarsAvailable,bedouinStarsReserved} from '../../data/oasis/bedouinStarsWorkCommands.js';
export class BedouinStarsGuide{
 constructor(state,player,command,halted=()=>false,demo=false){this.state=state;this.player=player;this.command=command;this.halted=halted;this.demo=demo;this.walker=null;this.map=null;this.goal=null;this.turn=null;}
 work(){return this.state().oasisJourney?.campStars?.work||null;}
 currentWalker(){const s=this.work(),w=this.walker,p=s?.guide;return p&&w&&this.map===p.map&&w.position.x===p.x&&w.position.y===p.y&&(!w.motion||bedouinStarsGuideActive(s))?w:null;}
 physical(){const p=this.player(),w=this.currentWalker();return {halted:this.halted(),player:p?{map:p.map,...p.walker.position}:null,playerTarget:p?.walker.motion?{map:p.map,...p.walker.motion.to}:null,entityTargets:w?.motion?[{id:guide.person,map:this.map,...w.motion.to}]:[]};}
 occupied(map,x,y){const s=this.work();return Boolean(s&&(s.guide.map===map&&s.guide.x===x&&s.guide.y===y||this.physical().entityTargets.some(p=>p.map===map&&p.x===x&&p.y===y)));}
 emit(e){return this.command(e,this.physical());}
 tick(delta){
  const s=this.work();if(!s||!bedouinStarsAvailable(this.state(),this.demo)||this.state().time?.isPaused||this.halted())return;
  const dt=Number.isFinite(delta)?Math.max(0,Math.min(delta,50)):0;if(!dt)return;
  if(!bedouinStarsGuideActive(s)){this.walker=null;this.map=null;this.goal=null;this.turn=null;return;}
  const p=s.guide;let w=this.currentWalker();
  if(!w||!w.motion&&this.turn===null&&w.position.dir!==p.dir){this.map=p.map;this.turn=null;w=new NativeGridWalker(p,(x,y)=>starsTerrainBlocked(p.map,x,y)||bedouinStarsReserved(this.state(),this.work(),this.physical(),{map:p.map,x,y},guide.person,this.demo),position=>this.emit({type:'guide-step',map:p.map,...position}));this.walker=w;}
  const goal=bedouinStarsGuideRoute(s),key=JSON.stringify(goal);
  if(this.goal!==key){this.goal=key;w.path=[];this.turn=null;}
  if(!w.motion&&!w.path.length&&(w.position.x!==goal.x||w.position.y!==goal.y))w.walkTo(goal,spaces[p.map].w,spaces[p.map].h,(x,y)=>starsPortals(p.map).some(t=>t.x===x&&t.y===y&&(!goal.warp||x!==goal.x||y!==goal.y)));
  w.tick(dt);
  if(!w.motion&&!w.path.length&&w.position.x===goal.x&&w.position.y===goal.y){
   if(w.position.dir!==goal.dir){this.turn=(this.turn??GRID_FEEL.turnMs)-dt;if(this.turn<=0){this.turn=null;w.position.dir=goal.dir;w.arrived({...w.position});}}
   else if(goal.warp)this.emit({type:'guide-warp',map:goal.warp.to,x:goal.warp.x,y:goal.warp.y,dir:goal.warp.dir});
   else this.emit({type:'guide-arrived'});
  }
 }
 displayGuide(map){const s=this.work(),p=s?.guide;if(!p||p.map!==map||!bedouinStarsAvailable(this.state(),this.demo))return null;const w=this.currentWalker(),pose=w?{...p,...w.display,dir:this.turn!==null?bedouinStarsGuideRoute(s).dir:w.position.dir}:{...p,frame:0,lift:0};if(this.state().settings?.reducedMotion)pose.frame=0;return pose;}
}
