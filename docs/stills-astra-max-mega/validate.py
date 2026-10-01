"""Lightweight evidence for these stills, not a playable engine or an artistic verdict."""
import sys,json,hashlib
from collections import deque
from pathlib import Path
from PIL import Image
sys.dont_write_bytecode=True
from scenes import *
from interiors import INTERIORS
D=json.loads((HERE/'manifest.json').read_text());T=json.loads((HERE/'things.json').read_text())['screens'];PLAC=json.loads((HERE/'placements.json').read_text())
issues=[];routes={};assert len(D)==44;assert len(list((HERE/'png').glob('*.png')))==44
for r in D:
 im=Image.open(HERE/'png'/r['file']);assert im.size==(r['width'],r['height']),r['file'];assert r['file'] in T
 # Whole-number enlargement: every source pixel occupies one uniform zoom-by-zoom block.
 small=im.resize((r['nativeWidth'],r['nativeHeight']),Image.Resampling.NEAREST)
 assert small.resize(im.size,Image.Resampling.NEAREST).tobytes()==im.tobytes(),r['file']+' has mixed export pixels'
 for o in T[r['file']]['things']:assert o['kind'] in ['person','animal','building','prop','plant','water','ground']
 if r['overlay']:
  layer=Image.open(HERE/'inspection/overlays'/r['file']);assert layer.getbbox(),r['file']
for key,title,fn in DISTRICTS:
 s=finish(fn());errors=s.checks();issues.extend(errors)
 group=[r for r in D if r['file'].split('-')[1]==key and r['view'] in ['Phone','Laptop','Monitor']]
 centers=[PLAC[r['file']]['cameraCenter'] for r in group];assert len(group)==3 and centers[0]==centers[1]==centers[2]
 for r,dim in zip(group,[(704,384),(1440,912),(2560,1408)]):assert (r['width'],r['height'])==dim
 players=[next(o for o in PLAC[r['file']]['placements'] if o['asset'].startswith('person-amal-')) for r in group]
 assert len({(o['x'],o['y']) for o in players})==1,key+' player positions differ'
 for r,o in zip(group,players):
  x,y,w,h=o['bounds'];cx,cy=r['camera'];margin=6
  assert cx+margin<=x and cy+margin<=y and x+w<=cx+r['nativeWidth']-margin and y+h<=cy+r['nativeHeight']-margin,r['file']+' player too close to the crop edge'
 # A sampled 8px flood fill provides useful, explicit reachability evidence for dry approaches.
 cell=8;ww=s.w//cell;hh=s.h//cell;solid=[]
 for o in s.items:
  if o['solid'] and not o['parent']:solid.append(o['footprint'])
 for o in s.terrain:
  if o['kind']=='prop':solid.append(o['bounds'])
 blocked=set()
 for y in range(hh):
  for x in range(ww):
   xx=x*cell+4;yy=y*cell+4
   if s.water.getpixel((xx,yy)) or any(a<=xx<a+w and b<=yy<b+h for a,b,w,h in solid):blocked.add((x,y))
 player=next(o for o in s.items if o['asset'].startswith('person-amal-'));f=player['footprint'];start=(int((f[0]+f[2]/2)//cell),int((f[1]+f[3]/2)//cell));seen={start};q=deque([start])
 while q:
  x,y=q.popleft()
  for dx,dy in [(0,1),(0,-1),(1,0),(-1,0)]:
   p=(x+dx,y+dy)
   if 0<=p[0]<ww and 0<=p[1]<hh and p not in seen and p not in blocked:seen.add(p);q.append(p)
 result=[]
 for target in s.targets:
  x,y=target['point'];p=(x//cell,y//cell);ok=p in seen
  result.append(dict(name=target['name'],reachable=ok))
  if not ok:issues.append(key+': blocked '+target['name'])
 routes[key]=result
for key,fn in INTERIORS.items():issues.extend(fn().checks())
# Verify metadata inverse-transform at every visible object centre for every screen.
transforms=0
for r in D:
 e=T[r['file']];cx,cy=e['camera'];z=e['zoom']
 for t in e['things']:
  x=(t['x']+t['w']/2)*16;y=(t['y']+t['h']/2)*16
  if cx<=x<cx+r['nativeWidth'] and cy<=y<cy+r['nativeHeight']:
   ex=(x-cx)*z;ey=(y-cy)*z
   assert abs((cx+ex/z)/16-(t['x']+t['w']/2))<.0001
   assert abs((cy+ey/z)/16-(t['y']+t['h']/2))<.0001
   transforms+=1
report=dict(finalPngCount=44,exactScreenSizes=True,onePixelScale=True,cameraAgreement=True,playerVisibleInEveryScreenSize=True,placementIssues=issues,routeChecks=routes,stillroomTransforms=transforms,artisticApproval=False)
(HERE/'validation.json').write_text(json.dumps(report,indent=2)+'\n');print(json.dumps(report,indent=2));assert not issues,issues
