"""Future guarded native art interface. It writes only the explicitly supplied output folder."""
from pathlib import Path
from PIL import Image
import importlib.util,json,hashlib,os
ROOT=Path(__file__).resolve().parents[1]
NAMES=('Travel','Islets','Deliveries','Voyage','Scholar')
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def load(name,file):
 spec=importlib.util.spec_from_file_location(name,ROOT/file);m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m);return m

def contracts():
 source=json.loads((ROOT/'docs/complete-game/coastalPlayerIntegrationArtContracts.json').read_text())
 for file,h in source['sourceHashes'].items():assert sha(ROOT/file)==h,file
 through=os.environ.get('GOGO_COASTAL_REGISTER_THROUGH','Scholar')
 assert through in NAMES,'Exact cumulative native registration stage required'
 names=NAMES[:NAMES.index(through)+1];prefixes=tuple('coastal'+n for n in names)
 source={**source,'assets':{k:v for k,v in source['assets'].items() if k.startswith(prefixes)},'words':{k:v for k,v in source['words'].items() if k.startswith(prefixes)},'wordPixels':{k:v for k,v in source['wordPixels'].items() if k.startswith(prefixes)},'ids':{k:v for k,v in source['ids'].items() if k.startswith(prefixes)},'cast':[row for row in source['cast'] if row[0].startswith(prefixes)],'registeredNames':names}
 return source
def validate(data,source):
 for key,meta in {**source['assets'],**source['words']}.items():
  actual=data['assets'][key]
  assert all(actual[k]==v for k,v in meta.items()),key
  assert set(actual)<=set(meta)|{'path'},key
  assert 'path' not in actual or actual['path']=='assets/opening/'+key+'.png',key
 for file,h in source['sourceHashes'].items():assert sha(ROOT/file)==h,file

def register_cast(sprites):
 source=contracts();p=source['palette']
 for _,_,key in source['cast']:
  style=source['styles'][key]
  sprites.G_CAST[key]=dict(sprites.G_CAST[style['base']],head=style['head'],skin=style['skin'],h=tuple(p[style['headTone']]),H=tuple(p[style['headShade']]),g=tuple(p[style['bodyTone']]),G=tuple(p[style['bodyShade']]),extras=style['extras'])
  if hasattr(sprites,'CAST'):sprites.CAST[key]=sprites.G_CAST[key]

def generate(data,art_root):
 source=contracts();validate(data,source);dest=Path(art_root);dest.mkdir(parents=True,exist_ok=True)
 for n in source['registeredNames']:
  stem='coastal'+n;study=load(stem+'_original_native','scripts/'+stem+'Study.py');study.ART=dest
  study.draw_assets({**data,'assets':{k:data['assets'][k] for k in source['assets'] if k.startswith(stem+'-')},stem+'Palette':source['palette']})
 for key,row in source['wordPixels'].items():
  file=ROOT/row['source']
  if not file.exists():
   stem=key.split('-word-')[0];generator=load(stem+'_context_diagrams','scripts/'+stem+'WordArt.py');generator.OUT=ROOT/'.local/coastalPlayerIntegration/reproduced-diagrams'/stem;generator.main();file=generator.OUT/file.name
  assert sha(file)==row['sha256'];im=Image.open(file).convert('RGBA');assert im.size==(32,24);im.save(dest/(key+'.png'))

def build_ground(data,art_root):
 source=contracts();validate(data,source);dest=Path(art_root);dest.mkdir(parents=True,exist_ok=True)
 common=load('coastalPlayerIntegration_native_ground','scripts/coastalArrivalStudy.py');common.ART=dest
 common.ground({**data,'maps':{key:data['maps'][key] for key in source['ids']},'coastalPalette':source['palette']})

def cast_sheet(data,prior):
 # Keep all earlier pixels. Use the current project's outline rules for new cardinal walking rows.
 import sys
 sys.path.insert(0,str(ROOT/'docs/stills'));import sprites
 register_cast(sprites);boat=load('coastalPlayerIntegration_boatyard_native_cast','scripts/coastalBoatyard-runtime-art.py')
 return boat.cast_sheet(data,prior)
