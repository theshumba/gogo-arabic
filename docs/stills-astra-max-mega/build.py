#!/usr/bin/env python3
"""Build native scenes, overlays and all 44 exact PNG exports. Local files only."""
import sys,subprocess,json,textwrap,hashlib
sys.dont_write_bytecode=True
from scenes import *
from interiors import INTERIORS
from art import export,PROV,register
FONT=ImageFont.truetype(str(ROOT/'public/assets/fonts/PixeloidSans.ttf'),9)
FONT11=ImageFont.truetype(str(ROOT/'public/assets/fonts/PixeloidSans.ttf'),11)
RENDERS=[];SCREENS={};PLACEMENTS={};CHECKS={};USED=set()
VOCAB={v['id']:v for v in json.loads((ROOT/'src/data/vocabulary.json').read_text())}

def overview():
 s=Scene('overview',45,28,'paper');d=ImageDraw.Draw(s.img)
 d.text((24,17),'THE OASIS',font=ImageFont.truetype(str(ROOT/'public/assets/fonts/PixeloidSans.ttf'),20),fill=P['ink'])
 d.text((25,44),'Six districts. One journey out and home.',font=FONT11,fill=P['woodLo'])
 # Quiet contour lines on the parchment mark the landscape around the inhabited ribbon.
 for x,y,w in [(450,50,150),(510,82,130),(24,104,94),(535,345,140),(29,359,130)]:
  for j in range(3):d.line([(x,y+j*5),(x+20,y-3+j*5),(x+w-28,y+2+j*5),(x+w,y+j*5)],fill=P['stoneHi'])
 nodes={'village':(170,329),'groves':(112,214),'spring':(284,125),'souk':(404,333),'scholars':(450,174),'caravan':(629,249)}
 links=[('village','groves'),('groves','spring'),('village','souk'),('spring','scholars'),('souk','scholars'),('souk','caravan'),('scholars','caravan')]
 for a,b in links:
  x,y=nodes[a];xx,yy=nodes[b];mid=((x+xx)//2,y if a=='village' and b=='souk' else (y+yy)//2)
  pts=[(x,y),mid,(xx,yy)];d.line(pts,fill=P['woodLo'],width=7);d.line(pts,fill=P['paper'],width=3)
  s.region(a+' to '+b,'ground',[min(x,xx)-4,min(y,yy)-4,abs(xx-x)+8,abs(yy-y)+8],'Symbolic route, not walkable scale')
 # A blue feeder makes the headwater relationship visible alongside the route network.
 d.line([(280,144),(257,173),(160,190),(121,198)],fill=P['waterD'],width=3)
 for key,(x,y) in nodes.items():
  if key=='village':
   for dx,dy in [(-31,-20),(-14,-32),(8,-20)]:
    d.rectangle((x+dx,y+dy,x+dx+17,y+dy+14),fill=P['stoneHi'],outline=P['woodLo']);d.rectangle((x+dx+6,y+dy+7,x+dx+10,y+dy+14),fill=P['woodLo'])
   d.ellipse((x+2,y-4,x+14,y+5),fill=P['waterD'],outline=P['woodLo'])
  elif key=='groves':
   for yy in range(y-33,y-1,12):
    d.line((x-46,yy+10,x+38,yy+10),fill=P['waterD'])
    for xx in range(x-44,x+38,13):d.line((xx,yy+2,xx,yy+8),fill=P['woodLo']);d.polygon([(xx-4,yy+2),(xx,yy-2),(xx+4,yy+2),(xx,yy+1)],fill=P['green'])
  elif key=='spring':
   d.rectangle((x-32,y-36,x+31,y-5),fill=P['stone'],outline=P['woodLo']);d.ellipse((x-39,y-6,x+38,y+19),fill=P['waterD'],outline=P['woodLo'])
   for dx in [-16,12]:d.rectangle((x+dx,y-34,x+dx+5,y+4),fill=P['waterL'])
  elif key=='souk':
   for dx in [-32,-10,12]:
    d.rectangle((x+dx,y-25,x+dx+19,y-8),fill=P['stoneHi'],outline=P['woodLo']);d.rectangle((x+dx,y-19,x+dx+19,y-15),fill=P['red'])
   d.ellipse((x-6,y-3,x+8,y+8),fill=P['waterD'],outline=P['woodLo'])
  elif key=='scholars':
   d.rectangle((x-18,y-20,x+18,y+2),fill=P['paper'],outline=P['woodLo']);d.ellipse((x-16,y-35,x+16,y-5),fill=P['paper'],outline=P['woodLo']);d.rectangle((x+25,y-39,x+31,y+3),fill=P['paper'],outline=P['woodLo']);d.polygon([(x+24,y-39),(x+28,y-47),(x+32,y-39)],fill=P['gold'],outline=P['woodLo'])
  else:
   for dx in [-28,23]:d.rectangle((x+dx,y-24,x+dx+7,y+4),fill=P['stone'],outline=P['woodLo'])
   d.polygon([(x-18,y-6),(x-8,y-22),(x+4,y-6)],fill=P['stoneHi'],outline=P['woodLo'])
   d.line([(x,y-25),(x+5,y-60),(x+5,y-85)],fill=P['woodLo'],width=5);d.line([(x,y-25),(x+5,y-60),(x+5,y-85)],fill=P['paper'],width=2)
  s.region(key+' district symbol','building',[x-47,y-48,94,70],'Symbolic cartography of this collection')
 labels={'village':('01  Palm Village','Home, well and Fatima'),'groves':('02  Palm Groves','Headwater and harvest'),'spring':('03  The Spring','Falls and the hidden cave'),'souk':('04  The Souk','Bread, cloth and exchange'),'scholars':('05  Scholars’ Quarter','A courtyard for learning'),'caravan':('06  Caravan Road','Care, loading, departure')}
 for k,(line,note) in labels.items():
  x,y=nodes[k];y+=28;ww=max(d.textbbox((0,0),line,font=FONT11)[2],d.textbbox((0,0),note,font=FONT)[2])+16
  d.rectangle((x-ww//2,y-4,x+ww//2,y+29),fill=P['paper']);d.line((x-ww//2,y-4,x+ww//2,y-4),fill=P['woodLo'])
  d.text((x,y+3),line,font=FONT11,anchor='mm',fill=P['ink']);d.text((x,y+19),note,font=FONT,anchor='mm',fill=P['woodLo'])
 d.text((26,419),'Symbolic overview · paths correspond to the six district designs',font=FONT,fill=P['woodLo'])
 return s

def castsheet():
 s=Scene('cast',42,25,'paper');d=ImageDraw.Draw(s.img)
 d.text((18,15),'THE PEOPLE YOU MEET',font=ImageFont.truetype(str(ROOT/'public/assets/fonts/PixeloidSans.ttf'),16),fill=P['ink'])
 d.text((18,38),'The approved cast, in the roles used throughout these stills.',font=FONT,fill=P['woodLo'])
 for i,key in enumerate(ROLES):
  x=16+(i%6)*108;y=62+(i//6)*109
  d.rectangle((x,y,x+100,y+99),fill='#edd4aa',outline=P['stone'])
  for j,face in enumerate(['down','right','up']):s.place('person-'+key+'-'+face,(x+14+j*26)/16,(y+9)/16,cast.G_CAST[key]['name'],'person',ROLES[key],solid=False)
  name=cast.G_CAST[key]['name'].replace('Jaddah ','').replace('Shaykh ','').replace('Captain ','')
  d.text((x+6,y+42),name,font=FONT11,fill=P['ink'])
  for line_no,line in enumerate(textwrap.wrap(ROLES[key],18)):d.text((x+6,y+59+line_no*11),line,font=FONT,fill=P['woodLo'])
 return s

def emit(num,slug,s,label,group,view,center=None,size=None,zoom=3,overlay=None,evening=False,caption=''):
 name=f'{num:02}-{slug}.png';im=s.draw(evening)
 if size:
  cx,cy=center or s.center;w,h=size;cam=[round(cx-w/2),round(cy-h/2)]
  assert cam[0]>=0 and cam[1]>=0 and cam[0]+w<=s.w and cam[1]+h<=s.h,(name,cam)
  im=im.crop((cam[0],cam[1],cam[0]+w,cam[1]+h))
 else:cam=[0,0]
 native=HERE/'inspection'/'native';native.mkdir(exist_ok=True)
 im.save(native/name)
 SCREENS[name]=dict(label=label,squarePx=16,zoom=zoom,camera=cam,things=s.things())
 record=dict(file=name,label=label,group=group,view=view,width=im.width*zoom,height=im.height*zoom,zoom=zoom,nativeWidth=im.width,nativeHeight=im.height,camera=cam,caption=caption,overlay=overlay,evening=evening)
 RENDERS.append(record)
 PLACEMENTS[name]=dict(scene=s.id,worldSize=[s.w,s.h],cameraCenter=[cam[0]+im.width/2,cam[1]+im.height/2],placements=s.items,terrain=s.terrain,targets=s.targets,lights=s.lights)
 CHECKS[name]=s.checks()
 for o in s.items:
  if o['kind']=='person':USED.add(o['asset'].split('-')[1])
 return name

def moment_specs(key,s):
 if key=='village':
  a=s.move('amal',26,25.5,'up');b=s.move('amal',31,27.5,'up')
  return [(a,(px(27),px(24)),"Coming home",None,False,'Umm Amal at the blue house, with the well and shop visible beyond.'),(b,(px(31),px(25)),"First word at the well",dict(type='beginner',id='water_1',title='Look at the water. Then hear its name.',action='Next: connect the sound to the water',status='Heard, not learned'),False,'A sound-first design for a learner who cannot read yet. Static, without audio playback.')]
 if key=='groves':
  a=s.move('amal',16,35.8,'up');b=s.move('amal',35,21.5,'up')
  return [(a,(px(18),px(31)),"Sorting the date harvest",None,False,'Picked dates move from basket to sorting table to the waiting cart.'),(b,(px(35),px(20)),"Water to the young palms",None,False,'Omar, the sluice, cleared silt and its irrigated branch explain the work.')]
 if key=='spring':
  a=s.move('amal',45,21,'up');b=s.move('amal',45,41,'right').move('khadija',47.2,40.5,'left')
  return [(a,(px(43),px(19)),"A way behind the water",None,False,'Stone steps and a dry ledge make the cave entrance reachable.'),(b,(px(45),px(38.5)),"The healer’s harvest",None,False,'Khadija’s refuge, herb beds, sorting place and water form one useful pocket.')]
 if key=='souk':
  a=s.move('amal',20,25.5,'left');b=s.move('amal',20,26,'up')
  holder=next(o for o in a.items if o['asset'].startswith('person-amal-'));holder['surface']=[holder['x']-4,holder['y']+14,8,5];a.attach('bread',holder,-4,14,'A small loaf in Amal’s hand','Native 8 by 5 pixel world prop, touching the forward hand')
  return [(a,(px(20),px(24)),"Bread for the journey",dict(type='word',id='bread_1',title='Noor has bread ready for the market.',action='Next: carry it to the caravan',status='Met here, still to practise'),False,'A small loaf has reached Amal’s hand; Noor and her customer stand on the open side of the counter.'),(b,(px(20),px(24)),"The last batch at dusk",None,True,'The oven and supported lanterns provide local light while the lane stays visible.')]
 if key=='scholars':
  a=s.move('amal',21,36.5,'left').move('ibrahim',18.5,34,'down');b=s.move('amal',29,40,'right')
  return [(a,(px(20),px(34)),"A book in its place",dict(type='sentence',id='small_1',title='Ibrahim points out the small book.',action='Next: approach the book on the table',status='Contextual reading, static design'),False,'A complete existing vowelled sentence belongs to the visible book and teacher.'),(b,(px(29),px(38)),"A lesson in the garden",None,False,'A quiet lesson beside plants, seats and the path back into the court.')]
 a=s.move('amal',37,22,'up');b=s.move('amal',71,22,'up')
 return [(a,(px(37),px(20)),"Ready to leave the Oasis",None,False,'The captain, loaded cart and cared-for camels face the open gate.'),(b,(px(71),px(20)),"The old fort cellar",None,False,'A clear track leads through the broken fort to the descending stair.')]

def main():
 emit(1,'oasis-overview',overview(),'The Oasis, six connected districts','Overview','Overview',zoom=2,caption='Symbolic cartography, distinct from the walkable scenes.')
 for i,(key,title,fn) in enumerate(DISTRICTS):
  s=finish(fn());base=2+i*7
  emit(base,key+'-full',s,title+', full district',title,'Full district',zoom=1,caption=f'{s.w//16} × {s.h//16} squares. One native pixel scale throughout.')
  for j,(view,w,h,zoom) in enumerate([('Phone',352,192,2),('Laptop',480,304,3),('Monitor',640,352,4)]):
   emit(base+1+j,key+'-'+view.lower(),s,title+', '+view.lower(),title,view,size=(w,h),zoom=zoom,caption='Same player position and camera centre. Larger screens reveal more of this place.')
  for j,(m,c,title2,overlay,evening,caption) in enumerate(moment_specs(key,s)):
   if overlay:
    v=VOCAB[overlay['id']];overlay.update(arabic=v['exampleSentence']['arabic'] if overlay['type']=='sentence' else v['arabic'],english=v['exampleSentence']['english'] if overlay['type']=='sentence' else v['english'],pronunciation=v['exampleSentence']['transliteration'] if overlay['type']=='sentence' else v['transliteration'],source='src/data/vocabulary.json#'+v['id'])
   emit(base+4+j,key+f'-moment-{j+1}',m,title2,title,'Moment',center=c,size=(480,304),overlay=overlay,evening=evening,caption=caption)
  inside=INTERIORS[key]();emit(base+6,key+'-interior',inside,title+', interior',title,'Interior',zoom=4 if key=='village' else 3,caption='A static cutaway interior with its own local coordinates.')
 emit(44,'oasis-cast',castsheet(),'The people of the Oasis','Cast','Cast',zoom=3,caption='18 distinct people from the approved cast, all used in this collection.')
 assert len(RENDERS)==44
 save_json(HERE/'things.json',dict(screens=SCREENS));save_json(HERE/'placements.json',PLACEMENTS);save_json(HERE/'manifest.json',RENDERS);save_json(HERE/'inspection'/'placement-checks.json',CHECKS);export()
 print(json.dumps({k:v for k,v in CHECKS.items() if v},indent=2));print('44 native scenes composed; cast keys',len(USED))
 if '--native-only' not in sys.argv:
  subprocess.run(['node',str(HERE/'overlays.mjs')],check=True,cwd=ROOT)
  finalize()

def finalize():
 records=json.loads((HERE/'manifest.json').read_text())
 for r in records:
  im=Image.open(HERE/'inspection/native'/r['file']).convert('RGBA')
  overlay=HERE/'inspection/overlays'/r['file']
  if r['overlay']:
   layer=Image.open(overlay).convert('RGBA');assert layer.getbbox(),r['file']+' has an empty overlay';im.alpha_composite(layer)
  im.resize((r['width'],r['height']),Image.Resampling.NEAREST).convert('RGB').save(HERE/'png'/r['file'])
 w=1440;cw=240;ch=190;out=Image.new('RGB',(w,8*ch),P['void']);d=ImageDraw.Draw(out)
 for i,r in enumerate(records):
  im=Image.open(HERE/'png'/r['file']);im.thumbnail((232,153),Image.Resampling.NEAREST);x=i%6*cw;y=i//6*ch
  out.paste(im,(x+(cw-im.width)//2,y));d.text((x+5,y+157),f'{i+1:02} {r["label"][:31]}',font=FONT,fill=P['paper'])
 out.save(HERE/'contact-sheet.jpg',quality=92)
 data=json.dumps(records,ensure_ascii=False).replace('</','<\\/')
 template=(HERE/'viewer.html').read_text();(HERE/'index.html').write_text(template.replace('/*__MANIFEST__*/',data))
 print('Final PNGs and offline viewer written:',len(records))

if __name__=='__main__':
 if '--finalize' in sys.argv:finalize()
 else:main()
