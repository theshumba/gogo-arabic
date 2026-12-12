// Run after node build.mjs. Capture each canvas on its native grid, then scale the whole scene.
import { firefox } from 'playwright';
import { homedir } from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { mkdirSync, writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const browser=await firefox.launch({firefoxUserPrefs:{'media.volume_scale':'0.0'}});
try {
  const page=await browser.newPage({viewport:{width:1440,height:824}});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(pathToFileURL(process.argv[2]||homedir()+'/Desktop/GoGo Arabic - Three Courts.html').href);
  await page.waitForFunction(()=>window.ready);
  await page.evaluate(()=>document.fonts.ready);
  await page.screenshot({path:'three-courts.png'});
  const scenes=await page.evaluate(()=>courts.map(c=>{
    c.draw(0);
    const canvas=document.createElement('canvas');
    canvas.width=W*4;canvas.height=H*4;
    const out=canvas.getContext('2d');out.imageSmoothingEnabled=false;
    out.drawImage(c.canvas,0,0,canvas.width,canvas.height);
    const things=c.things.map(({name,kind,x,y,w,h})=>({name,kind,x:x/16,y:y/16,w:w/16,h:h/16,note:''}));
    things.push({name:'Amal',kind:'player',x:12,y:18.5,w:1,h:1.5,note:'Arrival'});
    return {img:canvas.toDataURL().split(',')[1],label:info[c.i][1],things};
  }));
  mkdirSync('png',{recursive:true});
  const screens={};
  for(const [i,{img,label,things}] of scenes.entries()){
    const filename=['01-current.png','02-sun-court.png','03-moon-crossing.png'][i];
    writeFileSync('png/'+filename,Buffer.from(img,'base64'));
    screens[filename]={label,squarePx:16,zoom:4,camera:[0,0],things};
  }
  writeFileSync('things.json',JSON.stringify({screens},null,2));
  const issues=await page.evaluate(()=>{
    const failures=[];
    for(const c of courts){
      if(c.i===2){
        if(c.walker.walkTo({x:12,y:11},25,23))failures.push('Early crossing');
        c.opened=now-2;
      }
      for(const o of c.things.filter(o=>o.action)){
        if(!c.walker.walkTo({x:o.tx,y:o.ty},25,23))failures.push(o.name);
      }
      c.reset();
    }
    return failures;
  });
  assert.deepEqual(issues,[]);
  async function tap(i,x,y){
    const rect=await page.locator('canvas').nth(i).boundingBox();
    await page.mouse.click(rect.x+x*rect.width/400,rect.y+y*rect.height/368);
    await page.waitForFunction(i=>!courts[i].target&&!courts[i].walker.motion,i,{timeout:6500});
  }
  for(const i of [0,1]){
    await tap(i,i===0?80:104,246);
    await page.waitForFunction(()=>voice?.duration>0);
    assert.equal(await page.evaluate(i=>courts[i].heard.has('maa'),i),true);
    await tap(i,200,149);
    assert.equal(await page.evaluate(i=>courts[i].finished,i),true);
  }
  await page.keyboard.press('3');
  await tap(2,328,147);
  await tap(2,72,147);
  await page.waitForFunction(()=>now-courts[2].opened>1.2,undefined,{timeout:2500});
  await tap(2,200,140);
  assert.equal(await page.evaluate(()=>courts[2].finished),true);
  await page.locator('#reset').click();
  assert.equal(await page.evaluate(()=>courts[2].heard.size),0);
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('canvas:visible').count(),3);
  for(const width of [390,768,1280]){
    await page.setViewportSize({width,height:790});
    assert.equal(await page.evaluate(()=>document.body.scrollWidth<=innerWidth),true);
  }
  assert.deepEqual(errors,[]);
  console.log('Three courts, both fountains, all approaches, locked crossing, raised bridge, gates, reset and layouts passed in Firefox.');
}finally{await browser.close()}
