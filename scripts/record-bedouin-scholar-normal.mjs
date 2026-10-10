import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {normalEvidenceDir}from'./normal-evidence-paths.mjs';
import {withBedouinScholarArtFault}from'./bedouin-scholar-art-fault-server.mjs';
const profile=process.env.GOGO_PROFILE||'reader',out=normalEvidenceDir('bedouin-scholar',profile);await fs.mkdir(out,{recursive:true});
await withBedouinScholarArtFault(async({base,control,hits})=>{
 process.env.GOGO_BASE_URL=base;process.env.GOGO_SCHOLAR_FAULT_URL=control;
 try{await import('./verify-bedouin-scholar.mjs');assert(hits.length>0);await fs.writeFile(out+'/http-art-fault.json',JSON.stringify({actualHttp404ImageRequests:hits},null,2)+'\n');await fs.writeFile(out+'/exit-code.txt','0\n');}catch(e){await fs.writeFile(out+'/exit-code.txt','1\n');throw e;}
});
