import fs from 'node:fs/promises';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {ROOT,OUT,read,json,sha,write} from './postStoryCompletePreviewCompose.mjs';

// Root invokes this after the source proof is frozen. No production or browser writes.
export async function materialize(){
 const overlay=await json(OUT+'/source-overlay.json'),inventory=await json(OUT+'/source-inventory.json'),proof=await json(OUT+'/proof/source-proof.json');
 if(sha(await read(OUT+'/source-overlay.json'))!==proof.sourceOverlaySHA256)throw Error('Run the bounded source proof for these exact source bytes first');
 if(proof.postStoryMaps!==80||proof.postStoryCastRoles!==96||proof.actualPlayed!==false)throw Error('Invalid explicit source-only composition');
 for(const row of overlay.files)if(sha(await read(row.candidate))!==row.afterSHA256)throw Error('Frozen source changed '+row.file);
 for(const row of overlay.media)if(sha(await read(row.candidate))!==row.sha256)throw Error('Frozen media changed '+row.candidate);
 for(const[file,hash]of Object.entries(inventory.ownerMixedFilePins))if(sha(await read(file))!==hash)throw Error('Owner media changed '+file);
 const stat=await fs.statfs(ROOT);if(Number(stat.bavail)*Number(stat.bsize)<1610612736+4194304)throw Error('Preserve the1.5GiB disk reserve');
 const python=String.raw`
from pathlib import Path
from PIL import Image,ImageDraw
import ast,json,hashlib,os
root=Path.cwd();out=root/'.local/postStoryCompletePreview';generated=out/'generated-media';generated.mkdir(exist_ok=True)
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def reserve():
 s=os.statvfs(root)
 if s.f_bavail*s.f_frsize<1610612736+4194304:raise RuntimeError('Preserve1.5GiB disk reserve')
data=json.loads((out/'proof/placements.json').read_text());inv=json.loads((out/'source-inventory.json').read_text());rows=[];ground_pins=[];prefix=json.loads((root/'.local/palaceEndingRegistration/media-v1/media-candidates.json').read_text())
oldrow=next(r for r in prefix['rows']if r['destination'].endswith('people-cohort-286.png'));oldpath=root/oldrow['candidate'];assert sha(oldpath)==oldrow['sha256'];old=Image.open(oldpath).convert('RGBA');assert old.size==(256,286*24);atlas=Image.new('RGBA',(256,len(data['peopleRows'])*24));atlas.paste(old,(0,0));base=Image.open(root/'public/assets/opening/people.png').convert('RGBA');assert base.size==(256,217*24)
cast_receipts=[]
for d in inv['destinations']:
 fixturepath=root/d['sourceFixture'];fixture=json.loads(fixturepath.read_text());ground_pins.append({'file':d['sourceFixture'],'sha256':sha(fixturepath)})
 maps=[m for m in data['maps'].values()if m['mapId'].split(':')[0]==d['id'] or m['id'].startswith(d['key'])]
 assert len(maps)==5,(d['key'],len(maps))
 if d['groundBuilder']:
  builder=root/d['groundBuilder'];tree=ast.parse(builder.read_text());needed=[node for node in tree.body if isinstance(node,ast.FunctionDef)and node.name in ['image','ground']];assert len(needed)==2
  scope={'Image':Image,'ImageDraw':ImageDraw,'P':fixture['palette'],'ink':fixture['palette']['woodInk'],'OWN':root/d['artRoot'],'ART':root/'public/assets/opening'};exec(compile(ast.Module(body=needed,type_ignores=[]),str(builder),'exec'),scope);ground_pins.append({'file':d['groundBuilder'],'sha256':sha(builder),'functionsReusedExactly':['image','ground']})
  for m in maps:
   reserve();file=generated/('ground-'+m['id']+'.png');ground=scope['ground'](m);assert ground.size==(m['width']*16,m['height']*16);ground.save(file);rows.append({'destination':'assets/opening/'+file.name,'candidate':str(file.relative_to(root)),'sha256':sha(file),'sourceBuilder':d['groundBuilder'],'sourceOnly':True,'width':ground.width,'height':ground.height})
 if d['castPlaceholder']:
  for role,source_row in fixture['originalRows'].items():
   target=data['peopleRows'].index(role);assert target>=286;crop=base.crop((0,source_row*24,256,(source_row+1)*24));atlas.paste(crop,(0,target*24));cast_receipts.append({'role':role,'destination':d['id'],'sourceFile':'public/assets/opening/people.png','sourceRow':source_row,'targetRow':target,'exactRGBAReused':True,'placeholder':True,'distinctFinishedCharacter':False})
 else:
  sheet_path=root/d['artRoot']/'people.png';sheet=Image.open(sheet_path).convert('RGBA');roles=[id for id in data['peopleRows'][286:]if id.startswith(d['key'])];assert len(roles)==6
  ground_pins.append({'file':str(sheet_path.relative_to(root)),'sha256':sha(sheet_path)})
  for role in roles:
   source_row=fixture['peopleRows'].index(role);target=data['peopleRows'].index(role);crop=sheet.crop((0,source_row*24,256,(source_row+1)*24));atlas.paste(crop,(0,target*24));cast_receipts.append({'role':role,'destination':d['id'],'sourceFile':str(sheet_path.relative_to(root)),'sourceRow':source_row,'targetRow':target,'exactRGBAReused':True,'placeholder':False,'distinctFinishedCharacter':False,'ownerAcceptance':False})
assert len(rows)==70;assert len(cast_receipts)==96;assert len({r['targetRow']for r in cast_receipts})==96;assert atlas.crop((0,0,256,old.height)).tobytes()==old.tobytes();reserve();file=generated/'people-cohort-382.png';atlas.save(file);rows.append({'destination':'assets/opening/'+file.name,'candidate':str(file.relative_to(root)),'sha256':sha(file),'width':256,'height':382*24,'preservedPrior286RGBAExact':True,'sourceOnly':True});receipt={'sourceOnly':True,'generatedFiles':len(rows),'generatedGrounds':70,'reusedGrounds':10,'generatedAtlas':1,'generatedBytes':sum((root/r['candidate']).stat().st_size for r in rows),'rows':rows,'sourcePins':ground_pins,'cast':cast_receipts,'castPlaceholderRoles':84,'existingOriginalCastRoles':12,'actualApplication':False,'actualBuild':False,'actualBrowser':False,'actualPlayed':False,'qualifiedAcceptance':False,'nativeHumanAcceptance':False,'rightsAcceptance':False,'ownerAcceptance':False};(out/'media-receipt.json').write_text(json.dumps(receipt,indent=2)+'\n');print(json.dumps({'generatedFiles':len(rows),'generatedBytes':receipt['generatedBytes'],'prefixExact':True}))
`;
 const run=spawnSync('python3',['-c',python],{cwd:ROOT,encoding:'utf8',maxBuffer:1024*1024});
 await write(OUT+'/materialize-tool-receipt.json',JSON.stringify({sourceOnly:true,command:'python3 embedded original native-ground/atlas materializer',exit:run.status,stdout:run.stdout,stderr:run.stderr,sourceOverlaySHA256:proof.sourceOverlaySHA256,actualBuild:false,actualBrowser:false,actualPlayed:false},null,2)+'\n');
 if(run.status!==0)throw Error(run.stderr||'Private media materialization failed');
 const receipt=await json(OUT+'/media-receipt.json'),media=new Map();
 for(const row of [...overlay.media,...receipt.rows]){const prior=media.get(row.destination);if(prior&&prior.sha256!==row.sha256)throw Error('Different media for one exact destination '+row.destination);media.set(row.destination,row);}
 const combined={...overlay,media:[...media.values()],mediaMaterializedPrivately:true,sourceProofSHA256:sha(await read(OUT+'/proof/source-proof.json')),mediaReceiptSHA256:sha(await read(OUT+'/media-receipt.json')),postStoryMaps:80,postStoryCastRoles:96,castPlaceholderRoles:84,existingOriginalCastRoles:12,actualBuild:false,actualPlayed:false};
 await write(OUT+'/overlay.json',JSON.stringify(combined,null,2)+'\n');
 const uniqueBytes=await Promise.all(combined.media.map(async r=>(await fs.stat(path.resolve(ROOT,r.candidate))).size));
 await write(OUT+'/complete-inventory.json',JSON.stringify({...inventory,overlaySHA256:sha(await read(OUT+'/overlay.json')),totalMediaFiles:combined.media.length,totalMediaBytes:uniqueBytes.reduce((a,b)=>a+b,0),generatedMediaBytes:receipt.generatedBytes,all80GroundFilesClosed:true,all96CastFramesClosed:true,all1120AudioFilesClosed:true,castPlaceholderRoles:84,existingOriginalCastRoles:12,sourceOnly:true,acceptance:inventory.acceptance},null,2)+'\n');
 console.log(JSON.stringify({overlay:OUT+'/overlay.json',files:combined.files.length,mediaFiles:combined.media.length,mediaBytes:uniqueBytes.reduce((a,b)=>a+b,0),sourceOnly:true,actualPlayed:false}));
 return combined;
}
if(process.argv[1]&&path.resolve(process.argv[1])===path.resolve(ROOT,'scripts/postStoryCompletePreviewMaterialize.mjs'))await materialize();
