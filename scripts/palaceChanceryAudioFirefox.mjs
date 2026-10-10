// Private disposable media playback only. No normal game or seventh-page fixture enters Firefox.
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {firefox} from 'playwright';
import {palaceChanceryAudioBinding,palaceChanceryAudioSources} from '../src/data/oasis/palaceChanceryAudio.js';
const root='.local/palaceChancery/audio',manifestBytes=fs.readFileSync(root+'/manifest.json'),manifest=JSON.parse(manifestBytes),sha=b=>createHash('sha256').update(b).digest('hex');assert.equal(Object.keys(manifest.clips).length,Object.keys(palaceChanceryAudioSources()).length);assert.deepEqual(manifest.protectedChanged,[]);for(const[p,h]of Object.entries(manifest.sourceHashes))assert.equal(sha(fs.readFileSync(p)),h,p);
const browser=await firefox.launch({headless:true,firefoxUserPrefs:{'dom.serviceWorkers.enabled':false,'media.volume_scale':'0.0'}}),page=await browser.newPage(),errors=[],clips=[];page.on('pageerror',e=>errors.push(e.message));
try{await page.setContent('<!doctype html><title>Private Chancery development media</title>');
 for(const[id,clip]of Object.entries(manifest.clips)){
  assert(palaceChanceryAudioBinding(id,manifest));const bytes=fs.readFileSync(clip.file);assert.equal(sha(bytes),clip.sha256);
  const played=await page.evaluate(url=>{const a=new Audio(url);a.muted=true;a.volume=0;a.playbackRate=4;return new Promise((resolve,reject)=>{const timer=setTimeout(()=>{a.pause();reject(Error('Private model timed out'));},15000);a.onerror=()=>{clearTimeout(timer);reject(Error('Private model failed '+a.error?.code));};a.onended=()=>{clearTimeout(timer);resolve({duration:a.duration,currentTime:a.currentTime,ended:a.ended,playbackRate:a.playbackRate});};a.play().catch(e=>{clearTimeout(timer);reject(e);});});},'data:audio/wav;base64,'+bytes.toString('base64'));
  assert(played.ended&&Number.isFinite(played.duration)&&played.duration>0);assert(Math.abs(played.duration-clip.seconds)<.03);assert(Math.abs(played.currentTime-played.duration)<.05);clips.push({id,sha256:clip.sha256,...played});if(clips.length%10===0)console.log(JSON.stringify({privateEnded:clips.length,total:Object.keys(manifest.clips).length}));
 }
 assert.deepEqual(errors,[]);assert.equal(sha(fs.readFileSync(root+'/manifest.json')),sha(manifestBytes));for(const[p,h]of Object.entries(manifest.sourceHashes))assert.equal(sha(fs.readFileSync(p)),h,p);
 const result={browser:'disposable headless Firefox',manifestSha256:sha(manifestBytes),scriptSha256:sha(fs.readFileSync(process.argv[1])),clips,errors,privateMediaOnly:true,actualNormalBrowserJourneys:0,actualPublicBrowserJourneys:0,runtimeRegisteredClips:0,nativeHumanRecording:false,ownerReview:'pending',qualifiedNativeReview:'pending',releaseReady:false};fs.writeFileSync(root+'/firefox.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify({decodedAndEnded:clips.length,errors,gameJourneys:0}));
}finally{await browser.close();}
