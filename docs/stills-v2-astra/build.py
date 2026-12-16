"""Rebuild only this folder: python3 docs/stills-v2-astra/build.py"""
import sys
sys.dont_write_bytecode=True
from lib import *
import village,groves,spring,souk,scholars,caravan,interiors,overview
PNG=HERE/'png';PNG.mkdir(exist_ok=True)
SCREENS=[];THINGS={'screens':{}}
def save(sc,slug,title,desc,zoom=3,tiles=None,centre=None,group='The Oasis'):
 n=len(SCREENS)+1;filename=f'{n:02d}-{slug}.png'
 if tiles:
  w,h=tiles[0]*16,tiles[1]*16
  cx,cy=centre[0]*16,centre[1]*16
  x=max(0,min(sc.w-w,round(cx-w/2)));y=max(0,min(sc.h-h,round(cy-h/2)))
 else:x=y=0;w,h=sc.w,sc.h
 im=sc.img.crop((x,y,x+w,y+h));im=im.resize((w*zoom,h*zoom),Image.Resampling.NEAREST)
 im.save(PNG/filename)
 visible=[t for t in sc.things if t['x']*16<x+w and (t['x']+t['w'])*16>x and t['y']*16<y+h and (t['y']+t['h'])*16>y]
 THINGS['screens'][filename]=dict(label=title,squarePx=16,zoom=zoom,camera=[x,y],things=visible)
 SCREENS.append(dict(file=filename,title=title,description=desc,group=group,width=im.width,height=im.height,zoom=zoom,camera=[x,y],native=[w,h],full=tiles is None))

save(overview.build(),'oasis-overview','The Oasis','Six large districts joined by roads. A symbolic overview in the approved map style.',2)
for name,mod in [('village',village),('groves',groves),('spring',spring),('souk',souk),('scholars',scholars),('caravan',caravan)]:
 sc,centre,moments=mod.build()
 save(sc,name+'-full-map',sc.label+' · whole district',f'{sc.w//16} × {sc.h//16} squares. Small working places linked by readable paths.',1,group=sc.label)
 for size,z,ts in [('phone',2,(22,12)),('laptop',3,(30,19)),('monitor',4,(40,22))]:
  save(sc,name+'-'+size,sc.label+' · '+size,f'The same spot, {ts[0]} × {ts[1]} squares visible at {z}×.',z,ts,centre,sc.label)
 for i,(focus,title,desc) in enumerate(moments,1):save(sc,f'{name}-moment-{i}',title,desc,3,(30,19),focus,sc.label)
 inside=getattr(interiors,name)()
 save(inside,name+'-interior',inside.label,'A connected interior at laptop size, with clear walking space around the work.',3,(30,19),(15,9.5),sc.label)
save(overview.cast(),'oasis-cast','The Oasis cast','Every person has a different combination of covering, clothing, age and skin tone. Hand-authored native pixel grids.',3)
(HERE/'things.json').write_text(json.dumps(THINGS,ensure_ascii=False,indent=2))
(HERE/'screens.js').write_text('const SCREENS = '+json.dumps(SCREENS,ensure_ascii=False,indent=2)+';\n')
(HERE/'manifest.json').write_text(json.dumps(SCREENS,ensure_ascii=False,indent=2))
print(f'Built {len(SCREENS)} numbered PNGs, {len(THINGS["screens"])} matching things lists.')
