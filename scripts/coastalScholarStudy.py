"""Private original Coastal scholar supports, faceless native cast and separate folio."""
from pathlib import Path
from PIL import Image,ImageDraw
import hashlib,importlib.util,json,subprocess
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'.local/coastalScholar/study';ART=OUT/'assets'
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def load(name,path):
 spec=importlib.util.spec_from_file_location(name,ROOT/path);m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m);return m

def draw_assets(data):
 p={k:tuple(v) for k,v in {**data['palette'],**data['coastalScholarPalette']}.items()}
 for key,meta in data['assets'].items():
  if not key.startswith('coastalScholar-'):continue
  w,h=meta['w'],meta['h'];im=Image.new('RGBA',(w,h));d=ImageDraw.Draw(im);name=key.removeprefix('coastalScholar-')
  def box(b,t='linen',edge='coastInk'):d.rectangle(b,fill=p[t],outline=p[edge] if edge else None)
  def line(b,t='coastInk',width=1):d.line(b,fill=p[t],width=width)
  if name=='door-frame':box((0,0,w-1,h-1),'coastStone');box((4,4,w-5,h-1),'roof');line((7,8,7,h-3),'roofLight');line((w-8,8,w-8,h-3),'roofLight');box((12,1,19,5),'linen')
  else:
   box((0,0,w-1,h-1));line((2,h-3,w-3,h-3),'linenShade')
   if name=='folio-closed':box((5,4,26,18),'plumCloth');line((8,5,8,17),'plumShade');box((13,8,20,13),'roofLight');line((16,9,16,12),'linen')
   elif name=='folio-open':box((3,4,15,19));box((16,4,28,19));line((15,5,15,18),'roof');[line((6,y,12,y),'blueCloth') for y in [7,11,15]];[line((19,y,25,y),'leafCloth') for y in [7,11,15]]
   elif name=='recap-arrival':box((3,5,12,16),'roofLight');box((18,5,27,16),'roofLight');line((4,9,11,9),'blueCloth');line((19,9,26,9),'leafCloth');line((14,3,14,19),'linenShade')
   elif name=='recap-boatyard':d.polygon([(2,9),(15,9),(12,16),(5,16)],fill=p['roof']);box((9,10,12,13),'roofLight');line((20,4,20,18),'roof');d.polygon([(22,5),(29,8),(22,15)],fill=p['linenShade']);line((22,13,26,13),'leafCloth')
   elif name=='recap-travel':box((2,3,13,18));box((18,3,29,18));line((4,7,11,7),'blueCloth');line((20,7,27,7),'leafCloth');box((5,10,10,14),'roofLight');d.ellipse((21,10,26,15),fill=p['plumCloth']);line((15,4,15,18),'linenShade')
   elif name=='recap-islets':d.polygon([(2,16),(9,5),(15,16)],fill=p['coastStone'],outline=p['coastInk']);box((20,7,27,16),'leafCloth');line((3,20,14,20,14,3,28,3),'blueCloth');line((21,11,25,11),'linen')
   elif name=='recap-deliveries':box((3,6,14,17),'linenShade');line((8,6,8,17),'roof');line((3,11,14,11),'roof');box((21,5,28,17));line((23,8,26,8),'blueCloth');line((23,12,26,12),'blueCloth')
   elif name=='recap-voyage':box((4,3,13,19));box((6,7,8,9),'blueCloth',None);d.ellipse((9,12,11,14),fill=p['leafCloth']);line((17,6,28,6),'blueCloth');line((17,12,28,12),'leafCloth');line((17,18,25,18),'linenShade')
   else:raise AssertionError(name)
  assert im.getbbox();im.save(ART/(key+'.png'))

def main():
 protected=['public/assets/opening','docs/stills-complete-opening','docs/review-tool/data','docs/reference-library/data','docs/stills/png','docs/stills/out'];before={str(p.relative_to(ROOT)):sha(p) for folder in protected for p in (ROOT/folder).rglob('*') if p.is_file()};ART.mkdir(parents=True,exist_ok=True)
 result=json.loads(subprocess.check_output(['node','scripts/coastalScholarConstruction.mjs'],cwd=ROOT,text=True));data,states=result['data'],result['states'];draw_assets(data)
 common=load('scholar_common','scripts/coastalArrivalStudy.py');common.ART=ART;compatible={**data,'coastalPalette':data['coastalScholarPalette'],'coastalCastStyle':data['coastalScholarCastStyle']};common.ground(compatible);base=common.cast(compatible)
 for name in {sprite['asset'] for state in states.values() for sprite in state['map']['sprites']}:
  target=ART/(name+'.png')
  if not target.exists():target.write_bytes((ROOT/'public/assets/opening'/(name+'.png')).read_bytes())
 renderer=load('scholar_renderer','docs/stills/opening.py');renderer.render(states,OUT/'png',[('phone',390,844,2),('laptop',1280,768,3)],art_dir=ART,placement_data=data);screens=json.loads((OUT/'things.json').read_text())['screens']
 for id,m in data['maps'].items():renderer.render({id:states[id]},OUT/'full/png',[('full',m['width']*32,m['height']*32,2)],art_dir=ART,placement_data=data);screens.update(json.loads((OUT/'full/things.json').read_text())['screens'])
 (OUT/'things.json').write_text(json.dumps({'screens':screens},indent=2)+'\n');(OUT/'placements.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n');changed=[p for p,h in before.items() if not (ROOT/p).is_file() or sha(ROOT/p)!=h];assert not changed,changed
 proof={'constructionOnly':True,'maps':1,'states':len(states),'renderedViews':len(screens),'originalPieces':len([id for id in data['assets'] if id.startswith('coastalScholar-')]),'newCastRows':1,'preservedCastRows':base,'registeredMapsUnchanged':result['registeredMaps'],'protectedFiles':len(before),'protectedChanged':changed,'finiteWork':'One nearby supported folio remains physically separate from Maryam and six optional recap supports. No recap gates the seventh page.','nativeQualifiedOwnerReview':'pending','registeredPlayerJourneys':0,'releaseReady':False}
 (OUT/'construction.json').write_text(json.dumps(proof,indent=2)+'\n');(OUT/'protected-hashes.json').write_text(json.dumps(before,indent=2)+'\n');print(json.dumps(proof))
if __name__=='__main__':main()
