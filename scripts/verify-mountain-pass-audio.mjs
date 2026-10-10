// Isolated Firefox media proof. Clips are local generated placeholders, not registered game audio.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {resolve,join} from 'node:path';
import {firefox} from 'playwright';
const root=resolve(process.argv[2]||'.local/complete-game-evidence/mountain-pass-development-audio'),manifestBytes=fs.readFileSync(join(root,'manifest.json')),manifest=JSON.parse(manifestBytes),sha=b=>createHash('sha256').update(b).digest('hex');
assert.equal(Object.keys(manifest.clips).length,145);assert.deepEqual(manifest.protectedChanged,[]);assert.equal(manifest.newDevelopmentClips,114);assert.equal(manifest.familiarReusedClips,31);
for(const[p,digest]of Object.entries(manifest.sourceHashes))assert.equal(sha(fs.readFileSync(p)),digest,p);
const browser=await firefox.launch({headless:true,firefoxUserPrefs:{'dom.serviceWorkers.enabled':false}}),page=await browser.newPage(),errors=[],clips=[];
page.on('pageerror',e=>errors.push(e.message));
try{
 await page.setContent('<!doctype html><title>Isolated Pass development audio</title>');
 for(const[id,clip]of Object.entries(manifest.clips)){
  assert.equal(clip.nativeHumanRecording,false);assert.equal(clip.review,'pending-native-review');
  const bytes=fs.readFileSync(join(root,clip.file));assert.equal(sha(bytes),clip.sha256);
  if(clip.reusedFrom){assert.equal(clip.generatedForPass,false);assert.equal(sha(fs.readFileSync(clip.reusedFrom)),clip.sha256);}
  const decoded=await page.evaluate(async url=>{
   const audio=new Audio(url);audio.muted=true;audio.playbackRate=4;
   return await new Promise((resolve,reject)=>{
    const timer=setTimeout(()=>{audio.pause();reject(new Error('Local development clip timed out.'));},15000);
    audio.onerror=()=>{clearTimeout(timer);reject(new Error('Local development clip failed to decode: '+audio.error?.code));};
    audio.onended=()=>{clearTimeout(timer);resolve({duration:audio.duration,currentTime:audio.currentTime,ended:audio.ended,playbackRate:audio.playbackRate});};
    audio.play().catch(e=>{clearTimeout(timer);reject(e);});
   });
  },'data:audio/wav;base64,'+bytes.toString('base64'));
  assert(decoded.ended&&decoded.duration>0&&Number.isFinite(decoded.duration));assert(Math.abs(decoded.duration-clip.seconds)<0.03);assert(Math.abs(decoded.currentTime-decoded.duration)<0.05);
  clips.push({id,sha256:clip.sha256,...decoded});
  if(clips.length%10===0)console.log(JSON.stringify({decodedAndEnded:clips.length,total:145}));
 }
 assert.deepEqual(errors,[]);assert.equal(sha(fs.readFileSync(join(root,'manifest.json'))),sha(manifestBytes));
 for(const[p,digest]of Object.entries(manifest.sourceHashes))assert.equal(sha(fs.readFileSync(p)),digest,p);
 const result={browser:'disposable headless Firefox',clips,errors,manifestSha256:sha(manifestBytes),scriptSha256:sha(fs.readFileSync(process.argv[1])),isolatedMediaOnly:true,newDevelopmentClips:114,familiarReusedClips:31,runtimeRegisteredClips:0,gameBrowserJourneys:0,nativeReview:'pending',nativeHumanRecordings:false,releaseReady:false};
 fs.writeFileSync('.local/complete-game-evidence/mountain-pass-development-audio-firefox.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify({decodedAndEnded:clips.length,errors,runtimeRegisteredClips:0,gameBrowserJourneys:0}));
}finally{await browser.close();}
