// Exact applied runtime and compiler bytes, read after the genuine whole eighth-Scholar gate.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {PALACE_ENDING_REGISTRATION_ROOT as ROOT,PALACE_ENDING_REGISTRATION_PROPOSAL as PROPOSAL,PALACE_ENDING_REGISTRATION_BROWSER_SOURCE as BROWSER_SOURCE,palaceEndingRegistrationSHA as sha,palaceEndingRegistrationBytes as bytes,palaceEndingRegistrationJSON as json} from './palaceEndingRegistration-io.mjs';

export async function palaceEndingRegistrationRuntimeHashes(){
 const hashes={},read=async file=>{const b=await bytes(file);hashes[file]=sha(b);return b;},proposal=await json(PROPOSAL),media=await json('.local/palaceEndingRegistration/media-v1/media-candidates.json');
 for(const row of proposal.files)if(!row.file.endsWith('.py'))assert.equal(sha(await read(row.file)),row.afterSHA256,row.file);
 for(const input of proposal.predecessorMediaReceipts){const receipt=await json(input.file);assert.equal(sha(await bytes(input.file)),input.sha256);for(const row of receipt.rows)assert.equal(sha(await read(row.destination)),row.sha256,row.destination);}
 for(const row of media.rows)assert.equal(sha(await read(row.destination)),row.sha256,row.destination);
 for(const[file,h]of Object.entries(proposal.ownerMixedFilePins))assert.equal(sha(await read(file)),h,file);
 const sourceGraph=await json(BROWSER_SOURCE),metafile=await json(sourceGraph.metafile);
 for(const file of Object.keys(metafile.inputs).filter(file=>/^(src|scripts)\//.test(file)))await read(file);
 for(const file of await fs.readdir(path.join(ROOT,'scripts')))if(file.startsWith('palaceEndingRegistration')&&file.endsWith('.mjs'))await read('scripts/'+file);
 const guardedFile='.local/guardedBoatyardPointer/ready-source-hashes.json';assert.equal(sha(await bytes(guardedFile)),'91d762751bac730106503dd7b19fced0fb038a6bb39adb8f1981732595e1f247');
 const guarded=await json(guardedFile);for(const[file,h]of Object.entries({...guarded.files,...guarded.privateArtifactPins}))assert.equal(sha(await bytes(file)),h,file);
 for(const file of ['scripts/guardedBoatyardPointer.mjs','scripts/guidedBoatyardControlsV5.mjs','scripts/guidedBoatyardMotionV5.mjs','scripts/guidedBoatyardTargetsV3.mjs','scripts/silent-firefox.mjs','scripts/coastalArrival-browser-navigation.mjs','scripts/coastalArrival-browser-media.mjs','dist/sw.js','dist/index.html'])await read(file);
 for(const file of await fs.readdir(path.join(ROOT,'dist/assets')))if(/\.(js|css)$/.test(file))await read('dist/assets/'+file);
 return hashes;
}
