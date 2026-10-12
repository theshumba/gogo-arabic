// External recorder owns this complete Node source-test child, separate from real browser journeys.
import {spawn} from 'node:child_process';
const child=spawn(process.execPath,['--test','scripts/palaceEndingRegistration.test.mjs'],{stdio:'inherit'});
const status=await new Promise((resolve,reject)=>{child.once('error',reject);child.once('exit',(code,signal)=>resolve({code,signal}));});
process.exitCode=status.code??1;
