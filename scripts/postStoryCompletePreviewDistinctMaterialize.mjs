import fs from 'node:fs/promises';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {ROOT,OUT,read,json,sha,write} from './postStoryCompletePreviewCompose.mjs';

export const DISTINCT_OUT=OUT+'/distinct';
export const ORIGINAL_SOURCE_SHA='36aa576f29aa865838993ca19c43d04adba4c1cc314f5b828d75e4d148a4963a';
export const ORIGINAL_PROOF_SHA='ff7ddda41a99245b7bb3ca5990d8d30338e2a5550ae9039949d4cfa1d2aefd89';
export const ORIGINAL_MATERIALIZER_SHA='b8a5c4468676b6b39a09ba6b01166dbd4240e3792adec6da215f2d5229e9cb39';
export const ORIGINAL_PLACEMENTS_SHA='d5cd60c0abad3984e821c49b7d180256516842ca4e59214f85bca3ec31580847';
const DIRECTIONS=['down','left','right','up'];
export class DistinctRefusal extends Error{constructor(code,message){super(message);this.name='DistinctRefusal';this.code=code;}}
const demand=(value,code,message)=>{if(!value)throw new DistinctRefusal(code,message);};

export function validateCastDeclarations(cast,allowedRoles){
 demand(cast?.schemaVersion===1&&cast.sourceOnly===true,'CAST_SCHEMA','Original cast source declaration is required');
 demand(!cast.actualBuild&&!cast.actualPlayed&&!cast.ownerAcceptance&&!cast.qualifiedAcceptance,'CAST_ACCEPTANCE','A source manifest cannot grant player or review acceptance');
 demand(Array.isArray(cast.rows)&&cast.rows.length===84&&new Set(cast.rows.map(r=>r.role)).size===84,'CAST_ROLE_SET','Exactly84 unique original role rows are required');
 demand(cast.rows.every(r=>allowedRoles.has(r.role))&&allowedRoles.size===84,'CAST_ROLE_SET','Only the84 original placeholder roles are replaceable');
 demand(new Set(cast.rows.map(r=>r.candidate+':'+r.sourceRow)).size===84,'CAST_PIXEL_ROW_SET','Each role needs its own declared original bitmap row');
 for(const r of cast.rows){
  demand(r.candidate?.startsWith('.local/postStoryDistinctCast/')&&!r.candidate.includes('..')&&r.candidate.endsWith('.png'),'CAST_CANDIDATE_SCOPE','Cast pixels must remain within the declared private original-art scope');
  demand(/^[a-f0-9]{64}$/.test(r.sha256),'CAST_FILE_PIN','Exact cast bitmap pin is required');
  demand(r.frameWidth===16&&r.frameHeight===24&&r.columns===16&&r.placeholder===false&&Number.isInteger(r.sourceRow)&&r.sourceRow>=0,'NATIVE_FRAME_SCHEMA','Use sixteen16x24 frames across a256px original row');
 }
 const a=cast.sourceAdapter;
 demand(a?.file==='src/data/oasis/postStoryDistinctCastGrips.js'&&a.candidate?.startsWith('.local/postStoryDistinctCast/')&&!a.candidate.includes('..')&&a.candidate.endsWith('.js')&&/^[a-f0-9]{64}$/.test(a.sha256)&&a.exportName==='postStoryDistinctCastGrip','GRIP_SCHEMA','The exact per-frame Merchants Island grip adapter is required');
 return cast;
}
export function validatePNGHeader(bytes,row){
 demand(bytes.length>=33&&bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))&&bytes.subarray(12,16).toString()==='IHDR','PNG_NATIVE_SCHEMA','A real original PNG is required');
 const width=bytes.readUInt32BE(16),height=bytes.readUInt32BE(20);
 demand(width===256&&height%24===0&&height>row.sourceRow*24,'PNG_NATIVE_SCHEMA','Original sheet dimensions must contain the declared native row');
 return {width,height};
}
export function collectMerchantGrips(accessor){
 demand(typeof accessor==='function','GRIP_EXPORT','The declared grip accessor is required');const result={};
 for(const goods of ['dates','cloth'])for(const dir of DIRECTIONS)for(let frame=0;frame<4;frame++){
  const grip=accessor('merchantsIslandnada',goods,dir,frame);
  demand(grip&&Number.isInteger(grip.x)&&Number.isInteger(grip.y)&&grip.x>=-32&&grip.x<=32&&grip.y>=-16&&grip.y<=40&&['front','back'].includes(grip.layer),'GRIP_GEOMETRY','Every actual held prop needs a native directional frame anchor');
  result[goods+':'+dir+':'+frame]={x:grip.x,y:grip.y,layer:grip.layer};
 }
 return result;
}
export function distinctCarrySource(prior){
 demand(prior.includes("export function merchantsIslandCarry(t,map,dir='down')"),'CARRY_SOURCE_ABI','The exact original carry signature is required');
 demand(prior.includes('!MERCHANTS_ISLAND_HELD_GRIPS[dir]')&&prior.includes('grip:MERCHANTS_ISLAND_HELD_GRIPS[dir]'),'CARRY_SOURCE_ABI','The original native fixed-grip source is required');
 demand(prior.includes("carry=t&&person?merchantsIslandCarry(t,scene.map.id,person.dir||'down'):null"),'CARRY_SOURCE_ABI','The actual visible actor carry path is required');
 demand(prior.includes('export function merchantsIslandCarryShown(scene,t)'), 'CARRY_SOURCE_ABI','The actual shown-prop callback is required');
 let next="import {postStoryDistinctCastGrip} from './postStoryDistinctCastGrips.js';\n"+prior;
 next=next.replace("export function merchantsIslandCarry(t,map,dir='down')","export function merchantsIslandCarry(t,map,dir='down',frame=0)");
 next=next.replace('!MERCHANTS_ISLAND_HELD_GRIPS[dir]','!postStoryDistinctCastGrip(\'merchantsIslandnada\',goods,dir,frame)');
 next=next.replace('grip:MERCHANTS_ISLAND_HELD_GRIPS[dir]',"grip:postStoryDistinctCastGrip('merchantsIslandnada',goods,dir,frame)");
 next=next.replace("carry=t&&person?merchantsIslandCarry(t,scene.map.id,person.dir||'down'):null","actorFrame=Number(scene?.peopleArts?.get(person?.id)?.frame?.name),carry=t&&person&&Number.isInteger(actorFrame)&&actorFrame>=0&&Math.floor(actorFrame/16)===Math.floor(person.frame/16)?merchantsIslandCarry(t,scene.map.id,person.dir||'down',actorFrame%4):null");
 next=next.replace("c=person&&merchantsIslandCarry(t,scene.map.id,person.dir||'down'),art=", "actorFrame=Number(scene?.peopleArts?.get(person?.id)?.frame?.name),c=person&&Number.isInteger(actorFrame)&&merchantsIslandCarry(t,scene.map.id,person.dir||'down',actorFrame%4),art=");
 const shownStart=next.indexOf('export function merchantsIslandCarryShown(scene,t)');
 next=next.slice(0,shownStart)+`export function merchantsIslandCarryShown(scene,t){
 if(scene?.map?.id!=='merchantsIslandwater'||!t?.staged||t.settled)return true;
 const person=scene.map.people.find(p=>p.id==='merchantsIslandnada'),actor=scene.peopleArts?.get(person?.id),actorFrame=Number(actor?.frame?.name),art=scene.merchantsIslandCarryArt;
 if(!person||!actor||actor.visible===false||actor.active===false||actor.texture?.key!=='opening:people'||!Number.isInteger(actorFrame)||actorFrame<0||Math.floor(actorFrame/16)!==Math.floor(person.frame/16))return false;
 const c=merchantsIslandCarry(t,scene.map.id,person.dir||'down',actorFrame%4);
 return Boolean(c&&art&&art.active!==false&&art.visible!==false&&actor.x===person.xPx&&actor.y===person.yPx&&art.texture?.key==='opening:'+c.asset&&art.x===actor.x+c.grip.x&&art.y===actor.y+c.grip.y&&art.depth===person.depth+(c.grip.layer==='front'?1:-1));
}\n`;
 return next;
}
export const NATIVE_SNAPSHOTS=['damascus','cairo','fez','samarkand','granada','starOasis','mountainOfWords','forestOfTales','desertOfSilence','merchantsIsland','fortressOfMemory'];
export function distinctRuntimeSource(prior){
 if(prior.includes('const postStoryNativeSnapshots=')){demand(prior.includes('return postStoryNativeSnapshots[d.key](scene,root,demo,hidden);'),'RUNTIME_SOURCE_ABI','Existing native snapshot successor differs');return prior;}
 demand(prior.includes("if(d.key==='gardenOfHarmony')return gardenOfHarmonyPhysical(scene,[],hidden);"),'RUNTIME_SOURCE_ABI','The exact original native callback switch is required');
 const imports=NATIVE_SNAPSHOTS.map(key=>`import {${key}SceneSnapshot} from './${key}Scene.js';`).join('\n');
 return imports+'\nconst postStoryNativeSnapshots={'+NATIVE_SNAPSHOTS.map(key=>`${key}:${key}SceneSnapshot`).join(',')+'};\n'+prior.replace("if(d.key==='gardenOfHarmony')return gardenOfHarmonyPhysical(scene,[],hidden);", "if(d.key==='gardenOfHarmony')return gardenOfHarmonyPhysical(scene,[],hidden);\n if(postStoryNativeSnapshots[d.key])return postStoryNativeSnapshots[d.key](scene,root,demo,hidden);");
}
export async function distinctPreflight({baseOverlayPath,baseOverlaySHA256,castOverlayPath,castOverlaySHA256}={}){
 demand(baseOverlayPath&&/^[a-f0-9]{64}$/.test(baseOverlaySHA256||''),'BASE_PIN_REQUIRED','Declare the actual default materialized overlay and its exact SHA256');
 demand(castOverlayPath&&/^[a-f0-9]{64}$/.test(castOverlaySHA256||''),'CAST_PIN_REQUIRED','Declare the actual84-row original-art manifest and its exact SHA256');
 demand(sha(await read(OUT+'/source-overlay.json'))===ORIGINAL_SOURCE_SHA&&sha(await read(OUT+'/proof/source-proof.json'))===ORIGINAL_PROOF_SHA&&sha(await read('scripts/postStoryCompletePreviewMaterialize.mjs'))===ORIGINAL_MATERIALIZER_SHA&&sha(await read(OUT+'/proof/placements.json'))===ORIGINAL_PLACEMENTS_SHA,'ORIGINAL_SOURCE_CHANGED','The original380 source graph, placement order, proof and default materializer stay exact');
 const baseBytes=await read(baseOverlayPath);demand(sha(baseBytes)===baseOverlaySHA256,'BASE_PIN','The actual default materialized overlay changed');const base=JSON.parse(baseBytes);
 demand(base.schemaVersion===1&&base.mediaMaterializedPrivately===true&&base.postStoryMaps===80&&base.postStoryCastRoles===96&&base.castPlaceholderRoles===84,'BASE_MEDIA_REQUIRED','Materialize the honest original84-placeholder descendant first');
 demand(!base.actualApplication&&!base.actualBuild&&!base.actualBrowser&&!base.actualPlayed&&!base.ownerAcceptance,'BASE_ACCEPTANCE','A private source parent cannot grant actual application or played acceptance');
 const atlas=base.media.find(r=>r.destination==='assets/opening/people-cohort-382.png');demand(atlas&&sha(await read(atlas.candidate))===atlas.sha256,'BASE_ATLAS_PIN','The actual original382-row atlas is required');
 const bytes=await read(castOverlayPath);demand(sha(bytes)===castOverlaySHA256,'CAST_PIN','The exact original-art manifest changed');const cast=JSON.parse(bytes),inventory=await json(OUT+'/source-inventory.json'),placements=await json(OUT+'/proof/placements.json'),allowedRoles=new Set();
 for(const d of inventory.destinations.filter(d=>d.castPlaceholder))for(const role of Object.keys((await json(d.sourceFixture)).originalRows))allowedRoles.add(role);
 validateCastDeclarations(cast,allowedRoles);
 for(const row of cast.rows){const pixels=await read(row.candidate);demand(sha(pixels)===row.sha256,'CAST_FILE_PIN','Original bitmap changed: '+row.role);validatePNGHeader(pixels,row);const target=placements.peopleRows.indexOf(row.role);demand(target>=286&&!placements.peopleRows[target].startsWith('seaOfInk')&&!placements.peopleRows[target].startsWith('gardenOfHarmony'),'CAST_ROLE_SET','Prior and Sea/Garden roles stay exact');}
 demand(sha(await read(cast.sourceAdapter.candidate))===cast.sourceAdapter.sha256,'GRIP_FILE_PIN','The exact authored hand anchors changed');
 const module=await import(pathToFileURL(path.resolve(ROOT,cast.sourceAdapter.candidate)).href+'?'+cast.sourceAdapter.sha256),grips=collectMerchantGrips(module[cast.sourceAdapter.exportName]);
 const carry=base.files.find(r=>r.file==='src/data/oasis/merchantsIslandCarry.js');demand(carry&&sha(await read(carry.candidate))===carry.afterSHA256,'CARRY_FILE_PIN','The original actual Merchants Island carry source is required');
 const runtime=base.files.find(r=>r.file==='src/data/oasis/postStoryCompletePreviewRuntime.js');demand(runtime&&sha(await read(runtime.candidate))===runtime.afterSHA256,'RUNTIME_FILE_PIN','The original actual physical adapter source is required');
 return {base,baseOverlayPath,baseOverlaySHA256,cast,castOverlayPath,castOverlaySHA256,placements,atlas,grips,carry,carrySource:distinctCarrySource((await read(carry.candidate)).toString()),runtime,runtimeSource:distinctRuntimeSource((await read(runtime.candidate)).toString())};
}
export async function materializeDistinct(options){
 const p=await distinctPreflight(options),capacity=await fs.statfs(ROOT);demand(Number(capacity.bavail)*Number(capacity.bsize)>=1610612736+4194304,'DISK_RESERVE','Preserve the strict1.5GiB product/materializer reserve');
 await fs.mkdir(path.resolve(ROOT,DISTINCT_OUT),{recursive:true});
 const plan={sourceOnly:true,baseOverlay:{file:p.baseOverlayPath,sha256:p.baseOverlaySHA256},castOverlay:{file:p.castOverlayPath,sha256:p.castOverlaySHA256},priorAtlas:p.atlas,rows:p.cast.rows,grips:p.grips,oldSourceOverlaySHA256:ORIGINAL_SOURCE_SHA,oldSourceProofSHA256:ORIGINAL_PROOF_SHA,originalMaterializerSHA256:ORIGINAL_MATERIALIZER_SHA,actualBuild:false,actualPlayed:false,ownerAcceptance:false};await write(DISTINCT_OUT+'/request.json',JSON.stringify(plan,null,2)+'\n');
 const python=String.raw`
from pathlib import Path
from PIL import Image
import json,hashlib,os
root=Path.cwd();out=root/'.local/postStoryCompletePreview/distinct';plan=json.loads((out/'request.json').read_text());places=json.loads((root/'.local/postStoryCompletePreview/proof/placements.json').read_text());sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest();oldpath=root/plan['priorAtlas']['candidate'];assert sha(oldpath)==plan['priorAtlas']['sha256'];old=Image.open(oldpath).convert('RGBA');assert old.size==(256,382*24);sheet=old.copy();replaced=[]
for r in plan['rows']:
 p=root/r['candidate'];assert sha(p)==r['sha256'];original=Image.open(p).convert('RGBA');assert original.width==256 and original.height%24==0;target=places['peopleRows'].index(r['role']);crop=original.crop((0,r['sourceRow']*24,256,(r['sourceRow']+1)*24));assert all(crop.crop((frame*16,0,(frame+1)*16,24)).getbbox() for frame in range(16));sheet.paste(crop,(0,target*24));assert sheet.crop((0,target*24,256,(target+1)*24)).tobytes()==crop.tobytes();replaced.append(target)
assert len(replaced)==84 and len(set(replaced))==84
for index in range(382):
 if index not in replaced:assert sheet.crop((0,index*24,256,(index+1)*24)).tobytes()==old.crop((0,index*24,256,(index+1)*24)).tobytes()
s=os.statvfs(root);assert s.f_bavail*s.f_frsize>=1610612736+4194304;file=out/'people-cohort-382-distinct.png';sheet.save(file);receipt={'sourceOnly':True,'candidate':str(file.relative_to(root)),'sha256':sha(file),'bytes':file.stat().st_size,'changedRows':84,'prior286RGBAExact':True,'seaGarden12RGBAExact':True,'unchangedOtherRows':298,'nativeWidth':256,'nativeHeight':382*24,'castsDistinctSourceArt':84,'castPlaceholderRoles':0,'distinctFinishedCharacterAcceptance':False,'actualBuild':False,'actualPlayed':False,'rightsAcceptance':False,'ownerAcceptance':False};(out/'bitmap-receipt.json').write_text(json.dumps(receipt,indent=2)+'\n');print(json.dumps(receipt))
`;
 const run=spawnSync('python3',['-c',python],{cwd:ROOT,encoding:'utf8',maxBuffer:1024*1024});await write(DISTINCT_OUT+'/tool-receipt.json',JSON.stringify({sourceOnly:true,exit:run.status,stdout:run.stdout,stderr:run.stderr,baseOverlaySHA256:p.baseOverlaySHA256,castOverlaySHA256:p.castOverlaySHA256,actualBuild:false,actualPlayed:false},null,2)+'\n');demand(run.status===0,'BITMAP_SOURCE_FAILURE',run.stderr||'Original bitmap composition failed');
 const bitmap=await json(DISTINCT_OUT+'/bitmap-receipt.json'),files=[...p.base.files],adapter=p.cast.sourceAdapter,sourceFiles=[];
 const snapshots=await Promise.all(NATIVE_SNAPSHOTS.map(async key=>{const file='src/data/oasis/'+key+'Scene.js',old=p.base.files.find(r=>r.file===file),text=(await read(old?.candidate||file)).toString();return {file,text,beforeSHA256:old?.afterSHA256||sha(Buffer.from(text))};}));
 for(const row of [{file:adapter.file,text:(await read(adapter.candidate)).toString(),beforeSHA256:null},{file:p.carry.file,text:p.carrySource,beforeSHA256:p.carry.afterSHA256},{file:p.runtime.file,text:p.runtimeSource,beforeSHA256:p.runtime.afterSHA256},...snapshots]){const candidate=DISTINCT_OUT+'/source/'+row.file;await write(candidate,row.text);const addition={file:row.file,candidate,beforeSHA256:row.beforeSHA256,afterSHA256:sha(Buffer.from(row.text))},old=files.findIndex(r=>r.file===row.file);if(old<0)files.push(addition);else files[old]={...addition,beforeSHA256:p.base.files[old].beforeSHA256};sourceFiles.push(addition);}
 const media=p.base.media.map(r=>r.destination===p.atlas.destination?{...r,candidate:bitmap.candidate,sha256:bitmap.sha256}:r),overlay={...p.base,label:'Private380 source successor with84 original native cast rows and actual-frame hand anchors',files,media,originalPostStoryParent:{file:p.baseOverlayPath,sha256:p.baseOverlaySHA256},distinctCastParent:{file:p.castOverlayPath,sha256:p.castOverlaySHA256},castPlaceholderRoles:0,existingOriginalCastRoles:12,additionalAuthoredOriginalCastRoles:84,distinctFinishedCharacterAcceptance:false,sourceOnly:true,actualApplication:false,actualBuild:false,actualBrowser:false,actualPlayed:false,qualifiedReview:false,nativeHumanRecording:false,rightsAcceptance:false,ownerAcceptance:false};
 await write(DISTINCT_OUT+'/source-delta.json',JSON.stringify({sourceOnly:true,originalSourceOverlaySHA256:ORIGINAL_SOURCE_SHA,baseOverlaySHA256:p.baseOverlaySHA256,rows:sourceFiles,actualApplication:false,actualBuild:false,actualPlayed:false},null,2)+'\n');await write(DISTINCT_OUT+'/overlay.json',JSON.stringify(overlay,null,2)+'\n');
 const inventory={schemaVersion:1,sourceOnly:true,parentOriginalInventorySHA256:sha(await read(OUT+'/source-inventory.json')),baseOverlaySHA256:p.baseOverlaySHA256,castOverlaySHA256:p.castOverlaySHA256,unchangedGroundMedia:p.base.media.filter(r=>r.destination.startsWith('assets/opening/ground-')),originalCastRoles:96,castPlaceholderRoles:0,rows:p.cast.rows.map(r=>({...r,targetRow:p.placements.peopleRows.indexOf(r.role)})),workAnimationAcceptance:false,commuteAnimationAcceptance:false,distinctFinishedCharacterAcceptance:false,actualProductBuild:false,actualBrowser:false,actualPlayed:false,nativeHumanAcceptance:false,qualifiedAcceptance:false,rightsAcceptance:false,ownerAcceptance:false};
 await write(DISTINCT_OUT+'/inventory.json',JSON.stringify(inventory,null,2)+'\n');
 await write(DISTINCT_OUT+'/ready.json',JSON.stringify({sourceOnly:true,overlay:{file:DISTINCT_OUT+'/overlay.json',sha256:sha(await read(DISTINCT_OUT+'/overlay.json'))},bitmap:{file:DISTINCT_OUT+'/bitmap-receipt.json',sha256:sha(await read(DISTINCT_OUT+'/bitmap-receipt.json'))},sourceDelta:{file:DISTINCT_OUT+'/source-delta.json',sha256:sha(await read(DISTINCT_OUT+'/source-delta.json'))},inventory:{file:DISTINCT_OUT+'/inventory.json',sha256:sha(await read(DISTINCT_OUT+'/inventory.json'))},castPlaceholderRoles:0,originalCastRows:96,actualApplication:false,actualBuild:false,actualBrowser:false,actualPlayed:false,qualifiedAcceptance:false,rightsAcceptance:false,ownerAcceptance:false},null,2)+'\n');return overlay;
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){const value=key=>{const i=process.argv.indexOf(key);return i<0?null:process.argv[i+1];};try{const overlay=await materializeDistinct({baseOverlayPath:value('--base-overlay'),baseOverlaySHA256:value('--base-sha'),castOverlayPath:value('--cast-overlay'),castOverlaySHA256:value('--cast-sha')});console.log(JSON.stringify({overlay:DISTINCT_OUT+'/overlay.json',sourceRows:overlay.files.length,castPlaceholderRoles:0,sourceOnly:true,actualPlayed:false}));}catch(error){console.error(JSON.stringify({refusal:error.code||'SOURCE_EXCEPTION',message:error.message}));process.exitCode=1;}}
