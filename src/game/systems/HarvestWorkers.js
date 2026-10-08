import {NativeGridWalker,GRID_FEEL} from './NativeGridWalker.js';
import {HARVEST_WORKER_STATIONS} from '../../data/oasis/harvestPlaces.js';
import {harvestWorkerPositions,harvestWorkerRoute,harvestWorkerAt} from '../../data/oasis/harvestWork.js';
import {OPENING_PLACEMENTS,openingBlocked} from '../../data/opening/placements.js';

export class HarvestWorkers{
 constructor(state,player,command){this.state=state;this.player=player;this.command=command;this.walkers=new Map();this.maps=new Map();this.turns=new Map();this.goals=new Map();}
 snapshot(id){return harvestWorkerPositions(this.state().oasisJourney.harvest)[id];}
 occupied(map,x,y,except=null){
  const residents=new Set(Object.values(HARVEST_WORKER_STATIONS).map(t=>t.person));
  if(OPENING_PLACEMENTS.maps[map]?.people.some(p=>!residents.has(p.id)&&p.x===x&&p.y===y))return true;
  for(const id of Object.keys(HARVEST_WORKER_STATIONS)){
   if(id===except)continue;const p=this.snapshot(id),w=this.walkers.get(id);
   if(p.map===map&&(p.x===x&&p.y===y||this.maps.get(id)===map&&w?.motion?.to.x===x&&w?.motion?.to.y===y))return true;
  }
  return false;
 }
 blocked(id,map,x,y){
  const player=this.player();return openingBlocked(OPENING_PLACEMENTS.maps[map],x,y,false)||this.occupied(map,x,y,id)||player?.map===map&&(player.walker.position.x===x&&player.walker.position.y===y||player.walker.motion?.to.x===x&&player.walker.motion?.to.y===y);
 }
 tick(delta){
  if(!this.state().oasisJourney.harvest||this.state().time?.isPaused)return;
  const dt=Math.max(0,Math.min(delta,50));
  for(const id of Object.keys(HARVEST_WORKER_STATIONS)){
   const p=this.snapshot(id);let w=this.walkers.get(id);
   if(!w||this.maps.get(id)!==p.map||w.position.x!==p.x||w.position.y!==p.y||!w.motion&&!this.turns.has(id)&&w.position.dir!==p.dir){
    this.maps.set(id,p.map);this.turns.delete(id);
    w=new NativeGridWalker(p,(x,y)=>this.blocked(id,p.map,x,y),position=>this.command({type:'worker-step',role:id,map:p.map,...position}));this.walkers.set(id,w);
   }
   const goal=harvestWorkerRoute(this.state().oasisJourney.harvest,id),key=JSON.stringify(goal);
   if(this.goals.get(id)!==key){this.goals.set(id,key);w.path=[];this.turns.delete(id);}
   if(!w.motion&&!w.path.length&&(w.position.x!==goal.x||w.position.y!==goal.y)){
    const region=OPENING_PLACEMENTS.maps[p.map];
    w.walkTo(goal,region.width,region.height,(x,y)=>region.interactions.some(t=>t.warp&&t.x===x&&t.y===y&&(!goal.warp||x!==goal.x||y!==goal.y)));
   }
   w.tick(dt);
   if(!w.motion&&!w.path.length&&w.position.x===goal.x&&w.position.y===goal.y){
    if(w.position.dir!==goal.dir){
     const left=(this.turns.get(id)??GRID_FEEL.turnMs)-dt;
     if(left<=0){this.turns.delete(id);w.position.dir=goal.dir;w.arrived({...w.position});}else this.turns.set(id,left);
    }else if(goal.warp)this.command({type:'worker-warp',role:id,...goal.warp,map:goal.warp.to});
   }
   const s=this.state().oasisJourney.harvest;
   if(id==='cook'&&s.phase==='preparing'&&harvestWorkerAt(s,id))this.command({type:'prepare',role:'cook'});
  }
 }
 display(person,map){
  const id=Object.keys(HARVEST_WORKER_STATIONS).find(id=>HARVEST_WORKER_STATIONS[id].person===person),w=this.walkers.get(id);
  return w&&this.maps.get(id)===map?{...w.display,dir:this.turns.has(id)?harvestWorkerRoute(this.state().oasisJourney.harvest,id).dir:w.position.dir}:null;
 }
}
