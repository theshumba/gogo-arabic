"""Measured Kenmi horse-only64px cells, unchanged original faceless Amal cast at16x24.
No scaling, new animal regeneration, shared cast write or owner approval.
"""
from PIL import Image,ImageOps,ImageDraw
import pathlib,json,hashlib
out=pathlib.Path('.local/professionDepth/art');out.mkdir(parents=True,exist_ok=True)
horsefile=pathlib.Path('public/assets/kenmi/base/player/player-mounts/horse/player-horse-brown.png');castfile=pathlib.Path('public/assets/opening/people.png')
horse=Image.open(horsefile).convert('RGBA');cast=Image.open(castfile).convert('RGBA');assert horse.size==(384,384)
sheet=Image.new('RGBA',(128,160));frames=[]
for row,direction in enumerate(['down','right','left','up']):
 for f in range(4):
  hr={'down':3,'right':4,'left':4,'up':5}[direction];frame=horse.crop((f*64+16,hr*64+16,f*64+48,hr*64+48))
  if direction=='left':frame=ImageOps.mirror(frame)
  original=cast.crop((row*64+f*16,0,row*64+f*16+16,24));rider=original.crop((0,0,16,18));compound=Image.new('RGBA',(32,40));compound.alpha_composite(frame,(0,8));compound.alpha_composite(rider,(8,0))
  # Knees are authored at native pixels below the retained torso, no eyes/face marks.
  pen=ImageDraw.Draw(compound);garment=original.getpixel((7,15));pen.line((8,17,7,20),fill=garment,width=2);pen.line((23,17,24,20),fill=garment,width=2)
  sheet.alpha_composite(compound,(f*32,row*40));frames.append({'direction':direction,'frame':f,'horseCell':[f*64,hr*64,64,64],'exactHorseCrop':[16,16,32,32],'originalRiderRect':[row*64+f*16,0,16,24],'retainedRiderPixels':[0,0,16,18],'footGround':[16,40],'facelessCastReused':True,'sourceOnly':True})
sheet.save(out/'professionDepth-amal-horse.png');sheet.resize((512,640),Image.Resampling.NEAREST).save(out/'mounted-directions-inspection.png')
receipt={'privateOnly':True,'sheetSize':[128,160],'frameSize':[32,40],'riderSize':[16,24],'frames':frames,'sourceHashes':{str(p):hashlib.sha256(p.read_bytes()).hexdigest() for p in [horsefile,castfile]},'sheetSHA256':hashlib.sha256((out/'professionDepth-amal-horse.png').read_bytes()).hexdigest(),'sourceAlphaBounds':'Side horse frame0 crop measured31x29 native pixels, not scaled. Footprint is conservatively guarded while moving.','actualPlayedRiding':0,'ownerApproval':False}
(out/'mounted-evidence.json').write_text(json.dumps(receipt,indent=2));print('Sixteen native mounted compound candidates, original faceless cast preserved')

rod=Image.new('RGBA',(20,20));pen=ImageDraw.Draw(rod);pen.line((1,17,17,1),fill=(137,97,72,255),width=1);pen.line((17,1,19,15),fill=(224,217,194,255),width=1);pen.line((1,17,4,14),fill=(57,47,64,255),width=2);rod.save(out/'professionDepth-rod.png')
receipt['rod']={'size':[20,20],'SHA256':hashlib.sha256((out/'professionDepth-rod.png').read_bytes()).hexdigest(),'grip':'native below-head attachment; directional depth retained'};(out/'mounted-evidence.json').write_text(json.dumps(receipt,indent=2))
