import {chromium} from 'playwright';import assert from 'node:assert/strict';import fs from 'node:fs';import path from 'node:path';import {fileURLToPath,pathToFileURL} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url));const data=JSON.parse(fs.readFileSync(path.join(here,'manifest.json')));const browser=await chromium.launch({channel:'chrome',headless:true});const page=await browser.newPage({viewport:{width:1440,height:1000}});const errors=[];const requests=[];page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>requests.push(r.url()));
try{
 await page.goto(pathToFileURL(path.join(here,'index.html')).href);await page.evaluate(()=>document.fonts.ready);
 assert.equal(await page.locator('#scene option').count(),44);
 for(let i=0;i<data.length;i++){
  await page.selectOption('#scene',String(i));await page.waitForFunction(()=>{const im=document.getElementById('picture');return im.complete&&im.naturalWidth>0});
  const dim=await page.locator('#picture').evaluate(im=>[im.naturalWidth,im.naturalHeight]);assert.deepEqual(dim,[data[i].width,data[i].height],data[i].file);
 }
 await page.selectOption('#scene','3');await page.locator('#stage').focus();await page.keyboard.press('ArrowRight');assert.equal(await page.inputValue('#scene'),'4');await page.keyboard.press('ArrowLeft');assert.equal(await page.inputValue('#scene'),'3');
 await page.selectOption('#scale','1');assert.equal(await page.locator('#picture').evaluate(im=>im.clientWidth),480);await page.locator('#fit').click();
 await page.selectOption('#district','The Spring');assert.equal(await page.locator('#scene option').count(),7);await page.locator('#collection').click();assert.equal(await page.locator('.card').count(),44);await page.locator('.card').nth(6).click();assert.equal(await page.inputValue('#scene'),'6');
 await page.waitForFunction(()=>document.getElementById('picture').complete);await page.screenshot({path:path.join(here,'inspection/browser-desktop.png')});
 await page.setViewportSize({width:390,height:844});await page.locator('#fit').click();assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.ok(await page.locator('#picture').evaluate(im=>im.clientWidth<=document.getElementById('stage').clientWidth));
 await page.selectOption('#scale','4');assert.equal(await page.locator('#picture').evaluate(im=>im.clientWidth),1920);assert.ok(await page.locator('#stage').evaluate(el=>el.scrollWidth>el.clientWidth));await page.locator('#stage').evaluate(el=>el.scrollTo(500,120));assert.ok(await page.locator('#stage').evaluate(el=>el.scrollLeft>0));
 await page.locator('#fit').click();await page.locator('#next').click();await page.locator('#prev').click();await page.screenshot({path:path.join(here,'inspection/browser-narrow.png')});
 assert.deepEqual(errors,[]);assert.equal(requests.filter(u=>/^https?:/.test(u)).length,0);
 const result={screensLoaded:44,keyboardNavigation:true,districtFilter:true,collectionNavigation:true,nativePixelMode:true,narrowWidth:390,narrowOverflow:false,largeImagePanning:true,networkRequests:0,errors};fs.writeFileSync(path.join(here,'browser-results.json'),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));
}finally{await browser.close()}
