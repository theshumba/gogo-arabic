// Keep an actually completed Arrival cohort independent of later source/media changes.
// This script opens no browser and grants no story, trial, page or human acceptance.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {validateCoastalArrivalScholarPredecessor} from './coastalArrival-browser-evidence.mjs';
import {validateMountainScholarPredecessor} from './mountainScholar-browser-evidence.mjs';

const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const PRIVATE=path.join(ROOT,'.local/complete-game-evidence');
const profiles=['reader','letters','beginner'];
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const inside=(file,base)=>file.startsWith(base+path.sep);

async function privateExisting(file) {
  const actual=await fs.realpath(path.resolve(ROOT,file));
  assert(inside(actual,await fs.realpath(PRIVATE)),'Use retained private evidence');
  return actual;
}

async function evidence(dir) {
  dir=await privateExisting(dir);
  assert.equal((await fs.readFile(path.join(dir,'exit-code.txt'),'utf8')).trim(),'0','Whole Arrival job must have actually ended0');
  const bytes=await fs.readFile(path.join(dir,'result.json'));
  const result=JSON.parse(bytes);
  assert.equal(result.browser,'Firefox');
  assert.equal(result.district,'coastalArrival');
  assert.equal(result.predecessorFixture,false);
  assert.equal(result.actualModelsEnded,true);
  assert.equal(result.actualPublicBackup,true);
  assert.equal(result.normalLocalAndIndexedDbExactAcrossDemoAndRecovery,true);
  assert.equal(result.artFailureRemovedAndOpeningRecovered,true);
  assert.equal(result.syntheticSuccessfulEndedCallbacks,false);
  assert.equal(result.silent?.firefoxPreference?.['media.volume_scale'],'0.0');
  assert.equal(result.silent?.elementsMuted,true);
  assert.equal(result.silent?.elementVolume,0);
  assert.equal(result.silent?.webAudioZeroGain,true);
  assert.deepEqual(result.errors,[]);
  assert.deepEqual(result.failed,[]);
  assert.equal(result.releaseReady,false);
  assert.equal(result.qualifiedNativeOwnerAcceptance,'pending');
  assert(result.sourceAndMediaHashes&&Object.keys(result.sourceAndMediaHashes).length>0);
  return {dir,result,resultSHA256:sha(bytes)};
}

async function treeFiles(base) {
  const files=[];
  async function visit(dir) {
    for(const row of await fs.readdir(dir,{withFileTypes:true})) {
      const file=path.join(dir,row.name);
      assert(!row.isSymbolicLink(),'Snapshot inputs must contain real files: '+file);
      if(row.isDirectory())await visit(file);
      else if(row.isFile())files.push(file);
      else throw Error('Unsupported snapshot input: '+file);
    }
  }
  await visit(base);return files.sort();
}

// These older normal drivers did not emit result.mode. Their original normal
// backup/persistence, canonical checkpoints and consumed SHA chain prove mode.
async function mountainParentMode(dir,district,profile,result) {
  if(Object.hasOwn(result,'mode'))assert.equal(result.mode,'normal');
  const checkpoint=JSON.parse(await fs.readFile(path.join(dir,district==='mountain-scholar'?'page-state.json':'trial-state.json')));
  let proofFile,proofBytes;
  if(district==='mountain-scholar') {
    validateCoastalArrivalScholarPredecessor(checkpoint,result,profile);
    proofFile='actual-earned-sixth-page-public-backup.json';
    proofBytes=await fs.readFile(path.join(dir,proofFile));
    const backup=JSON.parse(proofBytes);
    assert.equal(backup.format,'gogo-arabic-save');assert.equal(backup.mode,'normal');
    const decoded=JSON.parse(Buffer.from(backup.data,'base64').toString('utf8'));
    assert.equal(decoded.opening?.profile,profile);
    assert.deepEqual(decoded.oasisJourney,checkpoint.oasisJourney);
    assert.deepEqual(decoded.opening?.trialHistory,checkpoint.opening.trialHistory);
  } else {
    validateMountainScholarPredecessor(checkpoint,profile);
    for(const key of ['onePassNoSixthPage','twentyCurrentDelayedRecallsAndPerfectTrialAnswers','thirtyNineActualNewLessonsAndSixEarlierCoreReuses','demoSkipResetAndActualFailedArtPreserveNormalLocalAndIndexedDbBytes'])assert.equal(result[key],true);
    proofFile='normal-before-demo.json';proofBytes=await fs.readFile(path.join(dir,proofFile));
    const normal=JSON.parse(proofBytes);
    assert(Array.isArray(normal.idb)&&normal.idb.length>0);
    assert.equal(typeof normal.local?.['persist:gogo-arabic'],'string');
    assert.equal(Object.hasOwn(normal.local,'persist:gogo-arabic:demo'),false);
    const persisted=JSON.parse(normal.local['persist:gogo-arabic']);
    const decode=value=>typeof value==='string'?JSON.parse(value):value;
    const opening=decode(persisted.opening),journey=decode(persisted.oasisJourney);
    assert.equal(opening?.profile,profile);assert.equal(opening?.facts?.mountainPassPassed,true);
    assert.deepEqual(journey,checkpoint.oasisJourney);
    assert.deepEqual(opening.trialHistory,checkpoint.opening.trialHistory);
  }
  return {originalResultModePresent:Object.hasOwn(result,'mode'),normalProofFile:proofFile,normalProofSHA256:sha(proofBytes),canonicalCheckpointValidated:true,originalRecordsUnchanged:true};
}

