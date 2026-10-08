import {NativeGridWalker} from './NativeGridWalker.js';
import {ANIMAL_CARE_WORKER_STATIONS} from '../../data/oasis/animalCarePlaces.js';
import {animalCareKeeperPositions,animalCareKeeperRoute} from '../../data/oasis/animalCareWork.js';
import {OPENING_PLACEMENTS,openingBlocked} from '../../data/opening/placements.js';

// Two bounded residents use authored portals, collision and measured turns, including offscreen work.
export class AnimalCareWorkers{
 constructor(state,player,command){this.state=state;this.player=player;this.command=command;this.walkers=new Map();this.maps=new Map();}
 snapshot(id){return animalCareKeeperPositions(this.state().oasisJourney.animalCare)[id];}
 occupied(map,x,y,except=null){
  const people=OPENING_PLACEMENTS.maps[map]?.people||[];
  const residents=new Set(Object.values(ANIMAL_CARE_WORKER_STATIONS).map(t=>t.person));
  if(people.some(p=>!residents.has(p.id)&&p.x===x&&p.y===y))return true;
  for(const id of Object.keys(ANIMAL_CARE_WORKER_STATIONS)){
   if(id===except)continue;
   const p=this.snapshot(id),walker=this.walkers.get(id);
   if(p.map===map&&(p.x===x&&p.y===y||this.maps.get(id)===map&&walker?.motion?.to.x===x&&walker?.motion?.to.y===y))return true;
  }
  return false;
 }
 blocked(id,map,x,y){
  const player=this.player(),region=OPENING_PLACEMENTS.maps[map];
  return openingBlocked(region,x,y,false)||this.occupied(map,x,y,id)||player?.map===map&&(player.walker.position.x===x&&player.walker.position.y===y||player.walker.motion?.to.x===x&&player.walker.motion?.to.y===y);
 }
 tick(delta){
  for(const id of Object.keys(ANIMAL_CARE_WORKER_STATIONS)){
   const p=this.snapshot(id);let walker=this.walkers.get(id);
   if(!walker||this.maps.get(id)!==p.map||walker.position.x!==p.x||walker.position.y!==p.y||!walker.motion&&walker.position.dir!==p.dir){
    this.maps.set(id,p.map);
    walker=new NativeGridWalker(p,(x,y)=>this.blocked(id,p.map,x,y),position=>this.command({type:'keeper-step',id,map:p.map,...position}));
    this.walkers.set(id,walker);
   }
   const goal=animalCareKeeperRoute(this.state().oasisJourney.animalCare,id);
   const key=`${goal.map}:${goal.x},${goal.y},${goal.warp?'portal':goal.dir}`;
   if(this.goals?.[id]!==key){this.goals??={};this.goals[id]=key;walker.path=[];}
   if(!walker.motion&&!walker.path.length&&(walker.position.x!==goal.x||walker.position.y!==goal.y)){
    const map=OPENING_PLACEMENTS.maps[p.map];
    walker.walkTo(goal,map.width,map.height,(x,y)=>map.interactions.some(t=>t.warp&&(t.x!==goal.x||t.y!==goal.y)&&t.x===x&&t.y===y));
   }
   walker.tick(delta);
   if(!walker.motion&&!walker.path.length&&walker.position.x===goal.x&&walker.position.y===goal.y){
    if(goal.warp)this.command({type:'keeper-warp',id,map:goal.warp.to,x:goal.warp.x,y:goal.warp.y,dir:goal.warp.dir});
    else if(walker.position.dir!==goal.dir){walker.position.dir=goal.dir;walker.arrived({...walker.position});}
   }
  }
 }
 display(personId,map){
  const id=Object.keys(ANIMAL_CARE_WORKER_STATIONS).find(id=>ANIMAL_CARE_WORKER_STATIONS[id].person===personId),walker=this.walkers.get(id);
  return walker&&this.maps.get(id)===map?{...walker.display,dir:walker.position.dir}:null;
 }
}
