import fs from'node:fs/promises';import crypto from'node:crypto';import{spawn}from'node:child_process';
const run=process.argv[2]||String(Date.now());if(!/^[\w-]+$/.test(run))throw Error('Invalid owned run');const dir='.local/learnerStudy',receipts=[];
for(const [command,args,name]of [['node',['scripts/learnerStudyCandidates.mjs'],'candidates'],['./node_modules/.bin/vitest',['run','src/services/learnerStudy.test.js','src/components/Opening/LearnerStudyPanel.test.jsx','--maxWorkers=1'],'tests'],['node',['scripts/learnerStudySourceProof.mjs'],'source']]){
 const output=dir+'/'+run+'-'+name+'.log',f=await fs.open(output,'w'),started=new Date().toISOString(),actualExit=await new Promise((resolve,reject)=>{const p=spawn(command,args,{stdio:['ignore',f.fd,f.fd]});p.on('error',reject);p.on('exit',resolve);});await f.close();
 receipts.push({command,args,actualExit,started,finished:new Date().toISOString(),output,sha256:crypto.createHash('sha256').update(await fs.readFile(output)).digest('hex')});await fs.writeFile(dir+'/check-tools.json',JSON.stringify(receipts,null,2)+'\n');console.log(JSON.stringify(receipts.at(-1)));if(actualExit!==0)process.exit(actualExit||1);
}
