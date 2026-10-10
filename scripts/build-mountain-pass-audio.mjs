// Isolated development clips. Registration and native review are separate steps.
import {mkdirSync,readFileSync,writeFileSync,existsSync,readdirSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {resolve,join,relative} from 'node:path';
import assert from 'node:assert/strict';
import {MOUNTAIN_PASS_WORDS} from '../src/data/oasis/mountainPassCurriculum.js';
import {MOUNTAIN_PASS_LINES} from '../src/data/oasis/mountainPassLines.js';
const root=resolve(process.argv[2]||'.local/complete-game-evidence/mountain-pass-development-audio');
assert(!relative(resolve('.local'),root).startsWith('..'),'Development clips stay in ignored local storage');
const sha=b=>createHash('sha256').update(b).digest('hex');
const files=dir=>readdirSync(dir,{withFileTypes:true}).flatMap(d=>d.isDirectory()?files(join(dir,d.name)):[join(dir,d.name)]);
const baseline=Object.fromEntries(files('public/assets/opening').map(p=>[p,sha(readFileSync(p))]));
baseline['src/data/opening/audioModels.json']=sha(readFileSync('src/data/opening/audioModels.json'));
mkdirSync(root,{recursive:true});mkdirSync(join(root,'aiff'),{recursive:true});
const previous=existsSync(join(root,'manifest.json'))?JSON.parse(readFileSync(join(root,'manifest.json'),'utf8')).clips:{};
const lines={...MOUNTAIN_PASS_WORDS,...MOUNTAIN_PASS_LINES},clips={};
const familiarPaths=['src/data/opening/mountainWeatherAudioModels.json','src/data/opening/mountainShelterAudioModels.json'];
const familiarManifests=familiarPaths.map(p=>[p,JSON.parse(readFileSync(p,'utf8'))]);
const familiar=Object.assign({},...familiarManifests.map(([,v])=>v));
const sourcePaths=['scripts/build-mountain-pass-audio.mjs','src/data/oasis/mountainPassCurriculum.js','src/data/oasis/mountainPassLines.js',...familiarPaths];
const sourceHashes=Object.fromEntries(sourcePaths.map(p=>[p,sha(readFileSync(p))]));
assert.equal(Object.keys(MOUNTAIN_PASS_WORDS).length,39);
assert.equal(Object.keys(MOUNTAIN_PASS_LINES).length,106);
let generated=0,reused=0;
function inspect(bytes){
 if(bytes.toString('ascii',0,4)!=='RIFF'||bytes.toString('ascii',8,12)!=='WAVE')throw new Error('Generated voice is not WAV');
 let format,data;for(let offset=12;offset+8<=bytes.length;){const id=bytes.toString('ascii',offset,offset+4),size=bytes.readUInt32LE(offset+4);if(offset+8+size>bytes.length)throw new Error('Truncated WAV chunk');if(id==='fmt ')format={encoding:bytes.readUInt16LE(offset+8),channels:bytes.readUInt16LE(offset+10),sampleRate:bytes.readUInt32LE(offset+12),bits:bytes.readUInt16LE(offset+22)};if(id==='data')data=bytes.subarray(offset+8,offset+8+size);offset+=8+size+(size%2);}
 if(!format||format.encoding!==1||format.bits!==16||!data?.length||data.length%2)throw new Error('Generated voice needs nonempty 16-bit PCM samples');
 let peak=0;for(let i=0;i<data.length;i+=2)peak=Math.max(peak,Math.abs(data.readInt16LE(i)));if(!peak)throw new Error('Generated voice is silent');
 return {...format,sampleBytes:data.length,seconds:data.length/(format.channels*format.sampleRate*2),peak};
}
for(const[id,line]of Object.entries(lines)){
 if(!/^[a-zA-Z][a-zA-Z0-9]*$/.test(id)||!['pending-native-review','pending-qualified-review'].includes(line.review))throw new Error('Unexpected source clip');
 const file=join(root,id+'.wav');
 if(familiar[id]){
  const prior=familiar[id];assert.equal(prior.ar,line.ar);assert.equal(prior.en,line.en);assert.equal(prior.source,line.source);
  const source='public/assets/opening/audio/'+prior.file,bytes=readFileSync(source);assert.equal(sha(bytes),prior.sha256);
  if(!existsSync(file)||sha(readFileSync(file))!==prior.sha256)writeFileSync(file,bytes);clips[id]={...prior,file:id+'.wav',reusedFrom:source,reusedSourceManifest:familiarManifests.find(([,v])=>v[id])[0],generatedForPass:false,...inspect(bytes)};reused++;
  writeFileSync(join(root,'manifest.json'),JSON.stringify({clips},null,2)+'\n');continue;
 }
 if(!existsSync(file)||previous[id]?.ar!==line.ar||previous[id]?.sha256!==sha(readFileSync(file))){
  const spoken=join(root,'aiff',id+'.aiff');execFileSync('/usr/bin/say',['-v','Majed','-r','150','-o',spoken,line.ar]);execFileSync('/usr/bin/afconvert',['-f','WAVE','-d','LEI16',spoken,file]);
 }
 generated++;const bytes=readFileSync(file);clips[id]={generatedForPass:true,file:id+'.wav',ar:line.ar,en:line.en,source:line.source,voice:'macOS Majed, generated development placeholder',nativeHumanRecording:false,review:'pending-native-review',contentReview:line.review,sha256:sha(bytes),...inspect(bytes)};
 writeFileSync(join(root,'manifest.json'),JSON.stringify({clips},null,2)+'\n');
 if(Object.keys(clips).length%10===0)console.log(JSON.stringify({generatedOrRetained:Object.keys(clips).length,total:Object.keys(lines).length}));
}
assert.equal(generated,114);assert.equal(reused,31);
for(const[p,h]of Object.entries(sourceHashes))assert.equal(sha(readFileSync(p)),h,'Source changed during generation: '+p);
const changed=Object.keys(baseline).filter(p=>!existsSync(p)||sha(readFileSync(p))!==baseline[p]);if(changed.length)throw new Error('Protected production files changed: '+changed.join(','));
const result={clips,newDevelopmentClips:generated,familiarReusedClips:reused,words:Object.keys(MOUNTAIN_PASS_WORDS).length,models:Object.keys(MOUNTAIN_PASS_LINES).length,protectedFiles:Object.keys(baseline).length,protectedChanged:changed,sourceHashes,runtimeClipsRegistered:0,browserClipsPlayed:0,releaseReady:false};
writeFileSync(join(root,'manifest.json'),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify({words:result.words,models:result.models,clips:Object.keys(clips).length,newDevelopmentClips:generated,familiarReusedClips:reused,protectedFiles:result.protectedFiles,protectedChanged:changed,runtimeClipsRegistered:0,browserClipsPlayed:0}));
