// Freeze only this successor's owned source and private source-test receipts.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {ROOT,OUT,read,pin,sha,sourceKernel,assertUnchanged,writeNew} from './worldProgressAfterEndingSources.mjs';

export async function finalizeWorldProgressAfterEnding(){
  const unchanged=await assertUnchanged(),owned=[];
  for(const dir of['src/services','scripts','docs/complete-game'])for(const file of await fs.readdir(path.join(ROOT,dir)))if(file.startsWith('worldProgressAfterEnding'))owned.push(dir+'/'+file);
  owned.sort();const allowlist='docs/complete-game/worldProgressAfterEndingOwnedFiles.json';
  if(!owned.includes(allowlist))owned.push(allowlist);owned.sort();
  await fs.writeFile(path.join(ROOT,allowlist),JSON.stringify({schemaVersion:1,ownedFiles:owned,privateNamespace:OUT,sharedOrFrozenEdits:0},null,2)+'\n',{flag:'wx'});
  const ownedPins={};for(const file of owned)ownedPins[file]=sha(await read(file));
  const testFiles=['Core','Refusal','Protocol','Admission','Snapshot'],commands=[];
  for(const label of testFiles){const reference={path:OUT+'/runs/final-'+label.toLowerCase()+'-v1.child.json',sha256:sha(await read(OUT+'/runs/final-'+label.toLowerCase()+'-v1.child.json'))},receipt=JSON.parse(await pin(reference));
    assert.equal(receipt.actualExitCode,0);assert.equal(receipt.actualSignal,null);assert.equal(receipt.sourceAltered,false);assert.equal(receipt.outputTruncated,false);
    assert.equal(receipt.scriptSHA256,ownedPins['scripts/worldProgressAfterEnding'+label+'.test.mjs']);
    const raw=(await pin({path:receipt.rawLog,sha256:receipt.rawLogSHA256})).toString(),count=Number(raw.match(/# tests (\d+)/)?.[1]);
    assert(count>0);assert(raw.includes('# pass '+count));assert(raw.includes('# fail 0'));commands.push({receipt:reference,command:receipt.actualCommand,checks:count,passed:count,failed:0});
  }
  const schemas={};for(const name of['nativeEnding300','afterEndingLife304']){
    const linked=await sourceKernel(name),policy=await linked.kernel.createWorldProgressAfterEndingPolicy({schema:name});
    assert.equal(policy.scope.sourceFixture,true);assert.equal(policy.scope.appliedSource,null);
    const source=await writeNew(OUT+'/frozen-'+name+'-source.json',{sourceOnly:true,sourceFixtureOnly:true,schema:policy.scope,linkedSourceSHA256:linked.sha256,linkedSourceBytes:linked.bytes,loadedPins:linked.loadedPins,
      actualApplied:false,actualClientAcceptance:false,actualServiceAcceptance:false,actualGenuineParent:false,actualGame:false,published:false});
    schemas[name]={id:policy.scope.id,registrySHA256:policy.scope.registrySHA256,maps:policy.scope.maps,atlasRows:policy.scope.atlasRows,source};
  }
  const artifacts={};async function visit(dir){for(const entry of await fs.readdir(path.join(ROOT,dir),{withFileTypes:true})){
    const file=dir+'/'+entry.name;if(entry.isDirectory())await visit(file);else{assert(entry.isFile());const bytes=await read(file);artifacts[file]={sha256:sha(bytes),bytes:bytes.length};}
  }}await visit(OUT);
  const truncated=[];for(const[file,row]of Object.entries(artifacts))if(file.endsWith('.child.json')){
    const receipt=JSON.parse(await read(file));if(receipt.outputBytes>row.bytes&&receipt.rawLog&&artifacts[receipt.rawLog]&&receipt.outputBytes>artifacts[receipt.rawLog].bytes)
      truncated.push({receipt:file,actualOutputBytes:receipt.outputBytes,retainedBytes:artifacts[receipt.rawLog].bytes,reason:'Bounded raw log omitted excess generated-module stack text; original observed failure and exit remain recorded'});
  }
  const inventory=await writeNew(OUT+'/inventory.json',{schemaVersion:1,sourceOnly:true,ownedPins,artifacts,truncatedRawLogs:truncated,unchanged,actualApplied:false,
    actualClientAcceptance:false,actualServiceAcceptance:false,actualGenuineParent:false,actualGame:false,actualBrowser:false,fullBuild:false,network:false,published:false});
  const ready=await writeNew(OUT+'/ready-source-hashes.json',{schemaVersion:1,sourceOnly:true,sourceFixtureOnly:true,sourcePreparationReady:true,ownedPins,schemas,commands,inventory,
    unchanged,checks:commands.reduce((n,r)=>n+r.checks,0),actualApplied:false,actualNative300Host:false,actualAfterEnding304Host:false,
    actualClientAcceptance:false,actualConfiguredAccountAcceptance:false,actualServiceAcceptance:false,actualGenuineParent:false,actualEndingPlayed:false,
    actualGame:false,actualBrowser:false,fullBuild:false,fullSuite:false,network:false,ownerSaveChanges:0,sharedOrFrozenEdits:0,published:false});
  return{ready,inventory,ownedFiles:owned.length,checks:commands.reduce((n,r)=>n+r.checks,0),unchanged,actualApplied:false,actualClientAcceptance:false,actualServiceAcceptance:false,actualGame:false,published:false};
}
if(process.argv[1]===fileURLToPath(import.meta.url))console.log(JSON.stringify(await finalizeWorldProgressAfterEnding()));
