// Seal the fresh actual native binding and exact compact source without revising its parents.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {ROOT,OUT,ORIGIN,RESERVE,ref,pin,capacity,writeNew} from './campaignCompleteNativeEditionCore.mjs';
import {NATIVE_BIND_PINS} from './campaignCompleteNativeEditionBuild.mjs';
const OWNED='docs/complete-game/campaignCompleteNativeEditionBindingOwnedFiles.json';
const BUILD=OUT+'/builds/full384-core-v3-native-01';
const EVIDENCE=OUT+'/binding-evidence/full384-core-v3';
const SEAL=OUT+'/binding-seals/full384-core-v3';
const PRODUCT={path:BUILD+'/native-product.json',sha256:'9fa683fa0693c549da3e5de91675b1530e713813cd6354337613b8c447e8cc53'};
const ARTIFACT={path:BUILD+'/native-artifacts.json',sha256:'a5624849c10f7cbe545c2e8213f6bf1b33d8af6615789ead4e6a138284c941bf'};
async function walk(directory){const files=[];for(const entry of await fs.readdir(path.join(ROOT,directory),{withFileTypes:true})){assert(!entry.isSymbolicLink());const file=directory+'/'+entry.name;if(entry.isDirectory())files.push(...await walk(file));else{assert(entry.isFile());files.push(await ref(file));}}return files;}
export async function sealBinding(){
  await capacity();const sourceReady=JSON.parse(await pin(NATIVE_BIND_PINS.ready)),parentInventory=JSON.parse(await pin(sourceReady.privateInventory)),compact=JSON.parse(await pin(NATIVE_BIND_PINS.compact)),product=JSON.parse(await pin(PRODUCT)),artifact=JSON.parse(await pin(ARTIFACT));
  assert.equal(product.actualWorkerCompiled,true);assert.equal(product.actualFinalNormalDemoCoreCompiled,true);assert.equal(product.actualArtifactConstruction,true);assert.equal(product.published,false);
  assert.equal(product.actualNativeInstallation,false);assert.equal(product.actualOfflineAcceptance,false);assert.equal(product.actualPlayerAcceptance,false);assert.equal(product.maps,384);assert.equal(product.castRows,388);
  for(const[file,sha256]of Object.entries(sourceReady.files))await pin({path:file,sha256});for(const row of parentInventory.files)await pin({path:row.file,sha256:row.sha256,bytes:row.bytes});
  for(const row of compact.sourceRows)await pin({path:row.candidate,sha256:row.afterSHA256});
  const child=JSON.parse(await pin(product.actualWorkerChild));assert.equal(child.exitCode,0);assert.equal(child.signal,null);assert.equal(child.actualChildPID,75211);
  const binderToolRef=await ref(EVIDENCE+'/actual-binder-tool-terminal.json'),binderTool=JSON.parse(await pin(binderToolRef));assert.equal(binderTool.exit_code,0);assert.equal(binderTool.chunk_id,'84fac3');assert.deepEqual(JSON.parse(binderTool.output).artifact,{...ARTIFACT,bytes:2289});
  const compactToolRef=await ref(EVIDENCE+'/actual-compact-tool-terminal.json'),compactTool=JSON.parse(await pin(compactToolRef));assert.equal(compactTool.exit_code,0);assert.equal(compactTool.chunk_id,'fe467f');assert.equal(JSON.parse(compactTool.output).descriptor.sha256,NATIVE_BIND_PINS.compact.sha256);
  assert.equal(artifact.actualArtifactConstruction,true);assert.equal(artifact.published,false);assert.deepEqual(artifact.files.map(r=>r.file),['sw.js','manifest.webmanifest','assets/icons/icon-192.svg']);for(const row of artifact.files)await pin(row);
  const ownedManifest=await ref(OWNED),owned=JSON.parse(await pin(ownedManifest)),files={};for(const file of owned.files){const row=await ref(file);await pin(row);files[file]=row.sha256;}
  assert.equal(files['scripts/campaignCompleteNativeEditionBuild.mjs'],product.binder.sha256);
  const privateFiles=[...await walk(OUT+'/compact/full384-compact-01'),...await walk(BUILD),...await walk(EVIDENCE)].sort((a,b)=>a.path.localeCompare(b.path));
  const inventory=await writeNew(SEAL+'/private-inventory.json',{schema:1,namespaces:[OUT+'/compact/full384-compact-01',BUILD,EVIDENCE],files:privateFiles,privateBytes:privateFiles.reduce((n,r)=>n+r.bytes,0),parentSourceInventory:sourceReady.privateInventory,sealingInventoryAndReadyExcluded:true,actualMediaCopies:0,published:false});
  const ready=await writeNew(SEAL+'/ready.json',{schema:1,kind:'actual-full384-native-construction-ready',origin:ORIGIN,ownedManifest,files,privateInventory:inventory,frozenNativeSourceReady:NATIVE_BIND_PINS.ready,compactPreparation:NATIVE_BIND_PINS.compact,actualCore:NATIVE_BIND_PINS.core,actualCoreServedFiles:NATIVE_BIND_PINS.served,artifact:ARTIFACT,nativeProduct:PRODUCT,sourceCohort:product.sourceCohort,productCompilationIdentity:product.productCompilationIdentity,actualBinderPID:product.actualBinderPID,actualBinderTool:binderToolRef,actualBinderToolID:binderTool.chunk_id,actualCompactSourcePID:compact.actualMetadataConstructionPID,actualCompactSourceTool:compactToolRef,actualCompactSourceToolID:compactTool.chunk_id,actualWorkerChild:product.actualWorkerChild,actualWorkerChildPID:child.actualChildPID,actualWorkerInputCount:JSON.parse(await pin(product.actualWorkerInputs)).actualInputs,maps:384,castRows:388,shellFiles:product.shellFiles,shellBytes:product.shellBytes,workerBytes:product.worker.bytes,originalShellBounds:product.originalShellBounds,actualArtifactConstruction:true,actualNormalDemoCoreCompiled:true,actualWorkerCompiled:true,actualNativeInstallation:false,actualOfflineAcceptance:false,actualPlayerAcceptance:false,qualifiedAcceptance:false,rightsAcceptance:false,humanAcceptance:false,deviceAcceptance:false,testsRun:0,browserLaunches:0,playThroughs:0,allOriginalFailureBytesRetained:true,originalOversizedCoreRetained:true,copiedMediaBytes:0,published:false,requiredReserveBytes:RESERVE,freeBytesAtSeal:await capacity(),actualSealPID:process.pid,actualSealToolID:null});
  console.log(JSON.stringify({ready,ownedManifest,inventory,artifact:ARTIFACT,actualArtifactConstruction:true,actualWorkerCompiled:true,actualNativeInstallation:false,actualOfflineAcceptance:false,actualPlayerAcceptance:false,published:false,actualSealPID:process.pid}));return ready;
}
if(process.argv[1]===fileURLToPath(import.meta.url)){assert.equal(process.argv.length,2);await sealBinding();}
