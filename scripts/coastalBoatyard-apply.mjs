// Apply the guarded native Boatyard only after four whole Arrival successes
// have an independent source/media/evidence snapshot. No browser or build here.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {coastalBoatyardPreflight} from './coastalBoatyardBrowserEvidence.mjs';

const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const PRIVATE=path.join(ROOT,'.local/complete-game-evidence');
const APPLICATION='.local/complete-game-evidence/coastalBoatyard-document-ready-native-application/application-candidates.json';
const profiles=['reader','letters','beginner'];
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const bytes=file=>fs.readFile(path.resolve(ROOT,file));
const json=async file=>JSON.parse((await bytes(file)).toString());
async function privatePath(file){
 const actual=await fs.realpath(path.resolve(ROOT,file));
 assert(actual.startsWith(await fs.realpath(PRIVATE)+path.sep),'Use preserved private files');
 return actual;
}
function child(base,name){
 assert(typeof name==='string'&&!path.isAbsolute(name));
 const result=path.resolve(base,name);assert(result.startsWith(base+path.sep));return result;
}
async function regular(file){assert((await fs.lstat(file)).isFile(),'Independent snapshot file required: '+file);}

export async function verifyPlayedArrivalSnapshot(file){
 file=await privatePath(file);const snapshot=path.dirname(file),receipt=await json(file);
 assert.equal(receipt.schemaVersion,2,'Require the independently copied played cohort');
 assert.deepEqual(receipt.actualCompletedNormalProfiles,profiles);
 for(const key of ['actualCompletedPublic','allSnapshotFilesIndependent','publicSnapshotIsDirectory','fixtureDeclarationsPreserved'])assert.equal(receipt[key],true,key);
 assert.equal(receipt.releaseReady,false);assert.equal(receipt.published,false);
 assert.equal(receipt.humanAcceptance,'pending');assert.equal(receipt.sourceSnapshot,'game');
 const terminalFile=await privatePath(receipt.actualToolTerminals),terminalBytes=await bytes(terminalFile);
 assert.equal(sha(terminalBytes),receipt.actualToolTerminalsSHA256);
 const terminals=JSON.parse(terminalBytes),sessions=[];
 for(const profile of profiles){
  const terminal=terminals.actualNormalTerminals?.[profile];assert(Number.isInteger(terminal?.session));
  assert.equal(terminal.actualExitCode,0,'Actual whole normal terminal: '+profile);sessions.push(terminal.session);
 }
 assert(Number.isInteger(terminals.actualPublicTerminal?.session));
 assert.equal(terminals.actualPublicTerminal.actualExitCode,0);sessions.push(terminals.actualPublicTerminal.session);
 assert.equal(new Set(sessions).size,4);
 const game=child(snapshot,receipt.sourceSnapshot);assert(!(await fs.lstat(path.join(game,'public'))).isSymbolicLink());
 assert((await fs.stat(path.join(game,'public'))).isDirectory());
 assert(Object.keys(receipt.sourceAndMediaHashes||{}).length>0);
 for(const[name,expected]of Object.entries(receipt.sourceAndMediaHashes)){
  const input=child(game,name);await regular(input);assert.equal(sha(await bytes(input)),expected,name);
 }
 const evidence=receipt.evidenceSnapshots.map(name=>child(snapshot,name)),normal={};
 for(const profile of profiles){
  const directory=evidence.find(dir=>path.basename(dir).startsWith('gogo-coastal-arrival-'+profile+'-'));
  assert(directory,'Retain whole normal evidence for '+profile);
  normal[profile]=await coastalBoatyardPreflight(profile,directory);
 }
 const publicDirectory=evidence.find(dir=>path.basename(dir).startsWith('gogo-coastal-arrival-public-'));
 assert(publicDirectory);assert.equal((await fs.readFile(path.join(publicDirectory,'exit-code.txt'),'utf8')).trim(),'0');
 const publicResult=await json(path.join(publicDirectory,'result.json'));
 assert.equal(publicResult.browser,'Firefox');assert.equal(publicResult.mode,'demo');
 assert.equal(publicResult.district,'coastalArrival');assert.equal(publicResult.actualPlayedStory,false);
 assert(publicResult.publicJourney);assert.equal(publicResult.actualModelsEnded,true);
 assert.equal(publicResult.syntheticSuccessfulEndedCallbacks,false);
 assert.equal(publicResult.actualPublicBackup,true);assert.equal(publicResult.normalLocalAndIndexedDbExactAcrossDemoAndRecovery,true);
 assert.equal(publicResult.artFailureRemovedAndOpeningRecovered,true);
 assert.deepEqual(publicResult.errors,[]);assert.deepEqual(publicResult.failed,[]);
 const backup=await bytes(path.join(publicDirectory,'actual-coastal-arrival-public-demo-backup.json'));
 assert.equal(sha(backup),publicResult.publicBackupSHA256);assert.equal(JSON.parse(backup).mode,'demo');
 for(const[id,result]of [...profiles.map(profile=>[profile,null]),['public',publicResult]]){
  const actual=result||await json(path.join(normal[id].dir,'result.json')),run=receipt.runSourceSnapshots[id];
  assert(run);assert.equal(run.gameRuntimeAndMediaExactAcrossRuns,true);
  assert.deepEqual(run.actualSourceAndMediaHashes,actual.sourceAndMediaHashes);
  const hashes={...receipt.sourceAndMediaHashes};
  for(const[name,expected]of Object.entries(run.helperOverrides||{})){
   assert(name.startsWith('scripts/'));const input=child(snapshot,'run-sources/'+id+'/'+name);
   await regular(input);assert.equal(sha(await bytes(input)),expected);hashes[name]=expected;
  }
  for(const[name,expected]of Object.entries(actual.sourceAndMediaHashes))assert.equal(hashes[name],expected,id+'/'+name);
 }
 return {receipt,file,snapshot,sha256:sha(await bytes(file)),normal};
}

