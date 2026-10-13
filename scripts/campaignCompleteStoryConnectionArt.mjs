import fs from 'node:fs/promises';import assert from 'node:assert/strict';import path from 'node:path';import {promisify} from 'node:util';import {execFile} from 'node:child_process';
import {physical,ref,requireCapacity,stable} from './campaignCompletePreviewCore.mjs';
const run=promisify(execFile);
export const campaignCompleteStoryConnectionArtSource=String.raw`
import json, hashlib
from pathlib import Path
from PIL import Image, ImageDraw, ImageColor
import sys
root=Path(sys.argv[1]); data=json.loads((root/'art-input.json').read_text()); out=root/'art'; out.mkdir(exist_ok=True)
media={r['file']:r for r in data['actualMedia']}; receipts=[]; things={'screens':{}}
def digest(b): return hashlib.sha256(b).hexdigest()
def save(name,im,kind='original-native-pixel-art'):
 p=out/name; im.save(p); r={'path':str(p),'sha256':digest(p.read_bytes()),'bytes':p.stat().st_size,'width':im.width,'height':im.height,'kind':kind}; receipts.append(r); return r
def source(file):
 r=media[file];p=Path(r['path']);assert digest(p.read_bytes())==r['sha256'];return Image.open(p).convert('RGBA')
old=source('assets/opening/people-cohort-388.png'); assert old.size==(256,388*24)
atlas=Image.new('RGBA',(256,(388+len(data['rows']))*24));atlas.alpha_composite(old)
# Each direction is a hand-authored native 16 by24 grid. A period is transparency.
down=[
'................','.....HHHHHH.....','....HHHHHHHH....','....HHSSSSHH....','....HHSSSSHH....','.....SSSSSS.....','.....SSSSSS.....','.....CCCCCC.....','....CCCCCCCC....','...SCCCCCCCCS...','...SCCCCCCCCS...','...SCCCCCCCCS...','...SCCCCCCCCS...','....CCCTTCCC....','....CCCTTCCC....','....CCCTTCCC....','....CCCCCCCC....','....CCCCCCCC....','....CCCCCCCC....','.....CCCCCC.....','.....CCCCCC.....','.....PP..PP.....','.....PP..PP.....','.....EE..EE.....']
side=[
'................','.....HHHHHH.....','....HHHHHHHH....','....HHSSSSHH....','....HHSSSSHH....','.....HSSSSS.....','.....HSSSSS.....','.....CCCCCC.....','....CCCCCCCC....','....CCCCCSCC....','....CCCCCSCC....','....CCCCCSCC....','....CCCCCSCC....','.....CCTTCC.....','.....CCTTCC.....','.....CCTTCC.....','.....CCCCCC.....','.....CCCCCC.....','.....CCCCCC.....','.....CCCCCC.....','.....CCCCCC.....','.....PP.PP......','.....PP.PP......','.....EE.EE......']
up=[
'................','.....HHHHHH.....','....HHHHHHHH....','....HHHHHHHH....','....HHHHHHHH....','.....HHHHHH.....','.....HHHHHH.....','.....CCCCCC.....','....CCCCCCCC....','...SCCCCCCCCS...','...SCCCCCCCCS...','...SCCCCCCCCS...','...SCCCCCCCCS...','....CCCTTCCC....','....CCCTTCCC....','....CCCTTCCC....','....CCCTTCCC....','....CCCCCCCC....','....CCCCCCCC....','.....CCCCCC.....','.....CCCCCC.....','.....PP..PP.....','.....PP..PP.....','.....EE..EE.....']
assert all(len(row)==16 for grid in [down,side,up] for row in grid)
tokens={'skin':['#d1ab85','#b88a65','#946648','#704a35','#513a2d'],'cloth':['#476b69','#76586c','#7d6645','#506345','#526b87','#876049','#6b6386','#766f5a'],'head':['#eee3c7','#a99674','#8d5855','#485f68','#69615b'],'edge':'#413e3d','trim':['#b79961','#cabeb0','#849788','#c9a08a']}
cast=[]
for n,c in enumerate(data['identities']):
 palette={'S':tokens['skin'][n%5],'C':tokens['cloth'][n%8],'H':tokens['head'][n%5],'P':tokens['cloth'][n%8],'E':tokens['edge'],'T':tokens['trim'][n%4]}
 frames=[]
 for direction in range(4):
  grid=[down,side,side,up][direction]
  for frame in range(4):
   im=Image.new('RGBA',(16,24)); px=im.load()
   for y,row in enumerate(grid):
    for x,ch in enumerate(row):
     if ch!='.':px[15-x if direction==1 else x,y]=ImageColor.getcolor(palette[ch],'RGBA')
   d=ImageDraw.Draw(im)
   # Headwear silhouettes remain featureless. No eyes, mouths or other face marks.
   style=n%4
   if style==1:d.rectangle((4,1,11,2),fill=palette['T']);d.rectangle((4,5,5,9),fill=palette['H'])
   elif style==2:d.rectangle((3,2,12,3),fill=palette['H']);d.rectangle((10,4,11,10),fill=palette['H'])
   elif style==3:d.rectangle((5,0,10,1),fill=palette['H']);d.rectangle((4,6,5,10),fill=palette['H']);d.rectangle((10,6,11,10),fill=palette['H'])
   if frame in [1,3]:
    # The footstep is authored at native size; no large drawing is resized.
    d.rectangle((5,21,6,23),fill=(0,0,0,0));d.rectangle((9,21,10,23),fill=(0,0,0,0));off=-1 if frame==1 else 1;d.rectangle((5+off,21,6+off,22),fill=palette['P']);d.rectangle((5+off,23,6+off,23),fill=palette['E']);d.rectangle((9-off,21,10-off,22),fill=palette['P']);d.rectangle((9-off,23,10-off,23),fill=palette['E'])
   atlas.alpha_composite(im,(direction*64+frame*16,(388+n)*24));frames.append(digest(im.tobytes()))
 cast.append({'id':c['id'],'row':388+n,'look':data['rows'][n],'style':'own native16x24 faceless grid','headwear':['wrapped scarf','pinned scarf','wrapped cap','long wrap'][style],'skinTone':n%5,'clothPalette':n%8,'frames':frames,'grips':None,'carriedArt':'none','review':'owner/native approval pending'})
assert atlas.crop((0,0,256,388*24)).tobytes()==old.tobytes()
assert len(set(r['frames'][0] for r in cast))==len(cast)
cohort=save('people-cohort-'+str(len(data['parentRows'])+len(data['rows']))+'.png',atlas,'exact-parent-plus-original-cast')
page=save('people-story-supplement-page-3.png',atlas.crop((0,388*24,256,atlas.height)),'additive-native-cast-page')
for name,filed in [('storyConnection-paper.png',False),('storyConnection-filed.png',True)]:
 im=Image.new('RGBA',(16,12));d=ImageDraw.Draw(im);d.rectangle((1,1,14,10),fill='#715d43');d.rectangle((2,2,13,9),fill='#e6d7ad');d.line((4,4,11,4),fill='#806d52');d.line((4,6,11,6),fill='#806d52');d.line((4,8,8,8),fill='#527066' if filed else '#806d52');save(name,im)
def scene(mid,addition):
 base=data['baseMaps'][mid];im=source('assets/opening/ground-'+mid+'.png')
 sprites=base['sprites']+(data['additionMaps'][mid]['sprites'] if addition else [])
 people=base['people']+(data['additionMaps'][mid]['people'] if addition else [])
 for s in sorted(sprites,key=lambda s:s['depth']):
  key=s['asset']; p=out/(key+'.png'); piece=Image.open(p).convert('RGBA') if p.exists() else source('assets/opening/'+key+'.png'); im.alpha_composite(piece,(round(s['x']),round(s['y'])))
 for p in sorted(people,key=lambda p:p['depth']):
  if p.get('poseAsset'):
   piece=source('assets/opening/'+p['poseAsset']+'.png');frame=0;piece=piece.crop((frame*16,0,frame*16+16,24)) if piece.width>16 else piece
  else:
   f=p['frame'];sheet=atlas if addition else old;piece=sheet.crop((f%16*16,f//16*24,f%16*16+16,f//16*24+24))
  im.alpha_composite(piece,(round(p['xPx']),round(p['yPx'])))
 return im,sprites,people
for mid in data['additionMaps']:
 before,_,_=scene(mid,False);after,sprites,people=scene(mid,True);p=data['additionMaps'][mid]['people'][0]
 save('old-'+mid+'.png',before,'existing-native-scene-still');save('new-'+mid+'.png',after,'authored-native-scene-still')
 for kind,w,h in [('phone',22,12),('laptop',30,19),('monitor',40,22)]:
  x=max(0,min(round(p['x']*16-w*8),after.width-w*16));y=max(0,min(round(p['y']*16-h*8),after.height-h*16));crop=after.crop((x,y,x+w*16,y+h*16)).resize((w*64,h*64),Image.Resampling.NEAREST);name=kind+'-'+mid+'.png';save(name,crop,'whole-scene-integer-zoom-still')
  things['screens'][name]={'label':mid+' authored story addition, acceptance pending','squarePx':16,'zoom':4,'camera':[x,y],'things':[{'name':s['objectId'],'kind':'supported-object','x':s['x']/16,'y':s['y']/16,'w':s['width']/16,'h':s['height']/16,'note':s['asset']} for s in sprites]+[{'name':p['id'],'kind':'faceless-person','x':p['xPx']/16,'y':p['yPx']/16,'w':1,'h':1.5,'note':p.get('look','pose')} for p in people]}
things['characters']=cast
(out/'things.json').write_text(json.dumps(things,indent=2))
proof={'schemaVersion':1,'files':receipts,'cohort':cohort,'page':page,'cast':cast,'oldRGBA_SHA256':digest(old.tobytes()),'newPrefixRGBA_SHA256':digest(atlas.crop((0,0,256,388*24)).tobytes()),'oldRoleOrder':data['parentRows'],'newRoleOrder':data['parentRows']+data['rows'],'fullRGBA_SHA256':digest(atlas.tobytes()),'frameWidth':16,'frameHeight':24,'columns':16,'preservedEarlierPixels':True,'existingMapsOnly':True,'grips':'No carried prop is introduced, so no unimplemented held-object grip is claimed.','nativeOwnerApproval':False,'qualifiedAcceptance':False,'rightsAcceptance':False,'sourceOnly':True,'browserRuns':0,'testsRun':False}
(root/'art-evidence.json').write_text(json.dumps(proof,indent=2)+'\n');print(json.dumps({'files':len(receipts),'nativeRows':len(proof['newRoleOrder']),'preservedEarlierPixels':True}))
`;
export async function campaignCompleteStoryConnectionArt(output){assert(output.startsWith('.local/campaignCompleteStoryConnection/')&&!output.includes('..'));await requireCapacity(32*1024*1024);const file=output+'/art-builder.py';await fs.writeFile(physical(file),campaignCompleteStoryConnectionArtSource);const result=await run('python3',[physical(file),output],{cwd:physical(output).split('/.local/')[0],maxBuffer:1024*1024});console.log(result.stdout.trim());const evidence=await ref(output+'/art-evidence.json');console.log(JSON.stringify({evidence}));return evidence;}
if(process.argv[1]?.endsWith('campaignCompleteStoryConnectionArt.mjs'))await campaignCompleteStoryConnectionArt(process.argv[2]);
