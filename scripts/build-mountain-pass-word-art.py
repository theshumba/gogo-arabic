"""Native contextual teaching diagrams, isolated from registered world and owner art."""
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
import hashlib,importlib.util,json,subprocess,sys
ROOT=Path(__file__).resolve().parents[1]
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def module(name,path):
 spec=importlib.util.spec_from_file_location(name,ROOT/path);m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m);return m
def generate(data,art_root,verify_existing=False):
 art=Path(art_root);art.mkdir(parents=True,exist_ok=True);images={}
 maker=module('pass_word_palette','scripts/build-mountain-pass-assets.py')
 p={**data['palette'],**maker.mountain_module().mountain_module().mountain_module().mountain_module().ridge_module().RIDGE_PALETTE}
 for key,meta in data['assets'].items():
  if not key.startswith('pass-word-'):continue
  assert {k:v for k,v in meta.items() if k!='path'}=={'w':32,'h':24,'original':'scripts/build-mountain-pass-word-art.py'},key
  if 'path' in meta:assert meta['path']==f'assets/opening/{key}.png',key
  id=key.removeprefix('pass-word-')
  im=Image.new('RGBA',(32,24));d=ImageDraw.Draw(im)
  def box(b,t='clothWhite',edge='woodInk'):d.rectangle(b,fill=p[t],outline=p[edge] if edge else None)
  def line(b,t='clothBlue',width=1):d.line(b,fill=p[t],width=width)
  def check(x,y,t='clothBlue'):line((x,y+3,x+3,y+6,x+8,y),t,2)
  def card(x,y,w=9,h=10):
   box((x,y,x+w,y+h));line((x+2,y+3,x+w-2,y+3),'woodGrain')
  def arrow(x,y,x2,y2,t='clothBlue'):
   line((x,y,x2,y2),t,2)
   if x2!=x:line((x2-(3 if x2>x else -3),y2-3,x2,y2,x2-(3 if x2>x else -3),y2+3),t)
   else:line((x2-3,y2-(3 if y2>y else -3),x2,y2,x2+3,y2-(3 if y2>y else -3)),t)
  def route():
   line((4,18,12,18,12,7,22,7,22,18,28,18),'woodGrain',2)
   for x,y in [(4,18),(12,7),(22,18)]:box((x-2,y-2,x+2,y+2),'stoneLight','stoneInk')
  def clock(x,y,r=5):
   d.ellipse((x-r,y-r,x+r,y+r),fill=p['clothWhite'],outline=p['woodInk']);line((x,y-r+2,x,y,x+3,y),'woodGrain')
  def door():
   box((8,2,24,22),'stoneLight','stoneInk');box((11,5,21,22),'woodInk',None)
  def person(x,y,t='clothBlue'):
   # Faceless diagram marker; it is never a world cast or an enlarged held prop.
   box((x+2,y,x+5,y+4),'clothWhite');box((x,y+5,x+7,y+11),t);line((x+1,y+12,x+1,y+15),'woodInk');line((x+6,y+12,x+6,y+15),'woodInk')
  if id=='tansiq':
   for x in [2,12,22]:card(x,2,7,8);line((x+3,11,x+3,17,15,17))
   check(12,16)
  elif id=='tawdih':card(2,3,10,16);line((5,8,9,8),'clothRed');arrow(14,12,20,12);card(22,3,7,16);line((24,10,27,10));line((24,14,27,14),'clothRed')
  elif id=='khulasa':
   for x in [2,12,22]:card(x,2,7,8)
   line((4,13,4,17,27,17,27,13));box((10,19,21,22),'clothBlue')
  elif id=='takid':card(2,3,12,17);card(17,3,12,17);clock(8,9,3);clock(23,9,3);check(5,14);check(20,14)
  elif id=='istilam':card(1,6,10,11);arrow(13,11,21,11);box((22,13,30,16),'woodLight');line((24,10,24,12,30,12),'woodGrain')
  elif id in ['mamarr','ubur','maabar']:
   for x in [2,24]:box((x,2,x+5,22),'stoneShade','stoneInk');line((x+1,9,x+4,9),'stoneLight');line((x+1,16,x+4,16),'stoneLight')
   line((15,2,15,21),'woodLight',2)
   if id=='ubur':arrow(18,20,18,3)
   elif id=='maabar':box((9,8,22,15),'clothWhite');line((15,9,15,14),'clothBlue',2)
  elif id=='marhala':
   for x in [2,12,22]:card(x,6,7,12)
   box((11,4,21,20),'clothBlue',None);card(12,6,7,12)
  elif id=='mahatta':
   box((3,7,28,22),'stoneLight','stoneInk');d.polygon([(1,8),(15,1),(30,8)],fill=p['roof'],outline=p['roofInk']);box((13,12,20,22),'woodInk');box((6,12,10,16),'sky','stoneInk')
  elif id=='imkan':line((15,22,15,13,5,3),'clothBlue',2);line((15,13,26,3),'woodGrain',2);d.ellipse((22,1,29,8),outline=p['clothBlue']);box((1,1,8,8),'clothWhite')
  elif id=='ihtimal':
   d.ellipse((3,3,15,11),fill=p['stoneShade'],outline=p['stoneInk']);d.ellipse((11,2,24,12),fill=p['stoneShade'],outline=p['stoneInk'])
   for x,y in [(7,15),(15,18),(23,14)]:line((x,y,x-1,y+2))
   line((4,22,27,22),'woodGrain')
  elif id=='mustaqbal':clock(7,12);arrow(14,12,20,12);d.ellipse((22,5,31,19),outline=p['clothBlue'])
  elif id=='wusul':box((21,4,29,20),'stoneLight','stoneInk');arrow(2,15,22,15);box((23,10,27,20),'woodInk')
  elif id=='masuliya':person(3,4);card(21,7,9,13);line((12,14,20,14));check(23,15)
  elif id=='muhimma':
   card(5,1,22,21)
   for y in [6,11,16]:box((8,y,11,y+3),'clothWhite');line((15,y+1,23,y+1),'woodGrain')
  elif id=='tawzi':card(12,1,8,7);line((16,9,16,13,4,13,4,16));line((16,13,28,13,28,16));card(1,17,7,5);card(12,17,7,5);card(23,17,7,5)
  elif id=='ruju':route();arrow(27,3,3,3,'clothRed');line((3,4,3,10),'clothRed',2)
  elif id in ['khuruj','dukhul','madkhal','makhraj']:
   door()
   if id in ['khuruj','dukhul']:arrow(3 if id=='dukhul' else 18,14,18 if id=='dukhul' else 29,14)
   else:line((11,22,21,22),'clothBlue' if id=='madkhal' else 'clothRed',2);arrow(4,19,4,5,'clothBlue') if id=='madkhal' else arrow(28,5,28,19,'clothRed')
  elif id=='suud':line((2,22,10,22,10,16,18,16,18,10,26,10,26,4),'stoneInk',2);arrow(5,17,22,2)
  elif id=='hudur':
   for x in [2,12,22]:person(x,5)
   line((3,22,28,22),'woodGrain')
  elif id=='ikhtiyar':card(2,3,10,17);card(19,3,10,17);check(21,12);line((3,22,29,22),'woodGrain')
  elif id=='ajal':line((2,18,28,18),'woodGrain',2);line((24,5,24,22),'clothRed',2);clock(17,9,5)
  elif id=='mudda':clock(6,8,5);clock(25,8,5);line((5,16,5,21,26,21,26,16));line((10,18,22,18),'woodGrain')
  elif id in ['fajr','ghurub']:
   d.ellipse((11,9 if id=='fajr' else 15,23,21 if id=='fajr' else 27),fill=p['woodLight'],outline=p['woodInk'])
   d.polygon([(0,23),(0,20),(8,13),(16,21),(25,15),(31,21),(31,23)],fill=p['stoneShade'],outline=p['stoneInk'])
   if id=='fajr':
    for x in [8,17,26]:line((x,3,x,6),'woodLight')
   else:line((2,4,10,4),'stoneInk');line((24,5,30,5),'stoneInk')
  elif id=='ithbat':card(3,2,25,20);route();check(19,10);line((6,4,24,4),'clothBlue')
  elif id=='mubadara':person(2,5);arrow(13,13,19,13);card(21,4,9,17);check(23,12)
  elif id=='miad':card(3,2,25,20);clock(16,12,7);check(22,14)
  elif id=='qafila':
   line((1,22,30,22),'woodGrain',2)
   for x,y in [(1,5),(11,3),(21,5)]:person(x,y)
   arrow(25,2,31,2)
  elif id=='jadwal':
   card(2,2,28,20)
   for y in [8,14]:line((3,y,29,y),'woodGrain')
   for x in [12,22]:line((x,3,x,21),'woodGrain')
   clock(7,6,2);clock(7,11,2);clock(7,18,2);check(15,13)
  elif id=='sabab':box((2,7,10,15),'clothRed');arrow(12,11,19,11);card(22,5,8,15);line((4,19,27,19),'woodGrain')
  elif id=='natija':
   for x in [1,10,19]:check(x,2)
   arrow(16,12,16,18);box((4,19,28,22),'clothBlue')
  elif id=='qaida':card(3,2,25,20);route();check(4,8);check(14,12);check(22,8)
  elif id=='hadaf':route();box((23,13,31,22),'clothBlue',None);check(24,15,'clothWhite')
  elif id=='iltizam':card(3,2,12,20);check(5,11);clock(24,8,5);line((18,16,28,16,28,22,19,22),'clothBlue',2)
  else:raise AssertionError(id)
  assert im.getbbox();name=key+'.png'
  if verify_existing:
   existing=Image.open(art/name).convert('RGBA');assert existing.size==im.size and existing.tobytes()==im.tobytes(),key
  else:im.save(art/name)
  images[id]={'file':'assets/'+name,'sha256':sha(art/name),'size':[32,24],**data.get('teaching',{}).get(id,{})}
 return images
