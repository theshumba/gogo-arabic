import {firefox} from 'playwright';
import fs from 'node:fs/promises';
const out='.local/complete-game-evidence/stars-art-diagnostic';await fs.mkdir(out,{recursive:true});
const browser=await firefox.launch({headless:true,firefoxUserPrefs:{'webgl.disabled':true,'dom.serviceWorkers.enabled':false}}),page=await browser.newPage({viewport:{width:390,height:844}}),requests=[],hits=[],failed=[],errors=[];
page.on('request',r=>{if(r.url().includes('camp-stars'))requests.push(r.url());});page.on('requestfailed',r=>failed.push({url:r.url(),error:r.failure()?.errorText}));page.on('pageerror',e=>errors.push(e.message));
await page.route('**/*',async r=>{const url=r.request().url();if(url.includes('camp-stars-route-empty.png')){hits.push(url);await r.abort();}else await r.continue();});
try{
 await page.goto('http://127.0.0.1:3133/?mode=demo');await page.getByRole('button',{name:'Explore everything',exact:true}).click();await page.goto('http://127.0.0.1:3133/opening?mode=demo');await page.waitForFunction(()=>document.body.innerText.includes('Opening art could not load')||Boolean(window.__OPENING_GAME__?.scene.getScene('OpeningScene')?.walker),undefined,{timeout:20000}).catch(()=>{});
 const visible=await page.getByText(/Opening art could not load/).isVisible();await page.screenshot({path:out+'/screen.png'});const diagnostic=await page.evaluate(()=>{const s=window.__OPENING_GAME__?.scene.getScene('OpeningScene');return{url:location.href,loadFailed:s?.loadFailed,active:s?.sys.isActive(),assets:s?.textures.getTextureKeys().filter(k=>k.includes('camp-stars')),body:document.body.innerText};});
 await fs.writeFile(out+'/result.json',JSON.stringify({visible,requests,hits,failed,errors,diagnostic},null,2)+'\n');console.log(JSON.stringify({visible,hits,requests:requests.length,failed,errors,diagnostic}));
}finally{await browser.close();}
