// Run against localhost Vite. Every browser and save is disposable.
import { firefox } from 'playwright';
import assert from 'node:assert/strict';
import {mkdirSync} from 'node:fs';
const out=process.env.GOGO_SHOTS||'/tmp/gogo-first-morning';
mkdirSync(out,{recursive:true});
const browser=await firefox.launch({firefoxUserPrefs:{'media.volume_scale':'0.0'}});
const phone=process.argv.includes('phone'), missing=process.argv.includes('missing');
const page=await browser.newPage({viewport:phone?{width:390,height:844}:{width:1366,height:820},hasTouch:phone});
const errors=[],played=[];
page.on('pageerror',e=>{console.error(e.message);errors.push(e.message)});
page.on('console',m=>{if(m.text().startsWith('Voice:')) played.push(m.text())});
await page.addInitScript(()=>{document.addEventListener('playing',e=>console.log('Voice:'+e.target.currentSrc),true);
  const Audio=window.Audio;
  window.Audio=class extends Audio{constructor(...args){super(...args);this.addEventListener('playing',()=>console.log('Voice:'+this.currentSrc))}};
});
await page.route('**/*',r=>{
 const url=r.request().url();
 if(!/^(http:\/\/127.0.0.1:3131\/|data:|blob:)/.test(url)||missing&&/\/voices\/|\/opening\/audio\//.test(url))return r.abort();
 return r.continue();
});
page.setDefaultTimeout(10000);
const wait=ms=>page.waitForTimeout(ms);
const snap=async n=>page.screenshot({path:out+'/'+(phone?'phone-':missing?'missing-':'')+n+'.png'});
const click=async l=>{await (phone?l.tap():l.click());await wait(100)};
const btn=txt=>click(page.getByRole('button',{name:txt}).first());
const key=k=>page.keyboard.press(k);
const facts=()=>page.evaluate(()=>window.__gogoRevamp.store.getState().opening.facts);
const arrive=async id=>{
 await page.waitForFunction(id=>{const sc=window.__gogoRevamp?.scene();return sc?.place?.id===id&&sc?.walker&&!sc.leaving},id);
 await wait(420);console.log(id);
};
const tap=async(x,y)=>{
 const [u,v]=await page.evaluate(([x,y])=>{
  const c=window.__gogoRevamp.scene().cameras.main;
  return [c.width/2+(x*16+8-c.midPoint.x)*c.zoom,c.height/2+(y*16+8-c.midPoint.y)*c.zoom];
 },[x,y]);
 assert(u>0&&u<page.viewportSize().width&&v>0&&v<page.viewportSize().height,`Out of view ${x},${y}`);
 if(phone)await page.touchscreen.tap(u,v);else await page.mouse.click(u,v);
};
const dialog=async()=>page.locator('.tb').waitFor({state:'visible'});
const act=async(x,y)=>{await tap(x,y);await dialog();await wait(280)};
async function lines(choices=[],name=''){
 let i=0;
 for(let n=0;n<65;n++){
  await wait(110);
  const box=page.locator('.tb');
  if(!await box.count()){await wait(150);if(!await box.count())break}
  if(await page.locator('.choice').count()){
    const all=await page.locator('.choice').allTextContents(), match=choices[i++];
    if(!match)throw Error('Unexpected '+all.join(' / '));
    const index=all.findIndex(t=>match.test(t));
    assert(index>=0,`No ${match} in ${all}`);
    if(name)await snap(name+'-'+i);
    await click(page.locator('.choice').nth(index));
  } else if(phone) await page.touchscreen.tap(195,782);
  else await key('Space');
 }
 assert.equal(i,choices.length,'missing choices');
 await wait(150);
}
async function run(){
 await page.goto('http://127.0.0.1:3131/play');
 await page.locator('.prologue').waitFor();
 if(phone)await btn('Skip');else {await wait(1350);await snap('intro');await key('Space')}
 if(phone){await btn('Settings');await click(page.locator('[data-setting="sound"]'));await btn('Back')}
 await snap('koi');await btn(/new game/i);await btn(/Begin/i);
 await arrive('bedroom');await snap('room');
 if(!phone){
  await page.keyboard.down('ArrowRight');await wait(395);await page.keyboard.up('ArrowRight');await wait(380);
  assert(await page.evaluate(()=>window.__gogoRevamp.scene().walker.position.x>4));
 }
 await act(6,2);await lines();
 await tap(8,3);await arrive('downstairs');await act(2,4);await wait(650);await snap('mum');
 await lines([/النُّور|nūr/i]);
 assert((await facts()).errand);
 await tap(5,8);await arrive('village-corner');await snap('lane');
 if(!phone){
  await act(4,11);await lines([/keep a loaf/]);assert((await facts()).promisedLoaf);
  await key('Escape');await click(page.getByRole('menuitem',{name:/Save and quit/}));
  await page.reload();await btn('Skip');await page.getByText(/set a loaf/).waitFor();await snap('continue');await btn(/continue/i);await arrive('village-corner');
 }
 if(phone) {await tap(7,8);await wait(2550)}
 await tap(11,5);await arrive('bakery');await act(5,4);
 await lines([/وَعَلَيْكُم|ʿalaykumu|alaykum/i,/خُبْزٌ/,/^خ$/,/^ب$/,/^ز$/,/مَاءً/,/خُبْزًا/,...(phone?[]:[/خُبْزٌ/])],'fatima');
 assert((await facts()).cup&&(await facts()).bread);
 await tap(5,7);await arrive('village-corner');
 if(phone){await tap(6,8);await wait(2450)}
 await tap(2,5);await arrive('downstairs');await act(2,4);await wait(490);await snap('breakfast');await lines();
 assert((await facts()).delivered);
 if(!missing&&!phone)assert(played.some(s=>s.includes('voices/v4/')),'no recorded voice');
 if(phone)assert(!played.some(s=>s.includes('voices/v4/')),'unexpected speech');
 console.log('Breakfast',await facts(),'recordings',new Set(played).size);
}
try {await run();assert.deepEqual(errors,[])}catch(e){
 console.error((await page.locator('body').innerText()).slice(0,500));
 console.error(await page.evaluate(()=>window.__gogoRevamp?.scene()?.walker?.position));await snap('stuck');throw e;
}finally{await browser.close()}
