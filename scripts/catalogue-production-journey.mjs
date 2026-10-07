import assert from 'node:assert/strict';
import {freshCatalogue,catalogueTurn,catalogueLine,CATALOGUE_REQUESTS} from '../src/data/oasis/catalogue.js';
import {NATIVE_WORDS} from '../src/data/oasis/roadCurriculum.js';
export async function runCatalogueProduction(page,publicWorld){
 const moment=()=>page.getByRole('dialog',{name:'Opening moment'}),click=name=>moment().getByRole('button',{name,exact:true}).click();
  console.log('Production: Catalogue controls next.');
  const confirmationPositions=[];
  await publicWorld.travel('cataloguehall');await publicWorld.approach('catalogue-index-cabinet');await click('Help with the three readers’ requests');await click('Back to the Catalogue');
  await publicWorld.travel('shelfcrossing');
  for(const request of CATALOGUE_REQUESTS){
    await publicWorld.approach('basilindexer',true);
    for(let turn=0;turn<4;turn++){
      const spec=catalogueTurn((await publicWorld.journey()).catalogue);await click('Hear Basil');
      await moment().getByRole('button',{name:'Show the meaning and reply models',exact:true}).waitFor();
      if(turn===3){await moment().getByLabel('Write the reply you have practised.').fill(catalogueLine(spec.answer,NATIVE_WORDS).ar);await click('Use my written reply');}
      else {for(let i=0;i<spec.choices.length;i++)await click(`Hear reply model ${i+1}`);if(turn===2){await moment().locator('[data-catalogue-reply]').first().waitFor();const shown=await moment().locator('[data-catalogue-reply]').evaluateAll(items=>items.map(item=>item.dataset.catalogueReply));assert.deepEqual(shown,spec.choices);confirmationPositions.push(shown.indexOf(spec.answer));}await moment().locator(`[data-catalogue-reply="${spec.answer}"]`).click();}
      await page.waitForFunction(t=>JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic')).oasisJourney).catalogue.turn===t,turn+1);
    }
    await click('Back to the Catalogue');await publicWorld.approach(`catalogue-${request.stand}-book`);await click('Take this copy');await click('Back to the Catalogue');
  }
  assert.deepEqual((await publicWorld.journey()).catalogue.attempts,[]);assert.deepEqual((await publicWorld.journey()).catalogue.practised,[]);assert.equal((await publicWorld.journey()).catalogue.repetitions,3);
  await publicWorld.travel('copydesk');await publicWorld.approach('copy-record-list');for(const r of CATALOGUE_REQUESTS)await moment().locator(`[data-catalogue-card="${r.id}:${r.word}"]`).click();await click('Back to the Catalogue');
  await publicWorld.travel('quietstudy');await publicWorld.approach('reader-table:mujam');await click('Place the books at the readers’ desks');await click('Return to read with them');await click('Back to the Catalogue');await page.screenshot({path:'/tmp/gogo-opening-demo/production-catalogue-readers-phone.png'});
  await publicWorld.travel('indexroom');await publicWorld.approach('index-pointing-card');await click('Reveal answer');await click('Continue after reveal');await click('Back to the Catalogue');
  await publicWorld.travel('cataloguerhome');await publicWorld.approach('home-reading-list');await click('Choose the magazine');await click('Back to the Catalogue');
  await publicWorld.travel('cataloguehall');await publicWorld.approach('dimacataloguer',true);await click('Try the Catalogue word trial');await click('Complete this trial for the demo');await click('Back to the Catalogue');
  await page.reload();await page.getByRole('button',{name:'Explore the opening',exact:true}).waitFor();await page.getByText('Opening the village...',{exact:true}).waitFor({state:'hidden'});
  assert.equal((await publicWorld.journey()).catalogue.phase,'reported');assert.equal((await publicWorld.journey()).catalogue.reading,'majalla');assert.equal((await publicWorld.opening()).facts.cataloguePassed,true);assert.equal((await publicWorld.opening()).facts.bindersPassed,undefined);
  await publicWorld.travel('bindingworkshop');await publicWorld.approach('faridbinder',true);await click('Try the Binders’ Lane word trial');await click('Complete this trial for the demo');await click('Back to Binders’ Lane');
  await page.getByRole('button',{name:'Explore the opening',exact:true}).click();await page.getByRole('button',{name:'Reset this Catalogue',exact:true}).click();
  assert.deepEqual((await publicWorld.journey()).catalogue,freshCatalogue());assert.deepEqual((await publicWorld.journey()).campaign.pages,['oasis_village']);assert.equal((await publicWorld.opening()).facts.cataloguePassed,undefined);assert.equal((await publicWorld.opening()).facts.bindersPassed,true);
  for(const[map,id,phase]of [['shelfcrossing','catalogue-near-book','copying'],['copydesk','copy-record-list','ready']]){
    await publicWorld.travel(map);await publicWorld.approach(id);await click('Skip practice');await click('Back to the Catalogue');assert.equal((await publicWorld.journey()).catalogue.phase,phase);
    await page.getByRole('button',{name:'Explore the opening',exact:true}).click();await page.getByRole('button',{name:'Reset this Catalogue',exact:true}).click();
  }
  assert.equal(await page.evaluate(()=>localStorage.getItem('persist:gogo-arabic')),null);
  assert.equal(new Set(confirmationPositions).size,2);
  return {confirmationPositions};
}
