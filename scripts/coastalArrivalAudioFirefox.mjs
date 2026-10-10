// Disposable Firefox decode/end proof, no public player, saves or production imports.
import fs from 'node:fs';
import {resolve,join} from 'node:path';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {firefox} from 'playwright';
import {coastalArrivalAudioBinding} from '../src/data/oasis/coastalArrivalAudio.js';
const root=resolve('.local/coastalArrival/audio'),manifestBytes=fs.readFileSync(join(root,'manifest.json')),manifest=JSON.parse(manifestBytes),sha=b=>createHash('sha256').update(b).digest('hex');
assert.equal(Object.keys(manifest.clips).length,77);assert.equal(manifest.newDevelopmentClips,76);assert.equal(manifest.exactEarlierClipBindings,1);assert.deepEqual(manifest.protectedChanged,[]);
for(const[p,h]of Object.entries(manifest.sourceHashes))assert.equal(sha(fs.readFileSync(p)),h,p);
const browser=await firefox.launch({headless:true,firefoxUserPrefs:{'dom.serviceWorkers.enabled':false}}),page=await browser.newPage(),errors=[],clips=[];
page.on('pageerror',e=>errors.push(e.message));
try{
 await page.setContent('<!doctype html><title>Private Arrival media decode study</title>');
 for(const[id,clip]of Object.entries(manifest.clips)){
  assert(coastalArrivalAudioBinding(id,manifest));const bytes=fs.readFileSync(join(root,clip.file));assert.equal(sha(bytes),clip.sha256);
  if(clip.reusedFrom)assert.equal(sha(fs.readFileSync(clip.reusedFrom)),clip.sha256);
  const decoded=await page.evaluate(async url=>{
   const audio=new Audio(url);audio.muted=true;audio.playbackRate=4;
   return new Promise((resolve,reject)=>{
    const timer=setTimeout(()=>{audio.pause();reject(Error('Private clip timed out'));},15000);
    audio.onerror=()=>{clearTimeout(timer);reject(Error('Private decode error '+audio.error?.code));};
    audio.onended=()=>{clearTimeout(timer);resolve({duration:audio.duration,currentTime:audio.currentTime,ended:audio.ended,playbackRate:audio.playbackRate});};
    audio.play().catch(e=>{clearTimeout(timer);reject(e);});
   });
  },'data:audio/wav;base64,'+bytes.toString('base64'));
  assert(decoded.ended&&Number.isFinite(decoded.duration)&&decoded.duration>0);assert(Math.abs(decoded.duration-clip.seconds)<.03);assert(Math.abs(decoded.currentTime-decoded.duration)<.05);
  clips.push({id,canonicalAudioId:clip.canonicalAudioId||id,sha256:clip.sha256,...decoded});
  if(clips.length%10===0)console.log(JSON.stringify({decodedAndEnded:clips.length,total:77}));
 }
 assert.deepEqual(errors,[]);assert.equal(sha(fs.readFileSync(join(root,'manifest.json'))),sha(manifestBytes));
 for(const[p,h]of Object.entries(manifest.sourceHashes))assert.equal(sha(fs.readFileSync(p)),h,p);
 const result={browser:'disposable headless Firefox',manifestSha256:sha(manifestBytes),scriptSha256:sha(fs.readFileSync(process.argv[1])),clips,errors,isolatedMediaOnly:true,newDevelopmentClips:76,exactEarlierClipBindings:1,runtimeRegisteredClips:0,gameBrowserJourneys:0,nativeHumanRecording:false,nativeReview:'pending',qualifiedReview:'pending',ownerReview:'pending',releaseReady:false};
 fs.writeFileSync(join(root,'firefox.json'),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify({decodedAndEnded:clips.length,errors,registeredPlayerJourneys:0}));
}finally{await browser.close();}
