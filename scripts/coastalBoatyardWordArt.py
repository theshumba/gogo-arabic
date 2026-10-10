"""Private original dictionary-context supports, never release or recognition evidence."""
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
import hashlib,json,subprocess
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'.local/coastalBoatyard/word-art'
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def word_data():
 return json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {COASTAL_BOATYARD_WORDS as words} from './src/data/oasis/coastalBoatyardWords.js';import {COASTAL_BOATYARD_TEACHING as teaching,COASTAL_BOATYARD_WORD_ART as assets,coastalBoatyardTeachingDefinition as bind,validateCoastalBoatyardTeaching as valid} from './src/data/oasis/coastalBoatyardTeaching.js';import {COASTAL_BOATYARD_PALETTE as palette} from './src/data/oasis/coastalBoatyardArt.js';if(!valid())throw Error('Invalid metadata');console.log(JSON.stringify({words,teaching,assets,palette,bindings:Object.fromEntries(Object.entries(words).map(([id,w])=>[id,bind(id,w)]))}));"],cwd=ROOT,text=True))

def generate(data,art_root):
 expected=word_data()
 for key in ('words','teaching','palette','bindings'):assert data[key]==expected[key],key
 for key,canonical in expected['assets'].items():
  actual=data['assets'][key]
  assert set(actual) in (set(canonical),set(canonical)|{'path'}),key
  assert {field:actual[field] for field in canonical}==canonical,key
  assert 'path' not in actual or actual['path']=='assets/opening/'+key+'.png',key
 destination=Path(art_root);destination.mkdir(parents=True,exist_ok=True);p={k:tuple(v) for k,v in data['palette'].items()};images={}
 for id,word in data['words'].items():
  im=Image.new('RGBA',(32,24));d=ImageDraw.Draw(im)
  def box(b,t='linen',edge='coastInk'):d.rectangle(b,fill=p[t],outline=p[edge] if edge else None)
  def line(b,t='coastInk',w=1):d.line(b,fill=p[t],width=w)
  def plank(x,y,ww=12,hh=5):box((x,y,x+ww,y+hh),'roofLight');line((x+2,y+2,x+ww-2,y+2),'roof')
  def arrow(x,y,x2,y2):line((x,y,x2,y2),'blueCloth',2);line((x2-2,y2-2,x2,y2,x2+2,y2-2),'blueCloth')
  def boat():d.polygon([(2,12),(30,12),(24,20),(8,20)],fill=p['roofLight'],outline=p['coastInk']);line((7,15,25,15),'roof')
  def person(x,y):box((x+2,y,x+5,y+3));box((x,y+4,x+7,y+10),'blueCloth');line((x+1,y+11,x+1,y+14));line((x+6,y+11,x+6,y+14))
  if id=='sumk':plank(2,4,27,4);plank(2,13,27,9);line((29,13,29,22),'blueCloth',2)
  elif id=='qitran':box((2,4,12,17),'coastInk');line((3,3,11,3),'roofLight',2);plank(19,13,10,7);box((20,14,28,18),'coastInk',None)
  elif id=='dihan':box((2,8,11,20),'blueCloth');line((3,7,10,7),'linenShade',2);plank(18,12,12,7);box((19,13,29,17),'blueCloth',None);line((8,4,26,4),'blueCloth',2)
  elif id=='tul':plank(2,3,10,5);plank(2,13,27,5);line((2,22,29,22),'blueCloth');line((2,20,2,23),'blueCloth');line((29,20,29,23),'blueCloth')
  elif id=='bakara':d.ellipse((11,3,22,14),fill=p['roofLight'],outline=p['coastInk']);line((10,22,10,9,16,2,23,9,23,22),'linenShade',2);box((20,18,26,23),'roof')
  elif id=='qiyas':box((2,2,29,7));[line((x,3,x,6)) for x in [5,10,15,20,25]];plank(3,12,23,7);line((5,22,27,22),'blueCloth')
  elif id=='arida':box((4,3,8,22),'roof');box((24,3,28,22),'roof');plank(2,10,28,5)
  elif id=='siqala':
   for x in [5,25]:line((x,1,x,23),'roof',2)
   for y in [7,16]:line((3,y,28,y),'roofLight',3)
   line((5,7,25,16),'roof');line((25,7,5,16),'roof');line((5,16,25,23),'roof')
  elif id=='itar':box((4,2,27,22),'roofLight');box((8,6,23,18),'linen');line((9,9,22,9),'linenShade');line((9,14,22,14),'linenShade')
  elif id=='tarmim':plank(1,6,10,12);line((3,7,9,17),'coastInk',2);plank(20,6,10,12);line((22,12,24,15,29,9),'leafShade',2);line((13,12,18,12),'blueCloth',2)
  elif id=='watad':
   for x in [7,21]:box((x,4,x+3,19),'roofLight');box((x-2,2,x+5,5),'gold');line((x+1,7,x+1,17),'roof')
  elif id=='isfin':plank(2,4,27,6);d.polygon([(6,21),(25,21),(25,11)],fill=p['roofLight'],outline=p['coastInk']);line((13,19,23,14),'roof')
  elif id=='daffa':boat();line((27,6,27,22),'coastInk',2);box((25,16,30,22),'blueCloth')
  elif id=='mishbak':plank(2,9,26,6);line((7,4,7,20,22,20),'coastInk',3);line((9,4,22,4),'coastInk',3);line((22,2,22,10),'roof',2);line((18,2,26,2),'roofLight',2)
  elif id=='nijara':person(2,2);plank(13,10,16,5);line((14,16,14,22),'roof',2);line((27,16,27,22),'roof',2);line((22,2,22,9),'roof',2);box((17,1,27,3),'coastShade')
  elif id=='sham':plank(2,14,25,7);box((13,2,25,11),'gold');line((14,3,23,3),'linen');line((4,16,25,16),'gold',2)
  elif id=='mafsil':plank(2,2,9,18);plank(12,10,17,6);box((9,10,15,16),'roof');line((10,11,14,15),'gold')
  elif id=='siyana':boat();d.ellipse((2,1,11,10),outline=p['coastInk']);line((6,3,6,6,9,6));line((20,5,23,8,29,2),'leafShade',2)
  elif id=='qaaBottom':boat();line((8,22,24,22),'blueCloth',2);arrow(16,1,16,18)
  elif id=='tilaa':plank(3,3,26,17);box((4,4,28,12),'blueCloth',None);line((3,13,29,13),'linenShade');line((8,17,24,17),'roof')
  elif id=='izmil':plank(1,13,17,8);box((20,1,24,8),'roofLight');d.polygon([(20,8),(24,8),(27,20),(22,22)],fill=p['coastLight'],outline=p['coastInk']);line((20,12,24,20),'coastShade')
  elif id=='burghi':box((13,2,18,5),'coastShade');line((16,5,16,22),'coastInk',3);[line((12,y,19,y-2),'coastLight') for y in [9,13,17,21]];line((12,2,20,2),'coastLight',2)
  elif id=='bursham':box((3,6,20,13),'coastLight');box((13,10,29,18),'coastShade');d.ellipse((13,8,20,15),fill=p['gold'],outline=p['coastInk']);line((3,21,29,21),'roof')
  elif id=='nushara':box((3,7,28,22),'roof');box((4,5,27,10),'roofLight');
  else:raise AssertionError(id)
  if id=='nushara':
   for x,y in [(6,4),(13,6),(20,3),(24,7),(10,9),(19,8)]:line((x,y,x+3,y+1),'gold',2)
  assert im.getbbox();file='coastalBoatyard-word-'+id+'.png';im.save(destination/file);binding=data['bindings'][id];assert {k:binding[k] for k in word}==word;images[id]={'file':file,'sha256':sha(destination/file),'size':[32,24],**data['teaching'][id]}
 assert len(images)==24 and len({v['sha256'] for v in images.values()})==24
 return images
