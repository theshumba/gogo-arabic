// One exact private screen correction. Source4, service, storage and journey remain unchanged.
import fs from 'node:fs/promises';import path from 'node:path';import assert from 'node:assert/strict';import {fileURLToPath} from 'node:url';
import {ROOT,NS,PRODUCT,sha} from './nativePackReadInitializationDOM.mjs';
export const INPUTS=NS+'/source-inputs.json',INPUT_SHA256='243b30d234c2391e75af0bddfc7034600d3724ad3d1bf43f1eb399225aaa237d',PROPOSAL=NS+'/source-proposal.json';
export async function pin(row){assert(typeof row.path==='string'&&/^[a-f0-9]{64}$/.test(row.sha256));const f=path.resolve(ROOT,row.path);assert(f.startsWith(ROOT+path.sep));const stat=await fs.lstat(f);assert(stat.isFile()&&!stat.isSymbolicLink());const b=await fs.readFile(f);assert.equal(sha(b),row.sha256,row.path);return b;}
export function nativePackReadInitializationRecipe(original){
 let candidate=original;const edits=[];
 function replace(before,after){assert.equal(candidate.split(before).length,2,before);candidate=candidate.replace(before,after);edits.push({before,after,count:1});}
 replace("  const [snapshot, setSnapshot] = useState(null),\n    [error, setError] = useState('');","  const [snapshot, setSnapshot] = useState(null),\n    [readFor, setReadFor] = useState(null),\n    [error, setError] = useState('');");
 replace('    let live = true;\n    controller','    let live = true;\n    setError(\'\');\n    controller');
 replace('        if (live) setSnapshot(s);','        if (live) {\n          setSnapshot(s);\n          setReadFor(manifest.id);\n        }');
 replace('        if (live) setError(e.message);','        if (live) {\n          setError(e.message);\n          setReadFor(manifest.id);\n        }');
 replace('  if (error)\n','  if (error && readFor === manifest.id)\n');
 replace('  return (\n    <WorldContentPacksDownload','  if (readFor !== manifest.id || snapshot === null)\n    return (\n      <section aria-label="Checking saved download">\n        <p role="status">Checking this place on this device...</p>\n        <button onClick={onBackUp}>Back up my progress</button>\n        <button onClick={onImport}>Restore a backup file</button>\n      </section>\n    );\n  return (\n    <WorldContentPacksDownload');
 let reversed=candidate;for(const e of [...edits].reverse()){assert.equal(reversed.split(e.after).length,2);reversed=reversed.replace(e.after,e.before);}assert.equal(reversed,original);
 return{candidate,edits};
}
export async function nativePackReadInitializationInputs(){
 const input=JSON.parse(await pin({path:INPUTS,sha256:INPUT_SHA256}));assert.equal(input.productFile,PRODUCT);await pin(input.originalRawPackReady);const cohort=JSON.parse(await pin(input.actualSource4Cohort));await pin(input.originalProduct);await pin(input.actualComponentReadSource);for(const row of Object.values(input.retainedActualFailure))await pin(row);
 const process=JSON.parse(await pin(input.retainedActualFailure.process));assert.equal(process.actualExitCode,1);assert.equal(process.actualChildPID,37957);assert.equal(process.sourceAltered,false);const result=JSON.parse(await pin(input.retainedActualFailure.result));assert(result.packs[0].rows[0].actualBytesVerified);assert.equal(result.packs[0].rows[0].files,157);assert.equal(result.actualOffline,false);assert(result.failures.some(f=>f.message.includes('Download this place|Resume or retry')));
 const source4={path:cohort.sourceRoot+'/'+PRODUCT,sha256:input.originalProduct.sha256};await pin(source4);
 return{input,cohort,source4};
}
export async function nativePackReadInitializationPrepare(){
 const{input,cohort,source4}=await nativePackReadInitializationInputs(),before=await pin(input.originalProduct),recipe=nativePackReadInitializationRecipe(before.toString()),candidate=NS+'/candidate/'+PRODUCT;
 await fs.mkdir(path.dirname(path.join(ROOT,candidate)),{recursive:true});await fs.writeFile(path.join(ROOT,candidate),recipe.candidate,{flag:'wx'});
 const proposal={schemaVersion:1,sourceOnly:true,inputs:{path:INPUTS,sha256:INPUT_SHA256},baseCompiledCohort:input.actualSource4Cohort,baseRendererInputDigest:cohort.rendererSourceCohortSHA256,sourceRow:{file:PRODUCT,before:input.originalProduct,immutableSource4:source4,beforeSHA256:sha(before),candidate,afterSHA256:sha(Buffer.from(recipe.candidate)),edits:recipe.edits},retainedDeclarations:{nativeRestoreIntegration:cohort.nativeRestoreIntegration,nativeSavedRouteContinuation:cohort.nativeSavedRouteContinuation,nativeDownloadControls:cohort.nativeDownloadControls},policy:{pendingReadHasNoDownloadOrContinue:true,readScopedToCurrentDistrict:true,backupImportAvailableWhileWaiting:true,originalDownloadAndResumeControlsAfterRead:true,originalServiceStorageAndRawPackObserverUnchanged:true,learningWrites:false,clockWrites:false,forcedInputs:false,automaticRetry:false,actualSharedApplication:false,actualCompile:0,actualWholeJourney:false,actualPlayerAcceptance:false,published:false}};
 await fs.writeFile(path.join(ROOT,PROPOSAL),JSON.stringify(proposal,null,2)+'\n',{flag:'wx'});return{proposal:PROPOSAL,sha256:sha(await fs.readFile(path.join(ROOT,PROPOSAL))),productRows:1,beforeSHA256:proposal.sourceRow.beforeSHA256,afterSHA256:proposal.sourceRow.afterSHA256,actualApplication:false,actualCompile:0,published:false};
}
export async function nativePackReadInitializationProposal(){const{input}=await nativePackReadInitializationInputs(),bytes=await fs.readFile(path.join(ROOT,PROPOSAL)),proposal=JSON.parse(bytes),row=proposal.sourceRow,before=await pin(input.originalProduct),recipe=nativePackReadInitializationRecipe(before.toString());assert.deepEqual(proposal.inputs,{path:INPUTS,sha256:INPUT_SHA256});assert.equal(row.file,PRODUCT);assert.equal(row.beforeSHA256,sha(before));assert.equal(row.candidate,NS+'/candidate/'+PRODUCT);assert.equal((await pin({path:row.candidate,sha256:row.afterSHA256})).toString(),recipe.candidate);assert.deepEqual(row.edits,recipe.edits);return{proposal,hash:sha(bytes)};}
if(process.argv[1]===fileURLToPath(import.meta.url))console.log(JSON.stringify(await nativePackReadInitializationPrepare()));