def main(output='.local/complete-game-evidence/mountain-pass-word-art',verify_existing=False):
 out=(ROOT/output).resolve();assert out.is_relative_to(ROOT/'.local'), 'Unregistered teaching studies stay local'
 protected={str(p.relative_to(ROOT)):sha(p) for folder in ['public/assets/opening','docs/review-tool/data','docs/reference-library/data'] for p in (ROOT/folder).rglob('*') if p.is_file()}
 data=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {MOUNTAIN_PASS_WORDS as words} from './src/data/oasis/mountainPassCurriculum.js';import {MOUNTAIN_PASS_TEACHING as teaching,MOUNTAIN_PASS_WORD_ART as assets} from './src/data/oasis/mountainPassTeaching.js';import {OPENING_PLACEMENTS} from './src/data/opening/placements.js';console.log(JSON.stringify({words,teaching,assets,palette:OPENING_PLACEMENTS.palette}));"],cwd=ROOT,text=True))
 assert set(data['words'])==set(data['teaching']) and len(data['words'])==39
 out.mkdir(parents=True,exist_ok=True);art=out/'assets';art.mkdir(exist_ok=True)
 images=generate(data,art,verify_existing=verify_existing)
 assert len({v['sha256'] for v in images.values()})==39,'Every teaching diagram must be visually distinct'
 font=ImageFont.load_default();sheet=Image.new('RGB',(640,((39+3)//4)*126),(244,240,226));d=ImageDraw.Draw(sheet)
 for i,(id,word) in enumerate(data['words'].items()):
  x=(i%4)*160;y=(i//4)*126;im=Image.open(out/images[id]['file']);sheet.paste(im.resize((128,96),Image.Resampling.NEAREST),(x+16,y+3),im.resize((128,96),Image.Resampling.NEAREST));d.text((x+6,y+103),word['en'],font=font,fill=(40,39,36))
 if verify_existing:
  existing=Image.open(out/'teaching-sheet.png').convert('RGB');assert existing.size==sheet.size and existing.tobytes()==sheet.tobytes()
 else:sheet.save(out/'teaching-sheet.png')
 changed=[p for p,h in protected.items() if not (ROOT/p).exists() or sha(ROOT/p)!=h];assert not changed,changed
 paths=['src/data/oasis/mountainPassTeaching.js','src/data/oasis/mountainPassCurriculum.js','scripts/build-mountain-pass-word-art.py','scripts/build-mountain-pass-assets.py']
 receipt={'diagrams':images,'wordCount':39,'uniqueImages':39,'sourceHashes':{p:sha(ROOT/p) for p in paths},'protectedFiles':len(protected),'protectedChanged':changed,'sheetSha256':sha(out/'teaching-sheet.png'),'playerRegistered':False,'qualifiedReview':'pending','releaseReady':False}
 (out/'result.json').write_text(json.dumps(receipt,indent=2)+'\n');print(json.dumps({k:v for k,v in receipt.items() if k!='diagrams'}))
if __name__=='__main__':main(sys.argv[1] if len(sys.argv)>1 else '.local/complete-game-evidence/mountain-pass-word-art','--verify-existing' in sys.argv[2:])
