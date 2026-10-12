// Real entry boundary and freshness statements, without importing any browser journey.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {randomUUID} from 'node:crypto';
const before='scripts/nativeRestoreIntegrationFirefox.mjs';
const candidate='.local/nativeRestoreBoundary/candidates/scripts/nativeRestoreIntegrationFirefox.mjs';
const phase=process.env.NATIVE_RESTORE_BOUNDARY_PHASE||'after';assert(['before','after'].includes(phase));
const source=await fs.readFile(phase==='before'?before:candidate,'utf8');
const statement=text=>{const rows=text.split('\n').filter(row=>row.startsWith('const output=path.resolve(ROOT,config.output);assert(output.startsWith('));assert.equal(rows.length,1);return rows[0];};
const AsyncFunction=Object.getPrototypeOf(async function(){}).constructor;
const run=AsyncFunction('path','assert','fs','ROOT','config',statement(source)+'\nreturn output;');
const oldRun=AsyncFunction('path','assert','fs','ROOT','config',statement(await fs.readFile(before,'utf8'))+'\nreturn output;');
const fixtureRoot=path.resolve('.local/nativeRestoreBoundary/fixtures/'+randomUUID());
await fs.mkdir(fixtureRoot,{recursive:true});
const invoke=(output,fn=run)=>fn(path,assert,fs,fixtureRoot,{output});

test('accepts a fresh native run directly inside the guarded runs folder',async()=>{
 assert.equal(await invoke('.local/nativeStreamingApplication/runs/native-restore-fresh'),fixtureRoot+'/.local/nativeStreamingApplication/runs/native-restore-fresh');
});
test('accepts a resolved child without requiring a duplicated slash',async()=>{
 assert.equal(await invoke('.local/nativeStreamingApplication/runs//native-restore-normalized'),fixtureRoot+'/.local/nativeStreamingApplication/runs/native-restore-normalized');
});
test('rejects sibling, parent and outside outputs',async()=>{
 for(const output of ['.local/nativeStreamingApplication/runs-old/sibling','.local/nativeStreamingApplication/runs2/sibling','.local/nativeStreamingApplication/runs','.local/nativeStreamingApplication/runs/../outside','other/run','/private/tmp/native-restore-outside'])await assert.rejects(invoke(output),{code:'ERR_ASSERTION'});
});
test('rejects an already existing native output before any journey',async()=>{
 const output='.local/nativeStreamingApplication/runs/existing';await fs.mkdir(path.resolve(fixtureRoot,output),{recursive:true});
 await assert.rejects(invoke(output),error=>error.code==='ERR_ASSERTION'&&error.message.includes('Missing expected rejection'));
});
test('retains the frozen duplicate-slash failure as a distinct source fixture',async()=>{
 await assert.rejects(invoke('.local/nativeStreamingApplication/runs/native-restore-original',oldRun),{code:'ERR_ASSERTION'});
});
