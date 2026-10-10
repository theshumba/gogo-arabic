"""Private original native Voyage art, supported itinerary strip and actual route ownership."""
from pathlib import Path
from PIL import Image,ImageDraw
import hashlib,importlib.util,json,subprocess
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'.local/coastalVoyage/study';ART=OUT/'assets'
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def load(name,path):
 spec=importlib.util.spec_from_file_location(name,ROOT/path);m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m);return m

def draw_assets(data):
 p={k:tuple(v) for k,v in {**data['palette'],**data['coastalVoyagePalette']}.items()}
 for key,meta in data['assets'].items():
  if not key.startswith('coastalVoyage-'):continue
  w,h=meta['w'],meta['h'];im=Image.new('RGBA',(w,h));d=ImageDraw.Draw(im);name=key.removeprefix('coastalVoyage-')
  def box(b,t='linen',edge='coastInk'):d.rectangle(b,fill=p[t],outline=p[edge] if edge else None)
  def line(b,t='coastInk',width=1):d.line(b,fill=p[t],width=width)
  def office(x,y):box((x,y,x+7,y+8),'blueCloth');line((x+2,y+2,x+5,y+2),'linen');box((x+3,y+5,x+4,y+8),'roof')
  def cabin(x,y):d.polygon([(x,y+3),(x+4,y),(x+8,y+3)],fill=p['leafCloth'],outline=p['coastInk']);box((x+1,y+3,x+7,y+8),'leafCloth');box((x+3,y+5,x+5,y+8),'roof')
  def strip(x,y,stage):
   box((x,y,x+9,y+11));line((x+2,y+2,x+7,y+2),'roofLight');first='office' if stage in ['original','first-office','two-office'] else 'cabin'
   if stage!='original':
    if first=='office':box((x+2,y+4,x+4,y+6),'blueCloth',None)
    else:d.ellipse((x+2,y+4,x+4,y+6),fill=p['leafCloth'])
   if stage.startswith('two-'):
    if first=='office':d.ellipse((x+6,y+8,x+8,y+10),fill=p['leafCloth'])
    else:box((x+6,y+8,x+8,y+10),'blueCloth',None)
  def card():box((0,0,w-1,h-1));line((2,h-3,w-3,h-3),'linenShade')
  if name in ['station-front','cabin-front']:
   box((7,20,w-8,h-9),'coastLight');box((3,14,w-4,24),'coastShade');box((11,4,w-12,14),'roofLight');line((12,8,w-13,8),'roof');box((39,33,57,69),'roof');box((16,34,29,47),'blueShade');box((66,34,79,47),'blueShade');line((22,36,22,45),'linen');line((72,36,72,45),'linen');box((4,h-9,w-5,h-1),'coastStone');(office if name=='station-front' else cabin)(44,21)
  elif name=='moored-boat':
   d.polygon([(5,60),(w-5,60),(w-24,85),(29,85)],fill=p['roof'],outline=p['coastInk']);line((17,64,w-17,64),'roofLight',3);line((27,74,w-27,74),'roofLight',2);box((59,5,65,59),'roof');box((65,11,76,49),'linen');line((67,13,72,47),'linenShade');line((14,59,4,44),'roof',2);line((w-18,61,w-2,44),'roof',2);d.arc((1,31,14,48),0,180,fill=p['coastInk'],width=2);line((7,29,7,43),'coastInk',2);line((3,39,11,39),'coastInk')
  elif name=='road-arch':
   box((4,32,19,h-1),'coastStone');box((w-20,32,w-5,h-1),'coastStone');d.arc((4,5,w-5,70),180,360,fill=p['coastStone'],width=15);line((5,80,18,80),'coastShade');line((w-19,80,w-6,80),'coastShade');box((32,7,47,13),'roofLight')
  elif name=='bench':box((1,6,w-2,15),'roofLight');line((4,10,w-5,10),'roof');box((4,16,7,23),'roof');box((w-8,16,w-5,23),'roof')
  elif name=='passage-rail':
   for x in [5,w-6]:box((x-2,12,x+2,h-3),'roof')
   box((1,17,w-2,23),'roofLight');box((1,31,w-2,35),'roofLight')
  elif name.startswith('stamp-rack-'):
   box((1,1,w-2,h-1),'roofLight');line((3,32,w-4,32),'roof',2);count={'full':4,'three':3,'two':2,'one':1,'empty':0}[name.removeprefix('stamp-rack-')]
   for x in [8,25,42,59][:count]:box((x,9,x+11,23),'blueShade');line((x+2,11,x+9,11),'blueCloth')
   box((14,39,28,52),'blueCloth');d.ellipse((49,39,63,53),fill=p['leafCloth'],outline=p['coastInk']);line((20,36,20,40),'roof',2);line((56,36,56,40),'roof',2)
  elif name in ['arrangement-wall','captain-wall']:
   box((0,0,w-1,h-1),'roofLight');box((3,3,w-4,h-4));office(12,11);cabin(55,11);line((26,16,49,16),'blueCloth',2);line((8,35,w-9,35),'linenShade');line((8,45,w-9,45),'linenShade');box((34,27,44,40),'leafCloth');line((35,29,42,29),'linen')
  elif name.startswith('strip-held-'):strip(0,0,name.removeprefix('strip-held-'))
  elif name.startswith('strip-supported-'):
   card();kind=name.removeprefix('strip-supported-')
   if kind=='blank':box((11,5,20,16));line((13,7,18,7),'linenShade')
   elif kind=='empty':d.rectangle((10,4,21,17),outline=p['linenShade'])
   else:strip(11,5,kind)
  else:
   card();kind=name.split('-')[-1]
   if kind=='blank':d.rectangle((5,5,26,17),outline=p['linenShade'])
   elif name in ['route-card','comparison','study-card']:office(2,5);cabin(21,5);line((12,9,18,9),'blueCloth',2);line((4,18,13,18),'linenShade');line((20,18,29,18),'leafShade')
   elif name.startswith('earlier-'):(office if kind=='office' else cabin)(4,5);line((15,7,28,7),'blueCloth',2);line((15,13,26,13),'blueCloth');line((15,18,23,18),'linenShade')
   elif name.startswith('next-'):(office if kind=='office' else cabin)(21,4);line((3,7,15,7),'leafCloth',2);d.polygon([(13,4),(18,7),(13,10)],fill=p['leafCloth']);box((3,14,12,19),'linenShade');line((5,16,10,16),'leafCloth')
   elif name.startswith('past-'):
    (office if kind=='office' else cabin)(2,4);(cabin if kind=='office' else office)(21,4);line((12,8,18,8),'coastInk',2);line((5,17,8,20,13,15),'leafShade');line((23,17,26,20,30,15),'leafShade')
   elif name.startswith('stop-'):
    (office if kind=='office' else cabin)(4,5);box((18,6,26,15),'blueCloth' if kind=='office' else 'leafCloth')
    if name.startswith('stop-checked-'):line((19,10,22,13,27,7),'linen',2)
    else:line((20,10,24,10),'linenShade')
   elif name.startswith('road-'):box((4,6,7,18),'coastStone');box((23,6,26,18),'coastStone');line((7,6,23,6),'coastStone',3);line((12,4,18,4),'roofLight');line((11,16,15,20,22,12),'leafShade' if kind=='checked' else 'linenShade',2)
   else:raise AssertionError(name)
  assert im.getbbox();im.save(ART/(key+'.png'))
 for stage in ['original','first-office','first-cabin','two-office','two-cabin']:
  held=Image.open(ART/('coastalVoyage-strip-held-'+stage+'.png')).convert('RGBA');supported=Image.open(ART/('coastalVoyage-strip-supported-'+stage+'.png')).convert('RGBA');assert held.tobytes()==supported.crop((11,5,21,17)).tobytes(),stage

