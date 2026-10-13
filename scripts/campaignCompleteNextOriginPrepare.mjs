import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {ROOT,pin,ref,physical,stable,sha,requireCapacity} from './campaignCompletePreviewCore.mjs';

const previous={path:'.local/campaignCompletePlayableEntry/entry-v2/entry-descriptor.json',sha256:'cf73849d13cef156a233cb1ea117d7ff96520be9f06e6d54fe9263389b2bae26'};
const controller={path:'.local/campaignCompleteControllerAccess/controller-access-v1/layer-overlay.json',sha256:'d281c231514d4e545fb5b8e84c3beaa3e3408cedc64abd09119f780f38db6d23'};
const oldBootstrap={path:'.local/campaignCompleteNativeEdition/preparations/full384-native-03/source/src/services/campaignCompleteNativeEditionBootstrap.js',sha256:'140a1e1a415c4f69dcf2d106bf4c8839f9bae1ef0237db3f083f7632d3479786'};
const directory='.local/campaignCompletePlayableProduct/next-origin/3250-v1';
const origins=['http://127.0.0.1:3250'];
const startedAtUTC=new Date().toISOString();
await assert.rejects(fs.access(physical(directory)),{code:'ENOENT'});
await requireCapacity(2*1024*1024);
const parent=JSON.parse(await pin(previous)),input=JSON.parse(await pin(controller));
await pin(parent.bootstrap);await pin(parent.entry);await pin(parent.template);
const template=await import(pathToFileURL(physical(parent.template.path)).href);
const write=async(file,bytes)=>{await requireCapacity(bytes.length);await fs.mkdir(path.dirname(physical(file)),{recursive:true});await fs.writeFile(physical(file),bytes,{flag:'wx'});return ref(file);};
const json=(file,value)=>write(file,Buffer.from(stable(value)));
const boot=await write(directory+'/bootstrap.js',Buffer.from(template.campaignCompletePlayableEntryBootstrapSource(origins)));
const original=(await pin(oldBootstrap)).toString(),from='"http://127.0.0.1:3248"',to='"http://127.0.0.1:3250"';
assert.equal(original.split(from).length,2,'Exactly one fixed origin must be replaced');
const text=original.replace(from,to);
assert.equal(text.replace(to,from),original,'The source change must be only the fixed loopback origin');
const candidate=await write(directory+'/source/src/services/campaignCompleteNativeEditionBootstrap.js',Buffer.from(text));
const row={file:'src/services/campaignCompleteNativeEditionBootstrap.js',candidate:candidate.path,beforeSHA256:oldBootstrap.sha256,afterSHA256:candidate.sha256};
const layer=await json(directory+'/layer-overlay.json',{schemaVersion:1,baseProposalSHA256:'429f6549e17dca808184100c7faaa38089b0dc09f69e46549bb13aa8cd3c58c0',label:'Separate3250 loopback origin preserving the running3248 game',files:[row],media:[],sourceOnly:true,published:false});
const world=input.files.find(row=>row.file==='src/components/Opening/OpeningWorld.jsx');assert(world);await pin({path:world.candidate,sha256:world.afterSHA256});
const descriptor={...parent,startedAtUTC,finishedAtUTC:new Date().toISOString(),actualChildPID:process.pid,directory,parentEntry:previous,controllerLayer:controller,layer,bootstrap:boot,
  world:await ref(world.candidate),constructor:await ref('scripts/campaignCompleteNextOriginPrepare.mjs'),origins,
  nativeGate:{...parent.nativeGate,sourceLayer:layer},rootCompilerContract:{...parent.rootCompilerContract,bootstrapBytesUnchanged:false},
  sourceEdits:[{file:row.file,beforeText:from,afterText:to}],storage:'Existing normal/demo keys and IndexedDB separation on3250; the live3248 origin and its saves remain untouched.',
  actualProductCompiled:false,actualNativeInstallation:false,actualOfflineAcceptance:false,actualPlayerAcceptance:false,testsRun:false,browserLaunches:0,playThroughs:0,published:false};
delete descriptor.html;
const entry=await json(directory+'/entry-descriptor.json',descriptor);
const receipt=await json(directory+'/construction-receipt.json',{schemaVersion:1,actualChildPID:process.pid,startedAtUTC,finishedAtUTC:new Date().toISOString(),parentEntry:previous,controllerLayer:controller,originalBootstrap:oldBootstrap,originLayer:layer,entryDescriptor:entry,newBootstrap:boot,onlyOriginChanged:true,owner3248Preserved:true,newMediaBytes:0,testsRun:false,browserLaunches:0,published:false});
console.log(JSON.stringify({entryDescriptor:entry,originLayer:layer,bootstrap:boot,nativeBootstrap:candidate,construction:receipt,published:false}));