def main():
 data=word_data();OUT.mkdir(parents=True,exist_ok=True);images=generate(data,OUT/'assets')
 for row in images.values():row['file']='assets/'+row['file']
 p={k:tuple(v) for k,v in data['palette'].items()}
 sheet=Image.new('RGB',(640,756),p['linen']);draw=ImageDraw.Draw(sheet);font=ImageFont.load_default()
 for i,(id,word) in enumerate(data['words'].items()):
  x=i%4*160;y=i//4*126;im=Image.open(OUT/images[id]['file']).resize((128,96),Image.Resampling.NEAREST);sheet.paste(im,(x+16,y+3),im);draw.text((x+6,y+103),word['en'],font=font,fill=p['coastInk'])
 sheet.save(OUT/'teaching-sheet.png');paths=['scripts/coastalBoatyardWordArt.py','src/data/oasis/coastalBoatyardTeaching.js','src/data/oasis/coastalBoatyardWords.js','src/data/oasis/coastalBoatyardCurriculum.js','src/data/oasis/coastalBoatyardArt.js'];receipt={'diagrams':images,'bindings':data['bindings'],'wordCount':24,'uniqueImages':24,'sheetSha256':sha(OUT/'teaching-sheet.png'),'sourceDefinitionsUnchanged':True,'sourceHashes':{p:sha(ROOT/p) for p in paths},'privateWritesOnly':True,'playerRegistered':False,'qualifiedNativeOwnerReview':'pending','releaseReady':False};(OUT/'result.json').write_text(json.dumps(receipt,ensure_ascii=False,indent=2)+'\n');print(json.dumps({k:v for k,v in receipt.items() if k not in ['diagrams','bindings','sourceHashes']}))
if __name__=='__main__':main()
