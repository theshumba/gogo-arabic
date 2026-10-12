// Five bounded private derivatives. Historical source/gate signatures remain immutable.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {verifyV6Frozen,v6Space,v6Bytes as bytes,v6SHA as sha} from './coastalPlayedV6Admission-core.mjs';
const out='.local/coastalPlayedV6Admission/candidates-v1';await v6Space();const old=(await verifyV6Frozen()).original;await assert.rejects(fs.access(out));const rows=[];
const once=(text,before,after)=>{assert.equal(text.split(before).length-1,1,before);return text.replace(before,after);};
for(const suffix of ['core','evidence','cohort','collector','copy']){
 const file='scripts/coastalPlayedHostGates-'+suffix+'.mjs',before=await bytes(file);assert.equal(sha(before),old.files[file]);let text=before.toString();
 if(suffix==='core'){
  text="import{extendCoastalPlayedV6Policy,extendCoastalPlayedV6Runtime}from'./coastalPlayedV6Admission-core.mjs';\n"+text;
  text=once(text,'return JSON.parse(b);}','return extendCoastalPlayedV6Policy(JSON.parse(b));}');text=once(text,'return hashes;}','return extendCoastalPlayedV6Runtime(stage,hashes);}');
  text=once(text,'extra={[prep.file]:prep.sha256,...m.executables},artifacts','extra={[prep.file]:prep.sha256,...(m.runtimeProvenancePins||{}),...m.executables},artifacts');text=once(text,'const g=result.guidedContinuation;','const g=result.guidedContinuation;assert(g,"Exact V6 guided declaration required");');
 }
 if(suffix==='evidence'){
  text="import{v6WholeEntry,v6ValidateWholeExternalReceipt,v6ValidateAuthoredTurns,v6ValidateRunIdentity,v6VerifyRunBackupPointers}from'./coastalPlayedV6Admission-core.mjs';\n"+text;
  for(const [name,replacement] of [['playedBoatyardWholeChildScript','export function playedBoatyardWholeChildScript(provenance,p,publicRun){return v6WholeEntry(provenance,p,publicRun);}'],['validateWholeExternalReceipt','export function validateWholeExternalReceipt(child,rawTerminal,launch,session){return v6ValidateWholeExternalReceipt(child,rawTerminal,launch,session);}']]){const line=text.split('\n').find(row=>row.startsWith('export function '+name+'('));assert(line);text=once(text,line,replacement);}
  text=once(text,'const prior=validateCoastalTravelPredecessor(state,result,profile,stateBytes,backupBytes);','const prior=validateCoastalTravelPredecessor(state,result,profile,stateBytes,backupBytes);v6ValidateAuthoredTurns(result);');
  text=once(text,'result=JSON.parse(resultBytes),backupBytes=','result=JSON.parse(resultBytes);v6ValidateRunIdentity(result,p,{profile,publicRun,directory:dir});await v6VerifyRunBackupPointers(result,dir);const backupBytes=');
 }
 if(suffix==='cohort'){
  text="import{v6SnapshotKeyAllowed,v6CollectorSourcePins,v6ValidateRunIdentity,v6VerifyRunBackupPointers}from'./coastalPlayedV6Admission-core.mjs';\n"+text;
  text=once(text,"path.join(ROOT,'.local/coastalPlayedHostGates/cohorts')","path.join(ROOT,'.local/coastalPlayedV6Admission/cohorts')");
  text=once(text,"const game=path.join(snapshot,'game');","const game=path.join(snapshot,'game');assert.deepEqual(r.collectorLoadedProvenance,await v6CollectorSourcePins());for(const[k,h]of Object.entries(r.collectorLoadedProvenance))assert.equal(r.sourceSnapshotFileHashes[k],h,'Independent exact V6 collector loaded provenance');");
  text=once(text,'meta=r.runRecords[id];assert.equal','meta=r.runRecords[id];v6ValidateRunIdentity(result,p,{profile:id===\'public\'?result.profile:id,publicRun:id===\'public\',directory:meta.originalRunDirectory});await v6VerifyRunBackupPointers(result,dir,meta.originalRunDirectory);assert.equal');
  const line=text.split('\n').find(row=>row.startsWith('export async function playedHostSnapshotKeyAllowed('));assert(line);text=once(text,line,"export async function playedHostSnapshotKeyAllowed(name,hash,cohort){assert(typeof name==='string'&&!path.isAbsolute(name)&&!name.split('/').includes('..'));assert(/^[a-f0-9]{64}$/.test(hash));if(/^(src|scripts|dist|public)\\//.test(name))return true;return v6SnapshotKeyAllowed(name,hash);}");
  text=once(text,"assert.equal(allowed.get(name),hash,'Exact declared loaded successor execution key');","if(!allowed.has(name))return v6SnapshotKeyAllowed(name,hash);assert.equal(allowed.get(name),hash,'Exact declared loaded successor execution key');");
 }
 if(suffix==='collector'){
  text="import{v6CollectorSourcePins,v6ValidateCollectorConfig}from'./coastalPlayedV6Admission-core.mjs';\n"+text;
  text=once(text,'planPlayedBoatyardCohort(config){const p=','planPlayedBoatyardCohort(config){v6ValidateCollectorConfig(config);const p=');text=once(text,"path.join(ROOT,'.local/coastalPlayedHostGates/cohorts')","path.join(ROOT,'.local/coastalPlayedV6Admission/cohorts')");
  text=once(text,"assert.equal(sha(await bytes('dist/sw.js')),p.compiledServiceWorkerSHA256);","for(const[k,h]of Object.entries(await v6CollectorSourcePins())){const f=await playedHostRegular(k);assert.equal(sha(await fs.readFile(f)),h);gameInputs.set(k,f);}assert.equal(sha(await bytes('dist/sw.js')),p.compiledServiceWorkerSHA256);");
  text=once(text,"collector:'scripts/coastalPlayedHostGates-collector.mjs',","collector:'scripts/coastalPlayedHostGates-collector.mjs',collectorLoadedProvenance:await v6CollectorSourcePins(),");
 }
 if(suffix==='copy')text=once(text,"path.join(ROOT,'.local/coastalPlayedHostGates')","path.join(ROOT,'.local/coastalPlayedV6Admission')");
 const candidate=out+'/'+file;await fs.mkdir(path.dirname(candidate),{recursive:true});await fs.writeFile(candidate,text,{flag:'wx'});rows.push({file,beforeSHA256:sha(before),candidate,afterSHA256:sha(Buffer.from(text)),originalCanonicalSourceUnchanged:true,loadedCandidateIsSeparate:true});
}
await fs.writeFile(out+'/derivatives.json',JSON.stringify({schemaVersion:1,sourceOnly:true,rows,oldGuardsRefreshed:0,positiveV6Parents:0,actualBrowser:0,published:false},null,2)+'\n',{flag:'wx'});console.log(JSON.stringify({derivatives:out+'/derivatives.json',sha256:sha(await bytes(out+'/derivatives.json')),rows:5,sourceOnly:true,positiveV6Parents:0}));
