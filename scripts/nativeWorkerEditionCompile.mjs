// Private selective-worker output only. Never rewrites public/, dist/, source guards or packs.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {spawn} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {worldContentPacksStableJSON} from '../src/services/worldContentPacksManifest.js';

const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const PRIVATE=path.join(ROOT,'.local');
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const inside=(file,parent)=>file===parent||file.startsWith(parent+path.sep);
const readJSON=async file=>JSON.parse(await fs.readFile(file,'utf8'));

async function regular(file) {
  const actual=await fs.realpath(path.resolve(ROOT,file));
  assert(inside(actual,ROOT),'Use local repository inputs');
  assert((await fs.lstat(actual)).isFile(),'Use a regular file');
  return actual;
}

export async function compileNativeWorkerEdition({cohortFile,shellRoot,output,previousShell,olderShell}) {
  const cohortPath=await regular(cohortFile),cohortBytes=await fs.readFile(cohortPath);
  const document=JSON.parse(cohortBytes),manifest=document.manifest||document;
  const sourceCohort=manifest.sourceCohort;
  assert(/^[a-f0-9]{64}$/.test(sourceCohort),'Use an actual immutable native/content index cohort');
  const shellPath=await fs.realpath(path.resolve(ROOT,shellRoot));
  assert(inside(shellPath,ROOT)&& (await fs.stat(shellPath)).isDirectory());
  const target=path.resolve(ROOT,output);
  assert(inside(target,PRIVATE)&&target!==PRIVATE,'Worker output stays private');
  const parent=await fs.realpath(path.dirname(target));
  assert(inside(parent,await fs.realpath(PRIVATE)),'Output parent cannot escape through a link');
  assert.equal(await fs.stat(target).catch(error=>{if(error.code==='ENOENT')return null;throw error;}),null,'Keep earlier generated editions');
  const files=[];
  async function walk(directory) {
    for(const row of await fs.readdir(directory,{withFileTypes:true})) {
      const file=path.join(directory,row.name),relative=path.relative(shellPath,file).split(path.sep).join('/');
      assert(!row.isSymbolicLink(),'Compiled shell must be independent');
      if(row.isDirectory())await walk(file);
      else if(row.isFile()&&(relative==='index.html'||/^assets\/[A-Za-z0-9_./-]+\.(js|css|woff2?|ttf|otf)$/.test(relative))) {
        const bytes=await fs.readFile(file);
        assert(bytes.length>0&&bytes.length<=16*1024*1024,'Bound each compiled shell file');
        files.push({path:relative,bytes:bytes.length,sha256:sha(bytes)});
      }
    }
  }
  await walk(shellPath);files.sort((a,b)=>a.path.localeCompare(b.path));
  assert(files.some(file=>file.path==='index.html')&&files.length<=256);
  const bytes=files.reduce((sum,file)=>sum+file.bytes,0);assert(bytes<=32*1024*1024);
  const shellManifest={schema:1,version:sha(worldContentPacksStableJSON(files)),files,bytes};
  const previous=[];
  for(const filename of [previousShell,olderShell])if(filename) {
    const file=await regular(filename),value=await readJSON(file);
    assert(value.schema===1&&Array.isArray(value.files));
    assert.equal(sha(worldContentPacksStableJSON(value.files)),value.version);
    previous.push({file:path.relative(ROOT,file),sha256:sha(await fs.readFile(file)),version:value.version});
  }
  const originalSW=await fs.readFile(path.join(ROOT,'public/sw.js'),'utf8');
  const tailStart=originalSW.indexOf('const SYNC_DB_NAME =');assert(tailStart>0);
  const syncTail=originalSW.slice(tailStart);
  const configuration={sourceCohort,shellManifest,previousShellVersion:previous[0]?.version,olderShellVersion:previous[1]?.version};
  const entry=`import {registerWorldContentPacksWorker} from ${JSON.stringify(path.join(ROOT,'src/services/worldContentPacksWorker.js'))};\nconst nativeWorkerEditionConfiguration=${JSON.stringify(configuration)};\nregisterWorldContentPacksWorker(self,nativeWorkerEditionConfiguration);\nself.addEventListener('message',event=>{if(event.data?.type==='NATIVE_WORKER_EDITION_STATUS'&&event.ports?.[0])event.ports[0].postMessage({type:'NATIVE_WORKER_EDITION_STATUS',schema:1,requestID:event.data.requestID,sourceCohort:nativeWorkerEditionConfiguration.sourceCohort,shellVersion:nativeWorkerEditionConfiguration.shellManifest.version});});\n`+syncTail;
  await fs.mkdir(target);
  await fs.writeFile(path.join(target,'entry.js'),entry,{flag:'wx'});
  await fs.writeFile(path.join(target,'shell-manifest.json'),JSON.stringify(shellManifest,null,2)+'\n',{flag:'wx'});
  await fs.writeFile(path.join(target,'configuration.json'),JSON.stringify(configuration,null,2)+'\n',{flag:'wx'});
  const log=path.join(target,'actual-bundle.log'),logHandle=await fs.open(log,'wx');
  const executable=path.join(ROOT,'node_modules/.bin/esbuild');
  const args=[path.join(target,'entry.js'),'--bundle','--format=esm','--platform=browser','--target=firefox128','--outfile='+path.join(target,'sw.js'),'--metafile='+path.join(target,'bundle-inputs.json'),'--legal-comments=inline'];
  const startedAtUTC=new Date().toISOString();
  const child=spawn(executable,args,{cwd:ROOT,stdio:['ignore',logHandle.fd,logHandle.fd]});
  const terminal=await new Promise(resolve=>{child.once('error',error=>resolve({actualExitCode:null,actualSignal:null,error:error.message}));child.once('close',(actualExitCode,actualSignal)=>resolve({actualExitCode,actualSignal}));});
  await logHandle.close();
  const receipt={schema:1,sourceOnly:true,automaticallyApplied:false,sourceCohort,cohortFile:path.relative(ROOT,cohortPath),cohortFileSHA256:sha(cohortBytes),shellRoot:path.relative(ROOT,shellPath),shellVersion:shellManifest.version,shellFiles:files.length,shellBytes:bytes,previousShells:previous,originalWorkerSHA256:sha(originalSW),retainedSyncTailSHA256:sha(syncTail),compiledWorker:path.relative(ROOT,path.join(target,'sw.js')),startedAtUTC,finishedAtUTC:new Date().toISOString(),bundleTerminal:terminal,browserLaunches:0,installed:false,actualOfflineAcceptance:false,published:false};
  await fs.writeFile(path.join(target,'receipt.json'),JSON.stringify(receipt,null,2)+'\n',{flag:'wx'});
  assert.equal(terminal.actualExitCode,0,'Actual worker bundle must finish successfully');
  const generated=await fs.readFile(path.join(target,'sw.js'));receipt.compiledWorkerSHA256=sha(generated);
  const metadata=await readJSON(path.join(target,'bundle-inputs.json'));
  receipt.bundleInputs=Object.fromEntries(await Promise.all(Object.keys(metadata.inputs).map(async filename=>[filename,sha(await fs.readFile(path.resolve(ROOT,filename)))])));
  assert(!generated.includes(Buffer.from('BUILD.files')),'No old bulk install handler');
  assert(generated.includes(Buffer.from('NATIVE_WORKER_EDITION_STATUS'))&&generated.includes(Buffer.from('QUEUE_REVIEW')),'Keep edition handshake and real review queue');
  await fs.writeFile(path.join(target,'receipt.json'),JSON.stringify(receipt,null,2)+'\n');
  return receipt;
}

if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
  assert(process.argv[2]&&process.argv[3]&&process.argv[4],'Pass cohort JSON, actual compiled shell and a fresh private output directory');
  const receipt=await compileNativeWorkerEdition({cohortFile:process.argv[2],shellRoot:process.argv[3],output:process.argv[4],previousShell:process.argv[5],olderShell:process.argv[6]});
  console.log(JSON.stringify({shellFiles:receipt.shellFiles,shellBytes:receipt.shellBytes,sourceCohort:receipt.sourceCohort,actualBundleExitCode:receipt.bundleTerminal.actualExitCode,installed:false,published:false}));
}
