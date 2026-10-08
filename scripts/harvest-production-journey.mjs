import assert from 'node:assert/strict';
import {harvestTurn,harvestConversation,harvestLine,harvestStock,FARM_HARVEST_INSPECTIONS,FARM_HARVEST_READING} from '../src/data/oasis/harvest.js';
import {NATIVE_WORDS} from '../src/data/oasis/roadCurriculum.js';
import {HARVEST_WORKER_STATIONS} from '../src/data/oasis/harvestPlaces.js';

// Public controls; normal callers supply actual lessons, physical travel and their own disposable save.
export async function runHarvestProduction(page,world,{demo=true,out='/tmp/gogo-harvest-public'}={}){
 const dialog=()=>page.getByRole('dialog',{name:'Opening moment'}),click=name=>dialog().getByRole('button',{name,exact:true}).click(),back=()=>click('Back to Harvest'),entry=async()=>(await world.journey()).harvest;
 const ready=async()=>{await page.getByRole('button',{name:'Look or talk',exact:true}).waitFor();await page.getByText('Opening the village...',{exact:true}).waitFor({state:'hidden'});};
 const wait=async(key,value)=>page.waitForFunction(({key,value,demo})=>{const s=JSON.parse(JSON.parse(localStorage.getItem((demo?'gogo-demo:':'')+'persist:gogo-arabic')||'{}').oasisJourney||'{}').harvest;return s?.[key]===value;},{key,value,demo},{timeout:90000});
 const worker=async(role,station='site')=>page.waitForFunction(({role,t,demo})=>{const p=JSON.parse(JSON.parse(localStorage.getItem((demo?'gogo-demo:':'')+'persist:gogo-arabic')||'{}').oasisJourney||'{}').harvest?.workers?.[role];return p&&['map','x','y','dir'].every(k=>p[k]===t[k]);},{role,t:HARVEST_WORKER_STATIONS[role][station],demo},{timeout:90000});
 const work=async type=>{await dialog().locator(`[data-harvest-work="${type}"]`).click();};
 const reload=async()=>{await page.reload();await ready();};
 const shots=[],turns=[],restores=[],production=[];
 const shot=async id=>{const path=`${out}-${id}.png`;await page.screenshot({path});shots.push({id,path});};
 const talk=async(role)=>{
  const c=harvestConversation(await entry());assert.equal(c.role,role);console.log('Harvest conversation',c.id);
  for(let turn=0;turn<c.turns.length;turn++){
   const t=harvestTurn(await entry());assert.equal((await entry()).turn,turn);await click('Hear '+{coordinator:'Fathi',carrier:'Munawar',cook:'Maimuna'}[role]);
   if(!t.familiarWrite){await click('Show the meaning and reply models');for(let n=1;n<=2;n++)await click('Hear reply model '+n);if(turn===0){await dialog().locator(`[data-harvest-reply="${t.choices.find(id=>id!==t.answer)}"]`).click();assert.equal((await entry()).turn,0);}}
   if(t.familiarWrite){assert.equal((await entry()).supported,false);await dialog().getByLabel('Write the reply you have practised.').fill(harvestLine(t.answer,NATIVE_WORDS).ar);await click('Use my written reply');}
   else await dialog().locator(`[data-harvest-reply="${t.answer}"]`).click();
   await wait(turn===c.turns.length-1?c.stage:'turn',turn===c.turns.length-1?true:turn+1);turns.push({id:c.id,turn,answer:t.answer,mode:t.familiarWrite?'written':'selected',supportBeforeWritten:t.familiarWrite?false:undefined});
   if(turn===1){await back();await reload();await world.approach(HARVEST_WORKER_STATIONS[role].person,true);assert.equal((await entry()).turn,2);restores.push({conversation:c.id,turn:2});}
  }
 };
 await world.travel('harvestgreen');await world.approach('fathicoordinator',true);await click('Help with the shared plan');await wait('phase','inspecting');await back();
 for(const i of FARM_HARVEST_INSPECTIONS){await world.travel(i.map);await world.approach({'plan-table':'harvest-plan-table','ready-stock':'harvest-ready-stock','barn-counter':'harvest-barn-counter','reserve-shelf':'harvest-reserve-shelf','kitchen-preparation':'harvest-kitchen-preparation','serving-table':'harvest-serving-table'}[i.id]);await dialog().locator(`[data-harvest-inspect="${i.id}"]`).click();await back();}
 assert.equal((await entry()).inspected.length,6);await world.travel('harvestgreen');await world.approach('fathicoordinator',true);await talk('coordinator');
 for(const role of ['grower','carrier','cook'])await dialog().locator(`[data-harvest-assign="${role}"]`).click();await wait('assigned',true);await back();
 await world.travel('harvestfieldroute');await worker('grower');await world.approach('harvest-ready-stock');await work('gather');await wait('gathered',true);await back();assert.equal(harvestStock(await entry()).fieldCounter,3);
 await worker('carrier');await world.approach('munawarcarrier',true);await dialog().locator('[data-harvest-begin-carrier]').click();await talk('carrier');await back();
 await world.approach('harvest-field-counter');await work('collect-barn');await wait('collectedBarn',true);await back();
 await page.waitForFunction(({demo,t})=>{const p=JSON.parse(JSON.parse(localStorage.getItem((demo?'gogo-demo:':'')+'persist:gogo-arabic')||'{}').oasisJourney||'{}').harvest.workers.carrier;return p.map===t.map&&(p.x!==t.x||p.y!==t.y);},{demo,t:HARVEST_WORKER_STATIONS.carrier.site});
 const first=structuredClone(await entry());await reload();assert.deepEqual((await entry()).collectedBarn,first.collectedBarn);assert.equal(harvestStock(await entry()).carriedToBarn,3);restores.push({cargo:3,workerBeforeReload:first.workers.carrier});
 await world.travel('harvestbarn');await worker('carrier','barn');await shot('carrier-at-barn');await world.approach('harvest-barn-counter');await work('place-barn');await wait('placedBarn',true);
 await dialog().locator('[data-harvest-allocation="3"]').click();await dialog().getByRole('status').filter({hasText:'Choose the split again.'}).waitFor();assert.equal(harvestStock(await entry()).barnCounter,3);
 await dialog().locator('[data-harvest-allocation="2"]').click();await wait('allocated',true);await back();await world.approach('harvest-reserve-shelf');await dialog().getByText('1 portion reserved here.',{exact:true}).waitFor();await back();assert.equal(harvestStock(await entry()).barnReserve,1);
 await world.travel('harvestkitchen');await worker('cook');await world.approach('maimunacook',true);await talk('cook');await back();
 await world.travel('harvestbarn');await worker('carrier','meal');await world.approach('harvest-meal-counter');await work('collect-meal');await wait('collectedMeal',true);await back();
 await page.waitForFunction(({demo,t})=>{const p=JSON.parse(JSON.parse(localStorage.getItem((demo?'gogo-demo:':'')+'persist:gogo-arabic')||'{}').oasisJourney||'{}').harvest.workers.carrier;return p.map===t.map&&(p.x!==t.x||p.y!==t.y);},{demo,t:HARVEST_WORKER_STATIONS.carrier.meal});
 const second=structuredClone(await entry());await reload();assert.equal(harvestStock(await entry()).carriedToKitchen,2);assert.equal(harvestStock(await entry()).barnReserve,1);restores.push({cargo:2,workerBeforeReload:second.workers.carrier});
 await world.travel('harvestkitchen');await worker('carrier','kitchen');await shot('carrier-at-kitchen');await world.approach('harvest-kitchen-preparation');await work('place-meal');await wait('placedMeal',true);const placed=await entry();assert.equal(placed.prepareProgress,0);
 await page.waitForTimeout(1200);assert.equal((await entry()).prepareProgress,0);assert.equal((await entry()).preparationMinute,placed.preparationMinute);await back();
 await page.waitForFunction(demo=>JSON.parse(JSON.parse(localStorage.getItem((demo?'gogo-demo:':'')+'persist:gogo-arabic')||'{}').oasisJourney||'{}').harvest.prepareProgress===1,demo,{timeout:90000});const partial=await entry();await reload();await wait('prepared',true);const prepared=await entry();assert.equal(prepared.prepareProgress,2);assert.ok(partial.preparationMinute>placed.preparationMinute&&prepared.preparationMinute>partial.preparationMinute);production.push({placedMinute:placed.preparationMinute,partialMinute:partial.preparationMinute,finishedMinute:prepared.preparationMinute});
 await worker('cook','serving');await shot('cook-at-serving');await world.approach('harvest-serving-table');await work('serve');await wait('served',true);await dialog().locator('[data-harvest-check-meal]').click();await wait('checked',true);await back();
 await world.travel('harvestgreen');await world.approach('fathicoordinator',true);await dialog().locator('[data-harvest-report]').click();await wait('reported',true);await back();await worker('carrier','home');await worker('cook','home');
 for(const[role,map]of[['coordinator','harvestgreen'],['grower','harvestfieldroute'],['carrier','harvestfieldroute'],['cook','harvestkitchen']]){await world.travel(map);await world.approach(HARVEST_WORKER_STATIONS[role].person,true);await dialog().locator(`[data-harvest-return="${role}"]`).click();await back();}
 await world.travel('seedlibrary');await world.approach('rafaseedlibrarian',true);for(const r of FARM_HARVEST_READING){await click('Study '+r.id);await dialog().getByText(r.hint,{exact:true}).waitFor();for(let n=1;n<=2;n++)await click('Hear complete model '+n);await dialog().locator(`[data-harvest-reading="${r.answer}"]`).click();}await back();
 await world.approach('harvest-personal-card');await click('Hear and choose gathering');await click('Hear and choose preparation');await back();
 await world.approach('harvest-season-cards');await dialog().getByText('Five season words',{exact:true}).waitFor();for(const season of ['spring','summer','winter','autumn'])await click('Hear the complete '+season+' model');await back();
 await world.travel('camproad');await world.approach('harvest-discovery');await click('Remember the route note');await back();
 const final=await entry();assert.equal(final.readings.length,4);assert.equal(final.returns.length,4);assert.equal(final.personal,'prepare');assert(final.discovery);assert.equal(final.repetitions,2);assert.equal(harvestStock(final).barnReserve,1);assert.equal(harvestStock(final).sharedMeal,2);assert.equal(Object.values(harvestStock(final)).reduce((a,b)=>a+b),3);
 if(demo){assert.deepEqual(final.attempts,[]);assert.deepEqual(final.practised,[]);await world.travel('harvestgreen');await world.approach('fathicoordinator',true);await click('Try the Harvest word trial');await click('Complete this trial for the demo');await back();if(await dialog().isVisible())await back();assert.equal((await world.opening()).facts.harvestPassed,true);}
 return {turns,restores,production,shots,twoActualRepetitions:true,twoFamiliarWritesBeforeCurrentHelp:true,nativeCarrierRoutesAndPartialCargoReloads:true,canonicalClockPreparationAndPartialReload:true,openPanelHoldsPreparation:true,wrongSplitRecovery:true,sixSupportedInspections:true,fourSupportedReadingsAndRememberedReturns:true,seasonCardsUseTheirOwnCompleteModels:true,discoveryAndChangeablePersonalCard:true,stock:harvestStock(final),normalLearningOrSpokenOutcome:false};
}