export async function planPlayedCoastalCohort(config) {
  const terminalFile=await privateExisting(config.actualTerminals);
  const terminalBytes=await fs.readFile(terminalFile),terminals=JSON.parse(terminalBytes);
  for(const profile of profiles) {
    assert(Number.isInteger(terminals.actualNormalTerminals?.[profile]?.session));
    assert.equal(terminals.actualNormalTerminals[profile].actualExitCode,0,'Retain actual successful whole normal tool terminal: '+profile);
  }
  assert(Number.isInteger(terminals.actualPublicTerminal?.session));
  assert.equal(terminals.actualPublicTerminal.actualExitCode,0,'Retain actual successful whole public tool terminal');
  const sessions=[...profiles.map(profile=>terminals.actualNormalTerminals[profile].session),terminals.actualPublicTerminal.session];
  assert.equal(new Set(sessions).size,4,'Retain four separate actual whole jobs');
  const sourceRoot=await privateExisting(config.sourceRoot);
  const compiledRoot=await fs.realpath(path.resolve(ROOT,config.compiledRoot||'.'));
  assert.equal(compiledRoot,await fs.realpath(ROOT),'Use the actual local compiled player');
  const normal={},inherited=new Map();
  for(const profile of profiles) {
    const row=normal[profile]=await evidence(config.normalEvidence[profile]);
    const {result}=row;
    assert.equal(result.mode,'normal');assert.equal(result.profile,profile);
    assert.equal(result.actualPlayedStory,true);assert.equal(result.actualArrivalTrialPassed,true);
    for(const [file,hashKey]of [['final-state.json','finalStateSHA256'],['actual-coastal-arrival-backup.json','publicBackupSHA256']])
      assert.equal(sha(await fs.readFile(path.join(row.dir,file))),result[hashKey],file);
    const state=JSON.parse(await fs.readFile(path.join(row.dir,'final-state.json'),'utf8'));
    const backup=JSON.parse(await fs.readFile(path.join(row.dir,'actual-coastal-arrival-backup.json'),'utf8'));
    assert.equal(state.opening?.profile,profile);assert.equal(state.opening?.facts?.coastalArrivalPassed,true);
    assert(state.opening?.trialHistory?.some(trial=>trial.district==='coastalArrival'&&trial.status==='passed'));
    assert.equal(backup.format,'gogo-arabic-save');assert.equal(backup.mode,'normal');
    const decoded=JSON.parse(Buffer.from(backup.data,'base64').toString('utf8'));
    assert.deepEqual(decoded.opening,state.opening);assert.deepEqual(decoded.oasisJourney,state.oasisJourney);
    for(const district of ['mountain-scholar','mountain-pass']) {
      const dir=await privateExisting(path.join(path.dirname(row.dir),'gogo-'+district+'-'+profile));
      assert.equal((await fs.readFile(path.join(dir,'exit-code.txt'),'utf8')).trim(),'0');
      const priorBytes=await fs.readFile(path.join(dir,'result.json')),prior=JSON.parse(priorBytes);
      assert.equal(prior.browser,'Firefox');assert.equal(prior.profile,profile);
      (row.parentModeProofs??={})[district]=await mountainParentMode(dir,district,profile,prior);
      if(district==='mountain-scholar') {
        assert.equal(sha(priorBytes),result.actualScholarResultSHA256);
        assert.equal(sha(await fs.readFile(path.join(dir,'page-state.json'))),result.actualScholarStateSHA256);
        row.scholar=prior;
      }else {
        assert.equal(sha(priorBytes),row.scholar.actualPassResultSHA256);
        assert.equal(sha(await fs.readFile(path.join(dir,'trial-state.json'))),row.scholar.actualPassCheckpointSHA256);
      }
      inherited.set(path.basename(dir),dir);
    }
  }
  const publicRow=await evidence(config.publicEvidence);
  assert.equal(publicRow.result.mode,'demo');assert(publicRow.result.publicJourney);
  assert.equal(publicRow.result.actualPlayedStory,false);
  const publicBackup=await fs.readFile(path.join(publicRow.dir,'actual-coastal-arrival-public-demo-backup.json'));
  assert.equal(sha(publicBackup),publicRow.result.publicBackupSHA256);
  assert.equal(JSON.parse(publicBackup).mode,'demo');
  const publicRoot=await fs.realpath(path.join(sourceRoot,'public'));
  assert.equal(publicRoot,await fs.realpath(path.join(ROOT,'public')),'Resolve the known frozen cohort public link explicitly');
  const sourceInputs=new Map();
  for(const [folder,origin]of [['src',path.join(sourceRoot,'src')],['scripts',path.join(sourceRoot,'scripts')],['experiments',path.join(sourceRoot,'experiments')],['public',publicRoot],['dist',path.join(compiledRoot,'dist')]])
    for(const file of await treeFiles(origin))sourceInputs.set(folder+'/'+path.relative(origin,file).split(path.sep).join('/'),file);
  for(const name of ['package.json','package-lock.json','index.html','courtyard.html','vite.config.js','vite.bootstrap.cjs','vite.private-delivery.config.mjs']) {
    const file=path.join(sourceRoot,name);
    if(await fs.stat(file).catch(()=>null))sourceInputs.set(name,file);
  }
  const hashes={};
  for(const [name,file]of sourceInputs)hashes[name]=sha(await fs.readFile(file));
  // A helper repair can require fresh failed profiles without changing the game
  // or repeating already successful profiles. Preserve each run's real helper
  // bytes separately, requiring all runtime and media inputs to remain exact.
  const runs=new Map([...profiles.map(profile=>[profile,normal[profile]]),['public',publicRow]]);
  const runSources=new Map();
  for(const [id,row]of runs) {
    const actualSourceRoot=await privateExisting(id==='public'?(config.publicSourceRoot||config.sourceRoot):(config.normalSourceRoots?.[id]||config.sourceRoot));
    const actualPublicRoot=await fs.realpath(path.join(actualSourceRoot,'public'));
    assert.equal(actualPublicRoot,publicRoot,'All completed runs must retain the same exact public media');
    const overrides=new Map(),runHashes={...hashes};
    for(const folder of ['src','scripts','experiments']) {
      const origin=path.join(actualSourceRoot,folder);
      const files=await treeFiles(origin),names=files.map(file=>folder+'/'+path.relative(origin,file).split(path.sep).join('/'));
      assert.deepEqual(names,[...sourceInputs.keys()].filter(name=>name.startsWith(folder+'/')).sort(),'Retain every actual run source path: '+id+'/'+folder);
      for(let n=0;n<files.length;n++) {
        const name=names[n],hash=sha(await fs.readFile(files[n]));
        if(folder!=='scripts')assert.equal(hash,hashes[name],'Actual game runtime must remain identical across helper repairs: '+id+'/'+name);
        if(hash!==hashes[name])overrides.set(name,{file:files[n],sha256:hash});
        runHashes[name]=hash;
      }
    }
    for(const name of ['package.json','package-lock.json','index.html','courtyard.html','vite.config.js','vite.bootstrap.cjs','vite.private-delivery.config.mjs']) {
      if(!sourceInputs.has(name))continue;
      assert.equal(sha(await fs.readFile(path.join(actualSourceRoot,name))),hashes[name],'Keep the actual entry and configuration bytes: '+id+'/'+name);
    }
    for(const [name,expected]of Object.entries(row.result.sourceAndMediaHashes))
      assert.equal(runHashes[name],expected,'Preserve the actual played source/media byte: '+id+'/'+name);
    runSources.set(id,{sourceRoot:actualSourceRoot,overrides,actualSourceAndMediaHashes:row.result.sourceAndMediaHashes});
  }
  const output=path.resolve(ROOT,config.output);
  const parent=await fs.realpath(path.dirname(output));assert(inside(parent,await fs.realpath(PRIVATE)));
  assert.equal(await fs.stat(output).catch(()=>null),null,'Use a new retained cohort directory');
  return {sourceRoot,compiledRoot,publicRoot,normal,publicRow,inherited,sourceInputs,hashes,runSources,output,terminalFile,terminalSHA256:sha(terminalBytes)};
}

