// Installed local voice only, private PCM and overlay. Existing media remains readonly.
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {coastalArrivalAudioSources,coastalArrivalAudioOverlay} from '../src/data/oasis/coastalArrivalAudio.js';
const out='.local/coastalArrival/audio',sha=b=>createHash('sha256').update(b).digest('hex');
const manifests=fs.readdirSync('src/data/opening').filter(f=>f==='audioModels.json'||f.endsWith('AudioModels.json')).sort().map(f=>'src/data/opening/'+f);
const earlier={};for(const path of manifests)for(const[id,row]of Object.entries(JSON.parse(fs.readFileSync(path)))){if(earlier[id])assert.deepEqual(row,earlier[id],'Earlier audio ID differs: '+id);earlier[id]=row;}
const source=coastalArrivalAudioSources();assert.equal(Object.keys(source).length,77);
const paths=['src/data/oasis/coastalArrivalAudio.js','src/data/oasis/coastalArrivalWords.js','src/data/oasis/coastalArrivalLines.js','scripts/coastalArrivalAudio.mjs',...manifests];
const sourceHashes=Object.fromEntries(paths.map(p=>[p,sha(fs.readFileSync(p))]));
const protectedBefore=Object.fromEntries(['src/data/oasis/roadCurriculum.js','public/assets/opening/people.png',...manifests].map(p=>[p,sha(fs.readFileSync(p))]));
assert(/^Majed\s+ar_001\s/m.test(execFileSync('/usr/bin/say',['-v','?'],{encoding:'utf8'})),'Installed Majed required; no download or network fallback');
fs.mkdirSync(out+'/aiff',{recursive:true});
const previous=fs.existsSync(out+'/manifest.json')?JSON.parse(fs.readFileSync(out+'/manifest.json')).clips||{}:{};
const clips={},reused=[];
function pcm(bytes){
 assert.equal(bytes.toString('ascii',0,4),'RIFF');assert.equal(bytes.toString('ascii',8,12),'WAVE');let fmt,data;
 for(let at=12;at+8<=bytes.length;){const tag=bytes.toString('ascii',at,at+4),size=bytes.readUInt32LE(at+4);assert(at+8+size<=bytes.length);if(tag==='fmt ')fmt={encoding:bytes.readUInt16LE(at+8),channels:bytes.readUInt16LE(at+10),sampleRate:bytes.readUInt32LE(at+12),bits:bytes.readUInt16LE(at+22)};if(tag==='data')data=bytes.subarray(at+8,at+8+size);at+=8+size+size%2;}
 assert(fmt?.encoding===1&&fmt.bits===16&&data?.length>0&&data.length%2===0);let peak=0;for(let at=0;at<data.length;at+=2)peak=Math.max(peak,Math.abs(data.readInt16LE(at)));assert(peak>0,'Empty or silent PCM');return {...fmt,sampleBytes:data.length,seconds:data.length/(fmt.channels*fmt.sampleRate*2),peak};
}
const snapshot=()=>fs.writeFileSync(out+'/manifest.json',JSON.stringify({sourceOnly:true,review:'pending-native-review',releaseReady:false,clips},null,2)+'\n');
for(const[id,line]of Object.entries(source)){
 assert(/^[A-Za-z][A-Za-z0-9]*$/.test(id));
 const match=Object.entries(earlier).find(([,v])=>v.ar===line.ar&&v.en===line.en);let file,bytes,reuse={};
 if(match){
  const[canonicalAudioId,prior]=match;const path='public/assets/opening/audio/'+prior.file;bytes=fs.readFileSync(path);assert.equal(sha(bytes),prior.sha256);assert(prior.nativeHumanRecording===false&&prior.review==='pending-native-review');
  protectedBefore[path]=sha(bytes);file='../../../'+path;reuse={canonicalAudioId,reusedFrom:path,reusedSource:prior.source,generatedForArrival:false};reused.push(id);
 }else{
  file=id+'.wav';const path=out+'/'+file,aiff=out+'/aiff/'+id+'.aiff';
  if(!fs.existsSync(path)||previous[id]?.ar!==line.ar||previous[id]?.sha256!==sha(fs.readFileSync(path))){execFileSync('/usr/bin/say',['-v','Majed','-r','150','-o',aiff,line.ar]);execFileSync('/usr/bin/afconvert',['-f','WAVE','-d','LEI16',aiff,path]);}
  bytes=fs.readFileSync(path);reuse={generatedForArrival:true};
 }
 const input=out+'/'+file,decoded=out+'/'+id+'.decoded.wav';execFileSync('/usr/bin/afconvert',['-f','WAVE','-d','LEI16',input,decoded]);
 const decodedBytes=fs.readFileSync(decoded),decodedPCM=pcm(decodedBytes),originalPCM=pcm(bytes);assert.deepEqual(decodedPCM,originalPCM);
 clips[id]={file,ar:line.ar,en:line.en,source:line.source,sha256:sha(bytes),decodedFile:id+'.decoded.wav',decodedSha256:sha(decodedBytes),decodedWith:'/usr/bin/afconvert and independent RIFF/sample inspection',...originalPCM,...reuse,voice:'installed macOS Majed, generated development placeholder',nativeHumanRecording:false,review:'pending-native-review'};
 snapshot();if(Object.keys(clips).length%10===0)console.log(JSON.stringify({privateBindings:Object.keys(clips).length,total:77}));
}
assert.equal(reused.length,1);assert.equal(reused[0],'caUnderstood');
const protectedAfter=Object.fromEntries(Object.keys(protectedBefore).map(p=>[p,sha(fs.readFileSync(p))])),protectedChanged=Object.keys(protectedBefore).filter(p=>protectedBefore[p]!==protectedAfter[p]);assert.deepEqual(protectedChanged,[]);
for(const[p,h]of Object.entries(sourceHashes))assert.equal(sha(fs.readFileSync(p)),h,p);
const manifest={sourceOnly:true,words:24,models:53,newModelClips:52,newWordClips:24,newDevelopmentClips:76,exactEarlierClipBindings:1,canonicalReuses:reused,independentlyDecoded:77,actualBrowserPlayback:0,productionAudioImports:0,voice:'installed macOS Majed, generated development placeholder',nativeHumanRecording:false,review:'pending-native-review',releaseReady:false,clips,sourceHashes,protectedBefore,protectedAfter,protectedChanged};
fs.writeFileSync(out+'/manifest.json',JSON.stringify(manifest,null,2)+'\n');
const {overlay,bindings}=coastalArrivalAudioOverlay(earlier,manifest);for(const[id,row]of Object.entries(earlier))assert.deepEqual(overlay[id],row,id);
fs.writeFileSync(out+'/overlay.json',JSON.stringify({sourceOnly:true,sourceHashes,protectedChanged,earlierRowsPreserved:Object.keys(earlier).length,productionImports:0,overlay,bindings},null,2)+'\n');
console.log(JSON.stringify({newWords:24,newModels:52,exactEarlierReuses:1,decoded:77,earlierRowsPreserved:Object.keys(earlier).length,protectedChanged}));
