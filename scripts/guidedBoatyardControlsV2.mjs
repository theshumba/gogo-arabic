// Re-sample the real DOM after a returning review, without waiting on a removed node.
import assert from 'node:assert/strict';
import {guidedBoatyardReviewClosures} from './guidedBoatyardControls.mjs';
export async function guidedBoatyardGuidance(page,{opening,evidence=guidedBoatyardReviewClosures}={}) {
  for(let attempt=0;attempt<4;attempt++) {
    const box=await page.locator('[data-opening-guide]').evaluateAll(elements=>{
      const element=elements[0];if(!element||!element.getClientRects().length)return null;
      const r=element.getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height};
    });
    if(box)return box;
    const dialog=page.getByRole('dialog',{name:'Opening moment',exact:true});
    assert(await dialog.isVisible(),'Public movement requires visible guidance or a recognized due-word review');
    assert.equal(await dialog.getByRole('heading',{name:'Do you remember?',exact:true}).count(),1,'Do not dismiss story, teaching or trial dialogs');
    const question=dialog.locator('[data-opening-question]');assert.equal(await question.count(),1,'Recognize exactly one public review question');
    assert.equal(await question.getByRole('button',{name:'Show the word and meaning',exact:true}).count(),1,'Do not dismiss assisted word teaching');
    const word=await question.getAttribute('data-opening-question'),modality=await question.getAttribute('data-modality');
    assert.equal(typeof opening,'function');const before=structuredClone(await opening());
    assert(before.words?.[word]?.taughtAt&&before.words[word].modalities?.[modality]?.taughtAt,'Only a genuinely taught public review may be closed');
    const startedAtUTC=new Date().toISOString();await dialog.getByRole('button',{name:'Close',exact:true}).click();
    await page.locator('[data-opening-guide]').waitFor({state:'visible',timeout:5000});
    const after=await opening();for(const key of ['words','letters','trial','trialHistory'])assert.deepEqual(after[key],before[key],'Public Close must not alter learning: '+key);
    evidence.push({word,modality,actualPublicClose:true,creditedLearning:false,startedAtUTC,atUTC:new Date().toISOString()});
  }
  throw Error('A returning review did not leave bounded public movement guidance available');
}
