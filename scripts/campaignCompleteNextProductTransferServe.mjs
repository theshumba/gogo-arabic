import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {pin,ref,physical,stable,sha} from './campaignCompletePreviewCore.mjs';

const source={path:'public/tools/campaignCompleteCourtyardTransfer.html',sha256:'03453d19b7d3d9246e6775d77f3ec699dadd71b446de257501cd3294a2745867'};
const target='dist/tools/campaignCompleteCourtyardTransfer.html';
const bytes=await pin(source);
assert.equal(await fs.realpath(physical('dist')),physical('dist'));
await fs.mkdir(physical('dist/tools'),{recursive:true});
assert.equal(await fs.realpath(physical('dist/tools')),physical('dist/tools'));
await fs.writeFile(physical(target),bytes,{flag:'wx'});
assert.equal(sha(await fs.readFile(physical(target))),source.sha256);
const directory='.local/campaignCompleteNextProduct/courtyard-transfer-delivery-v1';
await fs.mkdir(physical(directory),{recursive:true});
const receipt=directory+'/construction.json';
await fs.writeFile(physical(receipt),stable({schemaVersion:1,kind:'new-manual-courtyard-export-route',source,target:await ref(target),constructor:await ref('scripts/campaignCompleteNextProductTransferServe.mjs'),actualChildPID:process.pid,atUTC:new Date().toISOString(),url:'http://127.0.0.1:3001/tools/campaignCompleteCourtyardTransfer.html',sourceModeExplicit:true,storageReadOnlyAfterOwnerGesture:true,existingDistFilesChanged:false,oldServerRestarted:false,browserOpened:false,testsRun:false,published:false}),{flag:'wx'});
console.log(JSON.stringify({receipt:await ref(receipt),url:'http://127.0.0.1:3001/tools/campaignCompleteCourtyardTransfer.html',oldServerRestarted:false,published:false}));
