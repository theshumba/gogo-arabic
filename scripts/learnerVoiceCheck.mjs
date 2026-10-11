import fs from 'node:fs/promises';
import crypto from 'node:crypto';
import { spawn } from 'node:child_process';
const run=process.argv[2]||String(Date.now());if(!/^[\w-]+$/.test(run))throw Error('Invalid owned run ID');
const dir='.local/learnerVoice';await fs.mkdir(dir,{recursive:true});
const commands=[['node',['scripts/learnerVoiceCandidates.mjs'],'candidate-final.log'],['./node_modules/.bin/vitest',['run','src/services/learnerVoice.test.js','src/components/Opening/LearnerVoicePractice.test.jsx','--maxWorkers=1'],'tests-final.log'],['node',['scripts/learnerVoiceSourceProof.mjs'],'source-final.log']];
const receipts=[];
for(const [command,args,file]of commands){
 const output=dir+'/'+run+'-'+file,handle=await fs.open(output,'w');
 const started=new Date().toISOString(),actualExit=await new Promise((resolve,reject)=>{const p=spawn(command,args,{stdio:['ignore',handle.fd,handle.fd]});p.on('error',reject);p.on('exit',code=>resolve(code));});await handle.close();
 receipts.push({command,args,started,finished:new Date().toISOString(),actualExit,output,sha256:crypto.createHash('sha256').update(await fs.readFile(output)).digest('hex')});
 await fs.writeFile(dir+'/check-tools.json',JSON.stringify(receipts,null,2)+'\n');console.log(JSON.stringify(receipts.at(-1)));if(actualExit!==0)process.exit(actualExit||1);
}
