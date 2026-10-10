"""Twenty-three original native context diagrams, exact teaching definitions bound separately."""
from pathlib import Path
from PIL import Image, ImageDraw
import hashlib,json,subprocess
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'.local/coastalVoyage/word-art'
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def main():
 before={str(p.relative_to(ROOT)):sha(p) for p in (ROOT/'public/assets/opening').rglob('*') if p.is_file()}
 result=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import{COASTAL_VOYAGE_WORDS as words}from'./src/data/oasis/coastalVoyageWords.js';import{COASTAL_VOYAGE_TEACHING as teaching,coastalVoyageTeachingDefinition as definition,validateCoastalVoyageTeaching as valid}from'./src/data/oasis/coastalVoyageTeaching.js';if(!valid())throw Error('metadata');console.log(JSON.stringify({words,teaching,definitions:Object.fromEntries(Object.keys(words).map(id=>[id,definition(id)]))}));"],cwd=ROOT,text=True));OUT.mkdir(parents=True,exist_ok=True)
 p={'ink':(48,44,48,255),'paper':(240,225,192,255),'wood':(141,99,66,255),'blue':(68,112,140,255),'leaf':(102,121,89,255),'clay':(179,118,88,255),'gold':(209,168,91,255),'stone':(180,164,133,255)};rows={};sheet=Image.new('RGBA',(960,600),(247,240,222,255));sd=ImageDraw.Draw(sheet)
 for index,(id,word) in enumerate(result['words'].items()):
  im=Image.new('RGBA',(32,24));d=ImageDraw.Draw(im)
  def box(b,t='paper',edge='ink'):d.rectangle(b,fill=p[t],outline=p[edge] if edge else None)
  def line(b,t='ink',width=1):d.line(b,fill=p[t],width=width)
  def arrow(points,t='blue'):
   line(points,t,2);x,y=points[-2:];px,py=points[-4:-2];dx=1 if x>px else -1 if x<px else 0;dy=1 if y>py else -1 if y<py else 0;d.polygon([(x,y),(x-dx*4-dy*3,y-dy*4+dx*3),(x-dx*4+dy*3,y-dy*4-dx*3)],fill=p[t])
  def document(x,y,w=7,h=9):
   box((x,y,x+w,y+h));line((x+2,y+3,x+w-2,y+3),'blue');line((x+2,y+6,x+w-2,y+6),'blue')
  def support(x,y,w=12):box((x,y,x+w,y+2),'wood');line((x+2,y+3,x+2,23),'wood');line((x+w-2,y+3,x+w-2,23),'wood')
  if id=='usbu':
   box((2,2,29,21));[line((6+x*4,6,6+x*4,16),'blue') for x in range(6)];line((3,11,28,11),'stone');box((4,13,6,17),'leaf');arrow([9,19,24,19],'leaf')
  elif id=='shahr':
   box((3,1,28,22));line((4,5,27,5),'wood',2)
   for x in [8,14,20]:line((x,6,x,20),'stone')
   for y in [10,15,20]:line((4,y,27,y),'stone')
   box((9,11,12,14),'blue',None);box((15,11,18,14),'leaf',None)
  elif id=='safar':
   box((1,12,6,18),'wood');box((25,3,30,9),'stone');line((3,19,13,19,13,8,24,8),'leaf',2);box((8,15,10,17),'blue');box((14,9,16,11),'blue');arrow([19,8,24,8],'leaf')
  elif id=='iqrar':document(2,3,12,16);box((20,14,29,21),'wood');line((24,9,24,14),'wood',3);d.ellipse((20,2,28,10),fill=p['leaf'],outline=p['ink']);line((4,15,7,18,12,11),'leaf',2)
  elif id=='rukub':
   box((13,15,30,19),'wood');line((2,20,12,11,20,11),'stone',2);d.ellipse((4,1,9,6),fill=p['clay']);box((5,7,8,12),'blue');line((6,13,4,17),'ink');arrow([10,5,19,5],'leaf');line((22,6,22,13),'wood');box((24,1,29,7),'paper')
  elif id=='tasdiq':document(2,3,12,16);box((19,4,29,16),'stone');line((21,10,24,13,28,7),'leaf',2);arrow([14,9,18,9],'leaf');line((4,16,12,16),'blue',2)
  elif id=='qudum':box((23,4,29,17),'wood');arrow([2,14,19,14],'leaf');box((18,12,21,17),'blue');line((16,20,19,23,26,18),'leaf');line((3,19,9,19),'stone')
  elif id=='murur':box((9,2,12,20),'wood');box((24,2,27,20),'wood');line((13,2,23,2),'wood',2);arrow([1,14,31,14],'blue');document(13,5,7,7)
  elif id=='rukhsa':document(7,2,17,19);box((10,6,20,9),'blue');d.ellipse((12,12,20,20),fill=p['leaf'],outline=p['ink']);line((13,16,15,18,19,14),'paper');line((2,22,29,22),'wood')
  elif id=='rakib':d.ellipse((11,2,17,8),fill=p['clay']);box((10,9,18,16),'blue');line((12,16,12,21,20,21),'ink',2);box((20,7,25,18),'wood');line((9,18,25,18),'wood',2);line((23,18,23,23),'wood')
  elif id=='mada':box((2,7,29,16));line((6,4,6,20),'blue',2);line((25,4,25,20),'leaf',2);line((7,12,24,12),'gold',2);line((11,9,11,14),'wood');line((16,9,16,14),'wood');line((21,9,21,14),'wood')
  elif id=='tadarruj':
   for i in range(3):box((3+i*8,17-i*5,10+i*8,22),'stone');box((5+i*8,14-i*5,8+i*8,16-i*5),'blue')
   arrow([2,12,22,1],'leaf')
  elif id=='ibta':box((1,3,12,18));box((20,3,31,18));line((3,7,10,7),'blue');line((22,7,29,7),'leaf');arrow([4,21,25,21],'leaf');line((15,3,15,17),'gold',2);line((17,3,17,17),'gold',2)
  elif id=='muhla':box((2,7,18,17));box((20,7,30,17),'leaf');line((5,12,15,12),'blue',2);line((25,9,25,15),'paper');line((22,12,28,12),'paper');line((18,5,18,20),'wood')
  elif id=='marsa':line((1,18,30,18),'blue',2);d.polygon([(5,10),(24,10),(20,16),(9,16)],fill=p['wood'],outline=p['ink']);line((8,10,3,6),'ink');line((25,10,28,5),'ink');box((1,4,4,8),'stone');box((27,3,30,7),'stone');line((14,3,14,9),'wood');box((16,3,20,7),'paper')
  elif id=='mutataliya':
   for x in [2,13,24]:document(x,5,6,11)
   box((4,9,6,11),'blue');d.ellipse((15,9,17,11),fill=p['leaf']);line((26,10,28,12,30,8),'leaf');arrow([8,20,12,20],'gold');arrow([19,20,23,20],'gold')
  elif id=='ghuduw':d.ellipse((2,1,11,10),fill=p['gold']);line((1,12,12,12),'stone');arrow([5,19,27,19],'leaf');box((23,9,29,16),'wood');box((13,16,16,18),'blue');line((17,14,19,14),'stone')
  elif id=='maal':document(1,3,10,16);arrow([13,11,18,11],'leaf');box((22,6,29,18),'stone');line((20,3,31,3),'stone',3);line((17,18,21,22,29,15),'leaf',2)
  elif id=='rais':d.ellipse((10,3,17,9),fill=p['clay']);box((8,1,19,4),'paper');box((8,10,20,20),'blue');line((8,14,2,18),'blue',2);document(21,12,9,10);line((23,15,28,15),'leaf')
  elif id=='mallah':d.ellipse((3,3,9,9),fill=p['clay']);box((2,10,10,19),'leaf');line((11,18,28,18),'wood',2);line((17,3,17,17),'wood',2);box((19,4,27,13),'paper');line((2,22,30,22),'blue')
  elif id=='qil':line((10,1,10,22),'wood',2);d.polygon([(13,3),(28,7),(22,18),(13,18)],fill=p['paper'],outline=p['ink']);line((15,5,23,8,20,15),'stone');line((7,22,27,22),'wood',2)
  elif id=='anjar':d.ellipse((13,1,19,7),outline=p['ink'],width=2);line((16,7,16,20),'ink',2);line((7,12,25,12),'ink',2);d.arc((5,8,27,22),0,180,fill=p['ink'],width=2);d.polygon([(5,15),(5,9),(10,14)],fill=p['ink']);d.polygon([(27,15),(27,9),(22,14)],fill=p['ink'])
  elif id=='majaz':box((3,1,8,22),'stone');box((24,1,29,22),'stone');line((9,3,23,3),'wood',2);arrow([16,22,16,7],'leaf');line((12,19,20,19),'paper');line((12,15,20,15),'paper')
  else:raise AssertionError(id)
  assert im.getbbox();file=OUT/('coastalVoyage-word-'+id+'.png');im.save(file);rows[id]={'file':file.name,'canonicalAsset':'word-'+id,'width':32,'height':24,'sha256':sha(file),'definition':result['definitions'][id],'teaching':result['teaching'][id],'dictionaryFormPreserved':True,'contextSupportOnly':True,'review':'pending-qualified-review'}
  sheet.alpha_composite(im.resize((128,96),Image.Resampling.NEAREST),((index%6)*160+16,(index//6)*150+7));sd.text(((index%6)*160+5,(index//6)*150+111),id,fill=p['ink']);sd.text(((index%6)*160+5,(index//6)*150+127),word['en'],fill=p['ink'])
 assert len(rows)==23 and len({r['sha256'] for r in rows.values()})==23
 for file,h in before.items():assert sha(ROOT/file)==h,file
 sheet.save(OUT/'contact-sheet.png');proof={'sourceOnly':True,'originalDiagrams':23,'distinctSha256':23,'nativeScale':[32,24],'dictionaryFormPreserved':True,'productionWrites':0,'protectedFiles':len(before),'protectedChanged':[],'review':'pending-qualified-review','nativeReview':'pending','ownerReview':'pending','registeredTeaching':False,'releaseReady':False,'rows':rows,'sourceSha256':sha(Path(__file__))};(OUT/'manifest.json').write_text(json.dumps(proof,ensure_ascii=False,indent=2)+'\n');print(json.dumps({k:v for k,v in proof.items() if k!='rows'}))
if __name__=='__main__':main()
