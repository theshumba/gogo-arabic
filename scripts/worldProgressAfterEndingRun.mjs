// Bounded child receipts for this successor's own local source/product tests.
import fs from 'node:fs/promises';
import path from 'node:path';
import {spawn} from 'node:child_process';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {ROOT,OUT,sha,read,writeNew} from './worldProgressAfterEndingSources.mjs';

export async function runWorldProgressAfterEndingTest(name,script){
  assert(/^[A-Za-z0-9_-]{1,64}$/.test(name));
  assert(/^scripts\/worldProgressAfterEnding[A-Za-z0-9]*\.test\.mjs$/.test(script));
  const before=sha(await read(script)),startedAtUTC=new Date().toISOString();
  const command=[process.execPath,'--stack-trace-limit=0','--test','--test-reporter=tap',script];
  const child=spawn(command[0],command.slice(1),{cwd:ROOT,stdio:['ignore','pipe','pipe']});
  const chunks=[];let bytes=0,launchError=null;
  const receive=chunk=>{bytes+=chunk.length;if(bytes>8*1024*1024)child.kill();else chunks.push(chunk);};
  child.stdout.on('data',receive);child.stderr.on('data',receive);child.on('error',error=>{launchError=error.message;});
  const timeout=setTimeout(()=>child.kill(),45000);
  const terminal=await new Promise(resolve=>child.once('close',(actualExitCode,actualSignal)=>resolve({actualExitCode,actualSignal})));
  clearTimeout(timeout);const raw=Buffer.concat(chunks),after=sha(await read(script));
  const log=await writeNew(OUT+'/runs/'+name+'.raw.log',raw);
  const failures=raw.toString().split('\n').filter(line=>/^not ok |^# (?:fail|tests|pass)|^ {2}error:|^ {4}(?:error|message):/.test(line)).map(line=>line.slice(0,700));
  const receipt={schemaVersion:1,sourceOnly:true,sourceFixtureOnly:true,actualChildPID:child.pid,actualCommand:command,cwd:ROOT,
    script,scriptSHA256:before,scriptSHA256After:after,sourceAltered:before!==after,startedAtUTC,finishedAtUTC:new Date().toISOString(),...terminal,launchError,
    rawLog:log.path,rawLogSHA256:log.sha256,outputBytes:bytes,outputRetainedBytes:raw.length,outputTruncated:bytes>8*1024*1024,failures,actualGame:false,actualBrowser:false,actualBuild:false,actualApplied:false,
    actualClientAcceptance:false,actualServiceAcceptance:false,actualGenuineParent:false,published:false};
  const reference=await writeNew(OUT+'/runs/'+name+'.child.json',receipt);
  return{receipt:reference,...terminal,failures,sourceAltered:receipt.sourceAltered,actualGame:false,actualBrowser:false,published:false};
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
  assert.equal(process.argv.length,4);const result=await runWorldProgressAfterEndingTest(process.argv[2],process.argv[3]);
  console.log(JSON.stringify(result));process.exitCode=result.actualExitCode||0;
}
