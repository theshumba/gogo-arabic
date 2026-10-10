// Add only inspected development clips, preserving every older clip and familiar model.
import {readFileSync,writeFileSync,copyFileSync,existsSync,readdirSync} from 'node:fs';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {MOUNTAIN_PASS_WORDS} from '../src/data/oasis/mountainPassCurriculum.js';
import {MOUNTAIN_PASS_LINES} from '../src/data/oasis/mountainPassLines.js';
const root='.local/complete-game-evidence/mountain-pass-development-audio';
const manifestBytes=readFileSync(root+'/manifest.json'),manifest=JSON.parse(manifestBytes),browser=JSON.parse(readFileSync('.local/complete-game-evidence/mountain-pass-development-audio-firefox.json'));
const sha=b=>createHash('sha256').update(b).digest('hex');
const files=dir=>readdirSync(dir,{withFileTypes:true}).flatMap(d=>d.isDirectory()?files(join(dir,d.name)):[join(dir,d.name)]);
const baseline=Object.fromEntries([...files('public/assets/opening'),'src/data/opening/audioModels.json'].map(p=>[p,sha(readFileSync(p))]));
assert.equal(manifest.words,39);assert.equal(manifest.models,106);assert.equal(manifest.newDevelopmentClips,114);assert.equal(manifest.familiarReusedClips,31);assert.deepEqual(manifest.protectedChanged,[]);
assert.equal(browser.manifestSha256,sha(manifestBytes));assert.equal(browser.scriptSha256,sha(readFileSync('scripts/verify-mountain-pass-audio.mjs')));assert.deepEqual(browser.errors,[]);assert.equal(browser.clips.length,145);
for(const[p,digest]of Object.entries(manifest.sourceHashes))assert.equal(sha(readFileSync(p)),digest,p);
const earlierPaths=['audioModels','mountainHealerAudioModels','mountainHearthAudioModels','mountainWeatherAudioModels','mountainShelterAudioModels'].map(p=>'src/data/opening/'+p+'.json');
const prior=Object.assign({},...earlierPaths.map(p=>JSON.parse(readFileSync(p)))),lines={...MOUNTAIN_PASS_WORDS,...MOUNTAIN_PASS_LINES},overlay={};let reused=0;
assert.deepEqual(Object.keys(manifest.clips).sort(),Object.keys(lines).sort());
for(const[id,clip]of Object.entries(manifest.clips)){
 assert.equal(clip.ar,lines[id].ar);assert.equal(clip.en,lines[id].en);assert.equal(clip.source,lines[id].source);assert.equal(clip.review,'pending-native-review');assert.equal(clip.nativeHumanRecording,false);
 const decoded=browser.clips.find(c=>c.id===id);assert(decoded?.ended);assert.equal(decoded.sha256,clip.sha256);
 const source=root+'/'+id+'.wav';assert.equal(sha(readFileSync(source)),clip.sha256);assert.equal(clip.encoding,1);assert.equal(clip.bits,16);assert(clip.sampleBytes>0&&clip.peak>0);
 if(clip.reusedFrom){assert.equal(clip.generatedForPass,false);assert(prior[id]);assert.equal(prior[id].ar,clip.ar);assert.equal(prior[id].en,clip.en);assert.equal(prior[id].source,clip.source);assert.equal(prior[id].sha256,clip.sha256);assert.equal(sha(readFileSync(clip.reusedFrom)),clip.sha256);reused++;continue;}
 assert.equal(clip.generatedForPass,true);assert(!prior[id]);
 const file='mountain-pass-'+id+'.wav',target='public/assets/opening/audio/'+file;
 if(existsSync(target))assert.equal(sha(readFileSync(target)),clip.sha256);else copyFileSync(source,target);
 overlay[id]={...clip,file};
}
assert.equal(Object.keys(overlay).length,114);assert.equal(reused,31);
for(const[p,digest]of Object.entries(baseline))assert.equal(sha(readFileSync(p)),digest,p);
writeFileSync('src/data/opening/mountainPassAudioModels.json',JSON.stringify(overlay,null,2)+'\n');
console.log(JSON.stringify({newDevelopmentClipsRegistered:114,familiarModelsReusedWithoutDuplicate:31,olderFilesUnchanged:Object.keys(baseline).length,nativeReview:'pending',registeredGamePlayback:'not established by registration'}));
