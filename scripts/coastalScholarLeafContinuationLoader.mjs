// Load only the one-line private helper after the unchanged genuine whole-Voyage gates.
import fs from 'node:fs/promises';
import fsSync from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {registerHooks} from 'node:module';
import {pathToFileURL} from 'node:url';
import {SCHOLAR_LEAF_ROOT as ROOT,SCHOLAR_LEAF_MANIFEST,scholarLeafSHA as sha} from './coastalScholarLeafContinuationPrepare.mjs';
const MANIFEST_SHA='ce85c89378fbcfdd7c04c1bc57280915b8499ad2e2b617b2638661fc54548994';
const read=file=>fs.readFile(path.join(ROOT,file));
export async function coastalScholarLeafContinuationAdmission(){
 const bytes=await read(SCHOLAR_LEAF_MANIFEST);assert.equal(sha(bytes),MANIFEST_SHA);const manifest=JSON.parse(bytes);
 for(const[file,hash]of Object.entries({[manifest.original]:manifest.originalSHA256,[manifest.retained]:manifest.originalSHA256,[manifest.candidate]:manifest.loadedSHA256}))assert.equal(sha(await read(file)),hash,file);
 const baseline=JSON.parse(await read('.local/coastalScholarLeafContinuation/protected-before.json'));for(const row of baseline.files)assert.equal(sha(await read(row.file)),row.sha256,row.file);
 assert.equal(manifest.changedLines,1);assert.equal(manifest.watchedLeaf,'coastalScholar');
 return manifest;
}
export async function withCoastalScholarLeafContinuation({profile,cohortFile,run}={}){
 assert(['reader','letters','beginner'].includes(profile));
 assert(cohortFile,'Require genuine future whole Voyage parents before any callback, browser import or output');assert.equal(typeof run,'function');
 const manifest=await coastalScholarLeafContinuationAdmission();
 // These exact original guards stay strict, including current-host rejection. Any later
 // legitimate host transition needs its separately owned, proven admission successor.
 const gate=await import('./coastalScholarRegistration-preflight.mjs');
 const parent=await gate.coastalScholarRegistrationPreflight({profile,cohortFile,phase:'before-browser'});
 assert.equal(parent.actualParentValidated,true);assert.equal(parent.wholeVoyageCohort,true);
 const runtime=await import('./coastalScholarRegistration-runtime.mjs'),originalRuntimeHashes=await runtime.coastalScholarRegistrationRuntimeHashes();
 const canonical=pathToFileURL(path.join(ROOT,manifest.original)).href,loadedOverrides=[];
 const hook=registerHooks({load(url,context,nextLoad){const parsed=new URL(url);parsed.search='';parsed.hash='';if(parsed.href!==canonical)return nextLoad(url,context);
  assert.equal(sha(fsSync.readFileSync(path.join(ROOT,manifest.original))),manifest.originalSHA256);
  const bytes=fsSync.readFileSync(path.join(ROOT,manifest.candidate));assert.equal(sha(bytes),manifest.loadedSHA256);
  loadedOverrides.push({file:manifest.original,originalDiskSHA256:manifest.originalSHA256,loadedCandidate:manifest.candidate,loadedSHA256:manifest.loadedSHA256});
  return{format:'module',source:bytes.toString(),shortCircuit:true};
 }});
 try{
  const result=await run({parent,originalRuntimeHashes,manifest,loadedOverrides});
  assert(loadedOverrides.length>0,'The declared private helper must actually be loaded');
  await coastalScholarLeafContinuationAdmission();assert.deepEqual(await runtime.coastalScholarRegistrationRuntimeHashes(),originalRuntimeHashes);
  return{result,loadedOverrides,originalRuntimeHashes,privateHelperPins:{[SCHOLAR_LEAF_MANIFEST]:MANIFEST_SHA,[manifest.candidate]:manifest.loadedSHA256},originalDiskHelperUnchanged:true,published:false};
 }finally{hook.deregister();}
}
