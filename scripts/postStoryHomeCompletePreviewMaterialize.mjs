// Append only six existing authored household rows. No grounds, voices or game source are rebuilt.
import fs from 'node:fs/promises';import path from 'node:path';import assert from 'node:assert/strict';import {spawnSync} from 'node:child_process';import {fileURLToPath} from 'node:url';
import {ROOT,OUT,pin,read,ref,writeNew,capacity,sha} from './postStoryHomeCompletePreviewCompose.mjs';
export async function materializeHome(sourceRef){const source=JSON.parse(await pin(sourceRef));assert(sourceRef.path.startsWith(OUT+'/compositions/'));assert.equal(source.totalMaps,384);assert.equal(source.totalCastRows,388);assert.equal(source.homeAtlasMaterialized,false);await capacity(4194304);
 const dir=path.posix.dirname(sourceRef.path),intake=source.homeAtlasIntake;await pin({path:intake.parent.candidate,sha256:intake.parent.sha256});await pin({path:intake.home.file,sha256:intake.home.sha256});
 const home=JSON.parse(await pin(source.homeMediaManifest)),roleIDs=home.atlas.rows.slice(-6);assert.deepEqual(intake.homeRoleIDs,roleIDs);const target=dir+'/generated-media/people-cohort-388.png';await assert.rejects(fs.access(path.join(ROOT,target)),{code:'ENOENT'});
 const python=String.raw`import sys,json,hashlib,os
from pathlib import Path
from PIL import Image
root=Path.cwd();request=json.loads(sys.argv[1]);old=Image.open(root/request['parent']).convert('RGBA');home=Image.open(root/request['home']).convert('RGBA');assert old.size==(256,382*24);assert home.size==(256,229*24)
atlas=Image.new('RGBA',(256,388*24));atlas.paste(old,(0,0));roles=[]
for offset,role in enumerate(request['roles']):
 index=request['homeRows'].index(role);crop=home.crop((0,index*24,256,(index+1)*24));atlas.paste(crop,(0,(382+offset)*24));assert atlas.crop((0,(382+offset)*24,256,(383+offset)*24)).tobytes()==crop.tobytes();roles.append({'role':role,'sourceRow':index,'targetRow':382+offset,'exactAuthoredRGBA':True})
assert atlas.crop((0,0,256,382*24)).tobytes()==old.tobytes();s=os.statvfs(root);assert s.f_bavail*s.f_frsize>=1610612736+4194304
file=root/request['target'];file.parent.mkdir(parents=True,exist_ok=True);assert not file.exists();atlas.save(file)
print(json.dumps({'rows':roles,'bytes':file.stat().st_size,'sha256':hashlib.sha256(file.read_bytes()).hexdigest(),'prior382RGBA_SHA256':hashlib.sha256(old.tobytes()).hexdigest(),'newPrefixRGBA_SHA256':hashlib.sha256(atlas.crop((0,0,256,382*24)).tobytes()).hexdigest(),'width':256,'height':388*24}))`;
 const request={parent:intake.parent.candidate,home:intake.home.file,roles:roleIDs,homeRows:home.atlas.rows,target},startedAtUTC=new Date().toISOString(),r=spawnSync('python3',['-c',python,JSON.stringify(request)],{cwd:ROOT,encoding:'utf8',maxBuffer:1048576});
 const tool=await writeNew(dir+'/home-atlas-materialize-child.json',{sourceOnly:true,source:sourceRef,command:'python3 exact six authored household row append',actualChildPID:r.pid,actualExitCode:r.status,actualSignal:r.signal,startedAtUTC,finishedAtUTC:new Date().toISOString(),stdout:r.stdout,stderr:r.stderr,sourceOnlyMaterialization:true,actualApplication:false,actualBuild:false,actualPlayed:false});assert.equal(r.status,0,r.stderr);assert.equal(r.signal,null);
 const proof=JSON.parse(r.stdout),atlas={destination:intake.target,candidate:target,sha256:proof.sha256,bytes:proof.bytes,width:256,height:388*24,prior382RGBAExact:true,homeRoleRows:proof.rows,sourceOnly:true};await pin({path:target,sha256:atlas.sha256});assert.equal(proof.prior382RGBA_SHA256,proof.newPrefixRGBA_SHA256);
 const layerSource=JSON.parse(await read(dir+'/layer-source-overlay.json'));const full={...source,media:[...source.media,atlas],homeAtlasMaterialized:true,mediaMaterializedPrivately:true,homeAtlasProof:{...proof,child:tool},actualBuild:false,actualPlayed:false},layer={...layerSource,media:[...layerSource.media,atlas],homeAtlasMaterialized:true,mediaMaterializedPrivately:true,homeAtlasProof:{...proof,child:tool},actualBuild:false,actualPlayed:false};
 const overlay=await writeNew(dir+'/overlay.json',full),layerRef=await writeNew(dir+'/layer-overlay.json',layer);return{overlay,layer:layerRef,atlas:await ref(target),sourceOnly:true,actualBuild:false,actualPlayed:false};}
if(process.argv[1]===fileURLToPath(import.meta.url)){assert.equal(process.argv.length,4);console.log(JSON.stringify(await materializeHome({path:process.argv[2],sha256:process.argv[3]})));}