export async function planCoastalBoatyardApplication(cohortFile,{transaction}={}){
 const cohort=await verifyPlayedArrivalSnapshot(cohortFile);
 const evidence=await json('docs/complete-game/silentNavigationEvidence.json');
 const application=await json(APPLICATION);assert.equal(sha(await bytes(APPLICATION)),evidence.futureBoatyard.privateApplication.sha256);
 assert.equal(application.sourceOnly,true);assert.equal(application.applied,false);
 assert.equal(application.sourceAndJSONFiles,22);assert.equal(application.additiveMediaFiles,160);
 const media=await json(application.mediaReceipt);assert.equal(sha(await bytes(application.mediaReceipt)),application.mediaReceiptSHA256);
 for(const[file,expected]of Object.entries(application.sourceHelperInputs))assert.equal(sha(await bytes(file)),expected,file);
 for(const[file,expected]of Object.entries(application.ownerMixedFilePins))assert.equal(sha(await bytes(file)),expected,file);
 const rows=[...application.rows.map(row=>({file:row.file,candidate:row.candidate,before:row.beforeSHA256,after:row.afterSHA256})),...media.rows.map(row=>({file:row.destination,candidate:row.candidate,before:row.existingProductionSHA256,after:row.sha256}))];
 assert.equal(rows.length,182);assert.equal(new Set(rows.map(row=>row.file)).size,182);
 for(const row of rows){
  assert(!Object.hasOwn(application.ownerMixedFilePins,row.file));
  assert(row.file.startsWith('src/')||row.file.startsWith('scripts/')||row.file.startsWith('docs/')||row.file.startsWith('public/assets/opening/'));
  child(ROOT,row.file);await privatePath(row.candidate);assert.equal(sha(await bytes(row.candidate)),row.after,row.candidate);
  const current=await bytes(row.file).catch(e=>{if(e.code==='ENOENT')return null;throw e;});
  const actual=current?sha(current):null;
  assert(actual===row.before||transaction&&actual===row.after,'Preserve exact existing target: '+row.file);
 }
 return {cohort,application,applicationSHA256:sha(await bytes(APPLICATION)),rows};
}

export async function applyCoastalBoatyard(cohortFile,output){
 output=path.resolve(ROOT,output);assert(output.startsWith(PRIVATE+path.sep));
 const existing=await fs.stat(output).catch(()=>null),journalFile=path.join(output,'transaction.json');
 const previous=existing?await json(journalFile):null;
 const plan=await planCoastalBoatyardApplication(cohortFile,{transaction:previous});
 if(previous){assert.equal(previous.cohortSHA256,plan.cohort.sha256);assert.equal(previous.applicationSHA256,plan.applicationSHA256);assert.deepEqual(previous.rows,plan.rows);assert.equal(new Set(previous.applied).size,previous.applied.length);assert(previous.applied.every(file=>plan.rows.some(row=>row.file===file)));}
 else await fs.mkdir(output);
 const journal=previous||{cohort:plan.cohort.file,cohortSHA256:plan.cohort.sha256,application:APPLICATION,applicationSHA256:plan.applicationSHA256,rows:plan.rows,applied:[],status:'applying',ownerMixedFilePins:plan.application.ownerMixedFilePins,browserLaunches:0,builds:0,actualBoatyardAcceptance:false,published:false};
 const write=async()=>{const pending=path.join(output,'transaction.pending.json');await fs.writeFile(pending,JSON.stringify(journal,null,2)+'\n');await fs.rename(pending,journalFile);};await write();
 for(const row of plan.rows){
  const destination=child(ROOT,row.file),current=await bytes(destination).catch(e=>{if(e.code==='ENOENT')return null;throw e;});
  if(!current||sha(current)!==row.after){
   if(current){const backup=child(output,'before/'+row.file);await fs.mkdir(path.dirname(backup),{recursive:true});
    if(!await fs.stat(backup).catch(()=>null))await fs.writeFile(backup,current,{flag:'wx'});assert.equal(sha(await bytes(backup)),row.before);}
   const staged=child(output,'staged/'+row.file);await fs.mkdir(path.dirname(staged),{recursive:true});
   await fs.copyFile(path.resolve(ROOT,row.candidate),staged);assert.equal(sha(await bytes(staged)),row.after);
   await fs.mkdir(path.dirname(destination),{recursive:true});await fs.rename(staged,destination);
  }
  assert.equal(sha(await bytes(destination)),row.after);if(!journal.applied.includes(row.file))journal.applied.push(row.file);await write();
 }
 for(const[file,expected]of Object.entries(journal.ownerMixedFilePins))assert.equal(sha(await bytes(file)),expected,file);
 journal.status='applied, actual player journeys and build still required';await write();return journal;
}

if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 assert(process.argv[2]&&process.argv[3],'Pass the real played cohort receipt and a private transaction directory');
 const result=await applyCoastalBoatyard(process.argv[2],process.argv[3]);
 console.log(JSON.stringify({appliedFiles:result.applied.length,ownerPinsPreserved:Object.keys(result.ownerMixedFilePins).length,actualBoatyardAcceptance:false,builds:0,published:false}));
}
