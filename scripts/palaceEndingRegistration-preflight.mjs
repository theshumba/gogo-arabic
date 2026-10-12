// Read-only full eighth-Scholar lineage first. No output, Firefox import, application or network.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {PALACE_ENDING_REGISTRATION_ROOT as ROOT,PALACE_ENDING_REGISTRATION_PROPOSAL as PROPOSAL,PALACE_ENDING_REGISTRATION_PROFILES as PROFILES,palaceEndingRegistrationBytes as bytes,palaceEndingRegistrationJSON as json,palaceEndingRegistrationSHA as sha,palaceEndingRegistrationPrivateFile as privateFile,palaceEndingRegistrationIndependentFile as independentFile,palaceEndingRegistrationRejectFixture as rejectFixture} from './palaceEndingRegistration-io.mjs';
import {validatePalaceEndingRegistrationScholarParent,validatePalaceEndingRegistrationScholarPublic,validatePalaceEndingRegistrationPageEvidence} from './palaceEndingRegistration-parent.mjs';

async function wholeTerminal(t,result,sourceHashes,expectedEntry){
 assert(Number.isInteger(t?.session));assert.equal(t.actualExitCode,0);
 const toolFile=await privateFile(t.actualToolResultPath),processFile=await privateFile(t.wholeProcessReceiptPath);
 const toolBytes=await bytes(toolFile),processBytes=await bytes(processFile);
 assert.equal(sha(toolBytes),t.actualToolResultSHA256);assert.equal(sha(processBytes),t.wholeProcessReceiptSHA256);
 const tool=JSON.parse(toolBytes),process=JSON.parse(processBytes);assert.equal(tool.exit_code,0);assert.equal(tool.session_id,undefined,'A genuine closed tool terminal is required');
 assert(/^[a-f0-9]+$/.test(tool.chunk_id));rejectFixture(process);
 for(const[key,value]of Object.entries({schemaVersion:1,actualExitCode:0,actualSignal:null,launchError:null,sourceAltered:false,published:false}))assert.equal(process[key],value,key);
 assert(Number.isInteger(process.actualChildPID)&&process.actualChildPID>0);
 const start=Date.parse(process.startedAtUTC),end=Date.parse(process.finishedAtUTC);assert(Number.isFinite(start)&&Number.isFinite(end)&&end>=start);
 assert.equal(process.elapsedWallMilliseconds,end-start);
 assert(typeof process.script==='string'&&process.script.startsWith('scripts/')&&process.script.endsWith('.mjs'));
 assert.equal(process.script,expectedEntry,'The exact normal/public whole Scholar entry is required, never a source test or legacy partial driver');
 assert.equal(process.scriptSHA256,sourceHashes[process.script],'The actual whole child entry must match its independently retained run source');
 assert.equal(process.scriptSHA256After,process.scriptSHA256);
 assert.equal(sha(await bytes(await privateFile(process.rawLog))),process.rawLogSHA256);
 const summaries=tool.output.trim().split('\n').flatMap(line=>{try{return[JSON.parse(line)];}catch{return[];}});
 const summary=summaries.find(row=>row.receipt&&path.resolve(row.receipt)===path.resolve(processFile));assert(summary,'The actual final tool must name this exact external whole child receipt');
 assert.equal(summary.actualExitCode,0);assert.equal(summary.actualSignal,null);assert.equal(summary.sourceAltered,false);assert.equal(summary.published,false);
 assert.equal(result.predecessorFixture,false);return{session:t.session,pid:process.actualChildPID};
}
export async function palaceEndingRegistrationPreflight({profile,cohortFile,phase='before-application',playerCohortFile=process.env.GOGO_ENDING_PLAYER_COHORT}={}){
 assert(PROFILES.includes(profile));assert(['before-application','before-browser'].includes(phase));
 assert(cohortFile,'A genuine whole eighth-Scholar cohort, three same-profile normal runs, a public whole and all eight earned-page records are required before output or browser');
 const file=await privateFile(cohortFile),snapshot=path.dirname(file),receipt=await json(file);rejectFixture(receipt);
 assert.equal(receipt.schemaVersion,2);assert.equal(receipt.district,'palaceScholar');assert.deepEqual(receipt.actualCompletedNormalProfiles,PROFILES);
 for(const key of ['actualCompletedPublic','allSnapshotFilesIndependent','publicSnapshotIsDirectory','fixtureDeclarationsPreserved'])assert.equal(receipt[key],true,key);
 assert.equal(receipt.sourceSnapshot,'game');assert.equal(receipt.humanAcceptance,'pending');assert.equal(receipt.releaseReady,false);assert.equal(receipt.published,false);
 const terminalsFile=await privateFile(receipt.actualToolTerminals);assert.equal(sha(await bytes(terminalsFile)),receipt.actualToolTerminalsSHA256);
 const terminals=await json(terminalsFile),game=path.join(snapshot,'game');assert((await fs.lstat(game)).isDirectory());assert(!(await fs.lstat(game+'/public')).isSymbolicLink());assert((await fs.stat(game+'/public')).isDirectory());
 assert(Object.keys(receipt.sourceAndMediaHashes||{}).length>0);
 for(const[name,h]of Object.entries(receipt.sourceAndMediaHashes)){assert(/^(src|scripts|dist|public)\//.test(name));assert(/^[a-f0-9]{64}$/.test(h));assert.equal(sha(await bytes(await independentFile(game,name))),h,name);}
 const scholarReadyFile='.local/palaceScholarRegistration/palaceScholarRegistration-ready-source-hashes.json';assert.equal(sha(await bytes(scholarReadyFile)),'7af38d7c892e7606213d01883c69fb01cb86750a73af26fa507a37785ecffe70');const scholarReady=await json(scholarReadyFile);
 const normals={},identities=[];
 for(const p of [...PROFILES,'public']){
  const relative=receipt.runDirectories?.[p];assert(typeof relative==='string'&&!path.isAbsolute(relative)&&!relative.split(/[\\/]/).includes('..'));
  const dir=path.join(snapshot,relative);assert((await fs.lstat(dir)).isDirectory());
  const read=async name=>bytes(await independentFile(dir,name));assert.equal((await read('exit-code.txt')).toString().trim(),'0');
  const resultBytes=await read('result.json'),result=JSON.parse(resultBytes),backupName=receipt.runFileNames?.[p]?.backup;
  const backupBytes=await read(backupName),run=receipt.runSourceSnapshots?.[p];
  assert(run?.gameRuntimeAndMediaExactAcrossRuns);assert.deepEqual(run.actualSourceAndMediaHashes,result.sourceAndMediaHashes);
  const hashes={...receipt.sourceAndMediaHashes};
  for(const[name,h]of Object.entries(run.helperOverrides||{})){assert(name.startsWith('scripts/'));assert.equal(sha(await bytes(await independentFile(snapshot,'run-sources/'+p+'/'+name))),h);assert.equal(result.executableProvenance?.actualChildLoadedSourceHashes?.[name],h);hashes[name]=h;}
  for(const[name,h]of Object.entries(result.sourceAndMediaHashes||{}))assert.equal(hashes[name],h,p+'/'+name);
  const terminal=p==='public'?terminals.actualPublicTerminal:terminals.actualNormalTerminals?.[p];identities.push(await wholeTerminal(terminal,result,hashes,p==='public'?scholarReady.publicEntry:scholarReady.normalEntry));
  if(p==='public')await validatePalaceEndingRegistrationScholarPublic(result,backupBytes);
  else{
   const stateBytes=await read(receipt.runFileNames?.[p]?.state||'final-state.json'),prior=await validatePalaceEndingRegistrationScholarParent(JSON.parse(stateBytes),result,p,stateBytes,backupBytes);
   await validatePalaceEndingRegistrationPageEvidence(p,receipt.pageEvidenceByProfile?.[p]);
   normals[p]={prior,backupBytes,dir,pageEvidence:receipt.pageEvidenceByProfile[p],stateSHA256:sha(stateBytes),backupSHA256:sha(backupBytes),resultSHA256:sha(resultBytes)};
  }
 }
 assert.equal(new Set(identities.map(row=>row.session)).size,4);assert.equal(new Set(identities.map(row=>row.pid)).size,4);
 const proposal=await json(PROPOSAL),priorProposal=await json(proposal.previousSource),priorRows=new Map(priorProposal.files.map(row=>[row.file,row]));
 for(const pin of proposal.baseInputs)assert.equal(sha(await bytes(pin.file)),pin.sha256,pin.file);
 for(const[file,h]of Object.entries(proposal.ownerMixedFilePins))assert.equal(sha(await bytes(file)),h,file);
 for(const row of proposal.files){
  assert.equal(sha(await bytes(row.candidate)),row.afterSHA256,row.candidate);
  // After genuine Scholar play, shared source must retain that exact predecessor graph.
  const expected=phase==='before-browser'?row.afterSHA256:(priorRows.get(row.file)?.afterSHA256??row.beforeSHA256);
  const actual=await bytes(row.file).catch(e=>{if(e.code==='ENOENT')return null;throw e;});assert.equal(actual?sha(actual):null,expected,'Exact completed Scholar or Ending target '+row.file);
 }
 for(const input of proposal.predecessorMediaReceipts){const media=await json(input.file);assert.equal(sha(await bytes(input.file)),input.sha256);for(const row of media.rows){assert.equal(sha(await bytes(row.candidate)),row.sha256);assert.equal(sha(await bytes(row.destination)),row.sha256,'Retain predecessor media '+row.destination);}}
 const mediaFile='.local/palaceEndingRegistration/media-v1/media-candidates.json',media=await json(mediaFile);
 for(const row of media.rows){assert.equal(sha(await bytes(row.candidate)),row.sha256);const actual=await bytes(row.destination).catch(e=>{if(e.code==='ENOENT')return null;throw e;});assert.equal(actual?sha(actual):null,phase==='before-browser'?row.sha256:null,row.destination);}
 assert(playerCohortFile,'The actual root private compiled Ending player receipt is also required');
 const compiled=await json(await privateFile(playerCohortFile));assert.equal(compiled.schemaVersion,1);assert.equal(compiled.district,'palaceEnding');assert.equal(compiled.actualCompilerExitCode,0);assert.equal(compiled.sourceOnly,true);assert.equal(compiled.actualPlayerAcceptance,false);assert.equal(compiled.proposalSHA256,sha(await bytes(PROPOSAL)));
 assert(Object.keys(compiled.compiledFiles||{}).length>0);const compiledRoot=await fs.realpath(path.resolve(ROOT,compiled.compiledRoot));assert(compiledRoot.startsWith(await fs.realpath(path.join(ROOT,'.local'))+path.sep));assert(!(await fs.lstat(path.resolve(ROOT,compiled.compiledRoot))).isSymbolicLink());
 for(const[f,h]of Object.entries(compiled.compiledFiles)){assert(f.startsWith('dist/'));assert.equal(sha(await bytes(await independentFile(compiledRoot,f))),h);if(phase==='before-browser')assert.equal(sha(await bytes(f)),h);}
 for(const row of proposal.files)if(!row.file.endsWith('.py')){assert.equal(compiled.sourceAndMediaHashes?.[row.file],row.afterSHA256);assert.equal(sha(await bytes(await independentFile(compiledRoot,row.file))),row.afterSHA256);}
 for(const row of media.rows){assert.equal(compiled.sourceAndMediaHashes?.[row.destination],row.sha256);assert.equal(sha(await bytes(await independentFile(compiledRoot,row.destination))),row.sha256);}
 const compilerTool=await privateFile(compiled.actualToolTerminal);assert.equal(sha(await bytes(compilerTool)),compiled.actualToolTerminalSHA256);const compilerTerminal=await json(compilerTool);assert.equal(compilerTerminal.actualExitCode,0);assert(Number.isInteger(compilerTerminal.session));
 return{...normals[profile],wholeScholarCohort:true,cohortSHA256:sha(await bytes(file)),proposalSHA256:sha(await bytes(PROPOSAL)),phase,actualParentValidated:true,browserOpened:false,outputCreated:false};
}
if(process.argv[1]===fileURLToPath(import.meta.url))await palaceEndingRegistrationPreflight({profile:process.env.GOGO_PROFILE||'reader',cohortFile:process.env.GOGO_ENDING_SCHOLAR_COHORT,phase:process.env.GOGO_ENDING_PREFLIGHT_PHASE||'before-application'});
