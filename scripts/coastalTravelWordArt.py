"""Twenty-four original contextual native diagrams. Dictionary forms stay exact."""
from pathlib import Path
from PIL import Image,ImageDraw
import hashlib,json,subprocess
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'.local/coastalTravel/word-art'
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def main():
 before={str(p.relative_to(ROOT)):sha(p) for p in (ROOT/'public/assets/opening').rglob('*') if p.is_file()}
 result=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import{COASTAL_TRAVEL_WORDS as words}from'./src/data/oasis/coastalTravelWords.js';import{COASTAL_TRAVEL_TEACHING as teaching,coastalTravelTeachingDefinition as definition,validateCoastalTravelTeaching as valid}from'./src/data/oasis/coastalTravelTeaching.js';if(!valid())throw Error('metadata');console.log(JSON.stringify({words,teaching,definitions:Object.fromEntries(Object.keys(words).map(id=>[id,definition(id)]))}));"],cwd=ROOT,text=True));OUT.mkdir(parents=True,exist_ok=True)
 # Independent small native diagrams: muted coastal ink, supported paper, explicit arrows.
 p={'ink':(48,44,48,255),'paper':(240,225,192,255),'wood':(141,99,66,255),'blue':(68,112,140,255),'leaf':(102,121,89,255),'clay':(179,118,88,255),'gold':(209,168,91,255),'skin':(156,110,75,255),'white':(246,235,211,255)};rows={};sheet=Image.new('RGBA',(6*160,4*150),(247,240,222,255));sd=ImageDraw.Draw(sheet)
 for index,(id,word) in enumerate(result['words'].items()):
  im=Image.new('RGBA',(32,24));d=ImageDraw.Draw(im)
  def box(b,t='paper',edge='ink'):d.rectangle(b,fill=p[t],outline=p[edge] if edge else None)
  def line(b,t='ink',width=1):d.line(b,fill=p[t],width=width)
  def arrow(points,t='blue'):
   line(points,t,2);x,y=points[-2:];px,py=points[-4:-2];dx=1 if x>px else -1 if x<px else 0;dy=1 if y>py else -1 if y<py else 0
   d.polygon([(x,y),(x-dx*4-dy*3,y-dy*4+dx*3),(x-dx*4+dy*3,y-dy*4-dx*3)],fill=p[t])
  def person(x,y,t='blue'):
   box((x+1,y,x+5,y+3),'white');box((x+2,y+3,x+4,y+5),'skin',None);box((x,y+6,x+6,y+12),t);line((x+1,y+13,x+1,y+15));line((x+5,y+13,x+5,y+15))
  def board():box((1,1,30,19));line((4,20,4,23),'wood',2);line((27,20,27,23),'wood',2)
  def node(x,y,t='wood'):box((x,y,x+5,y+5),t);box((x+2,y+3,x+3,y+5),'ink',None)
  def moon(x,y):d.ellipse((x,y,x+5,y+5),fill=p['blue']);d.ellipse((x-2,y-1,x+3,y+3),fill=p['paper'])
  if id=='mawdi':board();line((6,14,24,14),'wood');node(22,7);d.ellipse((8,10,13,15),fill=p['blue']);line((10,4,10,8),'clay',2);d.polygon([(7,6),(10,10),(13,6)],fill=p['clay'])
  elif id=='taqwim':board();line((2,5,29,5),'wood');[line((x,6,x,17),'wood') for x in [9,16,23]];[line((3,y,28,y),'wood') for y in [10,15]];d.rectangle((10,6,15,9),fill=p['gold']);moon(24,11)
  elif id=='tawaqquf':board();arrow([4,11,12,11]);box((15,5,18,15),'clay',None);box((22,5,25,15),'clay',None)
  elif id=='iyab':node(3,4);arrow([25,17,12,17,12,8,9,8],'leaf');line((3,19,9,19),'wood')
  elif id=='ittijah':board();line((16,3,16,17),'wood');line((5,10,27,10),'wood');arrow([16,10,24,4]);box((14,8,17,11),'blue')
  elif id=='iqtirah':board();node(3,3);node(23,11);[line((x,9,x+2,9),'blue') for x in [9,14,19]];line((21,9,26,9,26,11),'blue');d.ellipse((10,13,15,18),outline=p['clay'])
  elif id=='iltiqa':person(3,6);person(22,6,'leaf');box((11,8,20,15));line((11,11,20,11),'wood');d.ellipse((12,1,18,6),fill=p['gold'],outline=p['ink'])
  elif id=='dhahabGoing':node(2,9);person(12,7);arrow([11,4,28,4]);line((1,23,30,23),'wood')
  elif id=='tasjil':board();box((4,3,23,16));line((8,5,8,15),'wood');[line((10,y,20,y),'wood') for y in [6,10,14]];line((20,9,23,12,28,5),'leaf',2)
  elif id=='kharita':board();node(3,3);node(22,11);node(19,2);line((8,6,16,6,16,14,22,14),'blue',2);line((16,6,19,5),'clay',2)
  elif id=='taghyir':board();node(3,4);line((3,4,8,9),'clay',2);arrow([11,7,20,7],'leaf');node(23,4,'blue');line((3,14,27,14),'wood');d.ellipse((12,12,16,16),fill=p['leaf'])
  elif id=='tawjih':person(2,7,'clay');box((12,4,29,18));arrow([15,13,23,13,23,7]);line((8,12,15,8),'clay',2)
  elif id=='sabil':node(2,3);node(25,13);line((7,7,14,7,14,17,25,17),'wood',5);line((7,7,14,7,14,17,25,17),'paper',2);box((20,3,24,8),'blue');line((22,9,22,12),'wood')
  elif id=='ilan':board();box((6,4,25,16),'white');line((9,7,22,7),'clay',2);[line((9,y,22,y),'wood') for y in [11,14]];box((5,3,7,5),'gold');box((24,3,26,5),'gold')
  elif id=='irshad':person(1,6,'leaf');line((7,13,14,9),'leaf',2);box((15,4,30,16));arrow([18,10,27,10]);line((19,17,19,22),'wood');line((27,17,27,22),'wood')
  elif id=='tanaqqul':node(1,1);node(24,1);person(12,7,'leaf');arrow([8,4,21,4]);line((5,13,7,15,10,10),'leaf',2);line((22,17,29,17),'blue',2)
  elif id=='tabur':node(24,4);person(2,8);person(10,8,'leaf');person(18,8,'clay');line((2,23,29,23),'wood')
  elif id=='maqsid':board();arrow([3,14,15,14,15,8,24,8]);d.ellipse((23,3,29,13),outline=p['clay']);d.ellipse((25,5,27,11),outline=p['clay'])
  elif id=='istifsar':person(1,7);box((11,2,28,13));line((16,5,16,4,22,4,23,5,23,7,20,9,20,10),'blue',2);box((20,12,21,13),'blue',None);line((12,13,8,15),'ink')
  elif id=='rubban':
   d.polygon([(1,19),(30,19),(26,23),(5,23)],fill=p['wood'],outline=p['ink']);person(3,3);d.ellipse((17,7,29,19),outline=p['wood'],width=2);line((23,5,23,21),'wood');line((15,13,31,13),'wood');line((18,8,28,18),'wood');line((18,18,28,8),'wood');line((10,13,17,13),'blue')
  elif id=='mughadara':line((6,1,6,23),'wood',3);line((1,1,6,1),'wood');line((1,23,6,23),'wood');arrow([10,12,29,12],'clay');[line((x,20,x+2,20),'blue') for x in [11,17,23]]
  elif id=='munataf':line((3,21,3,7,8,2,29,2),'wood',6);line((3,21,3,8,9,2,29,2),'paper',2);arrow([9,19,9,10,16,7,24,7])
  elif id=='muftaraq':line((16,22,16,9,4,3),'wood',5);line((16,9,28,3),'wood',5);line((16,21,16,9,5,4),'paper');line((16,9,27,4),'paper');box((14,6,18,10),'blue')
  elif id=='tasalsul':board();node(3,4);node(23,4);arrow([10,7,20,7],'leaf');line((6,11,6,16),'blue',2);line((23,12,27,12,27,14,23,17,28,17),'blue',2)
  else:raise AssertionError(id)
  assert im.getbbox();file=OUT/('coastalTravel-word-'+id+'.png');im.save(file);rows[id]={'file':file.name,'canonicalAsset':'word-'+id,'width':32,'height':24,'sha256':sha(file),'definition':result['definitions'][id],'teaching':result['teaching'][id],'dictionaryFormPreserved':True,'contextSupportOnly':True,'review':'pending-qualified-review'}
  sheet.alpha_composite(im.resize((128,96),Image.Resampling.NEAREST),((index%6)*160+16,(index//6)*150+7));sd.text(((index%6)*160+5,(index//6)*150+111),id,fill=p['ink']);sd.text(((index%6)*160+5,(index//6)*150+127),word['en'],fill=p['ink'])
 assert len(rows)==24 and len({r['sha256'] for r in rows.values()})==24
 for p,h in before.items():assert sha(ROOT/p)==h,p
 sheet.save(OUT/'contact-sheet.png');proof={'sourceOnly':True,'originalDiagrams':24,'distinctSha256':24,'nativeScale':[32,24],'dictionaryFormPreserved':True,'productionWrites':0,'protectedFiles':len(before),'protectedChanged':[],'review':'pending-qualified-review','nativeReview':'pending','ownerReview':'pending','registeredTeaching':False,'releaseReady':False,'rows':rows,'sourceSha256':sha(Path(__file__))};(OUT/'manifest.json').write_text(json.dumps(proof,ensure_ascii=False,indent=2)+'\n');print(json.dumps({k:v for k,v in proof.items() if k!='rows'}))
if __name__=='__main__':main()
