// Real browser journey on a separate, disposable profile. Never reads user saves.
import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';

const base=process.env.GOGO_BASE_URL || 'http://127.0.0.1:3117';
const out=new URL('../docs/world-shots/oasis-direction/',import.meta.url);
await fs.mkdir(out,{recursive:true});
const browser=await chromium.launch({channel:'chrome'});
const context=await browser.newContext({viewport:{width:1440,height:900}});
const page=await context.newPage();
const errors=[];
page.on('pageerror',e=>errors.push(e.stack || e.message));
const state=()=>page.evaluate(()=>window.__GOGO_STORE__.getState());
const shot=async name=>page.screenshot({path:new URL(name+'.png',out).pathname});
const hold=async(key,ms)=>{await page.keyboard.down(key);await page.waitForTimeout(ms);await page.keyboard.up(key);};
try {
  await page.goto(base+'/');
  await page.getByRole('button',{name:'Start a new game',exact:true}).waitFor();
  const audio=page.getByRole('button',{name:'Start',exact:true});
  if(await audio.isVisible()) await audio.click();
  await page.getByRole('button',{name:'Start a new game',exact:true}).click();
  await page.getByRole('textbox',{name:"Enter your character's name"}).fill('Oasis Journey Test');
  await page.getByRole('button',{name:'Begin your Arabic learning journey'}).click();
  await page.waitForFunction(()=>window.__PHASER_GAME__?.scene.getScene('WorldScene')?.introSequencer);
  await page.waitForFunction(()=>window.__PHASER_GAME__.scene.getScene('WorldScene').introSequencer._floatingWord,{},{timeout:25000});
  const before=await page.evaluate(()=>{const p=window.__PHASER_GAME__.scene.getScene('WorldScene').playerController.player;return {x:p.x,y:p.y};});
  await hold('ArrowUp',350);
  const after=await page.evaluate(()=>{const p=window.__PHASER_GAME__.scene.getScene('WorldScene').playerController.player;return {x:p.x,y:p.y};});
  assert.ok(after.y<before.y-25,`Player did not move: ${JSON.stringify({before,after})}`);
  await shot('01-fresh-arrival');
  await hold('Space',100);
  await page.waitForFunction(()=>window.__GOGO_STORE__.getState().player.wordsLearned===1,{},{timeout:5000});
  assert.ok((await state()).vocabulary.fsrsCards.q_0002);
  assert.equal((await state()).player.wordsLearned,1,'First word must be awarded once');
  await shot('02-first-word');
  for(let i=0;i<24 && (await state()).player.tutorialPhase==='cinematic_intro';i++) {
    const visible=await page.evaluate(()=>window.__PHASER_GAME__.scene.getScene('WorldScene').dialogueBox.isVisible);
    if(visible) await hold('Enter',100);
    await page.waitForTimeout(450);
  }
  await page.waitForFunction(()=>window.__GOGO_STORE__.getState().ui.dialogueOpen,{},{timeout:12000});
  await page.getByRole('dialog').filter({hasText:'Amira'}).waitFor({timeout:15000});
  await page.waitForTimeout(8000);
  await shot('03-amira-dialogue');
  await page.setViewportSize({width:1024,height:768});
  await page.waitForTimeout(600);
  const dialogueBounds=await page.getByRole('dialog').filter({hasText:'Amira'}).boundingBox();
  assert.ok(dialogueBounds.x>=0 && dialogueBounds.y>=0 && dialogueBounds.x+dialogueBounds.width<=1025 && dialogueBounds.y+dialogueBounds.height<=769,'Small-screen dialogue clipped');
  await shot('03b-amira-small');
  await page.setViewportSize({width:1440,height:900});
  console.log('FRESH',JSON.stringify({moved:before.y-after.y,phase:(await state()).player.tutorialPhase,words:(await state()).player.wordsLearned,errors}));
  console.log('DIALOGUE',await page.locator('body').innerText());
  const lessonBefore=(await state()).player.wordsLearned;
  const lessonXP=(await state()).player.xp;
  let sawWordCard=false;
  for(let i=0;i<24 && (await state()).ui.dialogueOpen;i++) {
    if(await page.getByText('New Word!',{exact:true}).isVisible()) {
      if(await page.getByRole('button',{name:'Skip typing animation',exact:true}).isVisible()) {
        await page.keyboard.press('Enter');
        await page.waitForTimeout(100);
      }
      assert.ok(await page.getByText('Hello',{exact:true}).isVisible());
      await shot('04-amira-word');
      sawWordCard=true;
    }
    const end=page.getByRole('button',{name:/End conversation/});
    if(await end.isVisible()) {await end.click();break;}
    await page.keyboard.press('Enter');
    await page.waitForTimeout(400);
  }
  console.log('LESSON',JSON.stringify({player:(await state()).player,cards:Object.keys((await state()).vocabulary.fsrsCards)}));
  console.log('AFTER',await page.locator('body').innerText());
  assert.ok(sawWordCard,'Real NPC teaching card must be visible');
  assert.equal((await state()).player.wordsLearned,lessonBefore+1,'NPC lesson must teach the word exactly once');
  let earned=await state();
  assert.ok(earned.player.xp>lessonXP,'NPC teaching must award existing XP');
  assert.ok(earned.vocabulary.fsrsCards.marhaba,'NPC word must enter real review deck');
  await page.waitForTimeout(5500);
  earned=await state();
  await page.getByRole('button',{name:'Open menu',exact:true}).click();
  await page.getByRole('button',{name:'Save / Load',exact:true}).click();
  await page.getByRole('option').filter({hasText:'Slot 1'}).click();
  await page.getByRole('button',{name:'Save Here',exact:true}).click();
  await page.getByRole('status').filter({hasText:'Saved to Slot 1'}).waitFor();
  await shot('05-save');
  await page.getByRole('button',{name:'Close menu',exact:true}).click();
  await page.waitForTimeout(500);
  await page.reload();
  await page.waitForFunction(()=>window.__GOGO_STORE__?.getState().vocabulary.fsrsCards.marhaba);
  const returned=await state();
  assert.equal(returned.player.wordsLearned,earned.player.wordsLearned);
  assert.equal(returned.player.xp,earned.player.xp);
  assert.equal(returned.player.tutorialPhase,earned.player.tutorialPhase);
  assert.deepEqual(Object.keys(returned.vocabulary.fsrsCards).sort(),Object.keys(earned.vocabulary.fsrsCards).sort());
  await page.waitForTimeout(2000);
  await shot('06-returning-player');
  console.log('RETURNED',JSON.stringify({words:returned.player.wordsLearned,xp:returned.player.xp,phase:returned.player.tutorialPhase}));
  await context.storageState({path:'/tmp/gogo-oasis-journey-state.json',indexedDB:true});
  assert.deepEqual(errors,[],'Browser exceptions');
} catch(error) {
  console.error('ERRORS',errors);
  await shot('failure');
  console.error('STATE',JSON.stringify((await state()).player));
  console.error('BODY',await page.locator('body').innerText());
  throw error;
} finally {await browser.close();}
