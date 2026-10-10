import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {firefox} from 'playwright';
import {withCoastalArrivalBrowserFault} from './coastalArrival-browser-fault.mjs';
import {silentFirefoxPrefs,silenceFirefoxPage} from './silent-firefox.mjs';

const out='.local/complete-game-evidence/coastal-arrival-voice-proxy-proof';
await fs.mkdir(out,{recursive:true});
await withCoastalArrivalBrowserFault(async({base,voiceControl,voiceHits})=>{
 const browser=await firefox.launch({headless:true,firefoxUserPrefs:silentFirefoxPrefs()}),page=await browser.newPage(),responses=[];
 await silenceFirefoxPage(page);page.on('response',r=>{if(r.url().includes('/audio/'))responses.push({url:r.url(),status:r.status()});});
 try{
  await page.goto(base+'/assets/opening/coastal-arrival-crate.png');
  const file='coastalArrival-caWhereSailor.wav';
  assert.equal((await page.request.post(voiceControl,{data:{file}})).status(),200);
  const play=()=>page.evaluate(async url=>{
   const a=new Audio(url);a.muted=true;a.volume=0;a.playbackRate=4;
   return new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Actual muted proxy voice timed out')),15000);
    const done=kind=>{clearTimeout(timer);resolve({kind,src:a.currentSrc||a.src,ended:a.ended,duration:Number.isFinite(a.duration)?a.duration:null,error:a.error?.code||null,muted:a.muted,volume:a.volume,playbackRate:a.playbackRate});};
    a.addEventListener('error',()=>done('error'),{once:true});a.addEventListener('ended',()=>done('ended'),{once:true});a.play().catch(()=>done('play-rejected'));
   });
  },base+'/assets/opening/audio/'+file);
  const failed=await play();assert.notEqual(failed.kind,'ended');assert.equal(failed.ended,false);assert(voiceHits.some(row=>row.file===file&&row.status===404));assert(responses.some(row=>row.status===404));
  assert.equal((await page.request.delete(voiceControl)).status(),200);const recovered=await play();assert.equal(recovered.kind,'ended');assert.equal(recovered.ended,true);assert(recovered.duration>0&&recovered.muted&&recovered.volume===0);
  await fs.writeFile(out+'/result.json',JSON.stringify({browser:'Firefox',actualProxyFault:true,failed,recovered,responses,voiceHits,successfulEndedCallbacksManufactured:false,gameJourneyPlayed:false,acceptedDistricts:35,acceptedPages:5,releaseReady:false},null,2)+'\n');await fs.writeFile(out+'/exit-code.txt','0\n');
  console.log(JSON.stringify({actualHTTP404:true,actualRecoveredSilentEnd:true,gameJourneyPlayed:false}));
 }finally{await browser.close();}
},{upstream:'http://127.0.0.1:3178'});
