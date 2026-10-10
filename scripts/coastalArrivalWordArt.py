"""Original 32x24 word context diagrams, private and unregistered."""
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
import hashlib,json,subprocess
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'.local/coastalArrival/word-art'
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def word_data():
 data=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {COASTAL_ARRIVAL_WORDS as words} from './src/data/oasis/coastalArrivalWords.js';import {COASTAL_ARRIVAL_TEACHING as teaching,COASTAL_ARRIVAL_WORD_ART as assets,coastalArrivalTeachingDefinition as bind,validateCoastalArrivalTeaching as valid} from './src/data/oasis/coastalArrivalTeaching.js';import {COASTAL_ARRIVAL_PALETTE as palette} from './src/data/oasis/coastalArrivalArt.js';if(!valid())throw Error('Invalid metadata');console.log(JSON.stringify({words,teaching,assets,palette,bindings:Object.fromEntries(Object.entries(words).map(([id,w])=>[id,bind(id,w)]))}));"],cwd=ROOT,text=True))
 return data
def generate(data,art_root):
 target=Path(art_root);target.mkdir(parents=True,exist_ok=True)
 p={k:tuple(v) for k,v in data['palette'].items()};images={}
 for id,word in data['words'].items():
  key='coastalArrival-word-'+id;meta=data['assets'][key]
  assert set(meta) in ({'w','h','original'},{'w','h','original','path'}),key
  assert {k:meta[k] for k in ('w','h','original')}=={'w':32,'h':24,'original':'scripts/coastalArrivalWordArt.py'},key
  assert 'path' not in meta or meta['path']=='assets/opening/'+key+'.png',key
  im=Image.new('RGBA',(32,24));d=ImageDraw.Draw(im)
  def box(b,t='linen',edge='coastInk'):d.rectangle(b,fill=p[t],outline=p[edge] if edge else None)
  def line(b,t='coastInk',w=1):d.line(b,fill=p[t],width=w)
  def water(y=16):
   box((0,y,31,23),'sea',None)
   for x in [1,12,23]:line((x,y+3,x+5,y+3),'seaLight')
  def vessel(x=4,y=13,w=24):
   d.polygon([(x,y),(x+w,y),(x+w-4,y+5),(x+4,y+5)],fill=p['roof'],outline=p['coastInk'])
  def person(x,y,t='blueCloth'):
   box((x+2,y,x+5,y+3),'linen');box((x,y+4,x+7,y+10),t);line((x+1,y+11,x+1,y+14));line((x+6,y+11,x+6,y+14))
  def crate(x,y,w=9):
   box((x,y,x+w,y+w),'roofLight');line((x+1,y+1,x+w-1,y+w-1),'roof');line((x+w-1,y+1,x+1,y+w-1),'roof');box((x+3,y+2,x+5,y+4),'linen',None)
  def house(x=4,y=5,w=24):
   box((x,y+4,x+w,y+18),'coastLight');d.polygon([(x-1,y+4),(x+w//2,y-2),(x+w+1,y+4)],fill=p['roof'],outline=p['coastInk'])
  def booklet(x,y):
   box((x,y,x+15,y+18),'blueCloth');line((x+3,y+1,x+3,y+17),'blueShade');box((x+7,y+5,x+11,y+9),'gold')
  if id=='mina':
   water(12);box((0,7,9,23),'coastLight');vessel(12,13,18);house(1,1,6)
  elif id=='rasif':water(12);box((0,4,31,11),'coastLight');line((2,8,29,8),'coastShade');vessel(9,16,18)
  elif id=='safina':water(17);vessel(1,15,30);box((8,8,24,14),'coastLight');box((11,3,21,7),'blueCloth');line((5,11,5,14));line((25,10,25,14))
  elif id=='qarib':water(17);vessel(8,15,16);line((5,10,24,20),'roofLight',2)
  elif id=='mirsat':
   line((16,0,16,13),'roof',2);d.ellipse((13,3,19,9),outline=p['coastInk']);line((9,12,23,12),w=2);line((7,15,7,19,16,22,25,19,25,15),w=2);line((16,9,16,21),w=2)
  elif id=='bahhar':person(4,3);water(19);vessel(15,13,15);line((12,11,22,11,22,16),'roofLight',2)
  elif id=='tadhkira':
   box((3,6,28,19));line((21,7,21,18),'linenShade');line((6,10,16,10),'blueCloth');line((6,14,13,14),'blueCloth');box((24,9,26,12),'gold',None)
  elif id=='haqiba':box((6,7,26,22),'clayCloth');line((11,7,11,2,20,2,20,7),w=2);line((16,9,16,20),'clayShade');line((8,18,24,18),'linen')
  elif id=='bawwaba':box((2,1,29,23),'coastLight');box((9,6,22,23),'blueShade',None);line((2,4,29,4),'coastShade');line((7,6,7,22),'roofLight');line((24,6,24,22),'roofLight')
  elif id=='abbara':
   water(13);box((0,5,4,23),'coastLight');box((27,5,31,23),'coastLight');vessel(6,17,19);box((8,10,22,16),'linen');
   for x in [10,15,20]:box((x,11,x+1,14),'blueCloth',None)
   line((6,4,25,4),'gold');line((22,2,25,4,22,6),'gold')
  elif id=='shiraa':water(20);vessel(5,18,24);line((16,1,16,18),'roof',2);d.polygon([(14,3),(4,15),(14,15)],fill=p['linen'],outline=p['coastInk']);d.polygon([(18,4),(27,15),(18,15)],fill=p['blueCloth'],outline=p['coastInk'])
  elif id=='jawaz':booklet(8,2);line((16,14,21,14),'linen');line((16,16,20,16),'linen')
  elif id=='tashira':
   box((3,2,28,22));line((15,3,15,21),'linenShade');box((18,6,25,14),'linen');d.ellipse((19,8,24,13),outline=p['clayCloth']);line((5,7,12,7),'blueCloth');line((5,11,12,11),'blueCloth');line((19,17,26,17),'clayCloth')
  elif id=='shihna':crate(2,10,10);crate(18,10,10);line((6,7,6,3,23,3,23,7),'blueCloth');box((12,1,17,5),'linen');line((1,23,30,23),'coastShade')
  elif id=='makhzan':house(2,3,27);box((9,10,25,23),'blueShade',None);crate(11,14,7);crate(19,14,7);crate(15,7,7)
  elif id=='sahil':
   water(0);d.polygon([(0,0),(11,0),(10,5),(17,9),(15,14),(21,18),(20,23),(0,23)],fill=p['sand'],outline=p['seaFoam']);line((5,3,4,10,10,16,9,22),'grass',2)
  elif id=='jazira':water(0);d.polygon([(6,10),(11,4),(21,5),(27,13),(22,20),(12,20),(4,15)],fill=p['sand'],outline=p['seaFoam']);box((13,9,19,14),'grass',None)
  elif id=='mawj':
   water(0)
   for y in [4,11,18]:line((1,y+3,5,y,10,y,14,y+3,20,y+3,24,y,29,y),'seaFoam',2)
  elif id=='madd':
   box((0,0,31,23),'coastLight',None);water(14);box((3,1,7,23),'roofLight');line((4,5,6,5));line((4,11,6,11));line((9,14,22,14),'seaFoam',2);line((24,18,24,6),'gold',2);line((21,9,24,6,27,9),'gold')
  elif id=='shati':
   box((0,0,31,23),'sand',None);water(15);line((0,14,7,14,10,16,19,16,24,14,31,14),'seaFoam',2);line((3,9,7,9),'coastShade');line((19,6,23,6),'coastShade')
  elif id=='manara':
   water(20);box((10,7,22,22),'coastLight');box((9,3,23,7),'linen');box((13,3,19,6),'gold');line((8,2,24,2),'roof',2);box((14,16,18,22),'blueShade',None);line((1,4,6,4),'gold');line((26,4,31,4),'gold')
  elif id=='busula':
   d.ellipse((6,2,26,22),fill=p['linen'],outline=p['coastInk']);d.polygon([(16,5),(12,16),(16,13),(20,16)],fill=p['blueCloth']);line((16,0,16,2));line((16,22,16,23));line((4,12,6,12));line((26,12,28,12))
  elif id=='taqim':
   water(20);vessel(0,18,31)
   for x,t in [(2,'blueCloth'),(12,'clayCloth'),(22,'leafCloth')]:person(x,2,t)
  elif id=='hammal':person(5,3,'clayCloth');crate(13,7,11);line((10,11,13,11),'linen',2);line((11,14,13,14),'linen',2);line((2,23,28,23),'coastLight')
  else:raise AssertionError(id)
  assert im.getbbox();file='assets/coastalArrival-word-'+id+'.png';im.save(target/Path(file).name)
  binding=data['bindings'][id];assert {k:binding[k] for k in word}==word
  images[id]={'file':file,'sha256':sha(target/Path(file).name),'size':[32,24],**data['teaching'][id]}
 assert len(images)==24 and len({v['sha256'] for v in images.values()})==24
 return images
def main():
 data=word_data()
 folders=['docs/review-tool/data','docs/reference-library/data']
 protected={str(p.relative_to(ROOT)):sha(p) for folder in folders for p in (ROOT/folder).rglob('*') if p.is_file()}
 protected.update({str(p.relative_to(ROOT)):sha(p) for p in (ROOT/'public/assets/opening').glob('*.png') if p.is_file()})
 OUT.mkdir(parents=True,exist_ok=True)
 images=generate(data,OUT/'assets');p={k:tuple(v) for k,v in data['palette'].items()}
 sheet=Image.new('RGB',(640,756),p['linen']);d=ImageDraw.Draw(sheet);font=ImageFont.load_default()
 for i,(id,word) in enumerate(data['words'].items()):
  x=i%4*160;y=i//4*126;im=Image.open(OUT/images[id]['file']);large=im.resize((128,96),Image.Resampling.NEAREST);sheet.paste(large,(x+16,y+3),large);d.text((x+6,y+103),word['en'],font=font,fill=p['coastInk'])
 sheet.save(OUT/'teaching-sheet.png')
 changed=[path for path,h in protected.items() if not (ROOT/path).exists() or sha(ROOT/path)!=h]
 assert not changed,changed
 paths=['src/data/oasis/coastalArrivalWords.js','src/data/oasis/coastalArrivalTeaching.js','src/data/oasis/coastalArrivalArt.js','src/data/oasis/coastalArrivalCurriculum.js','scripts/coastalArrivalWordArt.py']
 receipt={'diagrams':images,'wordCount':24,'uniqueImages':24,'bindings':data['bindings'],'sourceDefinitionsUnchanged':True,'sourceHashes':{p:sha(ROOT/p) for p in paths},'protectedFiles':len(protected),'protectedChanged':changed,'sheetSha256':sha(OUT/'teaching-sheet.png'),'playerRegistered':False,'learningEvidenceWritten':False,'qualifiedReview':'pending','releaseReady':False}
 (OUT/'result.json').write_text(json.dumps(receipt,ensure_ascii=False,indent=2)+'\n');print(json.dumps({k:v for k,v in receipt.items() if k not in ['diagrams','bindings','sourceHashes']}))
if __name__=='__main__':main()
