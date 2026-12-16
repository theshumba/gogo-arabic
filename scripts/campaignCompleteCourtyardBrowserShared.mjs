import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {parse} from '@babel/parser';
import {transform} from 'esbuild';
import {BASE_PROPOSAL,pin,ref,physical,stable,requireCapacity} from './campaignCompletePreviewCore.mjs';

const CORE={path:'.local/campaignCompletePlayableProduct/builds/complete384-courtyard-v9-20261013T0140Z/core-product.json',sha256:'957c40293ec1afa4d677d7773533d26d9bab0bbc731b7ce58c9d00c723df8110'};
const COURTYARD={path:'.local/campaignCompleteCourtyard/courtyard-v6/source-descriptor.json',sha256:'808825285f6365cba6aba2086a9561173358f4d1a86ce974c168ed92c391521b'};
const OUT='.local/campaignCompleteCourtyard/browser-shared-v1';
const once=(s,a,b)=>{assert.equal(s.split(a).length,2,'Exact compiled client anchor changed: '+a);return s.replace(a,b);};

export async function constructCourtyardBrowserShared(){
 await requireCapacity(1048576);await assert.rejects(fs.access(physical(OUT)),{code:'ENOENT'});
 const core=JSON.parse(await pin(CORE)),court=JSON.parse(await pin(COURTYARD)),inputs=JSON.parse(await pin(core.actualCompilerInputs));
 const selected=new Map(inputs.inputs.filter(r=>r.file).map(r=>[r.file,r])),ownership=JSON.parse(await pin(court.publicOwnership)),sharedEntry=(JSON.parse(await pin(court.layer))).files.find(r=>r.file==='src/services/campaignCompleteCourtyardPublicEntry.js');assert(sharedEntry);
 const entryRef={path:sharedEntry.candidate,sha256:sharedEntry.afterSHA256,bytes:sharedEntry.bytes};await pin(entryRef);
 const portableCodec=selected.get('src/services/campaignCompleteCourtyardPublicCodec.js');assert(portableCodec);await pin(portableCodec);assert.equal(portableCodec.bytes,10214605);
 const clientRows=['src/store/store.js','src/services/campaignCompleteCourtyardCloudPolicy.js'],files=[],parserReceipts=[],directEdges=[];
 async function writeNew(file,value){const name=OUT+'/'+file;await fs.mkdir(path.dirname(physical(name)),{recursive:true});await fs.writeFile(physical(name),typeof value==='string'?value:stable(value),{flag:'wx',mode:0o600});return ref(name);}
 for(const file of clientRows){const before=selected.get(file);assert(before);const text=(await pin(before)).toString(),oldSpecifier=file==='src/store/store.js'?'../services/campaignCompleteCourtyardPublicCodec.js':'./campaignCompleteCourtyardPublicCodec.js',newSpecifier=oldSpecifier.replace('PublicCodec','PublicEntry'),source=once(text,oldSpecifier,newSpecifier);await transform(source,{loader:'js',target:'firefox128'});const ast=parse(source,{sourceType:'module'});assert(!ast.program.body.filter(n=>n.type==='ImportDeclaration').some(n=>n.source.value.includes('campaignCompleteCourtyardPublicCodec')));const candidate=await writeNew('source/'+file,source),row={file,candidate:candidate.path,beforeSHA256:before.sha256,afterSHA256:candidate.sha256,bytes:candidate.bytes};files.push(row);directEdges.push({file,oldSpecifier,newSpecifier,exactFunctionUnchanged:'campaignCompleteCourtyardReadBackup'});parserReceipts.push({kind:'actual-installed-esbuild-client-source-parser',file,input:before,output:candidate,sourceParsed:true});}
 const serverReceipt=court.compilerReceipts.find(r=>r.entry==='src/services/campaignCompleteCourtyardCloudHost.js');assert(serverReceipt);await pin(serverReceipt.output);
 const registryRef=ownership.cloudRegistry;await pin(registryRef);
 const layer=await writeNew('layer-overlay.json',{schemaVersion:1,baseProposalSHA256:BASE_PROPOSAL.sha256,label:'Browser shares courtyard runtime validators while portable public codec remains in the sealed server candidate',applyAfter:court.layer,parentCore:CORE,files,media:[],sourceOnly:true,courtyardLeafUnchanged:true,publicV6FingerprintUnchanged:true,portableServerCodecUnchanged:true,shellByteCapUnchanged:33554432,testsRun:false,browserRuns:0,published:false});
 const descriptor=await writeNew('source-successor.json',{schemaVersion:1,kind:'courtyard-browser-shared-validator-source-successor',constructor:await ref('scripts/campaignCompleteCourtyardBrowserShared.mjs'),parentCore:CORE,predecessor:COURTYARD,layer,directEdges,sharedRuntimeEntry:{file:sharedEntry.file,...entryRef},portableServerCodec:{file:portableCodec.file,path:portableCodec.path,sha256:portableCodec.sha256,bytes:portableCodec.bytes},pureCompiledServerCandidate:serverReceipt.output,publicOwnership:court.publicOwnership,registryFingerprint:ownership.registryFingerprint,leafVersionAndOwnershipUnchanged:true,validationFunctionsUnchanged:true,sourceParserReceipts:parserReceipts,sourceConstructed:true,actualFullProductCompiled:false,actualNativeArtifactsBuilt:false,shellByteCap:33554432,capsWidened:false,validationWeakened:false,requiredNextStep:'Root compiles the unchanged complete browser scope with this two-row delta. Native worker binds an explicit source-cohort successor. The frozen compiled server candidate retains the portable codec.',testsRun:false,browserRuns:0,runtimeModuleExecutions:0,serverStarted:false,listeners:0,audioPlayed:false,actualPlayerAcceptance:false,actualOfflineAcceptance:false,qualifiedAcceptance:false,rightsAcceptance:false,ownerAcceptance:false,published:false});
 console.log(JSON.stringify({descriptor,layer,files,portableCodecOnlyRetainedForServer:true,registryFingerprint:ownership.registryFingerprint}));return{descriptor,layer};
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){assert.equal(process.argv.length,2);await constructCourtyardBrowserShared();}
