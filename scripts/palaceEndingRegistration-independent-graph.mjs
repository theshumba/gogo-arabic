// Frozen Audience and two independent Ending adaptations, without Scholar registration or parents.
import fs from 'node:fs/promises';import path from 'node:path';import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';import {pathToFileURL} from 'node:url';import {build} from 'esbuild';
import {palaceAudienceRegistrationGraph} from './palaceAudienceRegistration-graph.mjs';
export const palaceEndingRegistrationSHA=b=>createHash('sha256').update(b).digest('hex');
export async function palaceEndingRegistrationIndependentGraph(){
 const p=JSON.parse(await fs.readFile('.local/palaceEndingRegistration/independent-preparation.json'));
 assert.equal(p.scholarGraphPinned,false);assert.equal(p.compositionReady,false);
 const {plugin:audiencePlugin}=await palaceAudienceRegistrationGraph(),overrides=new Map();
 for(const r of p.candidateRows){const bytes=await fs.readFile(r.candidate);assert.equal(palaceEndingRegistrationSHA(bytes),r.afterSHA256);assert.equal(palaceEndingRegistrationSHA(await fs.readFile(r.file)),r.beforeSHA256);overrides.set(path.resolve(r.file),bytes.toString());}
 const endingPlugin={name:'independent-unregistered-ending-only',setup(api){api.onResolve({filter:/./},a=>{if(a.path.startsWith('.')){const f=path.resolve(path.dirname(a.importer||process.cwd()+'/entry.mjs'),a.path);if(overrides.has(f))return{path:f};}});api.onLoad({filter:/./},a=>overrides.has(a.path)?{contents:overrides.get(a.path),resolveDir:path.dirname(a.path),loader:'js'}:undefined);}};
 return{preparation:p,plugins:[endingPlugin,audiencePlugin]};
}
export async function palaceEndingRegistrationIndependentKernel(){
 const disk=await fs.statfs(process.cwd(),{bigint:true});assert(disk.bavail*disk.bsize>=1610612736n,'Keep the 1.5 GiB reserve');
 const {plugins}=await palaceEndingRegistrationIndependentGraph(),out='.local/palaceEndingRegistration/independent-graph/kernel.mjs';
 const contents="export{WORDS}from'./src/data/opening/learning.js';export{freshPalaceEnding,PALACE_ENDING_WORDS,PALACE_ENDING_PAGES,palaceEndingConversation,palaceEndingTurn,palaceEndingLine,validatePalaceEnding,applyPalaceEndingEvent,palaceEndingContract}from'./src/data/oasis/palaceEnding.js';export{palaceEndingPrerequisites,canonicalPalaceEndingCommand}from'./src/data/oasis/palaceEndingCommands.js';export{palaceEndingDemoMoment,PALACE_ENDING_DEMO_MOMENTS}from'./src/data/oasis/palaceEndingDemo.js';export{PALACE_ENDING_SPACES,PALACE_ENDING_MAP,PALACE_ENDING_PERSON,PALACE_ENDING_ASSEMBLY,PALACE_ENDING_BOOK,PALACE_ENDING_DESK}from'./src/data/oasis/palaceEndingPlaces.js';export{projectPalaceEndingSpace,palaceEndingPlayerCarry}from'./src/data/oasis/palaceEndingProjection.js';export{palaceEndingDrawCarry}from'./src/data/oasis/palaceEndingSceneBridge.js';export{palaceEndingAudioSources,palaceEndingAudioBinding}from'./src/data/oasis/palaceEndingAudio.js';export{default as PalaceEndingMoment}from'./src/components/Opening/PalaceEndingMoment.jsx';";
 const r=await build({stdin:{contents,resolveDir:process.cwd()},bundle:true,platform:'node',format:'esm',packages:'external',jsx:'automatic',loader:{'.css':'empty'},write:false,outfile:out,logLevel:'silent',define:{'import.meta.env':'{}'},plugins});
 await fs.mkdir(path.dirname(out),{recursive:true});await fs.writeFile(out,r.outputFiles[0].contents);
 return import(pathToFileURL(path.resolve(out)).href);
}
