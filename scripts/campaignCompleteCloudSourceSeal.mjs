import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';

const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const PRIVATE='.local/campaignCompleteCloudSource/complete384-cloud-v5';
const SHA={layer:'07ba41aa31e9dd8fcb5971fb37d3517978a0fed4dfbc031165bc8d32307d9e6a',descriptor:'b297b04d089c26a557877a228347d7a125e7dee7f98ea4b31eb94b8ddeaca5a4',receipt:'53a8d5063b059a3fbe1cc5d5f145aafc95cc7fdbe61a44e7055ad3472c8ae868'};
const digest=b=>createHash('sha256').update(b).digest('hex');
const bytes=file=>fs.readFile(path.resolve(ROOT,file));
async function ref(file){const b=await bytes(file);return{path:file,sha256:digest(b),bytes:b.length};}
const layerRef=await ref(PRIVATE+'/layer-overlay.json'),descriptorRef=await ref(PRIVATE+'/source-descriptor.json'),receiptRef=await ref(PRIVATE+'/source-receipt.json');
assert.equal(layerRef.sha256,SHA.layer);assert.equal(descriptorRef.sha256,SHA.descriptor);assert.equal(receiptRef.sha256,SHA.receipt);
const layer=JSON.parse(await bytes(layerRef.path)),descriptor=JSON.parse(await bytes(descriptorRef.path)),receipt=JSON.parse(await bytes(receiptRef.path));
assert.equal(layer.schemaVersion,1);assert.equal(layer.configured,false);assert.equal(descriptor.backendUnstarted,true);assert.equal(receipt.networkActions,0);
for(const row of [...layer.files,...descriptor.serverCandidates])assert.equal(digest(await bytes(row.candidate)),row.afterSHA256);
const allowlist=['scripts/campaignCompleteCloudSourcePrepare.mjs','scripts/campaignCompleteCloudSourceTemplates.mjs','scripts/campaignCompleteCloudSourceSeal.mjs','docs/complete-game/campaignCompleteCloudSourceHandoff.md','docs/complete-game/campaignCompleteCloudSourceOwnedFiles.json'];
const publicFiles=[];for(const file of allowlist.filter(f=>!f.endsWith('OwnedFiles.json')))publicFiles.push(await ref(file));
const manifest={schemaVersion:1,namespace:'campaignCompleteCloudSource',sourceOnly:true,frozen:true,allowlist,publicFiles,selfHashExcluded:true,privatePacket:{layer:layerRef,descriptor:descriptorRef,sourceReceipt:receiptRef},sourceRows:layer.files.length,serverRows:descriptor.serverCandidates.length,parentProduct:descriptor.parentProduct,registry:descriptor.registry,actualSourceCompilation:true,testsRun:false,browserLaunches:0,playThroughs:0,networkActions:0,listeners:0,configured:false,actualCloudService:false,actualAccount:false,actualCompanion:false,actualSecondDevice:false,playerAcceptance:false,ownerAcceptance:false,published:false};
const publicPath='docs/complete-game/campaignCompleteCloudSourceOwnedFiles.json';await fs.writeFile(path.resolve(ROOT,publicPath),JSON.stringify(manifest,null,2)+'\n',{flag:'wx'});
const s=await fs.statfs(ROOT);assert(Number(s.bavail)*Number(s.bsize)>=1610612736);
console.log(JSON.stringify({ownership:await ref(publicPath),layer:layerRef,descriptor:descriptorRef,receipt:receiptRef,configured:false,actualService:false,published:false}));
