// Continues the real fresh journey's isolated saved profile, without seeding progress.
import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { OASIS_POSITIONS } from '../src/data/oasisComposition.js';
const [doorX,doorY]=OASIS_POSITIONS['door-merchant-house'];
const DOOR={x:doorX*64+32,y:doorY*64+40};
const browser=await chromium.launch({channel:'chrome'});
const context=await browser.newContext({viewport:{width:1440,height:900},storageState:'/tmp/gogo-oasis-journey-state.json'});
const page=await context.newPage();
const errors=[];
page.on('pageerror',e=>errors.push(e.message));
const output=new URL('../docs/world-shots/oasis-direction/',import.meta.url);
const shot=name=>page.screenshot({path:new URL(name+'.png',output).pathname});
const hold=async(key,ms)=>{await page.keyboard.down(key);await page.waitForTimeout(ms);await page.keyboard.up(key);};
const pos=()=>page.evaluate(()=>{const s=window.__PHASER_GAME__.scene.getScene('WorldScene');const p=s.playerController.player;return {x:p.x,y:p.y,zone:s.currentZone};});
async function walk(axis,target) {
  for(let i=0;i<30;i++) {
    const p=await pos(); const delta=target-p[axis];
    if(Math.abs(delta)<10) return;
    await hold(axis==='x'?(delta>0?'ArrowRight':'ArrowLeft'):(delta>0?'ArrowDown':'ArrowUp'),Math.min(350,Math.max(45,Math.abs(delta)/200*1000)));
  }
  assert.fail(`Walking ${axis} to ${target} blocked at ${JSON.stringify(await pos())}`);
}
try {
  await page.goto((process.env.GOGO_BASE_URL || 'http://127.0.0.1:3117')+'/game');
  await page.waitForFunction(()=>window.__PHASER_GAME__?.scene.getScene('WorldScene')?.playerController?.player);
  await page.waitForTimeout(2000);
  console.log('START',await pos(),await page.locator('body').innerText());
  await page.locator('canvas').click({position:{x:700,y:300}});
  // Fatima's house door on the residential lane (oasisComposition door-merchant-house)
  await walk('y',DOOR.y);
  await walk('x',DOOR.x);
  await shot('07-door-approach');
  await hold('Space',100);
  await page.waitForFunction(()=>window.__PHASER_GAME__.scene.isActive('InteriorScene'),{},{timeout:5000});
  await shot('08-interior');
  console.log('INTERIOR',await page.evaluate(()=>{const s=window.__PHASER_GAME__.scene.getScene('InteriorScene');return {keys:Object.keys(s),player:{x:s.playerController?.player.x,y:s.playerController?.player.y},interior:s.interiorId};}));
  console.log('BODY',await page.locator('body').innerText());
  await hold('ArrowDown',500);
  await hold('Space',100);
  await page.waitForFunction(()=>!window.__PHASER_GAME__.scene.isActive('InteriorScene'),{},{timeout:5000});
  await page.waitForFunction(()=>window.__PHASER_GAME__.scene.isActive('WorldScene'));
  const outside=await pos();
  assert.ok(Math.abs(outside.x-DOOR.x)<100 && Math.abs(outside.y-DOOR.y)<120,'Return must use the moved entrance');
  await shot('09-interior-return');
  await page.setViewportSize({width:1024,height:768});
  await page.waitForTimeout(600);
  await shot('10-small-viewport');
  const bounds=await page.locator('button[aria-label="Open menu"]').boundingBox();
  assert.ok(bounds.x>=0 && bounds.x+bounds.width<=1024 && bounds.y>=0 && bounds.y+bounds.height<=768,'HUD menu clipped');
  console.log('RETURN',outside);
  assert.deepEqual(errors,[]);
} catch(e) {await shot('return-failure');console.error('STATE',await pos());console.error('BODY',await page.locator('body').innerText());throw e;}
finally {await browser.close();}