export async function snapshotPlayedCoastalCohort(config) {
  const plan=await planPlayedCoastalCohort(config);
  await fs.mkdir(plan.output);
  const game=path.join(plan.output,'game');
  for(const [name,file]of plan.sourceInputs) {
    const target=path.join(game,name);await fs.mkdir(path.dirname(target),{recursive:true});
    await fs.copyFile(file,target,fs.constants.COPYFILE_EXCL);
    assert.equal(sha(await fs.readFile(target)),plan.hashes[name],name);
    await fs.chmod(target,0o444);
  }
  const runSourceSnapshots={};let overrideFiles=0;
  for(const [id,run]of plan.runSources) {
    const overrides={};
    for(const [name,row]of run.overrides) {
      const target=path.join(plan.output,'run-sources',id,name);await fs.mkdir(path.dirname(target),{recursive:true});
      await fs.copyFile(row.file,target,fs.constants.COPYFILE_EXCL);
      assert.equal(sha(await fs.readFile(target)),row.sha256,name);await fs.chmod(target,0o444);
      overrides[name]=row.sha256;overrideFiles++;
    }
    runSourceSnapshots[id]={originalSourceRoot:run.sourceRoot,sharedSnapshot:'game',helperOverrideSnapshot:run.overrides.size?'run-sources/'+id:null,helperOverrides:overrides,gameRuntimeAndMediaExactAcrossRuns:true,actualSourceAndMediaHashes:run.actualSourceAndMediaHashes};
  }
  const allEvidence=[...Object.values(plan.normal).map(row=>row.dir),plan.publicRow.dir,...plan.inherited.values()];
  for(const dir of allEvidence) {
    const files=await treeFiles(dir),base=path.join(plan.output,'evidence',path.basename(dir));
    for(const file of files) {
      const target=path.join(base,path.relative(dir,file));await fs.mkdir(path.dirname(target),{recursive:true});
      await fs.copyFile(file,target,fs.constants.COPYFILE_EXCL);
      assert.equal(sha(await fs.readFile(target)),sha(await fs.readFile(file)));
      await fs.chmod(target,0o444);
    }
  }
  const receipt={schemaVersion:2,collector:'scripts/playedCoastalCohortV2.mjs',originalMountainParentModeProofs:Object.fromEntries(profiles.map(profile=>[profile,plan.normal[profile].parentModeProofs])),actualCompletedNormalProfiles:profiles,actualCompletedPublic:true,actualToolTerminals:plan.terminalFile,actualToolTerminalsSHA256:plan.terminalSHA256,sourceFiles:plan.sourceInputs.size+overrideFiles,sharedSourceFiles:plan.sourceInputs.size,runHelperOverrideFiles:overrideFiles,sourceAndMediaHashes:plan.hashes,runSourceSnapshots,originalSourceRoot:plan.sourceRoot,originalCompiledRoot:plan.compiledRoot,sourceSnapshot:'game',evidenceSnapshots:allEvidence.map(dir=>'evidence/'+path.basename(dir)),allSnapshotFilesIndependent:true,publicSnapshotIsDirectory:true,fixtureDeclarationsPreserved:true,humanAcceptance:'pending',releaseReady:false,published:false};
  await fs.writeFile(path.join(plan.output,'cohort.json'),JSON.stringify(receipt,null,2)+'\n',{flag:'wx'});
  assert((await fs.stat(path.join(game,'public'))).isDirectory());
  assert.equal((await fs.lstat(path.join(game,'public'))).isSymbolicLink(),false);
  return receipt;
}

if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
  assert(process.argv[2],'Pass a private cohort configuration containing the actual whole-job terminals');
  const config=JSON.parse(await fs.readFile(await privateExisting(process.argv[2]),'utf8'));
  const result=await snapshotPlayedCoastalCohort(config);
  console.log(JSON.stringify({sourceFiles:result.sourceFiles,actualCompletedNormalProfiles:result.actualCompletedNormalProfiles,actualCompletedPublic:result.actualCompletedPublic,published:false}));
}
