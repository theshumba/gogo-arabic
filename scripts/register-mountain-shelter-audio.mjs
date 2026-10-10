// Register only isolated, inspected development clips, preserving every older clip and manifest.
import {readFileSync,writeFileSync,copyFileSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {MOUNTAIN_SHELTER_WORDS} from '../src/data/oasis/mountainShelterCurriculum.js';
import {MOUNTAIN_SHELTER_LINES} from '../src/data/oasis/mountainShelterLines.js';
const root='.local/complete-game-evidence/mountain-shelter-development-audio';
const manifest=JSON.parse(readFileSync(root+'/manifest.json')),lines={...MOUNTAIN_SHELTER_WORDS,...MOUNTAIN_SHELTER_LINES};
const sha=b=>createHash('sha256').update(b).digest('hex');
assert.equal(manifest.words,26);assert.equal(manifest.models,85);assert.deepEqual(manifest.protectedChanged,[]);
assert.deepEqual(Object.keys(manifest.clips).sort(),Object.keys(lines).sort());
const earlier=readFileSync('src/data/opening/audioModels.json');
const old={...JSON.parse(earlier),...JSON.parse(readFileSync('src/data/opening/mountainHealerAudioModels.json')),...JSON.parse(readFileSync('src/data/opening/mountainHearthAudioModels.json')),...JSON.parse(readFileSync('src/data/opening/mountainWeatherAudioModels.json'))},overlay={};
for(const[id,clip]of Object.entries(manifest.clips)){
 assert(!old[id]);assert.equal(clip.ar,lines[id].ar);assert.equal(clip.review,'pending-native-review');assert.equal(clip.nativeHumanRecording,false);
 assert.equal(clip.encoding,1);assert.equal(clip.bits,16);assert(clip.sampleBytes>0&&clip.peak>0);
 const source=root+'/'+id+'.wav',file='mountain-shelter-'+id+'.wav',target='public/assets/opening/audio/'+file;
 assert.equal(sha(readFileSync(source)),clip.sha256);
 if(existsSync(target))assert.equal(sha(readFileSync(target)),clip.sha256);else copyFileSync(source,target);
 overlay[id]={...clip,file};
}
writeFileSync('src/data/opening/mountainShelterAudioModels.json',JSON.stringify(overlay,null,2)+'\n');
assert.deepEqual(readFileSync('src/data/opening/audioModels.json'),earlier);
console.log(JSON.stringify({registered:Object.keys(overlay).length,olderManifestUnchanged:true,nativeReview:'pending',browserPlayback:'not established by registration'}));
