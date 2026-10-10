import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {normalEvidenceDir} from './normal-evidence-paths.mjs';
import {withMountainHearthArtFault} from './mountain-hearth-art-fault-server.mjs';
const profile=process.env.GOGO_PROFILE||'reader',out=normalEvidenceDir('mountain-hearth',profile);await fs.mkdir(out,{recursive:true});
await withMountainHearthArtFault(async({base,control,hits})=>{
 process.env.GOGO_BASE_URL=base;process.env.GOGO_HEARTH_FAULT_URL=control;
 try{await import('./verify-mountain-hearth.mjs');assert(hits.length>0);await fs.writeFile(out+'/http-art-fault.json',JSON.stringify({actualHttp404ImageRequests:hits,asset:'hearth-meal-table.png',purpose:'Opening image-failure recovery preserves completed Hearth normal saves.'},null,2)+'\n');await fs.writeFile(out+'/exit-code.txt','0\n');}catch(e){await fs.writeFile(out+'/exit-code.txt','1\n');throw e;}
});
