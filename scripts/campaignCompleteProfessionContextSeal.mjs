import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';

const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const PRIVATE='.local/campaignCompleteProfessionContext';
const PUBLIC='docs/complete-game/campaignCompleteProfessionContextOwnedFiles.json';
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const read=f=>fs.readFile(path.resolve(ROOT,f));
const stable=v=>JSON.stringify(v,null,2)+'\n';
async function ref(file){const b=await read(file);return {path:file,sha256:sha(b),bytes:b.length};}
async function pin(r){const b=await read(r.path||r.file);if(sha(b)!==r.sha256)throw Error('Pinned file changed: '+(r.path||r.file));return b;}
async function writeNew(file,v){if(!file.startsWith(PRIVATE+'/')&&file!==PUBLIC)throw Error('Outside seal ownership');const b=Buffer.from(stable(v));await fs.writeFile(path.resolve(ROOT,file),b,{flag:'wx'});return {path:file,sha256:sha(b),bytes:b.length};}
const arg=(name,fallback)=>{const i=process.argv.indexOf(name);return i<0?fallback:process.argv[i+1];};
try{
 const edition=arg('--id','context-v1'),tool=arg('--constructor-tool-chunk',null),pid=Number(arg('--constructor-pid',NaN)),exitCode=Number(arg('--constructor-exit-code',NaN));if(!/^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/.test(edition)||!tool||!Number.isInteger(pid)||exitCode!==0)throw Error('Actual successful source constructor tool receipt is required');
 const out=PRIVATE+'/'+edition,descriptorRef=await ref(out+'/descriptor.json'),receiptRef=await ref(out+'/source-receipt.json'),descriptor=JSON.parse(await pin(descriptorRef)),receipt=JSON.parse(await pin(receiptRef));
 if(receipt.constructor.pid!==pid||descriptor.actualConstructorPID!==pid||descriptor.targetCount!==439||descriptor.structuralJoinCount!==144||descriptor.remainingUnresolvedMeanings!==439||descriptor.resolvedLiteralEnglishMeanings!==0||descriptor.qualifiedAcceptance!==false)throw Error('Construction receipt or unresolved boundary mismatch');
 for(const r of [...receipt.outputs,...receipt.scripts,...receipt.frozenPriorHarvest])await pin(r);await pin(descriptor.product);await pin(descriptor.actualCompilerInputs);await pin(descriptor.sourceManifest);
 const targets=JSON.parse(await pin(descriptor.allUnresolvedTargets)),joins=JSON.parse(await pin(descriptor.professionStructuralJoins));if(targets.rows.length!==439||joins.rows.length!==144||targets.rows.some(r=>r.literalEnglishMeaning!==null||r.qualifiedEnglishMeaning!==null||Object.values(r.humanReviewer).some(v=>v!==null)))throw Error('Meaning or reviewer boundary changed');
 const closedRef=await writeNew(out+'/closed-tool.json',{schemaVersion:1,kind:'closed-profession-context-source-construction',constructor:{toolChunkId:tool,pid,exitCode},seal:{pid:process.pid,execArgv:process.execArgv},descriptor:descriptorRef,sourceReceipt:receiptRef,files:[...receipt.outputs,...receipt.scripts],frozenPriorHarvest:receipt.frozenPriorHarvest,actualASTDataConstruction:true,modelCount:2904,targetCount:439,structuralJoinCount:144,resolvedLiteralEnglishMeanings:0,remainingUnresolvedMeanings:439,actualTests:false,fixtures:0,browserLaunches:0,audioOperations:0,playThroughs:0,reviewFanOuts:0,networkActions:0,published:false,runtimeEdits:0,selectorEdits:0,fsrsEdits:0,qualifiedAcceptance:false,nativeHumanAcceptance:false,rightsAcceptance:false,playerAcceptance:false,ownerAcceptance:false});
 const allowlist=['scripts/campaignCompleteProfessionContextPrepare.mjs','scripts/campaignCompleteProfessionContextSeal.mjs','docs/complete-game/campaignCompleteProfessionContext.md',PUBLIC],publicFiles=[];for(const file of allowlist.filter(f=>f!==PUBLIC))publicFiles.push(await ref(file));
 const ownership=await writeNew(PUBLIC,{schemaVersion:1,namespace:'campaignCompleteProfessionContext',edition,frozen:true,sourceOnly:true,allowlist,publicFiles,selfHashExcluded:true,privatePacket:{descriptor:descriptorRef,sourceReceipt:receiptRef,closedConstructorReceipt:closedRef,modelRegistry:descriptor.allModelRegistry,unresolvedTargets:descriptor.allUnresolvedTargets,professionStructuralJoins:descriptor.professionStructuralJoins,sourceGraph:descriptor.sourceGraph},parentProduct:descriptor.product,priorLiteralHarvest:descriptor.priorLiteralHarvest,modelCount:2904,targetCount:439,structuralJoinCount:144,resolvedLiteralEnglishMeanings:0,remainingUnresolvedMeanings:439,namespaceCounts:descriptor.namespaceCounts,phaseCounts:descriptor.phaseCounts,actualASTDataConstruction:true,testsRun:false,fixtures:0,browserLaunches:0,audioOperations:0,playThroughs:0,reviewFanOuts:0,networkActions:0,published:false,runtimeEdits:0,selectorEdits:0,fsrsEdits:0,qualifiedAcceptance:false,nativeHumanAcceptance:false,rightsAcceptance:false,playerAcceptance:false,ownerAcceptance:false});
 console.log(JSON.stringify({ownership,descriptor:descriptorRef,sourceReceipt:receiptRef,closedConstructorReceipt:closedRef,sourceOnly:true,remainingUnresolvedMeanings:439,qualifiedAcceptance:false,published:false}));
}catch(error){console.error(JSON.stringify({failure:'PROFESSION_CONTEXT_SOURCE_SEAL',message:error.message,pid:process.pid}));process.exitCode=1;}
