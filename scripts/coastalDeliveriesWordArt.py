"""Twenty-two original native context diagrams, exact teaching definitions bound separately."""
from pathlib import Path
from PIL import Image, ImageDraw
import hashlib,json,subprocess
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'.local/coastalDeliveries/word-art'
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def main():
 before={str(p.relative_to(ROOT)):sha(p) for p in (ROOT/'public/assets/opening').rglob('*') if p.is_file()}
 result=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import{COASTAL_DELIVERIES_WORDS as words}from'./src/data/oasis/coastalDeliveriesWords.js';import{COASTAL_DELIVERIES_TEACHING as teaching,coastalDeliveriesTeachingDefinition as definition,validateCoastalDeliveriesTeaching as valid}from'./src/data/oasis/coastalDeliveriesTeaching.js';if(!valid())throw Error('metadata');console.log(JSON.stringify({words,teaching,definitions:Object.fromEntries(Object.keys(words).map(id=>[id,definition(id)]))}));"],cwd=ROOT,text=True));OUT.mkdir(parents=True,exist_ok=True)
 p={'ink':(48,44,48,255),'paper':(240,225,192,255),'wood':(141,99,66,255),'blue':(68,112,140,255),'leaf':(102,121,89,255),'clay':(179,118,88,255),'gold':(209,168,91,255),'stone':(180,164,133,255)};rows={};sheet=Image.new('RGBA',(960,600),(247,240,222,255));sd=ImageDraw.Draw(sheet)
 for index,(id,word) in enumerate(result['words'].items()):
  im=Image.new('RGBA',(32,24));d=ImageDraw.Draw(im)
  def box(b,t='paper',edge='ink'):d.rectangle(b,fill=p[t],outline=p[edge] if edge else None)
  def line(b,t='ink',width=1):d.line(b,fill=p[t],width=width)
  def arrow(points,t='blue'):
   line(points,t,2);x,y=points[-2:];px,py=points[-4:-2];dx=1 if x>px else -1 if x<px else 0;dy=1 if y>py else -1 if y<py else 0;d.polygon([(x,y),(x-dx*4-dy*3,y-dy*4+dx*3),(x-dx*4+dy*3,y-dy*4-dx*3)],fill=p[t])
  def document(x,y,w=7,h=9):
   box((x,y,x+w,y+h));line((x+2,y+3,x+w-2,y+3),'blue');line((x+2,y+6,x+w-2,y+6),'blue')
  def packet(x,y,w=10,h=8,tied=True):
   box((x,y,x+w,y+h),'stone');line((x+1,y+2,x+w-1,y+2),'paper');
   if tied:line((x+w//2,y,x+w//2,y+h),'clay',2);line((x,y+h//2,x+w,y+h//2),'clay')
  def support(x,y,w=12):box((x,y,x+w,y+2),'wood');line((x+2,y+3,x+2,23),'wood');line((x+w-2,y+3,x+w-2,23),'wood')
  if id=='adad':document(3,4);packet(18,5);line((2,17,10,17),'leaf');line((18,17,28,17),'leaf');box((13,7,15,12),'gold')
  elif id=='lifafa':document(12,6);d.polygon([(3,5),(10,2),(28,5),(26,20),(6,21)],fill=p['stone'],outline=p['ink']);document(12,6);line((3,5,10,10),'wood');line((28,5,21,10),'wood')
  elif id=='infisal':packet(9,7,tied=False);line((2,11,10,11),'clay',2);line((20,11,29,11),'clay',2);arrow([12,18,8,18],'leaf');arrow([19,18,23,18],'leaf')
  elif id=='taghlif':document(1,7,5,8);box((9,6,16,16),'stone');arrow([17,11,21,11]);packet(22,7,8,8)
  elif id=='wasla':line((1,12,11,12),'clay',2);line((21,12,31,12),'clay',2);d.ellipse((10,7,19,16),outline=p['gold'],width=2);d.ellipse((15,8,23,17),outline=p['gold'],width=2)
  elif id=='kamiyya':box((1,1,30,22));box((3,4,9,11),'stone');box((3,13,9,20),'stone');line((14,4,14,10),'clay',2);line((18,4,18,10),'clay',2);packet(21,10,7,7);line((12,18,17,18),'leaf')
  elif id=='rabta':packet(5,5,22,13,tied=False);box((4,10,28,13),'clay');line((5,11,27,11),'gold');line((13,11,16,14,19,11),'ink')
  elif id=='iada':box((8,6,23,18));line((11,10,20,10),'blue');line((11,14,18,14),'blue');d.arc((1,1,30,22),40,315,fill=p['leaf'],width=2);d.polygon([(26,1),(30,4),(24,6)],fill=p['leaf'])
  elif id=='tawsil':support(1,15,10);support(21,15,10);packet(20,6,10,8);arrow([3,7,16,7],'leaf');line((23,21,26,23,31,18),'leaf')
  elif id=='hajiz':box((2,8,25,10),'wood');line((5,9,5,22),'wood',2);line((14,9,14,22),'wood',2);line((24,9,24,22),'wood',2);arrow([29,21,29,5,8,5],'leaf')
  elif id=='jafaf':box((2,6,14,19),'stone');box((18,6,30,19),'paper');line((5,9,10,13,8,16),'blue',2);line((21,2,21,4),'gold');line((25,1,25,4),'gold');line((29,2,29,4),'gold');line((22,21,25,23,30,18),'leaf')
  elif id=='tawsila':support(1,15,11);support(20,15,11);packet(20,6,10,8);line((5,9,14,9),'blue',2);line((16,8,17,8),'blue');d.ellipse((2,2,11,11),outline=p['leaf']);line((4,7,6,9,10,4),'leaf')
  elif id=='ribat':line((2,3,11,3,11,8,23,8,23,19,5,19,5,12,16,12,16,22),'clay',3);line((2,3,11,3,11,8),'gold');line((6,19,20,19),'gold')
  elif id=='muhtawa':packet(1,7,11,10);arrow([13,12,19,12],'leaf');box((20,4,30,20),'stone');document(22,6,6,11);line((20,4,24,1,30,4),'wood')
  elif id=='aaiq':box((12,8,20,18),'wood');line((14,11,18,15),'ink');arrow([3,20,3,4,26,4,26,20],'leaf');line((1,23,30,23),'stone')
  elif id=='rafia':box((5,20,15,23),'stone');box((9,3,12,20),'wood');line((11,3,27,3),'wood',3);line((12,4,24,10),'gold');line((27,4,27,16),'ink');d.arc((23,13,29,20),0,230,fill=p['ink'],width=2)
  elif id=='ibtilal':packet(8,10,16,11);d.ellipse((12,13,22,18),fill=p['blue']);d.polygon([(16,1),(12,6),(16,9),(20,6)],fill=p['blue'],outline=p['ink']);arrow([26,5,24,12],'leaf')
  elif id=='rizma':support(3,16,26);packet(9,6,13,10);line((13,7,19,7),'paper');box((14,10,18,13),'paper');line((15,11,17,11),'blue')
  elif id=='tamazzuq':box((3,3,28,21),'stone');d.polygon([(15,3),(12,8),(18,11),(12,15),(17,21),(20,21),(15,15),(21,11),(16,8),(19,3)],fill=p['ink']);document(5,7,5,9);arrow([27,1,23,6],'clay')
  elif id=='taawid':box((1,3,8,14),'stone');line((2,5,7,11),'blue',2);packet(20,6,10,10);box((10,16,17,22),'paper');arrow([12,12,20,12],'leaf');box((1,17,8,22),'wood');line((2,18,7,21),'blue')
  elif id=='inzilaq':packet(2,4,15,12,tied=False);line((10,4,10,16),'clay',2);line((17,12,24,16,30,16),'clay',2);arrow([17,5,28,9],'leaf');line((13,18,19,18),'stone')
  elif id=='mulsaq':packet(2,7,13,12);box((8,10,13,14),'paper');box((21,4,29,11),'paper');line((22,7,27,7),'blue');arrow([22,14,15,14],'leaf');box((20,18,30,22),'wood');line((22,20,28,20),'blue')
  else:raise AssertionError(id)
  assert im.getbbox();file=OUT/('coastalDeliveries-word-'+id+'.png');im.save(file);rows[id]={'file':file.name,'canonicalAsset':'word-'+id,'width':32,'height':24,'sha256':sha(file),'definition':result['definitions'][id],'teaching':result['teaching'][id],'dictionaryFormPreserved':True,'contextSupportOnly':True,'review':'pending-qualified-review'}
  sheet.alpha_composite(im.resize((128,96),Image.Resampling.NEAREST),((index%6)*160+16,(index//6)*150+7));sd.text(((index%6)*160+5,(index//6)*150+111),id,fill=p['ink']);sd.text(((index%6)*160+5,(index//6)*150+127),word['en'],fill=p['ink'])
 assert len(rows)==22 and len({r['sha256'] for r in rows.values()})==22
 for file,h in before.items():assert sha(ROOT/file)==h,file
 sheet.save(OUT/'contact-sheet.png');proof={'sourceOnly':True,'originalDiagrams':22,'distinctSha256':22,'nativeScale':[32,24],'dictionaryFormPreserved':True,'productionWrites':0,'protectedFiles':len(before),'protectedChanged':[],'review':'pending-qualified-review','nativeReview':'pending','ownerReview':'pending','registeredTeaching':False,'releaseReady':False,'rows':rows,'sourceSha256':sha(Path(__file__))};(OUT/'manifest.json').write_text(json.dumps(proof,ensure_ascii=False,indent=2)+'\n');print(json.dumps({k:v for k,v in proof.items() if k!='rows'}))
if __name__=='__main__':main()
