import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {pin,ref,physical,stable,requireCapacity} from './campaignCompletePreviewCore.mjs';

const parentRef={path:'.local/campaignCompletePlayableProduct/next-origin/3250-v1/entry-descriptor.json',sha256:'e0da063f2c6bd0bc7cb4fb4fd4cbcb42defed6ccd53b8a16848ceacafe211e8d'};
const menuRef={path:'.local/campaignCompleteControllerMenu/controller-menu-v2/layer-overlay.json',sha256:'2ad4be8032782f3b73c657d89461bc059ca632519241546a3e97173e52c792cc'};
const tailRef={path:'.local/campaignCompleteControllerMenu/controller-menu-v2/bootstrap/controller-menu-bootstrap-tail.js',sha256:'6826d61bece0a28b0598157132f9d9a60e38b2422b52422fdc12228e85374445'};
const directory='.local/campaignCompletePlayableProduct/next-origin/3250-v2';
await assert.rejects(fs.access(physical(directory)),{code:'ENOENT'});await requireCapacity(1024*1024);
const parent=JSON.parse(await pin(parentRef)),menu=JSON.parse(await pin(menuRef));
const write=async(file,bytes)=>{await fs.mkdir(path.dirname(physical(file)),{recursive:true});await fs.writeFile(physical(file),bytes,{flag:'wx'});return ref(file);};
const bootstrap=await write(directory+'/bootstrap.js',Buffer.concat([await pin(parent.bootstrap),Buffer.from('\n'),await pin(tailRef)]));
const descriptor={...parent,parentOriginDescriptor:parentRef,menuLayer:menuRef,bootstrapTail:tailRef,directory,bootstrap,
  constructor:await ref('scripts/campaignCompleteNextMenuOriginPrepare.mjs'),startedAtUTC:new Date().toISOString(),finishedAtUTC:new Date().toISOString(),actualChildPID:process.pid};
for(const[key,file]of Object.entries({world:'src/components/Opening/OpeningWorld.jsx',application:'src/components/Opening/CampaignCompletePlayableApplication.jsx',shell:'src/components/Opening/CampaignCompletePlayableEntry.jsx',css:'src/components/Opening/CampaignCompletePlayableEntry.css'})){
  const row=menu.files.find(row=>row.file===file);if(row){await pin({path:row.candidate,sha256:row.afterSHA256});descriptor[key]=await ref(row.candidate);}
}
const entry=await write(directory+'/entry-descriptor.json',Buffer.from(stable(descriptor)));
console.log(JSON.stringify({entryDescriptor:entry,originLayer:parent.layer,menuLayer:menuRef,bootstrap,testsRun:false,browserLaunches:0,published:false}));
