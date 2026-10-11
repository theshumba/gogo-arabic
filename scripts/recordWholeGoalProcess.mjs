// Retain the real external process terminal for a whole local game journey.
// The child performs its ordinary preflight and interactions without alteration.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {spawn} from 'node:child_process';

const ROOT=await fs.realpath(path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'));
const PRIVATE=await fs.realpath(path.join(ROOT,'.local'));
const inside=(file,parent)=>file===parent||file.startsWith(parent+path.sep);
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const args=process.argv.slice(2),options={};
assert.equal(args.length,8,'Use --cwd, --receipt, --log and --script');
for(let i=0;i<args.length;i+=2){assert(['--cwd','--receipt','--log','--script'].includes(args[i]));assert(!options[args[i]]);options[args[i]]=args[i+1];}
const cwd=await fs.realpath(path.resolve(ROOT,options['--cwd']));
assert(inside(cwd,ROOT),'Use this local game checkout');
const script=options['--script'];
assert(/^scripts\/[A-Za-z0-9_-]+\.mjs$/.test(script),'Use an existing game journey script');
const actualScript=await fs.realpath(path.join(cwd,script));
assert(inside(actualScript,path.join(cwd,'scripts')));
const receipt=path.resolve(ROOT,options['--receipt']),log=path.resolve(ROOT,options['--log']);
for(const file of [receipt,receipt+'.started.json',receipt+'.pending.json',log]){
 assert(inside(await fs.realpath(path.dirname(file)),PRIVATE),'Keep raw receipts private');
 assert.equal(await fs.lstat(file).catch(()=>null),null,'Use a fresh run output: '+file);
}
const inputSHA256=sha(await fs.readFile(actualScript));
const handle=await fs.open(log,'wx');
const startedAtUTC=new Date().toISOString(),started=performance.now();
const child=spawn(process.execPath,[script],{cwd,env:process.env,stdio:['ignore',handle.fd,handle.fd]});
let launchError=null;
child.on('error',error=>{launchError=String(error?.stack||error);});
const closed=new Promise(resolve=>child.once('close',(code,signal)=>resolve([code,signal])));
const forward=signal=>{if(child.exitCode===null&&child.signalCode===null)child.kill(signal);};
const stopInt=()=>forward('SIGINT'),stopTerm=()=>forward('SIGTERM');
process.on('SIGINT',stopInt);process.on('SIGTERM',stopTerm);
const seed={schemaVersion:1,cwd,script,scriptSHA256:inputSHA256,actualChildPID:child.pid||null,startedAtUTC,rawLog:log,sourceAltered:false,published:false};
await fs.writeFile(receipt+'.started.json',JSON.stringify(seed,null,2)+'\n',{flag:'wx'});
const [code,signal]=await closed;
await handle.close();
process.removeListener('SIGINT',stopInt);process.removeListener('SIGTERM',stopTerm);
const afterSHA256=sha(await fs.readFile(actualScript));
const result={...seed,finishedAtUTC:new Date().toISOString(),elapsedWallMilliseconds:Math.round(performance.now()-started),actualExitCode:code,actualSignal:signal,launchError,scriptSHA256After:afterSHA256,sourceAltered:afterSHA256!==inputSHA256,rawLogSHA256:sha(await fs.readFile(log))};
await fs.writeFile(receipt+'.pending.json',JSON.stringify(result,null,2)+'\n',{flag:'wx'});
await fs.rename(receipt+'.pending.json',receipt);
console.log(JSON.stringify({actualExitCode:code,actualSignal:signal,receipt,sourceAltered:result.sourceAltered,published:false}));
process.exitCode=code===0&&!signal&&!launchError&&!result.sourceAltered?0:1;
