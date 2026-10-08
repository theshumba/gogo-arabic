import {NativeGridWalker,GRID_FEEL} from './NativeGridWalker.js';
import {FARM_WORKSHOPS_MAKER_STATIONS} from '../../data/oasis/farmWorkshopsPlaces.js';
import {farmWorkshopsMakerPositions,farmWorkshopsMakerGoal,farmWorkshopsMakerAt} from '../../data/oasis/farmWorkshopsWork.js';
import {OPENING_PLACEMENTS,openingBlocked} from '../../data/opening/placements.js';

export class FarmWorkshopsWorkers{
 constructor(state,player,command){this.state=state;this.player=player;this.command=command;this.walkers=new Map();this.turns=new Map();}
 snapshot(id){return farmWorkshopsMakerPositions(this.state().oasisJourney.farmWorkshops)[id];}
 occupied(map,x,y,except=null){
  const moving=new Set(Object.values(FARM_WORKSHOPS_MAKER_STATIONS).map(t=>t.person));
  if(OPENING_PLACEMENTS.maps[map]?.people.some(p=>!moving.has(p.id)&&p.x===x&&p.y===y))return true;
  for(const id of Object.keys(FARM_WORKSHOPS_MAKER_STATIONS)){
   if(id===except)continue;const p=this.snapshot(id),w=this.walkers.get(id);
   if(p.map===map&&(p.x===x&&p.y===y||w?.motion?.to.x===x&&w?.motion?.to.y===y))return true;
  }
  return false;
 }
 blocked(id,map,x,y){
  const player=this.player();return openingBlocked(OPENING_PLACEMENTS.maps[map],x,y,false)||this.occupied(map,x,y,id)||player?.map===map&&(player.walker.position.x===x&&player.walker.position.y===y||player.walker.motion?.to.x===x&&player.walker.motion?.to.y===y);
 }
 tick(delta){
  if(!this.state().oasisJourney.farmWorkshops||this.state().time?.isPaused)return;
  const dt=Math.max(0,Math.min(delta,50));
  for(const id of Object.keys(FARM_WORKSHOPS_MAKER_STATIONS)){
   const p=this.snapshot(id);let w=this.walkers.get(id);
   if(!w||w.position.x!==p.x||w.position.y!==p.y||!w.motion&&!this.turns.has(id)&&w.position.dir!==p.dir){
    this.turns.delete(id);w=new NativeGridWalker(p,(x,y)=>this.blocked(id,p.map,x,y),point=>this.command({type:'maker-step',id,map:p.map,...point}));this.walkers.set(id,w);
   }
   const goal=farmWorkshopsMakerGoal(this.state().oasisJourney.farmWorkshops,id);
   if(this.goals?.[id]!==JSON.stringify(goal)){this.goals??={};this.goals[id]=JSON.stringify(goal);w.path=[];this.turns.delete(id);}
   if(!w.motion&&!w.path.length&&(w.position.x!==goal.x||w.position.y!==goal.y)){
    const region=OPENING_PLACEMENTS.maps[p.map];w.walkTo(goal,region.width,region.height,(x,y)=>region.interactions.some(t=>t.warp&&t.x===x&&t.y===y));
   }
   w.tick(dt);
   if(!w.motion&&!w.path.length&&w.position.x===goal.x&&w.position.y===goal.y&&w.position.dir!==goal.dir){
    const left=(this.turns.get(id)??GRID_FEEL.turnMs)-dt;
    if(left<=0){this.turns.delete(id);w.position.dir=goal.dir;w.arrived({...w.position});}else this.turns.set(id,left);
   }
   const s=this.state().oasisJourney.farmWorkshops;
   if(s.phase==='producing'&&s.placed.includes(id)&&!s.produced.includes(id)&&farmWorkshopsMakerAt(s,id))this.command({type:'produce',id});
  }
 }
 display(person,map){
  const id=Object.keys(FARM_WORKSHOPS_MAKER_STATIONS).find(id=>FARM_WORKSHOPS_MAKER_STATIONS[id].person===person),w=this.walkers.get(id);
  return w&&this.snapshot(id).map===map?{...w.display,dir:this.turns.has(id)?farmWorkshopsMakerGoal(this.state().oasisJourney.farmWorkshops,id).dir:w.position.dir}:null;
 }
}
