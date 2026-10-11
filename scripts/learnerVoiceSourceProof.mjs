// Actual source/file API checks, with explicit silent injected recording fixtures only.
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import { build } from 'esbuild';
const sha=b=>crypto.createHash('sha256').update(b).digest('hex'), dir='.local/learnerVoice';
const original=await fs.readFile('src/services/openingAudio.js','utf8');
const imports=[...original.matchAll(/import\s+(\w+)\s+from\s+'([^']+\.json)'/g)];
const bank={}, rows={};
for(const [,name,relative] of imports){ const file=path.resolve('src/services',relative); rows[name]={file,bank:JSON.parse(await fs.readFile(file,'utf8'))}; }
const order=original.match(/const manifest=\{([^}]+)\}/)?.[1].match(/\.\.\.(\w+)/g).map(s=>s.slice(3));assert(order?.length);
for(const name of order)Object.assign(bank,rows[name].bank);
const own=await import('../src/services/learnerVoiceModels.js');
const media={},sources={};
for(const [id,row] of Object.entries(bank)){
 const bound=own.learnerVoiceModel(id);assert.equal(bound.id,id);assert.equal(bound.file,row.file);assert.equal(bound.ar,row.ar);assert.equal(bound.source,row.source||'src/data/opening/audioModels.json:'+id);
 const file='public/assets/opening/audio/'+row.file,bytes=await fs.readFile(file);assert(bytes.length>44,file);
 const h=sha(bytes);if(row.sha256)assert.equal(h,row.sha256,file);
 // Existing WAV container inspection, never playback or a synthetic ended event.
 if(row.file.endsWith('.wav')){assert.equal(bytes.toString('ascii',0,4),'RIFF');assert.equal(bytes.toString('ascii',8,12),'WAVE');}
 else if(row.file.endsWith('.m4a'))assert.equal(bytes.toString('ascii',4,8),'ftyp');
 else throw Error('Uninspected registered container: '+file);
 media[file]={sha256:h,bytes:bytes.length,modelID:id,binding:bound.binding};
}
assert.deepEqual(own.learnerVoiceModel('caUnderstood'),own.learnerVoiceModel('mhUnderstood'));
const candidate=JSON.parse(await fs.readFile(dir+'/candidates.json'));
const graphs=[];
for(const entry of ['src/components/Opening/LearnerVoiceConnected.jsx',...candidate.replacements.map(r=>r.candidate)]){
 const result=await build({entryPoints:[entry],bundle:true,write:false,outdir:'.local/learnerVoice/virtual-compile',platform:'browser',format:'esm',metafile:true,loader:{'.png':'dataurl','.woff2':'dataurl'},logLevel:'silent'});
 graphs.push({entry,inputs:Object.keys(result.metafile.inputs).length,outputBytes:result.outputFiles.reduce((n,o)=>n+o.contents.length,0),sha256:result.outputFiles.map(o=>sha(o.contents)),executed:false,actualGameBuild:false});
}
for(const p of ['src/services/openingAudio.js','src/services/playMode.js','src/components/Opening/OpeningSpeech.jsx','src/services/applySave.js','src/store/slices/openingSlice.js','src/store/slices/oasisJourneySlice.js','src/store/loadSave.js',...Object.values(rows).map(r=>path.relative(process.cwd(),r.file))])sources[p]=sha(await fs.readFile(p));
const before=JSON.parse(await fs.readFile(dir+'/before-pins.json'));const deltas=[];
for(const [category,pins]of Object.entries(before))for(const [p,h]of Object.entries(pins)){
 const current=sha(await fs.readFile(p));if(current!==h)deltas.push({category,path:p,beforeSHA256:h,currentSHA256:current});
}
await fs.writeFile(dir+'/source-proof.json',JSON.stringify({sourceOnly:true,registeredModels:Object.keys(bank).length,registeredMediaFiles:Object.keys(media).length,canonicalAliasReuse:{caUnderstood:'mhUnderstood'},modelBindings:media,sources,graphs,deltas,
  actualMicrophone:false,actualMediaRecorder:false,actualPlayback:false,actualFirefox:false,actualHardware:false,learningEvidenceGranted:0},null,2)+'\n');
console.log(JSON.stringify({registeredModels:Object.keys(bank).length,registeredMediaFiles:Object.keys(media).length,graphs:graphs.map(g=>({entry:g.entry,inputs:g.inputs})),deltas,actualMicrophone:false,actualPlayback:false}));
