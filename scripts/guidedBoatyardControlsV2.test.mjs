// A real Firefox DOM race fixture, never game progress or learning evidence.
import test from 'node:test';
import assert from 'node:assert/strict';
import {firefox} from 'playwright';
import {silentFirefoxPrefs,silenceFirefoxPage} from './silent-firefox.mjs';
import {guidedBoatyardGuidance} from './guidedBoatyardControlsV2.mjs';

test('a review returning during persisted readback cannot leave guide measurement waiting on a removed element',async()=>{
  const browser=await firefox.launch({headless:true,firefoxUserPrefs:silentFirefoxPrefs()});
  try {
    const page=await browser.newPage({viewport:{width:390,height:844}});await silenceFirefoxPage(page);page.setDefaultTimeout(400);
    await page.setContent(`<main><div data-opening-guide style="display:none;position:absolute;top:700px;width:350px;height:100px">Look or talk</div><section role="dialog" aria-label="Opening moment"><h2>Do you remember?</h2><div data-opening-question="qarib" data-modality="read"><button>Show the word and meaning</button></div><button onclick="this.parentElement.style.display='none';document.querySelector('[data-opening-guide]').style.display='block'">Close</button></section></main>`);
    const prior={words:{qarib:{taughtAt:1700000000000,modalities:{read:{taughtAt:1700000000000,independent:1}}}},letters:{},trial:null,trialHistory:[]};let reads=0;const evidence=[];
    const opening=async()=>{reads++;if(reads===2)await page.evaluate(()=>{const g=document.querySelector('[data-opening-guide]');g.remove();document.querySelector('[role="dialog"]').style.display='block';document.querySelector('[role="dialog"] > button').onclick=()=>{document.querySelector('[role="dialog"]').style.display='none';const next=document.createElement('div');next.dataset.openingGuide='';next.style.cssText='position:absolute;top:700px;width:350px;height:100px';document.querySelector('main').append(next);};});return structuredClone(prior);};
    const box=await guidedBoatyardGuidance(page,{opening,evidence});assert.equal(box?.y,700);assert.equal(evidence.length,2);assert(evidence.every(r=>r.actualPublicClose&&!r.creditedLearning));assert.deepEqual(prior.words.qarib.modalities.read,{taughtAt:1700000000000,independent:1});
  }finally{await browser.close();}
});
