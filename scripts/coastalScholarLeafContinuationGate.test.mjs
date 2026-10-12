// Negative source gate fixtures only. No whole run, browser, real save or output.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {coastalScholarLeafContinuationAdmission,withCoastalScholarLeafContinuation} from './coastalScholarLeafContinuationLoader.mjs';
test('missing genuine future Voyage parents reject before the Scholar callback',async()=>{
 let called=false;await assert.rejects(()=>withCoastalScholarLeafContinuation({profile:'reader',run:async()=>{called=true;}}),/Require genuine future whole Voyage parents/);assert.equal(called,false);
});
test('exact private helper and all original source pins are admitted without playing',async()=>{
 const manifest=await coastalScholarLeafContinuationAdmission();assert.equal(manifest.changedLines,1);assert.equal(manifest.watchedLeaf,'coastalScholar');assert.equal(manifest.actualScholarAcceptance,false);
 const before=(await fs.readFile(manifest.original,'utf8')).split('\n'),after=(await fs.readFile(manifest.candidate,'utf8')).split('\n');assert.equal(before.length,after.length);const changed=before.map((line,index)=>line===after[index]?null:index+1).filter(Boolean);assert.deepEqual(changed,[16]);
});
