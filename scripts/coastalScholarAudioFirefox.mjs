// Disposable Firefox media proof. No player, persistence, fake ended event or network voice.
import fs from 'node:fs';import path from 'node:path';import assert from 'node:assert/strict';import {createHash} from 'node:crypto';import {firefox} from 'playwright';
import {silentFirefoxPrefs,silenceFirefoxPage} from './silent-firefox.mjs';
import {coastalScholarAudioBinding} from '../src/data/oasis/coastalScholarMedia.js';
assert.equal(process.env.GOGO_SCHOLAR_MEDIA_SLOT,'authorized-by-root','No private Firefox launch until root authorizes a slot.');
const root=path.resolve('.local/coastalScholar/audio'),sha=b=>createHash('sha256').update(b).digest('hex'),manifestBytes=fs.readFileSync(path.join(root,'manifest.json')),manifest=JSON.parse(manifestBytes);
assert.equal(Object.keys(manifest.bindings).length,6);assert.equal(manifest.newClips,0);assert.equal(manifest.exactEarlierReuses,6);assert.deepEqual(manifest.protectedChanged,[]);
for(const[p,h]of Object.entries(manifest.protectedBefore))assert.equal(sha(fs.readFileSync(p)),h,p);
const protectedBefore=Object.fromEntries(Object.keys(manifest.protectedBefore).map(p=>[p,sha(fs.readFileSync(p))]));
const browser=await firefox.launch({headless:true,firefoxUserPrefs:silentFirefoxPrefs({'dom.serviceWorkers.enabled':false})}),page=await browser.newPage(),errors=[],requests=[],clips=[];
page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(/^https?:/.test(r.url()))requests.push(r.url());});
try{
 await silenceFirefoxPage(page);
 await page.setContent('<!doctype html><title>Private Scholar media decode study</title>');
 for(const[id,clip]of Object.entries(manifest.bindings)){
  const binding=coastalScholarAudioBinding(id,manifest);assert(binding,id);const bytes=fs.readFileSync(clip.originalPath);assert.equal(sha(bytes),clip.sha256);if(clip.reusedFrom)assert.equal(sha(fs.readFileSync(clip.reusedFrom)),clip.sha256);
  const decoded=await page.evaluate(async url=>{const audio=new Audio(url);audio.muted=true;audio.volume=0;audio.playbackRate=4;return new Promise((resolve,reject)=>{const timer=setTimeout(()=>{audio.pause();reject(Error('Private decode timeout'));},15000);audio.onerror=()=>{clearTimeout(timer);reject(Error('Private decode error '+audio.error?.code));};audio.onended=()=>{clearTimeout(timer);resolve({duration:audio.duration,currentTime:audio.currentTime,ended:audio.ended,playbackRate:audio.playbackRate,muted:audio.muted,volume:audio.volume});};audio.play().catch(e=>{clearTimeout(timer);reject(e);});});},'data:audio/wav;base64,'+bytes.toString('base64'));
  assert(decoded.ended&&decoded.muted&&decoded.volume===0&&Number.isFinite(decoded.duration)&&decoded.duration>0);assert(Math.abs(decoded.duration-clip.seconds)<.03);assert(Math.abs(decoded.currentTime-decoded.duration)<.05);clips.push({id,canonicalAudioId:binding.canonicalAudioId,sha256:clip.sha256,...decoded});if(clips.length%10===0)console.log(JSON.stringify({decodedAndEnded:clips.length,total:6}));
 }
 assert.deepEqual(errors,[]);assert.deepEqual(requests,[]);assert.equal(sha(fs.readFileSync(path.join(root,'manifest.json'))),sha(manifestBytes));for(const[p,h]of Object.entries(manifest.protectedBefore))assert.equal(sha(fs.readFileSync(p)),h,p);
 const changed=Object.keys(protectedBefore).filter(p=>sha(fs.readFileSync(p))!==protectedBefore[p]);assert.deepEqual(changed,[]);
 const result={browser:'disposable headless Firefox',manifestSha256:sha(manifestBytes),scriptSha256:sha(fs.readFileSync(process.argv[1])),clips,errors,requests,isolatedMediaOnly:true,newDevelopmentClips:0,exactEarlierClipBindings:6,canonicalReuses:Object.keys(manifest.bindings),protectedFiles:Object.keys(protectedBefore).length,protectedChanged:changed,registeredPlayerJourneys:0,productionImports:0,silent:{processVolumeScale:'0.0',pageGuard:true,webAudioZeroGain:true,allElementsMuted:true,allElementVolumes:0},nativeHumanRecording:false,nativeReview:'pending',qualifiedReview:'pending',ownerReview:'pending',releaseReady:false,limits:'Silent four-times-speed local decoding/end proof only. No human listening, pronunciation, learner recognition or game acceptance.'};
 fs.writeFileSync(path.join(root,'firefox.json'),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify({decodedAndEnded:clips.length,errors,requests,protectedChanged:changed,registeredPlayerJourneys:0}));
}finally{await browser.close();}
