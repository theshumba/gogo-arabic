// Prepare byte-guarded copies and a manifest privately. Never writes production assets.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {transform} from 'esbuild';
import {coastalArrivalAudioOverlay,coastalArrivalAudioSources} from '../src/data/oasis/coastalArrivalAudio.js';
import {COASTAL_ARRIVAL_WORDS} from '../src/data/oasis/coastalArrivalWords.js';
import {coastalArrivalTeachingDefinition,COASTAL_ARRIVAL_WORD_ART} from '../src/data/oasis/coastalArrivalTeaching.js';
import {WORDS} from '../src/data/opening/learning.js';

const sha=b=>createHash('sha256').update(b).digest('hex'),hash=async p=>sha(await fs.readFile(p));
const out='.local/complete-game-evidence/coastalArrival-media-registration';
const media=JSON.parse(await fs.readFile('docs/complete-game/coastalArrivalMediaEvidence.json','utf8'));
for(const [p,h]of Object.entries(media.sourceHashes))assert.equal(await hash(p),h,p);
for(const [p,h]of Object.entries(media.retainedProofHashes))assert.equal(await hash(p),h,p);
assert.deepEqual(media.protectedChanged,[]);assert.equal(media.firefoxDecodedAndEnded,77);
const manifest=JSON.parse(await fs.readFile('.local/coastalArrival/audio/manifest.json','utf8'));
const browser=JSON.parse(await fs.readFile('.local/coastalArrival/audio/firefox.json','utf8'));
assert.equal(browser.manifestSha256,await hash('.local/coastalArrival/audio/manifest.json'));
assert.equal(browser.browser,'disposable headless Firefox');assert.deepEqual(browser.errors,[]);assert.equal(browser.clips.length,77);
const earlier={},earlierFiles=['audioModels','mountainHealerAudioModels','mountainHearthAudioModels','mountainWeatherAudioModels','mountainShelterAudioModels','mountainPassAudioModels'];
for(const name of earlierFiles){const part=JSON.parse(await fs.readFile('src/data/opening/'+name+'.json','utf8'));for(const[id,clip]of Object.entries(part)){assert(!Object.hasOwn(earlier,id),'Prior audio overlay collision '+id);earlier[id]=clip;}}
assert.equal(Object.keys(earlier).length,1740);
const {overlay,bindings}=coastalArrivalAudioOverlay(earlier,manifest),audio={},copies=[],reuses=[];
for(const [id,line]of Object.entries(coastalArrivalAudioSources())){
 const clip=manifest.clips[id],played=browser.clips.find(c=>c.id===id);
 assert(played?.ended&&played.duration>0,id);assert.equal(played.sha256,clip.sha256);assert.equal(played.canonicalAudioId,bindings[id].audioId);
 assert.equal(clip.ar,line.ar);assert.equal(clip.en,line.en);assert.equal(clip.source,line.source);
 if(clip.reusedFrom){
  assert.equal(id,'caUnderstood');assert.equal(bindings[id].audioId,'mhUnderstood');assert(!Object.hasOwn(overlay,id));
  assert.equal(await hash(clip.reusedFrom),clip.sha256);assert.equal(overlay.mhUnderstood,earlier.mhUnderstood);
  reuses.push({id,canonicalAudioId:'mhUnderstood',source:clip.reusedFrom,sha256:clip.sha256});continue;
 }
 assert.equal(path.basename(clip.file),clip.file);assert.match(clip.file,/^[A-Za-z][A-Za-z0-9-]*\.wav$/);
 const from='.local/coastalArrival/audio/'+clip.file,to='public/assets/opening/audio/coastalArrival-'+id+'.wav';
 assert.equal(await hash(from),clip.sha256);
 let existing=null;try{existing=await hash(to);}catch(e){if(e.code!=='ENOENT')throw e;}
 assert(existing===null||existing===clip.sha256,'Refuse production audio collision '+to);
 copies.push({from,to,sha256:clip.sha256,existingDestinationSha256:existing});
 audio[id]={file:path.basename(to),ar:line.ar,en:line.en,source:line.source,sha256:clip.sha256,seconds:clip.seconds,voice:clip.voice,nativeHumanRecording:false,review:'pending-native-review',generatedForArrival:true};
}
assert.equal(copies.length,76);assert.equal(reuses.length,1);
const diagrams=JSON.parse(await fs.readFile('.local/coastalArrival/word-art/result.json','utf8')),definitions={};
assert.equal(diagrams.uniqueImages,24);assert.deepEqual(diagrams.protectedChanged,[]);
for(const [id,word]of Object.entries(COASTAL_ARRIVAL_WORDS)){
 assert(!Object.hasOwn(WORDS,id),'Prior definition collision '+id);
 const definition=coastalArrivalTeachingDefinition(id,word);assert(definition,id);
 for(const[k,v]of Object.entries(word))assert.equal(definition[k],v,id+':'+k);
 assert.deepEqual(COASTAL_ARRIVAL_WORD_ART[definition.icon],{w:32,h:24,original:'scripts/coastalArrivalWordArt.py'});
 const row=diagrams.diagrams[id],from='.local/coastalArrival/word-art/'+row.file,to='public/assets/opening/'+definition.icon+'.png';
 assert.equal(row.file,'assets/'+definition.icon+'.png');assert.deepEqual(row.size,[32,24]);assert.equal(await hash(from),row.sha256);
 let existing=null;try{existing=await hash(to);}catch(e){if(e.code!=='ENOENT')throw e;}
 assert(existing===null||existing===row.sha256,'Refuse production word-image collision '+to);
 definitions[id]=definition;copies.push({from,to,sha256:row.sha256,existingDestinationSha256:existing});
}
const sourcePaths=['scripts/prepare-coastal-arrival-media-registration.mjs','src/data/oasis/coastalArrivalConnection.js',...Object.keys(media.sourceHashes)],sourceHashes={};
for(const p of sourcePaths)sourceHashes[p]=await hash(p);
await fs.mkdir(out,{recursive:true});
await fs.writeFile(out+'/coastalArrivalAudioModels.json',JSON.stringify(audio,null,2)+'\n');
await fs.writeFile(out+'/teaching-definitions.json',JSON.stringify(definitions,null,2)+'\n');
const candidates=new Map();
async function edit(file,before,after){
 if(!candidates.has(file)){const text=await fs.readFile(file,'utf8');candidates.set(file,{file,beforeSHA256:sha(text),text,edits:[]});}
 const p=candidates.get(file);assert.equal(p.text.split(before).length-1,1,'One exact future anchor: '+file);
 p.text=p.text.replace(before,after);p.edits.push({before,after});
}
await edit('src/data/oasis/roadCurriculum.js',"import {MOUNTAIN_PASS_WORDS}","import {COASTAL_ARRIVAL_WORDS} from './coastalArrivalWords.js';\nimport {coastalArrivalTeachingDefinition} from './coastalArrivalTeaching.js';\nimport {MOUNTAIN_PASS_WORDS}");
await edit('src/data/oasis/roadCurriculum.js','export const NATIVE_WORDS = {','export const NATIVE_WORDS = { ...Object.fromEntries(Object.entries(COASTAL_ARRIVAL_WORDS).map(([id,word])=>[id,coastalArrivalTeachingDefinition(id,word)])),');
await edit('src/services/openingAudio.js',"import passManifest","import coastalArrivalManifest from '../data/opening/coastalArrivalAudioModels.json' with { type: 'json' };\nimport passManifest");
await edit('src/services/openingAudio.js','...shelterManifest,...passManifest};','...shelterManifest,...passManifest,...coastalArrivalManifest};');
await edit('src/services/openingAudio.js','    play(id) {',"    play(id) {\n      // The exact familiar model retains its earlier audio ID and clip bytes.\n      if(id==='caUnderstood')id='mhUnderstood';");
await edit('src/components/Opening/NativeWord.jsx',"'mountainPass', 'campaign'","'mountainPass', 'coastalArrival', 'campaign'");
const proposals=[];
for(const p of candidates.values()){
 assert.equal(await hash(p.file),p.beforeSHA256,'Shared source changed while preparing '+p.file);
 await transform(p.text,{loader:p.file.endsWith('.jsx')?'jsx':'js',sourcefile:p.file});
 proposals.push({file:p.file,beforeSHA256:p.beforeSHA256,afterSHA256:sha(p.text),edits:p.edits});
}
await fs.writeFile(out+'/shared-proposals.json',JSON.stringify({unapplied:true,productionWrites:0,guard:'Check every whole-file before hash and each unique anchor before editing. Reconcile against other proposals and do not apply during affected browser journeys.',files:proposals},null,2)+'\n');
const receipt={unapplied:true,productionWrites:0,normalPlayerJourneys:0,wordDefinitions:24,newAudioRows:76,earlierAudioRowsPreserved:1740,canonicalExactReuses:reuses,previousActualFirefoxDecodesAndEnds:77,contextualWordImages:24,guardedSharedSourceFiles:proposals.length,guardedSharedSourceEdits:proposals.reduce((n,p)=>n+p.edits.length,0),sharedProposalsSha256:await hash(out+'/shared-proposals.json'),copies,sourceHashes,sourceMediaReceiptSha256:await hash('docs/complete-game/coastalArrivalMediaEvidence.json'),qualifiedNativeOwnerLearnerReview:'pending',releaseReady:false,limits:'A private production-registration plan with exact earlier audio/word guards. Copying, shared imports, current world/cast registration, NativeWord/trial/player integration, actual earned six-page routes and human review remain pending. Generated installed-voice clips are development placeholders.'};
await fs.writeFile(out+'/result.json',JSON.stringify(receipt,null,2)+'\n');
console.log(JSON.stringify({unapplied:true,newAudioRows:76,wordImages:24,earlierAudioRowsPreserved:1740,reuses:1,productionWrites:0,output:out+'/result.json'}));
