"""Reuse the authored Boatyard drawings in a requested folder, without private build inputs."""
from pathlib import Path
from PIL import Image
import importlib.util,json,subprocess
ROOT=Path(__file__).resolve().parents[1]

def load(name,path):
 spec=importlib.util.spec_from_file_location(name,ROOT/path)
 module=importlib.util.module_from_spec(spec);spec.loader.exec_module(module);return module

def contracts():
 source="import {COASTAL_BOATYARD_ART as assets,COASTAL_BOATYARD_PALETTE as palette,COASTAL_BOATYARD_CAST_STYLE as styles} from './src/data/oasis/coastalBoatyardArt.js';import {COASTAL_BOATYARD_CAST as cast,COASTAL_BOATYARD_IDS as ids} from './src/data/oasis/coastalBoatyardPlaces.js';import {COASTAL_BOATYARD_WORD_ART as words} from './src/data/oasis/coastalBoatyardTeaching.js';console.log(JSON.stringify({assets,palette,styles,cast,ids,words}));"
 return json.loads(subprocess.check_output(['node','--input-type=module','-e',source],cwd=ROOT,text=True))

def validate_assets(data,source):
 for key,canonical in {**source['assets'],**source['words']}.items():
  actual=data['assets'][key]
  assert set(actual) in (set(canonical),set(canonical)|{'path'}),key
  assert {field:actual[field] for field in canonical}==canonical,key
  assert 'path' not in actual or actual['path']=='assets/opening/'+key+'.png',key

def register_cast(sprites):
 source=contracts();palette=source['palette']
 for _,_,key in source['cast']:
  style=source['styles'][key]
  sprites.G_CAST[key]=dict(sprites.G_CAST[style['base']],head=style['head'],skin=style['skin'],
   h=tuple(palette[style['headTone']]),H=tuple(palette[style['headShade']]),
   g=tuple(palette[style['bodyTone']]),G=tuple(palette[style['bodyShade']]),extras=style['extras'])
  if hasattr(sprites,'CAST'):sprites.CAST[key]=sprites.G_CAST[key]

def generate(data,art_root):
 source=contracts();validate_assets(data,source)
 dest=Path(art_root);dest.mkdir(parents=True,exist_ok=True)
 study=load('arrival_runtime_drawings','scripts/coastalBoatyardStudy.py');study.ART=dest
 study.draw_assets({**data,'assets':{key:data['assets'][key] for key in source['assets']},'coastalBoatyardPalette':source['palette']})
 words=load('arrival_runtime_word_drawings','scripts/coastalBoatyardWordArt.py')
 word_data=words.word_data()
 word_data['assets']={key:data['assets'][key] for key in source['words']}
 words.generate(word_data,dest)

def build_ground(data,art_root):
 source=contracts();dest=Path(art_root);dest.mkdir(parents=True,exist_ok=True)
 maps={key:data['maps'][key] for key in source['ids']}
 assert all(m['districtId']=='coastal_port:shipwrights' for m in maps.values())
 study=load('arrival_runtime_ground','scripts/coastalArrivalStudy.py');study.ART=dest
 study.ground({**data,'maps':maps,'coastalPalette':source['palette']})

def cast_sheet(data,prior):
 # Match the existing build's cardinal walk/hem rules while preserving the old sheet exactly.
 import sys
 sys.path.insert(0,str(ROOT/'docs/stills'));import sprites
 register_cast(sprites);rows=data['peopleRows'];base=prior.height//24
 assert rows[:base]==data['assets']['people']['rows'][:base]
 result=Image.new('RGBA',(256,len(rows)*24));result.alpha_composite(prior)
 for index,id in enumerate(rows[base:],base):
  key=data['castKeys'][id]
  for di,direction in enumerate(('down','left','right','up')):
   drawn=sprites.cast_sprite(key,'side' if direction in ('left','right') else direction)
   if direction=='left':drawn=sprites.flip(drawn)
   for frame in range(4):
    pose=drawn.copy()
    if frame in (1,3):
     pose=Image.new('RGBA',(16,24));pose.alpha_composite(drawn.crop((0,0,16,17)))
     pose.alpha_composite(drawn.crop((0,17,16,24)),((1 if frame==1 else -1) if direction in ('left','right') else 0,17))
     pixels=pose.load()
     for x in (range(3,8) if frame==1 else range(8,13)):
      if pixels[x,22][3] and pixels[x,22]!=sprites.INK:pixels[x,22]=sprites.INK
    result.alpha_composite(pose,((di*4+frame)*16,index*24))
 assert result.crop((0,0,256,prior.height)).tobytes()==prior.tobytes()
 return result