def main():
 protected=['public/assets/opening','docs/stills-complete-opening','docs/review-tool/data','docs/reference-library/data','docs/stills/png','docs/stills/out'];before={str(p.relative_to(ROOT)):sha(p) for folder in protected for p in (ROOT/folder).rglob('*') if p.is_file()};ART.mkdir(parents=True,exist_ok=True)
 result=json.loads(subprocess.check_output(['node','scripts/coastalVoyageConstruction.mjs'],cwd=ROOT,text=True));data,states=result['data'],result['states'];draw_assets(data)
 common=load('voyage_common','scripts/coastalArrivalStudy.py');common.ART=ART;compatible={**data,'coastalPalette':data['coastalVoyagePalette'],'coastalCastStyle':data['coastalVoyageCastStyle']};common.ground(compatible);base=common.cast(compatible)
 for name in {sprite['asset'] for state in states.values() for sprite in state['map']['sprites']}:
  target=ART/(name+'.png')
  if not target.exists():target.write_bytes((ROOT/'public/assets/opening'/(name+'.png')).read_bytes())
 renderer=load('voyage_renderer','docs/stills/opening.py');renderer.render(states,OUT/'png',[('phone',390,844,2),('laptop',1280,768,3)],art_dir=ART,placement_data=data);screens=json.loads((OUT/'things.json').read_text())['screens']
 for id,m in data['maps'].items():renderer.render({id:states[id]},OUT/'full/png',[('full',m['width']*32,m['height']*32,2)],art_dir=ART,placement_data=data);screens.update(json.loads((OUT/'full/things.json').read_text())['screens'])
 (OUT/'things.json').write_text(json.dumps({'screens':screens},indent=2)+'\n');(OUT/'placements.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n');changed=[p for p,h in before.items() if not (ROOT/p).is_file() or sha(ROOT/p)!=h];assert not changed,changed
 proof={'constructionOnly':True,'maps':6,'states':len(states),'renderedViews':len(screens),'originalPieces':len([id for id in data['assets'] if id.startswith('coastalVoyage-')]),'newCastRows':6,'preservedCastRows':base,'registeredMapsUnchanged':result['registeredMaps'],'protectedFiles':len(before),'protectedChanged':changed,'nativeStrip':[10,12],'supportedHeldPixelsExact':5,'carryDirections':4,'carryFrames':4,'finiteWork':'One itinerary strip receives two actual ordered stop stamps while held, then is mounted beside its retained earlier plan. Four conserved ink portions, fixed stamps and actual palace-road arrival. Next boarding stays planned; boat stays moored.','nativeQualifiedOwnerReview':'pending','registeredPlayerJourneys':0,'releaseReady':False}
 (OUT/'construction.json').write_text(json.dumps(proof,indent=2)+'\n');(OUT/'protected-hashes.json').write_text(json.dumps(before,indent=2)+'\n');print(json.dumps(proof))
if __name__=='__main__':main()
