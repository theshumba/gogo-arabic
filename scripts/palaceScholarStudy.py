"""Original private native folio compositions, no production writes or browser acceptance."""
from pathlib import Path
from PIL import Image,ImageDraw
import hashlib,importlib.util,json,subprocess,sys
sys.dont_write_bytecode=True
ROOT=Path(__file__).resolve().parents[1]
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def draw_assets(data,out,ns):
 p={k:tuple(v)if isinstance(v,list)else v for k,v in{**data['palette'],**data['palacePalette']}.items()}
 for key,meta in data['assets'].items():
  if not key.startswith(ns+'-'):continue
  name=key.removeprefix(ns+'-');assert name in(['folio-closed','folio-open','recap']if ns=='palaceScholar'else['eight-slots','eight-ordered','account','manuscript'])
  size=(16,16)if name=='manuscript'else(32,24);assert(meta['w'],meta['h'])==size;assert set(meta)in({'w','h','original'},{'w','h','original','path'})and meta['original']=='scripts/'+ns+'Study.py';assert'path'not in meta or meta['path']=='assets/opening/'+key+'.png'
  im=Image.new('RGBA',size);d=ImageDraw.Draw(im)
  if name=='manuscript':
   d.rectangle((2,3,13,14),fill=p['palaceInk']);d.rectangle((3,4,12,13),fill=p['palaceBlue']);d.rectangle((4,2,11,10),fill=p['palaceLinen']);d.line((5,5,10,5),fill=p['palaceLinenShade']);d.line((5,8,10,8),fill=p['palaceLinenShade'])
  else:
   d.rectangle((1,2,30,22),fill=p['palaceInk']);d.rectangle((2,3,29,21),fill=p['palaceLinen'])
   if name in('folio-closed','account'):
    d.rectangle((8,5,23,19),fill=p['palaceBlue']);d.rectangle((11,7,20,17),fill=p['palaceLinen']);d.line((13,10,18,10),fill=p['palaceGold']);d.line((13,13,18,13),fill=p['palaceLinenShade'])
   elif name in('eight-slots','eight-ordered'):
    for i in range(8):
     x=4+i%4*6;y=5+i//4*8;d.rectangle((x,y,x+4,y+6),fill=p['palaceInk']);d.rectangle((x+1,y+1,x+3,y+5),fill=p['palaceBlue']if name=='eight-ordered'else p['palaceLinenShade'])
   else:
    d.rectangle((5,5,14,19),fill=p['palaceBlue']);d.rectangle((16,5,26,19),fill=p['palaceLinenShade']);d.line((15,5,15,19),fill=p['palaceInk']);d.line((7,8,12,8),fill=p['palaceLinen']);d.line((18,8,24,8),fill=p['palaceInk']);d.line((18,12,24,12),fill=p['palaceGold'])
  im.save(out/(key+'.png'))
def run(ns):
 out=ROOT/'.local'/ns/'study';art=out/'assets';art.mkdir(parents=True,exist_ok=True)
 folders=['public/assets/opening','docs/stills-complete-opening','docs/review-tool/data','docs/reference-library/data','docs/stills/png','docs/stills/out'];before={str(p.relative_to(ROOT)):sha(p)for f in folders for p in(ROOT/f).rglob('*')if p.is_file()}
 result=json.loads(subprocess.check_output(['node','scripts/'+ns+'Construction.mjs'],cwd=ROOT,text=True));data,states=result['data'],result['states'];draw_assets(data,art,ns)
 # Reuse the supported native ground builder and renderer read-only, append one original faceless cast.
 spec=importlib.util.spec_from_file_location('audience_art_readonly',ROOT/'scripts/palaceAudienceStudy.py');m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
 saved=m.ART;m.ART=art;m.ground(data);old=m.cast(data);m.ART=saved
 for name in{s['asset']for state in states.values()for s in state['map']['sprites']}:
  dest=art/(name+'.png')
  if not dest.exists():dest.write_bytes((ROOT/'public/assets/opening'/(name+'.png')).read_bytes())
 spec=importlib.util.spec_from_file_location('native_renderer_readonly',ROOT/'docs/stills/opening.py');renderer=importlib.util.module_from_spec(spec);spec.loader.exec_module(renderer)
 renderer.render(states,out/'png',[('phone',390,844,2),('phone-landscape',844,390,2),('laptop',1280,768,3),('monitor',1920,1080,3)],art_dir=art,placement_data=data)
 (out/'placements.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n');(out/'protected-hashes.json').write_text(json.dumps(before,indent=2)+'\n')
 changed=[p for p,h in before.items()if not(ROOT/p).is_file()or sha(ROOT/p)!=h];assert not changed,changed
 proof={'privateOnly':True,'sourceFixturesOnly':True,'maps':len(data['maps']),'states':len(states),'views':len(states)*4,'ownedAssets':len([k for k in data['assets']if k.startswith(ns+'-')]),'newFacelessCast':1,'oldCastPreserved':old,'registeredMapsPreserved':result['registeredMaps'],'protectedFiles':len(before),'protectedChanged':changed,'actualNormalJourneys':0,'actualPublicJourneys':0,'ownerReview':'pending','nativeReview':'pending','releaseReady':False}
 (out/'evidence.json').write_text(json.dumps(proof,indent=2)+'\n');print(json.dumps(proof))
if __name__=='__main__':run('palaceScholar')
