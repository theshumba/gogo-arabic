"""Check the exports against their original maps and the placement records."""
import sys
sys.dont_write_bytecode=True
from lib import *
from PIL import ImageChops
import village,groves,spring,souk,scholars,caravan,interiors
screens=json.loads((HERE/'manifest.json').read_text())
things=json.loads((HERE/'things.json').read_text())['screens']
assert len(screens)==len(things)==44
assert {s['file'] for s in screens}=={p.name for p in (HERE/'png').glob('*.png')}
checked_people=0
for mod in [village,groves,spring,souk,scholars,caravan]:
 district,centre,_=mod.build()
 assert 60<=district.w//16<=100 and 40<=district.h//16<=60
 for sc in [district,getattr(interiors,mod.__name__)()]:
  for key,im,x,y in sc.people_images:
   pixels=[(i,j) for j in range(im.height) for i in range(im.width) if im.getpixel((i,j))[3]>200]
   visible=sum(sc.img.getpixel((x+i,y+j))==im.getpixel((i,j)) for i,j in pixels)/len(pixels)
   assert visible>=.94,(sc.label,key,'hidden pixels',1-visible)
   checked_people+=1
  for thing,(x,y,w,h) in sc.boxes:
   if thing['kind'] not in ['plant','animal'] or thing['name']=='duck':continue
   tx=(x+w/2)/16;ty=(y+h-7)/16
   wet=any(a<tx<b and c<ty<d for a,c,b,d in sc.water)
   crossing=any(a<=tx<=b and c<=ty<=d for a,c,b,d in sc.bridges)
   assert not wet or crossing,(sc.label,thing['name'],'in water')
 for screen in [s for s in screens if s['file'].split('-')[1]==mod.__name__ and '-interior' not in s['file']]:
  x,y=screen['camera'];w,h=screen['native'];z=screen['zoom']
  expected=district.img.crop((x,y,x+w,y+h)).resize((w*z,h*z),Image.Resampling.NEAREST).convert('RGB')
  actual=Image.open(HERE/'png'/screen['file']).convert('RGB')
  assert not ImageChops.difference(expected,actual).getbbox(),screen['file']
  if '-full-map' not in screen['file']:assert 20<=w/16<=40 and 12<=h/16<=24
for screen in screens:
 meta=things[screen['file']]
 assert meta['camera']==screen['camera'] and meta['zoom']==screen['zoom'] and meta['squarePx']==16
 with Image.open(HERE/'png'/screen['file']) as im:assert im.size==(screen['width'],screen['height'])
 for t in meta['things']:
  assert t['name'] and t['kind'] in ['person','animal','building','prop','plant','water','ground']
  assert t['w']>0 and t['h']>0
  assert all(isinstance(t[k],(int,float)) for k in ['x','y','w','h'])
cast_pixels=[S.cast_sprite(k,'down').tobytes() for k in S.G_CAST]
assert len(cast_pixels)==len(set(cast_pixels))==25
report=dict(screens=44,districts=6,interiors=6,castMembers=25,peoplePlacementsVisible=checked_people,exportPixelsMatchPlacementCameras=True,metadataEntries=sum(len(s['things']) for s in things.values()),landActorsInWater=0)
(HERE/'validation.json').write_text(json.dumps(report,indent=2)+'\n')
print(json.dumps(report))
