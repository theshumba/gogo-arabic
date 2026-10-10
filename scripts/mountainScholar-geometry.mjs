import assert from 'node:assert/strict';
import {MOUNTAIN_PASS_SPACES,MOUNTAIN_PASS_GUIDE,MOUNTAIN_PASS_ROUTES} from '../src/data/oasis/mountainPassPlaces.js';
import {mountainPassGuideRoute,passPortals,freshMountainPassWork,applyMountainPassWorkEvent,mountainPassGuideActive} from '../src/data/oasis/mountainPassWork.js';
import {MOUNTAIN_PASS_DEMO_MOMENTS,mountainPassDemoPose,mountainPassDemoMoment} from '../src/data/oasis/mountainPassDemo.js';
import {PASS_VARIANTS,PASS_WEATHER_VARIANTS,PASS_SHELTER_VARIANTS} from '../src/data/oasis/mountainPass.js';
import {mountainPassPeople} from '../src/data/oasis/mountainPassCommands.js';
import {NativeGridWalker} from '../src/game/systems/NativeGridWalker.js';
import {nativeSpaceBlocked,nativeObjectSolid} from '../src/data/oasis/nativePlaceTools.js';
import {MOUNTAIN_SCHOLAR_ENTRY,MOUNTAIN_SCHOLAR_SPACES,MOUNTAIN_SCHOLAR_MAP} from '../src/data/oasis/mountainScholarPlaces.js';

