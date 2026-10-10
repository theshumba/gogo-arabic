// Actual native walker algorithms with explicit source pose/state/clock fixtures.
// No browser, native approval, real riding/fishing, audio or game build.
import fs from 'node:fs/promises';import assert from 'node:assert/strict';
import {NativeGridWalker,GRID_FEEL} from '../src/game/systems/NativeGridWalker.js';
import {professionDepthScene} from '../src/data/oasis/professionDepthScene.js';
import {freshProfessionDepth} from '../src/data/oasis/professionDepthState.js';
import {professionDepthRideMoveAllowed,PROFESSION_DEPTH_MOUNT_DEFINITION} from '../src/data/oasis/professionDepthRiding.js';
import {professionDepthRideFrame} from '../src/data/oasis/professionDepthRenderer.js';
import {professionDepthFishingBank,professionDepthFishingCarry} from '../src/data/oasis/professionDepthFishing.js';
export async function professionDepthRoutines(){const s=professionDepthScene(),map=s.candidate.maps.northroad,state=freshProfessionDepth();state.paths.builder.riding.mounted=true;const targets=s.targets.builder,point=t=>({x:t.x,y:t.y+1,dir:'right'});let walker=new NativeGridWalker(point(targets.mount),()=>false),ticks=0,steps=0;const trail=[];
 // Native walkTo uses a one-argument blocked callback. The conservative3-square
 // envelope is checked while planning; every real step also checks actual from/to.
 const wide=(x,y)=>!professionDepthRideMoveAllowed(state,map,{x:x-1,y},{x,y},[]);
 walker.blocked=wide;for(const target of [targets.west,targets.east,targets.mount]){const goal=point(target);assert(walker.walkTo(goal,map.width,map.height),'Actual mounted safe path required');let guard=0;while(walker.path.length||walker.motion){assert(guard++<1500);const old={...walker.position};walker.tick(50);ticks++;if(walker.motion){assert(professionDepthRideMoveAllowed(state,map,walker.motion.from,walker.motion.to,[]));const frame=professionDepthRideFrame(state,walker,PROFESSION_DEPTH_MOUNT_DEFINITION);assert.equal(frame.width,32);trail.push({position:{...walker.position},display:{...walker.display},frame});}if(walker.position.x!==old.x||walker.position.y!==old.y)steps++;}assert.deepEqual([walker.position.x,walker.position.y],[goal.x,goal.y]);}
 assert(steps>0);const f=s.targets.cook.fish,fpos={x:f.x,y:f.y+1,dir:'right'};assert(professionDepthFishingBank(s.candidate.maps.pondedge,fpos));const fishing=[];for(const phase of ['cast','bite','landed']){state.paths.cook.fishing.phase=phase;const w=new NativeGridWalker(fpos,()=>false),carry=professionDepthFishingCarry(state,w,s.candidate.maps.pondedge);assert(carry);fishing.push({phase,position:fpos,carry});}
 const result={sourceFixturesOnly:true,nativeWalker:true,clockDeltaFixtureMs:50,measuredStepMs:GRID_FEEL.stepMs,nativeSteps:steps,nativeTicks:ticks,mountedStoppedTargets:['west','east','mount'],trail,fishing,actualPlayedRiding:0,actualPlayedFishing:0,ownerApproval:false};await fs.writeFile('.local/professionDepth/routines.json',JSON.stringify(result,null,2));return result;}
if(process.argv[1]?.endsWith('professionDepthRoutines.mjs')){const r=await professionDepthRoutines();console.log({nativeSteps:r.nativeSteps,nativeTicks:r.nativeTicks});}
