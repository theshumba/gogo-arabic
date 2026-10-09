import {firefox} from 'playwright';
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {bedouinStoriesProduction} from './bedouin-stories-public-helpers.mjs';
import {getOpeningMap,openingBlocked} from '../src/data/opening/placements.js';
const base='http://127.0.0.1:3166/gogo-arabic',out='.local/complete-game-evidence/gogo-bedouin-stories-public-pose';
await fs.mkdir(out,{recursive:true});
const browser=await firefox.launch({headless:true,firefoxUserPrefs:{'webgl.disabled':true}}),page=await browser.newPage({viewport:{width:390,height:844}}),errors=[];
page.on('pageerror',e=>errors.push(e.message));
const world=bedouinStoriesProduction(page,{interactionRetryMs:3000}),images=[];
try{
 await page.goto(base+'/opening?mode=demo',{waitUntil:'domcontentloaded'});
 await page.getByRole('button',{name:'Look or talk',exact:true}).waitFor();
 assert.equal(await page.evaluate(()=>Boolean(window.__GOGO_STORE__||window.__OPENING_GAME__)),false);
 for(const variant of ['stripes','checks']){
  await page.getByRole('button',{name:'Explore the opening',exact:true}).click();
  await page.getByRole('button',{name:'Reset Weavers',exact:true}).click();
  await page.getByRole('button',{name:'Explore the opening',exact:true}).click();
  await page.getByLabel('Stories moment',{exact:true}).selectOption('personal');
  await page.getByLabel('Cloth request',{exact:true}).selectOption(variant);
  await page.getByRole('button',{name:'Enter Stories moment',exact:true}).click();
  await page.getByText('Opening the village...',{exact:true}).waitFor({state:'hidden'});
  await world.travel('recordtent');await world.approach('stories-personal-account-card');
  await page.getByRole('dialog',{name:'Opening moment'}).getByRole('button',{name:'Back to the story circle',exact:true}).click();
  await page.waitForTimeout(1000);
  const approached=await world.opening();
  await page.screenshot({path:out+'/'+variant+'-settled-approach.png'});
  const map=getOpeningMap(approached.map,{},null,undefined,await world.journey()),target=map.interactions.find(p=>p.id==='stories-personal-account-card'),below={x:target.x,y:target.y+2};
  assert(!openingBlocked(map,below.x,below.y));
  const project=await world.projector(map,approached.position),point=project(below);
  await page.mouse.click(point.x,point.y);
  await page.waitForFunction(below=>{const p=JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic')).demo).opening.position;return p.x===below.x&&p.y===below.y;},below);
  await page.waitForTimeout(1000);const settled=await world.opening();
  const file=out+'/'+variant+'-below-table.png';await page.screenshot({path:file});
  images.push({variant,approached:approached.position,settled:settled.position,file,sha256:createHash('sha256').update(await fs.readFile(file)).digest('hex')});
 }
 assert.deepEqual(errors,[]);
 await fs.writeFile(out+'/result.json',JSON.stringify({browser:'Firefox',publicBuild:true,developmentHooksAbsent:true,publicPointerMovement:true,images,errors,chapterFixtures:true,fullJourney:false},null,2)+'\n');
 console.log(JSON.stringify({images,errors}));
}finally{await browser.close();}