// Authored route geometry and static fixtures only, never played acceptance.
export function mountainScholarGeometry(landing){
 const original=MOUNTAIN_PASS_SPACES.passlanding,isolated={...original,objects:[...original.objects,MOUNTAIN_SCHOLAR_ENTRY]},door=MOUNTAIN_SCHOLAR_ENTRY.doors[0],returned=MOUNTAIN_SCHOLAR_SPACES[MOUNTAIN_SCHOLAR_MAP].objects.find(o=>o.id==='mountain-scholar-return').warp;
 const blocked=(map,x,y)=>nativeSpaceBlocked(map==='passlanding'?isolated:MOUNTAIN_PASS_SPACES[map],x,y),oldBlocked=(map,x,y)=>nativeSpaceBlocked(MOUNTAIN_PASS_SPACES[map],x,y);
 const occupied=(map,x,y)=>MOUNTAIN_PASS_SPACES[map].people.some(p=>p.id!==MOUNTAIN_PASS_GUIDE.person&&p.x===x&&p.y===y);
 const changed=[];
 for(let y=0;y<original.h;y++)for(let x=0;x<original.w;x++)if(oldBlocked('passlanding',x,y)!==blocked('passlanding',x,y)){assert(x>=58&&x<66&&y>=29&&y<32);changed.push([x,y]);}
 assert.equal(changed.length,23);assert(!blocked('passlanding',door.x,door.y));assert(!blocked('passlanding',returned.x,returned.y));
 const anchors=[original.start,...original.people,{x:6,y:28},MOUNTAIN_PASS_GUIDE.onward,...passPortals('passlanding'),returned];
 for(const p of anchors)assert(!blocked('passlanding',p.x,p.y),'Existing landing anchor blocked');
 // Every authored supported card retains every previously available neighbouring square.
 const cardApproaches=[];
 for(const o of original.objects.filter(o=>o.kind==='table')){
  const approaches=[];for(let y=o.y-1;y<=o.y+(o.h||1);y++)for(let x=o.x-1;x<=o.x+(o.w||1);x++){
   const distance=Math.max(o.x-x,0,x-o.x-(o.w||1)+1)+Math.max(o.y-y,0,y-o.y-(o.h||1)+1);
   if(distance===1&&!oldBlocked('passlanding',x,y)&&!occupied('passlanding',x,y)){
    assert(!blocked('passlanding',x,y));const walker=new NativeGridWalker({x:6,y:28},(xx,yy)=>blocked('passlanding',xx,yy)||occupied('passlanding',xx,yy));
    assert(walker.walkTo({x,y},original.w,original.h,(xx,yy)=>xx===door.x&&yy===door.y||passPortals('passlanding').some(p=>p.x===xx&&p.y===yy)),'A supported landing card became unreachable');approaches.push([x,y]);
   }
  }cardApproaches.push({id:o.id,approaches});
 }
 const routes=[];
 for(const route of Object.keys(MOUNTAIN_PASS_ROUTES))for(const variant of PASS_VARIANTS){
  const work=freshMountainPassWork(),segments=[];assert(applyMountainPassWorkEvent(work,{type:'start-guide',route,variant}));
  for(let iterations=0;work.phase!=='reported'&&iterations<32;iterations++){
   if(mountainPassGuideActive(work)){
    const goal=mountainPassGuideRoute(work),map=work.guide.map,start={...work.guide};
    const make=useNew=>new NativeGridWalker(start,(x,y)=>(useNew?blocked:oldBlocked)(map,x,y)||occupied(map,x,y));
    const old=make(false),fresh=make(true),avoid=(x,y)=>passPortals(map).some(p=>p.x===x&&p.y===y&&(!goal.warp||x!==goal.x||y!==goal.y));
    for(const w of [old,fresh])assert(w.walkTo(goal,MOUNTAIN_PASS_SPACES[map].w,MOUNTAIN_PASS_SPACES[map].h,avoid),'Guide cannot reach authored goal');
    assert.deepEqual(fresh.path,old.path,'An existing guide path changed');
    for(const p of old.path)assert(!blocked(map,p.x,p.y));
    segments.push({map,start,goal,path:old.path});
    const end={...goal};delete end.warp;
    for(const p of old.path){const prior={...work.guide},dx=p.x-prior.x,dy=p.y-prior.y;assert(applyMountainPassWorkEvent(work,{type:'guide-step',map,...p,dir:dx<0?'left':dx>0?'right':dy<0?'up':'down'}));}
    if(work.guide.dir!==goal.dir)assert(applyMountainPassWorkEvent(work,{type:'guide-step',map,x:goal.x,y:goal.y,dir:goal.dir}));
    assert(applyMountainPassWorkEvent(work,goal.warp?{type:'guide-warp',map:goal.warp.to,x:goal.warp.x,y:goal.warp.y,dir:goal.warp.dir}:{type:'guide-arrived'}));
   }else {
    const event={'await-plan':{type:'agree-rehearsal'},'await-stop':{type:'check-stop',stop:MOUNTAIN_PASS_ROUTES[route][work.index]},'await-summary':{type:'agree-summary'},'await-retelling':{type:'hear-retelling'},'await-correction':{type:'correct-retelling'},'await-condition':{type:'agree-condition'},'await-report':{type:'report-rehearsal'}}[work.phase];
    assert(event);assert(applyMountainPassWorkEvent(work,event));
   }
  }assert.equal(work.phase,'reported');routes.push({route,variant,segments});
 }
 let demoPoses=0,landingDemoPoses=0,landingStoppedGuides=0;
 for(const id of Object.keys(MOUNTAIN_PASS_DEMO_MOMENTS))for(const variant of PASS_VARIANTS)for(const route of Object.keys(MOUNTAIN_PASS_ROUTES))for(const weather of PASS_WEATHER_VARIANTS)for(const shelter of PASS_SHELTER_VARIANTS){
  const pose=mountainPassDemoPose(id,variant,route,weather,shelter),state=mountainPassDemoMoment(id,variant,route,weather,shelter);assert(pose&&state);demoPoses++;
  assert(!blocked(pose.map,pose.position.x,pose.position.y));if(pose.map==='passlanding')landingDemoPoses++;
  for(const p of mountainPassPeople('passlanding',state)){assert(!blocked('passlanding',p.x,p.y));if(p.id===MOUNTAIN_PASS_GUIDE.person)landingStoppedGuides++;}
 }
 const sprite=landing.sprites.find(s=>s.objectId===MOUNTAIN_SCHOLAR_ENTRY.id);assert.deepEqual({x:sprite.x,y:sprite.y,w:sprite.width,h:sprite.height},{x:928,y:400,w:128,h:112});
 const overlaps=landing.sprites.filter(s=>s!==sprite&&s.x<sprite.x+sprite.width&&s.x+s.width>sprite.x&&s.y<sprite.y+sprite.height&&s.y+s.height>sprite.y).map(s=>s.objectId);assert.deepEqual(overlaps,[],'Entry art overlaps existing landing art');
 for(const p of landing.people)assert(!(p.xPx<sprite.x+sprite.width&&p.xPx+16>sprite.x&&p.yPx<sprite.y+sprite.height&&p.yPx+24>sprite.y));
 assert(original.objects.filter(nativeObjectSolid).every(o=>o.x+(o.w||1)<=58||o.x>=66||o.y+(o.h||1)<=29||o.y>=32));
 const returnWalker=new NativeGridWalker(returned,(x,y)=>blocked('passlanding',x,y)||occupied('passlanding',x,y));assert(returnWalker.walkTo({x:37,y:31},original.w,original.h));
 const entranceWalker=new NativeGridWalker({x:37,y:31},(x,y)=>blocked('passlanding',x,y)||occupied('passlanding',x,y));assert(entranceWalker.walkTo(door,original.w,original.h));
 return {constructionOnly:true,pixelBounds:{x:928,y:400,width:128,height:112},groundFootprint:{x:58,y:29,width:8,height:3},door:{x:62,y:31},return:{x:62,y:32},changedCollisionSquares:changed,existingArtOverlaps:overlaps,cardApproaches,routes,demoPoses,landingDemoPoses,landingStoppedGuides,entryPath:entranceWalker.path,returnPath:returnWalker.path};
}
