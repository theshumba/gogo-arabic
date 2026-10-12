// Root alone calls the unchanged compiler through one separately pinned namespace successor.
import fs from 'node:fs/promises';
import fsSync from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {registerHooks} from 'node:module';
import {pathToFileURL} from 'node:url';
import {nativeRestoreIntegrationRoot as ROOT,nativeRestoreIntegrationSHA as sha} from './nativeRestoreIntegrationPrepare.mjs';
assert(process.env.NATIVE_RESTORE_ROOT_COMPILE==='1','Root explicitly starts this private direct compile');
const name=process.argv[2];assert(/^[A-Za-z0-9_-]+$/.test(name));
const proposal=JSON.parse(await fs.readFile(path.join(ROOT,'.local/nativeRestoreIntegration/proposal.json'))),row=proposal.toolRows?.[0];assert(row?.file==='scripts/nativeStreamingApplicationCompile.mjs');
assert.equal(sha(await fs.readFile(path.join(ROOT,row.beforePath))),row.beforeSHA256);assert.equal(sha(await fs.readFile(path.join(ROOT,row.candidate))),row.afterSHA256);
const canonical=pathToFileURL(path.join(ROOT,row.file)).href,loaded=[];
const hook=registerHooks({load(url,context,next){if(url!==canonical)return next(url,context);assert.equal(sha(fsSync.readFileSync(path.join(ROOT,row.beforePath))),row.beforeSHA256);const bytes=fsSync.readFileSync(path.join(ROOT,row.candidate));assert.equal(sha(bytes),row.afterSHA256);loaded.push(row);return{format:'module',source:bytes.toString(),shortCircuit:true};}});
try{const {compileNativeStreamingApplication}=await import('./nativeStreamingApplicationCompile.mjs');const result=await compileNativeStreamingApplication(name);assert.equal(loaded.length,1);console.log(JSON.stringify({...result,compilerSuccessorLoaded:loaded,originalCompilerUnchanged:true,published:false}));}finally{hook.deregister();}
