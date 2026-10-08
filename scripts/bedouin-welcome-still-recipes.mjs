import assert from 'node:assert/strict';
import {freshOpeningLearning} from '../src/data/opening/learning.js';
import {freshOasisJourney} from '../src/data/oasis/journey.js';
import {bedouinWelcomeDemoMoment} from '../src/data/oasis/bedouinWelcomeDemo.js';
import {canonicalBedouinWelcomeCommand} from '../src/data/oasis/bedouinWelcomeCommands.js';
import {applyBedouinWelcomeEvent} from '../src/data/oasis/bedouinWelcome.js';
import {bedouinWelcomeWorkerAt} from '../src/data/oasis/bedouinWelcomeWork.js';
import {BEDOUIN_WELCOME_STATIONS as stations} from '../src/data/oasis/bedouinWelcomePlaces.js';
import {BedouinWelcomeWorkers} from '../src/game/systems/BedouinWelcomeWorkers.js';
export function bedouinWelcomeStillRecipes(){
 const recipes={};
 for(const variant of ['rania','munira']){
  const opening=freshOpeningLearning(),oasisJourney=freshOasisJourney();opening.facts.farmlandMasterPassed=true;opening.map='welcomecircle';opening.position={x:39,y:23,dir:'down'};oasisJourney.campaign.pages=['oasis_village','ancient_library','desert_marketplace','farmland'];oasisJourney.campWelcome=bedouinWelcomeDemoMoment('work',variant,360);
  const state={opening,oasisJourney,time:{totalGameMinutes:360,isPaused:false}},s=()=>state.oasisJourney.campWelcome;
  const capture=(name,map,player)=>{recipes['camp-welcome-'+name]={map,player,views:[['phone',390,844,2],['laptop',1280,768,4],['monitor',1920,1080,4]],journey:{campWelcome:structuredClone(s())},evidence:'physical source construction; starting story/page/player/minute fixtures, not browser learning or earned story'};};
  const command=(event,physical)=>{const e=canonicalBedouinWelcomeCommand(state,event,false,physical);if(e)applyBedouinWelcomeEvent(s(),e);};
  const c=new BedouinWelcomeWorkers(()=>state,()=>null,command);
  const walk=done=>{for(let n=0;n<1800&&!done();n++)c.tick(50);assert(done(),'Camp source route finishes');};
  if(variant==='munira'){for(let n=0;n<25;n++)c.tick(50);const p=s().workers.maker;capture('maker-route',p.map,{x:p.x+2,y:p.y,dir:'left'});}
  walk(()=>s().phase==='shade-work');
  if(variant==='munira')capture('shade-loose','meetingshelter',{x:26,y:20,dir:'up'});
  state.time.totalGameMinutes++;c.tick(50);
  if(variant==='munira')capture('shade-working','meetingshelter',{x:26,y:20,dir:'up'});
  state.time.totalGameMinutes++;c.tick(50);
  if(variant==='munira'){for(let n=0;n<25;n++)c.tick(50);const p=s().workers[variant];capture('guest-route',p.map,{x:p.x+2,y:p.y,dir:'left'});}
  walk(()=>s().phase==='seated');capture('gathering-'+variant,'meetingshelter',{x:26,y:20,dir:'up'});
  opening.map='meetingshelter';opening.position={x:37,y:25,dir:'up'};command({type:'report'});assert(s().reported);
  walk(()=>bedouinWelcomeWorkerAt(s(),'maker','home'));
  if(variant==='munira')capture('reported','meetingshelter',{x:26,y:20,dir:'up'});
  assert.deepEqual(s().workers[variant==='rania'?'munira':'rania'],stations[variant==='rania'?'munira':'rania'].home);
 }
 assert.equal(Object.keys(recipes).length,7);return recipes;
}
