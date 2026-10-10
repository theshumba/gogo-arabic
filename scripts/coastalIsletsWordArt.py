"""Twenty-three original contextual diagrams, exact dictionary definitions bound separately."""
from pathlib import Path
from PIL import Image,ImageDraw
import hashlib,json,subprocess
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'.local/coastalIslets/word-art'
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def main():
 before={str(p.relative_to(ROOT)):sha(p) for p in (ROOT/'public/assets/opening').rglob('*') if p.is_file()}
 result=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import{COASTAL_ISLETS_WORDS as words}from'./src/data/oasis/coastalIsletsWords.js';import{COASTAL_ISLETS_TEACHING as teaching,coastalIsletsTeachingDefinition as definition,validateCoastalIsletsTeaching as valid}from'./src/data/oasis/coastalIsletsTeaching.js';if(!valid())throw Error('metadata');console.log(JSON.stringify({words,teaching,definitions:Object.fromEntries(Object.keys(words).map(id=>[id,definition(id)]))}));"],cwd=ROOT,text=True));OUT.mkdir(parents=True,exist_ok=True)
 p={'ink':(48,44,48,255),'paper':(240,225,192,255),'wood':(141,99,66,255),'blue':(68,112,140,255),'leaf':(102,121,89,255),'clay':(179,118,88,255),'gold':(209,168,91,255),'stone':(180,164,133,255)};rows={};sheet=Image.new('RGBA',(960,600),(247,240,222,255));sd=ImageDraw.Draw(sheet)
 for index,(id,word) in enumerate(result['words'].items()):
  im=Image.new('RGBA',(32,24));d=ImageDraw.Draw(im)
  def box(b,t='paper',edge='ink'):d.rectangle(b,fill=p[t],outline=p[edge] if edge else None)
  def line(b,t='ink',width=1):d.line(b,fill=p[t],width=width)
  def arrow(points,t='blue'):
   line(points,t,2);x,y=points[-2:];px,py=points[-4:-2];dx=1 if x>px else -1 if x<px else 0;dy=1 if y>py else -1 if y<py else 0;d.polygon([(x,y),(x-dx*4-dy*3,y-dy*4+dx*3),(x-dx*4+dy*3,y-dy*4-dx*3)],fill=p[t])
  def board():box((1,1,30,19));line((4,20,4,23),'wood',2);line((27,20,27,23),'wood',2)
  def rock(x,y):d.polygon([(x,y+11),(x+2,y+2),(x+8,y),(x+12,y+5),(x+11,y+11)],fill=p['stone'],outline=p['ink'])
  def water():[line((x,y,x+5,y),'blue') for y in [17,21] for x in [1,10,20,26]]
  if id=='maalam':rock(10,3);box((14,7,18,10),'blue');arrow([3,19,12,14],'leaf');line((22,18,26,21,30,15),'leaf',2)
  elif id=='barrLand':d.polygon([(1,1),(29,1),(22,12),(14,16),(1,16)],fill=p['stone'],outline=p['ink']);line((2,10,14,10,22,4),'paper',3);water()
  elif id=='bidaya':board();box((3,7,8,13),'wood');arrow([10,10,25,10]);d.ellipse((2,6,9,14),outline=p['leaf'],width=2)
  elif id=='hadba':d.polygon([(1,20),(7,11),(15,6),(22,10),(30,20)],fill=p['stone'],outline=p['ink']);line((7,16,14,10,20,13),'leaf');line((1,22,30,22),'wood')
  elif id=='nihaya':board();arrow([3,10,21,10]);box((23,6,28,14),'wood');d.ellipse((22,5,29,15),outline=p['leaf'],width=2);line((24,18,27,20,30,16),'leaf')
  elif id=='dawaran':box((14,10,17,23),'wood');box((5,6,26,13));arrow([9,10,23,10]);d.arc((2,1,30,21),190,330,fill=p['clay'],width=2);d.polygon([(27,2),(30,7),(24,6)],fill=p['clay'])
  elif id=='inikas':rock(9,0);line((1,13,30,13),'blue',2);d.polygon([(10,15),(20,15),(21,20),(16,23),(11,20)],fill=p['blue']);line((4,17,7,17),'blue');line((25,20,30,20),'blue')
  elif id=='uluw':rock(14,0);box((2,15,10,21),'stone');line((28,2,28,20),'clay');line((25,2,30,2),'clay');line((25,20,30,20),'clay');arrow([4,12,4,4],'leaf')
  elif id=='khalij':d.polygon([(1,1),(30,1),(30,22),(23,22),(23,12),(18,6),(10,6),(5,12),(5,22),(1,22)],fill=p['stone'],outline=p['ink']);d.arc((5,4,24,20),180,360,fill=p['blue'],width=2);water()
  elif id=='maslak':rock(1,1);box((24,13,30,22),'wood');line((11,5,18,5,18,18,24,18),'wood',5);line((11,5,18,5,18,18,24,18),'paper',2)
  elif id=='tajwif':rock(9,3);box((12,7,18,13),'ink');line((13,8,17,8),'wood');arrow([1,17,11,12],'clay')
  elif id=='dihliz':box((3,1,28,22),'wood');box((8,2,23,21));line((10,6,20,6),'stone');line((10,12,20,12),'stone');arrow([16,19,16,4]);box((10,1,22,2),'ink')
  elif id=='uqda':line((1,12,31,12),'wood',2);d.ellipse((11,6,20,15),outline=p['clay'],width=2);d.ellipse((12,11,20,20),outline=p['clay'],width=2);line((13,9,19,17),'clay',2)
  elif id=='diffa':d.polygon([(1,1),(14,1),(18,7),(12,14),(17,23),(1,23)],fill=p['stone'],outline=p['ink']);line((14,1,18,7,12,14,17,23),'blue',2);[line((22,y,30,y),'blue') for y in [4,11,18]]
  elif id=='hasaa':rock(1,1);d.ellipse((20,14,29,20),fill=p['stone'],outline=p['ink']);arrow([27,4,25,12],'clay');line((1,23,31,23),'wood')
  elif id=='amud':box((7,1,10,23),'wood');box((23,1,26,23),'wood');box((5,3,28,6),'stone');line((9,7,9,20),'gold');line((25,7,25,20),'gold');arrow([13,18,20,18],'clay')
  elif id=='dhakira':board();box((3,4,12,15));rock(17,4);box((20,8,24,11),'blue');line((4,7,10,7),'blue');line((4,11,10,11),'blue');arrow([13,16,20,16],'leaf');line((26,15,28,18,30,13),'leaf')
  elif id=='madiq':d.polygon([(1,1),(12,1),(14,8),(10,14),(12,23),(1,23)],fill=p['stone'],outline=p['ink']);d.polygon([(22,1),(31,1),(31,23),(20,23),(18,16),(22,8)],fill=p['stone'],outline=p['ink']);line((16,1,17,8,15,16,16,23),'blue',2);line((12,12,21,12),'clay')
  elif id=='masabb':d.polygon([(1,1),(12,1),(12,11),(7,17),(1,17)],fill=p['stone']);d.polygon([(19,1),(31,1),(31,17),(25,17),(19,11)],fill=p['stone']);line((15,1,15,11,9,18),'blue',3);line((16,11,23,18),'blue',3);water()
  elif id=='nutu':rock(7,3);d.polygon([(17,7),(26,7),(26,12),(17,12)],fill=p['stone'],outline=p['ink']);arrow([29,20,24,14],'clay')
  elif id=='muhadhat':board();rock(3,4);box((7,8,11,11),'blue');rock(17,4);box((21,8,25,11),'blue');line((5,3,23,3),'clay');line((9,1,9,18),'clay');line((23,1,23,18),'clay')
  elif id=='inhidar':d.polygon([(1,4),(29,19),(29,23),(1,23)],fill=p['stone'],outline=p['ink']);line((4,6,26,18),'paper',3);arrow([8,3,26,12],'leaf');line((26,22,31,22),'blue')
  elif id=='talimat':board();box((4,3,27,16));arrow([7,7,17,7]);line((7,12,17,12),'blue');rock(20,5);box((23,8,26,10),'blue')
  else:raise AssertionError(id)
  assert im.getbbox();file=OUT/('coastalIslets-word-'+id+'.png');im.save(file);rows[id]={'file':file.name,'canonicalAsset':'word-'+id,'width':32,'height':24,'sha256':sha(file),'definition':result['definitions'][id],'teaching':result['teaching'][id],'dictionaryFormPreserved':True,'contextSupportOnly':True,'review':'pending-qualified-review'}
  sheet.alpha_composite(im.resize((128,96),Image.Resampling.NEAREST),((index%6)*160+16,(index//6)*150+7));sd.text(((index%6)*160+5,(index//6)*150+111),id,fill=p['ink']);sd.text(((index%6)*160+5,(index//6)*150+127),word['en'],fill=p['ink'])
 assert len(rows)==23 and len({r['sha256'] for r in rows.values()})==23
 for p,h in before.items():assert sha(ROOT/p)==h,p
 sheet.save(OUT/'contact-sheet.png');proof={'sourceOnly':True,'originalDiagrams':23,'distinctSha256':23,'nativeScale':[32,24],'dictionaryFormPreserved':True,'productionWrites':0,'protectedFiles':len(before),'protectedChanged':[],'review':'pending-qualified-review','nativeReview':'pending','ownerReview':'pending','registeredTeaching':False,'releaseReady':False,'rows':rows,'sourceSha256':sha(Path(__file__))};(OUT/'manifest.json').write_text(json.dumps(proof,ensure_ascii=False,indent=2)+'\n');print(json.dumps({k:v for k,v in proof.items() if k!='rows'}))
if __name__=='__main__':main()
