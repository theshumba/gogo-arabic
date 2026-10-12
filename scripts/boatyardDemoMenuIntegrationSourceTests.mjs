// Source children only. Never invokes the compiler, game or owner profile.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {ROOT,NS,capacity,read,sha} from './boatyardDemoMenuIntegrationCore.mjs';
const mode=process.argv[2],tag=process.argv[3];assert(['prepare','tests'].includes(mode));assert(/^[A-Za-z0-9_-]+$/.test(tag));await capacity(262144);
const entry=mode==='prepare'?'scripts/boatyardDemoMenuIntegrationPrepare.mjs':'scripts/boatyardDemoMenuIntegration.test.mjs',prefix=NS+'/'+tag,before=sha(await read(entry));
const stdoutFile=prefix+'.stdout.log',stderrFile=prefix+'.stderr.log',stdout=await fs.open(path.join(ROOT,stdoutFile),'wx'),stderr=await fs.open(path.join(ROOT,stderrFile),'wx');
const command=[process.execPath,...(mode==='tests'?['--test']:[]),path.join(ROOT,entry)],startedAtUTC=new Date().toISOString(),child=spawn(command[0],command.slice(1),{cwd:ROOT,stdio:['ignore',stdout.fd,stderr.fd]});
await fs.writeFile(path.join(ROOT,prefix+'.started.json'),JSON.stringify({entry,command,actualChildPID:child.pid,startedAtUTC,entrySHA256Before:before,sourceOnly:true,actualBuild:0,actualBrowser:0,published:false},null,2)+'\n',{flag:'wx'});
const terminal=await new Promise(resolve=>{child.once('error',error=>resolve({actualExitCode:null,actualSignal:null,error:error.message}));child.once('close',(actualExitCode,actualSignal)=>resolve({actualExitCode,actualSignal}));});await stdout.close();await stderr.close();
const result={entry,command,cwd:ROOT,startedAtUTC,finishedAtUTC:new Date().toISOString(),actualChildPID:child.pid,...terminal,entrySHA256Before:before,entrySHA256After:sha(await read(entry)),stdoutFile,stdoutSHA256:sha(await read(stdoutFile)),stderrFile,stderrSHA256:sha(await read(stderrFile)),sourceOnly:true,actualBuild:0,actualBrowser:0,published:false};
await fs.writeFile(path.join(ROOT,prefix+'.terminal.json'),JSON.stringify(result,null,2)+'\n',{flag:'wx'});console.log(JSON.stringify(result));assert.equal(result.actualExitCode,0);assert.equal(result.entrySHA256Before,result.entrySHA256After);
