import assert from 'node:assert/strict';
import {mountainArrivalConversation,mountainArrivalTurn,mountainArrivalLine,mountainArrivalReadings,ARRIVAL_RETURNS} from '../src/data/oasis/mountainArrival.js';
import {mountainArrivalCanWrite} from '../src/data/oasis/mountainArrivalCommands.js';
import {mountainArrivalRoute} from '../src/data/oasis/mountainArrivalWork.js';
import {MOUNTAIN_ARRIVAL_IDS} from '../src/data/oasis/mountainArrivalPlaces.js';
import {getOpeningMap} from '../src/data/opening/placements.js';
import {NATIVE_WORDS} from '../src/data/oasis/roadCurriculum.js';
export async function runMountainArrivalNormal(page,world,{profile,out}={}){
 const dialog=()=>page.getByRole('dialog',{name:'Opening moment'}),click=name=>dialog().getByRole('button',{name,exact:true}).click(),back=()=>click('Back to the arrival story'),entry=async()=>(await world.state()).oasisJourney.mountainArrival;
 const turns=[],restores=[],shots=[],replyPositions=[],escort=[];
 async function waitFor(predicate,label){for(let n=0;n<1200;n++){const s=await entry();if(predicate(s))return s;await page.waitForTimeout(200);}throw new Error('Arrival did not reach '+label);}
 async function conversation(){
  const c=mountainArrivalConversation(await entry());assert(c);console.log(profile+': Arrival '+c.id);await world.learnNeeded();
  const name={ridgezaynacoordinator:'Zayna',ridgekamaltraveller:'Kamal',ridgelatifawatcher:'Latifa',ridgemahirteacher:'Mahir'}[c.person];
  for(let n=0;n<c.turns.length;n++){
   const before=await entry(),t=mountainArrivalTurn(before),written=mountainArrivalCanWrite((await world.state()).opening,before);
   if(c.id==='welcome'&&n===0){await page.evaluate(id=>sessionStorage.setItem('arrival-audio-fail',id),t.prompt);await click('Hear '+name);await dialog().getByRole('status').filter({hasText:/could not play/}).waitFor();assert.equal((await entry()).heard,false);await page.evaluate(()=>sessionStorage.removeItem('arrival-audio-fail'));}
   await click('Hear '+name);
   if(written){assert.equal((await entry()).supported,false);await dialog().getByLabel('Write the reply you have practised.').fill(mountainArrivalLine(t.answer,NATIVE_WORDS).ar);await click('Use my written reply');}
   else{
    await click('Show the meaning and reply models');for(const i of [1,2])await click('Hear reply model '+i);await dialog().locator('[data-arrival-reply]').first().waitFor();const displayed=await dialog().locator('[data-arrival-reply]').evaluateAll(items=>items.map(el=>el.dataset.arrivalReply));assert.deepEqual([...displayed].sort(),[...t.choices].sort());replyPositions.push({id:c.id,turn:n,answerIndex:displayed.indexOf(t.answer),displayed});
    if(n===0&&['request','weather'].includes(c.id)){await dialog().locator('[data-arrival-reply="'+t.choices.find(id=>id!==t.answer)+'"]').click();assert.equal((await entry()).turn,0);}
    await dialog().locator('[data-arrival-reply="'+t.answer+'"]').click();
   }
   await waitFor(s=>s.turn===(n===c.turns.length-1?0:n+1)&&(n!==c.turns.length-1||s.phase!==before.phase),'reply');turns.push({role:c.id,turn:n,answer:t.answer,repeat:t.repeat||null,mode:written?'written':'selected'});
   if(n===0&&n<c.turns.length-1){await back();await world.reload(c.map);await world.approach(c.person,true);assert.equal((await entry()).turn,1);restores.push({role:c.id,turn:1,reload:true});if(c.id==='weather'){const partial=await world.state();await world.restore(partial,'actual-partial-Arrival-weather.json');assert.deepEqual(await entry(),partial.oasisJourney.mountainArrival);await world.approach(c.person,true);restores.push({role:c.id,turn:1,publicBackup:true});}}
  }
  await back();
 }
 await conversation();await world.travel('ridgesquare');await world.approach('ridgekamaltraveller',true);await dialog().locator('[data-arrival-meet]').click();await conversation();
 for(const id of ['clarification','plan']){await world.approach('ridgekamaltraveller',true);assert.equal(mountainArrivalConversation(await entry()).id,id);await conversation();}
 // A real open panel pauses movement, and a real backup restores the still-waiting route.
 await world.approach('ridgekamaltraveller',true);const held=structuredClone((await entry()).work);await page.waitForTimeout(1400);assert.deepEqual((await entry()).work,held);const partial=await world.state();await world.restore(partial,'actual-partial-Arrival-escort.json');assert.deepEqual((await entry()).work,partial.oasisJourney.mountainArrival.work);restores.push({phase:'walking',publicBackup:true});
 let reloaded=false;
 for(let n=0;n<800;n++){
  const s=await entry();if(s.work.phase!=='walking')break;const route=mountainArrivalRoute(s.work),scene=await world.sceneState();
  if(scene.map!==s.work.traveller.map){await page.waitForTimeout(200);continue;}
  if(route.warp&&Math.abs(s.work.traveller.x-route.x)+Math.abs(s.work.traveller.y-route.y)<=5){await world.travel(route.warp.to);escort.push({portal:route.warp.to});continue;}
  const waypoint=await page.evaluate(({route})=>{
   const scene=window.__OPENING_GAME__.scene.getScene('OpeningScene'),work=window.__GOGO_STORE__.getState().oasisJourney.mountainArrival.work,p=work.traveller,player=scene.walker.position,camera=scene.cameras.main;
   const bottom=Math.min(670,document.querySelector('[data-opening-guide]')?.getBoundingClientRect().top-12||670),dx=Math.sign(route.x-p.x),dy=Math.sign(route.y-p.y);
   const candidates=[[dx*3,dy*3||2],[dx*3,dy*3||-2],[2,2],[-2,2],[2,-2],[-2,-2],[0,2],[0,-2],[2,0],[-2,0]];
   for(const[ox,oy]of candidates){const q={x:p.x+ox,y:p.y+oy};if(scene.walker.blocked(q.x,q.y)||q.x===route.x&&q.y===route.y||scene.map.interactions.some(t=>t.warp&&t.x===q.x&&t.y===q.y))continue;const point=camera.matrix.transformPoint(q.x*16+8-camera.scrollX,q.y*16+8-camera.scrollY);if(point.x<=16||point.x>=374||point.y<=80||point.y>=bottom)continue;if(Math.abs(q.x-player.x)+Math.abs(q.y-player.y)<=1)return null;return q;}return null;
  },{route});
  if(waypoint){await world.tap(waypoint.x,waypoint.y);escort.push({map:scene.map,player:waypoint,traveller:s.work.traveller});}else await page.waitForTimeout(200);
  if(!reloaded&&(await entry()).work.leg===1){const map=(await world.sceneState()).map;await world.reload(map);restores.push({phase:'walking',leg:1,reload:true});reloaded=true;}
 }
 await waitFor(s=>s.work.phase==='await-rest','requested resting arrival');await world.approach('ridgekamaltraveller',true);await dialog().locator('[data-arrival-meet]').click();await conversation();
 await world.approach('ridgekamaltraveller',true);await page.screenshot({path:out+'/actual-seated-account.png'});shots.push(out+'/actual-seated-account.png');const seated=await page.evaluate(()=>{const scene=window.__OPENING_GAME__.scene.getScene('OpeningScene'),p=scene.map.people.find(p=>p.id==='ridgekamaltraveller'),art=scene.peopleArts.get(p.id);return {map:scene.map.id,x:p.x,y:p.y,asset:art.texture.key,yPx:art.y};});assert.equal(seated.asset,'opening:ridge-arrival-seated-kamal');await back();await world.tap(seated.x,seated.yPx/16);await dialog().getByRole('button',{name:'Hear Kamal',exact:true}).waitFor();await conversation();
 await waitFor(s=>s.phase==='find-watch','independent traveller return');assert.equal((await entry()).work.traveller.map,'ridgesquare');
 for(const[map,person]of [['lowerlookout','ridgelatifawatcher'],['ridgeguidehouse','ridgemahirteacher'],['ridgeentry','ridgezaynacoordinator']]){await world.travel(map);await world.approach(person,true);await dialog().locator('[data-arrival-meet]').click();await conversation();await page.screenshot({path:out+'/actual-'+map+'.png'});shots.push(out+'/actual-'+map+'.png');}
 for(const r of mountainArrivalReadings(await entry())){await world.travel(r.map);await world.approach(r.object);await world.learnNeeded();for(const i of [1,2])await click('Hear complete model '+i);await dialog().locator('[data-arrival-reading="'+r.answer+'"]').click();await back();}
 for(const[id,person]of Object.entries(ARRIVAL_RETURNS)){
  const journey=(await world.state()).oasisJourney,map=Object.keys(MOUNTAIN_ARRIVAL_IDS).find(map=>getOpeningMap(map,{},null,undefined,journey).people.some(p=>p.id===person));assert(map);await world.travel(map);await world.approach(person,true);await dialog().locator('[data-arrival-return="'+id+'"]').click();if(id==='guide')for(const choice of ['rest','companionship'])await dialog().locator('[data-arrival-personal="'+choice+'"]').click();await back();
 }
 await world.travel('lowerlookout');await world.approach('ridge-lookout-snow-card');await world.learnNeeded();await dialog().locator('[data-arrival-discover]').click();await back();await world.approach('ridge-lookout-rest-bench');await click('Rest on the supported bench');await back();
 const s=await entry();assert.equal(turns.length,26);assert.equal(s.attempts.filter(a=>!a.correct).length,2);assert.equal(s.attempts.filter(a=>a.mode==='written').length,profile==='beginner'?0:2);assert.equal(s.repetitions,3);assert.equal(s.readings.length,4);assert.equal(s.returns.length,6);assert.equal(s.personal,'companionship');assert(s.discovery&&s.rested&&s.reported&&s.work.reported);assert.deepEqual([...new Set(replyPositions.map(p=>p.answerIndex))].sort(),[0,1]);return {turns,restores,shots,replyPositions,escort,seated,failedPromptDoesNotAdvance:true,panelHoldsTraveller:true,physicalEscortAndIndependentReturn:true,seatedPicturePointerOpensLogicalTraveller:true,correctReplyPositionVaries:true};
}
