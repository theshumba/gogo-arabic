import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here=dirname(fileURLToPath(import.meta.url));
const screens=JSON.parse(readFileSync(resolve(here,'manifest.js'),'utf8').replace(/^window\.STILLS = /,'').replace(/;\s*$/,''));
const browser=await chromium.launch({channel:'chrome',headless:true});
const page=await browser.newPage({viewport:{width:1440,height:912},deviceScaleFactor:1});
const errors=[];
page.on('pageerror',e=>errors.push(e.message));
page.on('requestfailed',r=>errors.push(r.url()+': '+r.failure().errorText));
await page.goto(pathToFileURL(resolve(here,'index.html')).href+'?capture=1');
for(let i=0;i<screens.length;i++){
 const s=screens[i];
 await page.setViewportSize(s.kind==='cast'?{width:1440,height:912}:{width:s.width,height:s.height});
 await page.evaluate(i=>window.__show(i),i);
 await page.waitForFunction(()=>window.__ready===true);
 await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
 await page.waitForTimeout(80);
 await page.screenshot({path:resolve(here,'png',s.file),animations:'disabled'});
 console.log(s.file);
}
await page.setViewportSize({width:1440,height:912});
await page.goto(pathToFileURL(resolve(here,'index.html')).href+'#4');
await page.waitForFunction(()=>window.__ready===true);
await page.getByRole('button',{name:'Monitor',exact:true}).click();
await page.waitForFunction(()=>window.__ready===true);
if(await page.locator('#picker').inputValue()!=='4')throw new Error('Monitor view did not open');
await page.screenshot({path:resolve(here,'viewer-laptop.png')});
if(errors.length)throw new Error(errors.join('\n'));
await browser.close();
console.log('44 screens rendered, viewer controls work, no browser errors.');
