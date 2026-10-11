// Separate continuation of the unchanged original public pointer helper.
import assert from 'node:assert/strict';
export const guidedBoatyardReviewClosures=[];
export async function guidedBoatyardGuidance(page,{opening,evidence=guidedBoatyardReviewClosures}={}) {
  const guide=page.locator('[data-opening-guide]');
  if(await guide.isVisible())return guide.boundingBox();
  const dialog=page.getByRole('dialog',{name:'Opening moment',exact:true});
  assert(await dialog.isVisible(),'Public movement requires visible guidance or a recognized due-word review');
  assert.equal(await dialog.getByRole('heading',{name:'Do you remember?',exact:true}).count(),1,'Do not dismiss story, teaching or trial dialogs');
  const question=dialog.locator('[data-opening-question]');
  assert.equal(await question.count(),1,'Recognize exactly one public review question');
  assert.equal(await question.getByRole('button',{name:'Show the word and meaning',exact:true}).count(),1,'Do not dismiss assisted word teaching');
  const word=await question.getAttribute('data-opening-question'),modality=await question.getAttribute('data-modality');
  assert.equal(typeof opening,'function');const before=structuredClone(await opening());
  assert(before.words?.[word]?.taughtAt&&before.words[word].modalities?.[modality]?.taughtAt,'Only a genuinely taught public review may be closed');
  await dialog.getByRole('button',{name:'Close',exact:true}).click();
  await guide.waitFor({state:'visible',timeout:5000});
  const after=await opening();
  for(const key of ['words','letters','trial','trialHistory'])assert.deepEqual(after[key],before[key],'Public Close must not alter learning: '+key);
  evidence.push({word,modality,actualPublicClose:true,creditedLearning:false,atUTC:new Date().toISOString()});
  return guide.boundingBox();
}
