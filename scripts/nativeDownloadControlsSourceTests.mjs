import {spawnSync} from 'node:child_process';import assert from 'node:assert/strict';import path from 'node:path';
const ROOT=path.resolve(import.meta.dirname,'..'),phase=process.env.NATIVE_DOWNLOAD_CONTROLS_PRODUCT_PHASE;assert(['before','after'].includes(phase));
const files=['scripts/nativeDownloadControlsProduct.test.mjs',...(phase==='after'?['scripts/nativeDownloadControlsGate.test.mjs']:[])];
for(const file of files){const r=spawnSync(process.execPath,['--test',file],{cwd:ROOT,env:process.env,stdio:'inherit'});if(r.error)throw r.error;if(r.status!==0){process.exitCode=r.status||1;break;}assert.equal(r.signal,null);}
