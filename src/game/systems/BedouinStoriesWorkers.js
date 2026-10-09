import {NativeGridWalker,GRID_FEEL} from './NativeGridWalker.js';
import {BEDOUIN_STORIES_SPACES as spaces,BEDOUIN_STORIES_STATIONS as stations} from '../../data/oasis/bedouinStoriesPlaces.js';
import {STORIES_ACTORS,storiesTerrainBlocked,bedouinStoriesActorActive,bedouinStoriesActorRoute,storiesPortals} from '../../data/oasis/bedouinStoriesWork.js';
import {bedouinStoriesAvailable,bedouinStoriesReserved} from '../../data/oasis/bedouinStoriesWorkCommands.js';
export class BedouinStoriesWorkers{
 constructor(state,player,command,halted=()=>false,demo=false){this.state=state;this.player=player;this.command=command;this.halted=halted;this.demo=demo;this.walkers=new Map();this.maps=new Map();this.goals=new Map();this.turns=new Map();}
 work(){return this.state().oasisJourney?.campStories?.work||null;}
 available(){return bedouinStoriesAvailable(this.state(),this.demo);}
 currentWalker(id){const s=this.work(),w=this.walkers.get(id),p=s?.actors[id];return p&&w&&this.maps.get(id)===p.map&&w.position.x===p.x&&w.position.y===p.y&&(!w.motion||bedouinStoriesActorActive(s,id))?w:null;}
 physical(){
  const p=this.player();return {halted:this.halted(),player:p?{map:p.map,...p.walker.position}:null,playerTarget:p?.walker.motion?{map:p.map,...p.walker.motion.to}:null,entityTargets:STORIES_ACTORS.flatMap(id=>{const w=this.currentWalker(id);return w?.motion?[{id,map:this.maps.get(id),...w.motion.to}]:[];})};
 }
 occupied(map,x,y,except=null){
  const s=this.work();return Boolean(s&&(STORIES_ACTORS.some(id=>id!==except&&s.actors[id].map===map&&s.actors[id].x===x&&s.actors[id].y===y)||this.physical().entityTargets.some(p=>p.id!==except&&p.map===map&&p.x===x&&p.y===y)));
 }
 emit(e){return this.command(e,this.physical());}
 blocked(id,map,x,y){return storiesTerrainBlocked(map,x,y)||bedouinStoriesReserved(this.state(),this.work(),this.physical(),{map,x,y},id,this.demo);}
 tick(delta){
  if(!this.work()||!this.available()||this.state().time?.isPaused||this.halted())return;
  const dt=Number.isFinite(delta)?Math.max(0,Math.min(delta,50)):0;if(!dt)return;
  for(const id of STORIES_ACTORS){
   const s=this.work(),p=s.actors[id];
   if(!bedouinStoriesActorActive(s,id)){this.walkers.delete(id);this.maps.delete(id);this.goals.delete(id);this.turns.delete(id);continue;}
   let w=this.currentWalker(id);
   if(!w||!w.motion&&!this.turns.has(id)&&w.position.dir!==p.dir){
    this.maps.set(id,p.map);this.turns.delete(id);
    w=new NativeGridWalker(p,(x,y)=>this.blocked(id,p.map,x,y),position=>this.emit({type:'worker-step',actor:id,map:p.map,...position}));this.walkers.set(id,w);
   }
   const goal=bedouinStoriesActorRoute(s,id),key=JSON.stringify(goal);
   if(this.goals.get(id)!==key){this.goals.set(id,key);w.path=[];this.turns.delete(id);}
   if(!w.motion&&!w.path.length&&(w.position.x!==goal.x||w.position.y!==goal.y))w.walkTo(goal,spaces[p.map].w,spaces[p.map].h,(x,y)=>storiesPortals(p.map).some(t=>t.x===x&&t.y===y&&(!goal.warp||x!==goal.x||y!==goal.y)));
   w.tick(dt);
   if(!w.motion&&!w.path.length&&w.position.x===goal.x&&w.position.y===goal.y){
    if(w.position.dir!==goal.dir){
     const left=(this.turns.get(id)??GRID_FEEL.turnMs)-dt;
     if(left<=0){this.turns.delete(id);w.position.dir=goal.dir;w.arrived({...w.position});}else this.turns.set(id,left);
    }else if(goal.warp)this.emit({type:'worker-warp',actor:id,map:goal.warp.to,x:goal.warp.x,y:goal.warp.y,dir:goal.warp.dir});
   }
  }
  const s=this.work();
  if(s.phase==='gathering')this.emit({type:'gather-accounts'});
  else if(s.phase==='await-comparison'&&this.state().oasisJourney.campStories.corrected)this.emit({type:'begin-record'});
  else if(s.phase==='recording')this.emit({type:'record-step'});
 }
 displayActor(person,map){
  const id=STORIES_ACTORS.find(id=>stations[id].person===person),s=this.work(),p=s?.actors[id];if(!p||p.map!==map||!this.available())return null;
  const w=this.currentWalker(id),pose=w?{...p,...w.display,dir:this.turns.has(id)?bedouinStoriesActorRoute(s,id).dir:w.position.dir}:{...p,frame:0,lift:0};
  if(this.state().settings?.reducedMotion)pose.frame=0;return pose;
 }
}
