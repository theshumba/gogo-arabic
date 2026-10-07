import assert from 'node:assert/strict';
import {freshScriptSchool,scriptTurn,scriptLine,SCRIPT_REQUESTS} from '../src/data/oasis/scriptSchool.js';
import {NATIVE_WORDS} from '../src/data/oasis/roadCurriculum.js';
export async function runScriptProduction(page,world){
 const moment=()=>page.getByRole('dialog',{name:'Opening moment'}),click=name=>moment().getByRole('button',{name,exact:true}).click(),back=()=>click('Back to Script School');
 const confirmationPositions=[];
 await world.travel('scriptcourt');await world.approach('tasnimteacher',true);await click('Help Salim and Wafa prepare their notes');await back();
 for(const[index,r]of SCRIPT_REQUESTS.entries()){
  await world.travel(r.map);await world.approach(r.learner==='salim'?'salimlearner':'wafalearner',true);
  for(let turn=0;turn<4;turn++){
   console.log('Production Script School',r.id,turn);
   const spec=scriptTurn((await world.journey()).scriptSchool);await click('Hear the learner');await moment().getByRole('button',{name:'Show the meaning and reply models',exact:true}).waitFor();
   if(turn===3){await moment().getByLabel('Write the reply you have practised.').fill(scriptLine(spec.answer,NATIVE_WORDS).ar);await click('Use my written reply');}
   else{for(let i=0;i<spec.choices.length;i++)await click(`Hear reply model ${i+1}`);if(turn===2){await moment().locator('[data-script-reply]').first().waitFor();const shown=await moment().locator('[data-script-reply]').evaluateAll(items=>items.map(item=>item.dataset.scriptReply));assert.deepEqual(shown,spec.choices);confirmationPositions.push(shown.indexOf(spec.answer));}await moment().locator(`[data-script-reply="${spec.answer}"]`).click();}
   await page.waitForFunction(({turn,index})=>{const s=JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic')).oasisJourney).scriptSchool;return turn===3?s.confirmed.length===index+1:s.turn===turn+1;},{turn,index});
  }
  await back();
 }
 assert.deepEqual((await world.journey()).scriptSchool.attempts,[]);assert.deepEqual((await world.journey()).scriptSchool.practised,[]);assert.equal((await world.journey()).scriptSchool.repetitions,4);
 await world.travel('letterworkshop');await world.approach('letter-assembly-paper');for(const r of SCRIPT_REQUESTS){await click(`Hear the ${r.id} note`);await moment().locator(`[data-script-ending="${r.id}:${r.ending}"]`).click();}await back();
 for(const[map,id,name]of [['scriptclass','script-pen-object','Salim'],['practicegarden','script-card-object','Wafa']]){await world.travel(map);await world.approach(id);await click('Prepare these lesson places');await click(`Read the notes with ${name} again`);await back();await page.screenshot({path:`/tmp/gogo-script-production-${map}.png`});}
 await world.travel('vowelroom');await world.approach('script-agreement-board');await click('Reveal answer');await click('Continue after reveal');await back();
 await world.travel('scripthome');await world.approach('script-practice-card');await click('Hear and choose beautiful');await back();
 await world.travel('scriptcourt');await world.approach('tasnimteacher',true);await click('Try the Script School word trial');await click('Complete this trial for the demo');await back();
 await page.reload();await page.getByRole('button',{name:'Explore the opening',exact:true}).waitFor();await page.getByText('Opening the village...',{exact:true}).waitFor({state:'hidden'});
 assert.equal((await world.journey()).scriptSchool.phase,'reported');assert.equal((await world.journey()).scriptSchool.practice,'beautiful');assert.deepEqual((await world.journey()).scriptSchool.returns,['class','garden']);assert.equal((await world.opening()).facts.scriptPassed,true);
 await world.travel('cataloguehall');await world.approach('dimacataloguer',true);await click('Try the Catalogue word trial');await click('Complete this trial for the demo');await click('Back to the Catalogue');
 const reset=async()=>{await page.getByRole('button',{name:'Explore the opening',exact:true}).click();await page.getByRole('button',{name:'Reset this Script School',exact:true}).click();};
 await reset();assert.deepEqual((await world.journey()).scriptSchool,freshScriptSchool());assert.deepEqual((await world.journey()).campaign.pages,['oasis_village']);assert.equal((await world.opening()).facts.scriptPassed,undefined);assert.equal((await world.opening()).facts.cataloguePassed,true);
 for(const[map,id,person,phase]of [['scriptclass','salimlearner',true,'assembling'],['letterworkshop','letter-assembly-paper',false,'ready']]){await world.travel(map);await world.approach(id,person);await click('Skip practice');await back();assert.equal((await world.journey()).scriptSchool.phase,phase);await reset();}
 assert.equal(await page.evaluate(()=>localStorage.getItem('persist:gogo-arabic')),null);assert.deepEqual(confirmationPositions,[1,0,1,0]);
 return {confirmationPositions};
}
