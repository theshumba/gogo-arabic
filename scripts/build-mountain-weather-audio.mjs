// Isolated development clips. Registration and native review are separate steps.
import {mkdirSync,readFileSync,writeFileSync,existsSync,readdirSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {resolve,join} from 'node:path';
import {MOUNTAIN_WEATHER_WORDS} from '../src/data/oasis/mountainWeatherCurriculum.js';
import {MOUNTAIN_WEATHER_LINES} from '../src/data/oasis/mountainWeatherLines.js';
const root=resolve(process.argv[2]||'.local/complete-game-evidence/mountain-weather-development-audio');
const sha=b=>createHash('sha256').update(b).digest('hex');
const files=dir=>readdirSync(dir,{withFileTypes:true}).flatMap(d=>d.isDirectory()?files(join(dir,d.name)):[join(dir,d.name)]);
const baseline=Object.fromEntries(files('public/assets/opening').map(p=>[p,sha(readFileSync(p))]));
baseline['src/data/opening/audioModels.json']=sha(readFileSync('src/data/opening/audioModels.json'));
mkdirSync(root,{recursive:true});mkdirSync(join(root,'aiff'),{recursive:true});
const previous=existsSync(join(root,'manifest.json'))?JSON.parse(readFileSync(join(root,'manifest.json'),'utf8')).clips:{};
const lines={...MOUNTAIN_WEATHER_WORDS,...MOUNTAIN_WEATHER_LINES},clips={};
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
 if(!existsSync(file)||previous[id]?.ar!==line.ar||previous[id]?.sha256!==sha(readFileSync(file))){
  const spoken=join(root,'aiff',id+'.aiff');execFileSync('/usr/bin/say',['-v','Majed','-r','150','-o',spoken,line.ar]);execFileSync('/usr/bin/afconvert',['-f','WAVE','-d','LEI16',spoken,file]);
 }
 const bytes=readFileSync(file);clips[id]={file:id+'.wav',ar:line.ar,en:line.en,source:line.source,voice:'macOS Majed, generated development placeholder',nativeHumanRecording:false,review:'pending-native-review',contentReview:line.review,sha256:sha(bytes),...inspect(bytes)};
 writeFileSync(join(root,'manifest.json'),JSON.stringify({clips},null,2)+'\n');
 if(Object.keys(clips).length%10===0)console.log(JSON.stringify({generatedOrRetained:Object.keys(clips).length,total:Object.keys(lines).length}));
}
const changed=Object.keys(baseline).filter(p=>!existsSync(p)||sha(readFileSync(p))!==baseline[p]);if(changed.length)throw new Error('Protected production files changed: '+changed.join(','));
const result={clips,words:Object.keys(MOUNTAIN_WEATHER_WORDS).length,models:Object.keys(MOUNTAIN_WEATHER_LINES).length,protectedFiles:Object.keys(baseline).length,protectedChanged:changed,sourceHashes:Object.fromEntries(['scripts/build-mountain-weather-audio.mjs','src/data/oasis/mountainWeatherCurriculum.js','src/data/oasis/mountainWeatherLines.js'].map(p=>[p,sha(readFileSync(p))])),runtimeClipsRegistered:0,browserClipsPlayed:0,releaseReady:false};
writeFileSync(join(root,'manifest.json'),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify({words:result.words,models:result.models,clips:Object.keys(clips).length,protectedFiles:result.protectedFiles,protectedChanged:changed,runtimeClipsRegistered:0,browserClipsPlayed:0}));
