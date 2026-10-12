// Real muted Firefox paint/input fixture. All game state and download callbacks are synthetic.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import {firefox} from 'playwright';
import {silentFirefoxPrefs,silenceFirefoxPage} from './silent-firefox.mjs';
const ROOT=path.resolve(import.meta.dirname,'..'),sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const phase=process.env.NATIVE_DOWNLOAD_CONTROLS_FIXTURE_PHASE,output=process.env.NATIVE_DOWNLOAD_CONTROLS_FIXTURE_OUTPUT;
assert(['before','after'].includes(phase));assert(/^\.local\/nativeDownloadControls\/fixtures\/[A-Za-z0-9_-]+$/.test(output));
const directory=path.resolve(ROOT,output),reserve=1610612736n,s=await fs.statfs(ROOT,{bigint:true});assert(s.bavail*s.bsize>=reserve+4194304n);
await assert.rejects(fs.access(directory));await fs.mkdir(directory,{recursive:true});
const read=f=>fs.readFile(path.resolve(ROOT,f)),write=(f,v)=>fs.writeFile(path.join(directory,f),JSON.stringify(v,null,2)+'\n',{flag:'wx'});
const retainedPlan='.local/nativeSavedRouteContinuation/root-plans/reader-saved-route-20261012T054503Z/reader-saved-route-authorized-plan.json',planBytes=await read(retainedPlan);assert.equal(sha(planBytes),'30292743fee674ee51ddba1e520b9609dea040d35a3382ebf70e90ec28ceb801');const plan=JSON.parse(planBytes);
assert.equal(sha(await fs.readFile(plan.firefoxExecutablePin.path)),plan.firefoxExecutablePin.sha256);assert.equal(JSON.parse(await read('node_modules/playwright/package.json')).version,'1.60.0');
const sourceRoot='.local/nativeRestoreIntegration/root-preparations/root-native-saved-route-v1-20261012T051157Z/source',baseWorld=sourceRoot+'/src/components/Opening/OpeningWorld.jsx',baseCSS=sourceRoot+'/src/components/Opening/OpeningWorld.module.css';
const worldFile=phase==='before'?baseWorld:'.local/nativeDownloadControls/candidates/src/components/Opening/OpeningWorld.jsx',cssFile=phase==='before'?baseCSS:'.local/nativeDownloadControls/candidates/src/components/Opening/OpeningWorld.module.css';
const [worldBytes,cssBytes]=await Promise.all([read(worldFile),read(cssFile)]),world=worldBytes.toString(),css=cssBytes.toString();
const at=world.indexOf('return <main className={styles.world}>'),block=world.slice(at,world.indexOf('<div ref={mount}',at));
const button=block.match(/<button(?: className=\{styles\.(\w+)\})? onClick=\{[\s\S]*?\}>Keep this place on this device<\/button>/);assert(button,'Consume the exact real product opener');
const panel=world.match(/nativeDownload && nativeRuntimeEditionHost\.current && (?:<div className=\{styles\.(\w+)\}>)?<NativeRuntimeEditionDownload/);assert(panel,'Consume the exact real product panel wrapper');
const classAttribute=name=>name?' class="'+name+'"':'';
const tokens=await fs.readFile(path.join(ROOT,'src/styles/variables.css'),'utf8');
const browser=await firefox.launch({headless:true,executablePath:plan.firefoxExecutable,firefoxUserPrefs:silentFirefoxPrefs()}),context=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block'}),checks=[],errors=[],requests=[];
await write('actual-fixture-launch.json',{sourceFixtureOnly:true,actualFirefox:true,actualGameBrowser:false,firefoxExecutable:plan.firefoxExecutablePin,originalProduct:{world:baseWorld,worldSHA256:sha(await read(baseWorld)),css:baseCSS,cssSHA256:sha(await read(baseCSS))},testedProduct:{world:worldFile,worldSHA256:sha(worldBytes),css:cssFile,cssSHA256:sha(cssBytes)},phase,volumeScale:'0.0',mediaCreated:0,microphoneUsed:false,published:false});
async function pageFor({width,height,download=false}){
 const page=await context.newPage();await page.setViewportSize({width,height});await silenceFirefoxPage(page);page.on('pageerror',e=>errors.push(String(e)));
 const url='http://127.0.0.1:53319/native-download-controls-fixture/';
 await page.route('**/*',async route=>{requests.push({url:route.request().url(),locallyFulfilled:true,actualExternalNetwork:false});assert.equal(route.request().url(),url);await route.fulfill({status:200,contentType:'text/html',body:'<!doctype html><html><head><meta charset="utf-8"><style>'+tokens+css.replace(/^@import[^\n]*\n/,'')+'</style></head><body><main class="world">'+(!download?'<button id="keep"'+classAttribute(button[1])+'>Keep this place on this device</button>':(panel[1]?'<div'+classAttribute(panel[1])+'>':'')+'<section role="dialog" aria-label="Keep this place on this device"><h2>Keep this place on this device</h2><p>Keep this district’s pictures.</p><button id="pictures">Keep these pictures and voices</button><button id="return">Return to this place</button></section>'+(panel[1]?'</div>':''))+'<div class="canvas" aria-label="Opening world"><canvas width="'+width+'" height="'+height+'"></canvas></div><button class="toolsButton">Word book</button><div data-opening-guide class="nextAction"><span>Synthetic route guidance.</span><div class="movementControls"><button>Look or talk</button></div></div></main><script>window.__SYNTHETIC_DOWNLOAD_FIXTURE__={publicClicks:[]};document.addEventListener("click",event=>window.__SYNTHETIC_DOWNLOAD_FIXTURE__.publicClicks.push(event.target.id||event.target.tagName));</script></body></html>'});});
 await page.goto(url);return page;
}
async function check(name,run){try{checks.push({name,passed:true,...await run()});}catch(error){checks.push({name,passed:false,error:String(error),stack:error.stack});}}
try{
 for(const [width,height] of [[390,844],[1280,800]])for(const download of [false,true])await check((download?'panel':'opener')+' trusted hit '+width+'x'+height,async()=>{
  const page=await pageFor({width,height,download});try{const name=download?'Keep these pictures and voices':'Keep this place on this device',target=page.getByRole('button',{name,exact:true}),box=await target.boundingBox();assert(box);const hit=await target.evaluate(e=>{const r=e.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2,n=document.elementFromPoint(x,y);return{target:e.id,hit:n?.id||n?.tagName,insideTarget:Boolean(n&&(n===e||e.contains(n))),position:{x,y},rect:{x:r.x,y:r.y,width:r.width,height:r.height}};});await write((download?'panel':'opener')+'-'+width+'-hit.json',{sourceFixtureOnly:true,phase,...hit});await page.screenshot({path:path.join(directory,(download?'panel':'opener')+'-'+width+'.png')});assert.equal(hit.insideTarget,true,'The genuine product control must be above the canvas');await target.click({timeout:1500});const actual=await page.evaluate(()=>window.__SYNTHETIC_DOWNLOAD_FIXTURE__.publicClicks);assert.deepEqual(actual,[download?'pictures':'keep']);return{sourceFixtureOnly:true,actualTrustedPointer:true,forced:false,hit};}finally{await page.close();}
 });
 assert.deepEqual(errors,[]);await write('observations.json',{sourceFixtureOnly:true,actualFirefox:true,phase,checks,pageerrors:errors,requests,actualGame:false,actualGameBrowser:0,actualInstalled:false,actualWholeJourney:false,actualPlayerAcceptance:false,published:false});
 const failed=checks.filter(c=>!c.passed).length;console.log(JSON.stringify({sourceFixtureOnly:true,actualFirefox:true,phase,passed:checks.length-failed,failed,actualGame:false,actualInstalled:false,published:false}));if(failed)process.exitCode=1;
}finally{await context.close();await browser.close();}
