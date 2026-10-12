// Source/reducer/DOM checks only. The external recorder retains actual child terminal and raw output.
import{spawnSync}from'node:child_process';
const result=spawnSync(process.execPath,['--test','scripts/palaceScholarRegistration.test.mjs'],{stdio:'inherit',env:process.env});if(result.error)throw result.error;process.exitCode=result.status===0&&!result.signal?0:1;
