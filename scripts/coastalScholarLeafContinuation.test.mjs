// Read-only watcher fixtures: synthetic DOM records, no game, real save or earned parent.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {firefox} from 'playwright';
import {silentFirefoxPrefs,silenceFirefoxPage} from './silent-firefox.mjs';
const original='scripts/coastalScholarRegistration-browser-helpers.mjs';
const candidate='.local/coastalScholarLeafContinuation/candidate/scripts/coastalScholarRegistration-browser-helpers.mjs';
const version=process.env.GOGO_SCHOLAR_LEAF_TEST_VERSION||'candidate',out=process.env.GOGO_SCHOLAR_LEAF_TEST_OUTPUT;
assert(out?.startsWith('.local/coastalScholarLeafContinuation/'));
assert.equal(await fs.stat(out).catch(()=>null),null);await fs.mkdir(out,{recursive:true});
const source=await fs.readFile(version==='original'?original:candidate,'utf8');
const changed=source.split('\n').find(line=>line.startsWith(' async function changed(previous)'))?.trim();assert(changed);
const keyExpression=source.split('\n').find(line=>line.startsWith(' const key='))?.slice(' const key='.length).replace(/;$/,'');assert(keyExpression);
const keyFor=mode=>Function('mode','return '+keyExpression)(mode);
const notes={sourceFixture:true,actualGameLoaded:false,actualSaveLoaded:false,readonlyWatcher:true,version,sourceSHA256:createHash('sha256').update(source).digest('hex'),checks:[],failures:[],published:false};
const record=()=>fs.writeFile(out+'/observations.json',JSON.stringify(notes,null,2)+'\n');
const before={phase:'review-model',turn:0},differentVoyage={phase:'reported',turn:9};
function html({voyage=differentVoyage,mode='normal'}={}){
 const outer=JSON.stringify({oasisJourney:JSON.stringify({coastalScholar:before,coastalVoyage:voyage})});
 return `<h1>Source fixture only</h1><div id="record" data-key="${keyFor(mode)}"></div><button id="voyage">Change Voyage only</button><button id="scholar">Complete Scholar action</button><script>document.querySelector('#record').textContent=${JSON.stringify(outer)};function update(which){const e=document.querySelector('#record'),outer=JSON.parse(e.textContent),journey=JSON.parse(outer.oasisJourney);journey[which]={...journey[which],phase:'ready',turn:journey[which].turn+1};outer.oasisJourney=JSON.stringify(journey);e.textContent=JSON.stringify(outer);}document.querySelector('#voyage').onclick=()=>update('coastalVoyage');document.querySelector('#scholar').onclick=()=>update('coastalScholar');</script>`;
}
// The extracted production callback executes in real Firefox polling. Its storage read is
// projected from labelled DOM text, without writing localStorage or loading real saves.
function actualWatcher(page,mode='normal'){
 const reader={waitForFunction(predicate,arg){return page.waitForFunction(({code,arg})=>{
  const element=document.querySelector('#record');
  const readonlyStorage={getItem(key){if(key!==element.dataset.key)throw Error('Unexpected public persistence key');return element.textContent;}};
  return Function('localStorage','return ('+code+')')(readonlyStorage)(arg);
 },{code:predicate.toString(),arg},{timeout:1500});}};
 return Function('page','key','return ('+changed+')')(reader,keyFor(mode));
}
const browser=await firefox.launch({headless:true,firefoxUserPrefs:silentFirefoxPrefs()});
async function check(name,body){await test(name,async()=>{const page=await browser.newPage({viewport:{width:390,height:844}});await silenceFirefoxPage(page);try{notes.checks.push({name,passed:true,...await body(page)});await record();}catch(error){notes.failures.push({name,error:error.stack});await page.screenshot({path:out+'/'+notes.failures.length+'-failure.png'}).catch(()=>{});await record();throw error;}finally{await page.close();}});}
try{
await check('unchanged Scholar with a different Voyage cannot falsely report completed progress',async page=>{
 await page.setContent(html());await assert.rejects(()=>actualWatcher(page)(before),/Timeout 1500ms/);return{falseCompletionPrevented:true};
});
await check('changing only Voyage cannot unblock the Scholar watcher',async page=>{
 await page.setContent(html({voyage:before}));const pending=actualWatcher(page)(before);const rejection=assert.rejects(()=>pending,/Timeout 1500ms/).then(()=>null,error=>error);await page.getByRole('button',{name:'Change Voyage only',exact:true}).click();const error=await rejection;if(error)throw error;return{unrelatedProgressIgnored:true};
});
await check('a genuine change in the observed Scholar DOM record unblocks the watcher',async page=>{
 await page.setContent(html({voyage:before}));const pending=actualWatcher(page)(before);await page.getByRole('button',{name:'Complete Scholar action',exact:true}).click();await pending;const actual=await page.locator('#record').textContent();assert.deepEqual(JSON.parse(JSON.parse(actual).oasisJourney).coastalScholar,{phase:'ready',turn:1});return{observedScholarChange:true};
});
await check('normal and demo public persistence keys retain isolated Scholar observation',async page=>{
 for(const mode of ['normal','demo']){await page.setContent(html({voyage:before,mode}));const pending=actualWatcher(page,mode)(before);await page.getByRole('button',{name:'Complete Scholar action',exact:true}).click();await pending;}
 return{normalKey:'persist:gogo-arabic',demoKey:'gogo-demo:persist:gogo-arabic',actualStorageWrites:0};
});
}finally{await browser.close();await record();}
