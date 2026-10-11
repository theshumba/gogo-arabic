// Installed Firefox DOM fixtures, not played game or learning evidence.
import test from 'node:test';
import assert from 'node:assert/strict';
import {firefox} from 'playwright';
import {silentFirefoxPrefs,silenceFirefoxPage} from './silent-firefox.mjs';
import {guidedBoatyardGuidance} from './guidedBoatyardControls.mjs';

test('a scheduled taught-word review yields to public movement without crediting an answer',async()=>{
  const browser=await firefox.launch({headless:true,firefoxUserPrefs:silentFirefoxPrefs()});
  try {
    const page=await browser.newPage({viewport:{width:390,height:844}});
    await silenceFirefoxPage(page);page.setDefaultTimeout(400);
    await page.setContent(`<main><div data-opening-guide style="display:none;position:absolute;top:700px;width:350px;height:100px">Look or talk</div><section role="dialog" aria-label="Opening moment"><h2>Do you remember?</h2><div data-opening-question="qarib" data-modality="read"><button>Show the word and meaning</button></div><button onclick="this.parentElement.remove();document.querySelector('[data-opening-guide]').style.display='block'">Close</button></section></main>`);
    const prior={words:{qarib:{taughtAt:1700000000000,modalities:{read:{taughtAt:1700000000000,independent:1}}}},letters:{},trial:null,trialHistory:[]};
    const evidence=[];
    const box=await guidedBoatyardGuidance(page,{opening:async()=>structuredClone(prior),evidence});
    assert(box&&box.y===700,'The real visible guide must be returned');
    assert.equal(await page.getByRole('dialog',{name:'Opening moment',exact:true}).count(),0);
    assert.equal(evidence.length,1);assert.equal(evidence[0].word,'qarib');
    assert.equal(evidence[0].actualPublicClose,true);assert.equal(evidence[0].creditedLearning,false);
    assert.deepEqual(prior.words.qarib.modalities.read,{taughtAt:1700000000000,independent:1});
  } finally {await browser.close();}
});

test('movement preserves teaching and unknown review dialogs instead of closing them',async()=>{
  const browser=await firefox.launch({headless:true,firefoxUserPrefs:silentFirefoxPrefs()});
  try {
    const page=await browser.newPage();await silenceFirefoxPage(page);
    for(const fixture of [
      {heading:'Learn this word',support:true,taught:true,reason:/Do not dismiss story/},
      {heading:'Do you remember?',support:false,taught:true,reason:/Do not dismiss assisted/},
      {heading:'Do you remember?',support:true,taught:false,reason:/genuinely taught/}
    ]) {
      await page.setContent(`<div data-opening-guide style="display:none"></div><section role="dialog" aria-label="Opening moment"><h2>${fixture.heading}</h2><div data-opening-question="qarib" data-modality="read">${fixture.support?'<button>Show the word and meaning</button>':''}</div><button onclick="this.parentElement.remove()">Close</button></section>`);
      const state={words:fixture.taught?{qarib:{taughtAt:1,modalities:{read:{taughtAt:1}}}}:{}};
      await assert.rejects(guidedBoatyardGuidance(page,{opening:async()=>state,evidence:[]}),fixture.reason);
      assert.equal(await page.getByRole('dialog',{name:'Opening moment',exact:true}).count(),1);
    }
  } finally {await browser.close();}
});

test('a visible public guide needs no review action or learning reader',async()=>{
  const browser=await firefox.launch({headless:true,firefoxUserPrefs:silentFirefoxPrefs()});
  try {
    const page=await browser.newPage();await silenceFirefoxPage(page);
    await page.setContent('<div data-opening-guide style="position:absolute;top:700px;width:350px;height:100px">Look or talk</div>');
    const evidence=[];const box=await guidedBoatyardGuidance(page,{evidence});
    assert.equal(box.y,700);assert.deepEqual(evidence,[]);
  } finally {await browser.close();}
});
