import fs from'node:fs/promises';import crypto from'node:crypto';import assert from'node:assert/strict';import{build}from'esbuild';
import{learnerStudyJourneys}from'../src/services/learnerStudyRegistry.js';import{NATIVE_TRIALS}from'../src/data/oasis/districtTrials.js';import{OPENING_PLACEMENTS}from'../src/data/opening/placements.js';
const sha=b=>crypto.createHash('sha256').update(b).digest('hex'),p='.local/learnerStudy';
assert.deepEqual(Object.keys(learnerStudyJourneys).sort(),Object.keys(NATIVE_TRIALS).sort());
for(const [id,d]of Object.entries(learnerStudyJourneys)){assert.deepEqual(d.words,NATIVE_TRIALS[id].words);assert.equal(d.passFact,NATIVE_TRIALS[id].fact);assert(OPENING_PLACEMENTS.maps[d.teacherMap],id);}
const cohort=JSON.parse(await fs.readFile('src/services/learnerStudyCohort.json'));for(const[f,h]of Object.entries({...cohort.sourcePins,...cohort.instrumentationPins}))assert.equal(sha(await fs.readFile(f)),h,f);
const publicReferences={};
const publicPlugin={name:'learnerStudy-existing-public-paths',setup(b){b.onResolve({filter:/^\/assets\//},async a=>{const file='public'+a.path;const bytes=await fs.readFile(file);publicReferences[file]={sha256:sha(bytes),bytes:bytes.length};return{path:a.path,external:true};});}};
const candidates=JSON.parse(await fs.readFile(p+'/candidates.json')),graphs=[];
for(const entry of ['src/components/Opening/LearnerStudyConnected.jsx',...candidates.replacements.map(r=>r.candidate)]){
 const r=await build({entryPoints:[entry],bundle:true,write:false,outdir:p+'/virtual',platform:'browser',format:'esm',metafile:true,plugins:[publicPlugin],logLevel:'silent',loader:{'.png':'dataurl','.woff2':'dataurl','.ttf':'dataurl','.mp3':'dataurl'},define:{'import.meta.env.DEV':'false'}});
 graphs.push({entry,inputs:Object.keys(r.metafile.inputs).length,sha256:r.outputFiles.map(f=>sha(f.contents)),executed:false,gameBuild:false});
}
const before=JSON.parse(await fs.readFile(p+'/before-pins.json')),deltas=[];for(const[category,pins]of Object.entries(before))for(const[f,h]of Object.entries(pins)){const current=sha(await fs.readFile(f));if(h!==current)deltas.push({category,path:f,beforeSHA256:h,currentSHA256:current});}
await fs.writeFile(p+'/source-proof.json',JSON.stringify({sourceOnly:true,authoredTrialIDs:Object.keys(learnerStudyJourneys),registeredMaps:Object.keys(OPENING_PLACEMENTS.maps).length,cohortSHA256:cohort.sha256,sourcePins:cohort.sourcePins,instrumentationPins:cohort.instrumentationPins,publicReferences,graphs,deltas,actualBrowser:false,actualDevice:false,actualHumanStudy:false,learnerOutcome:null},null,2)+'\n');console.log(JSON.stringify({authoredTrials:Object.keys(learnerStudyJourneys).length,registeredMaps:Object.keys(OPENING_PLACEMENTS.maps).length,graphs:graphs.map(g=>({entry:g.entry,inputs:g.inputs})),deltas,actualHumanStudy:false}));
