import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {normalEvidenceDir} from './normal-evidence-paths.mjs';
import {withMountainShelterArtFault} from './mountain-shelter-art-fault-server.mjs';
const profile=process.env.GOGO_PROFILE||'reader',out=normalEvidenceDir('mountain-shelter',profile);await fs.mkdir(out,{recursive:true});
await withMountainShelterArtFault(async({base,control,hits})=>{
 process.env.GOGO_BASE_URL=base;process.env.GOGO_SHELTER_FAULT_URL=control;
 try{await import('./verify-mountain-shelter.mjs');assert(hits.length>0);await fs.writeFile(out+'/http-art-fault.json',JSON.stringify({actualHttp404ImageRequests:hits,asset:'shelter-court-frame.png',purpose:'Opening image-failure recovery preserves completed Shelter normal saves.'},null,2)+'\n');await fs.writeFile(out+'/exit-code.txt','0\n');}catch(e){await fs.writeFile(out+'/exit-code.txt','1\n');throw e;}
},{upstream:process.env.GOGO_SHELTER_UPSTREAM||'http://127.0.0.1:3133'});
