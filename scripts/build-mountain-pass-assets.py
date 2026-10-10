"""Original native Departure pixels; writes only to the requested art folder."""
from pathlib import Path
from PIL import Image,ImageDraw
import importlib.util
ROOT=Path(__file__).resolve().parents[1]
BUILDER='scripts/build-mountain-pass-assets.py'
def mountain_module():
 spec=importlib.util.spec_from_file_location('pass_mountain_art',ROOT/'scripts/build-mountain-shelter-assets.py');m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m);return m
def register_cast(sprites):
 for new,old,skin,head,extras,cloth,shade,wrap,wrap_shade in [
  ('pass_nabil','hearth_fawzi','deep','turban',['imamah_tail','belt'],(123,143,149),(72,96,105),(179,159,124),(110,93,67)),
  ('pass_sawsan','hearth_salwa','tan','khimar',['khimar','pin'],(174,134,114),(110,79,63),(137,160,149),(79,106,91)),
  ('pass_salim','hearth_rashid','medium','ghutra',['front','belt'],(151,150,115),(96,95,66),(158,132,149),(103,77,95)),
  ('pass_mariam','hearth_nayla','dark','hijab',['pattern','pin'],(136,157,175),(79,104,126),(178,151,122),(115,92,68)),
  ('pass_khadija','hearth_lubna','light','shayla',['tail','pin'],(154,132,168),(96,75,113),(166,169,125),(106,111,71)),
  ('pass_iyad','hearth_harun','tan','kufi',['front','belt'],(167,142,113),(108,85,63),(127,153,160),(75,102,111)),
 ]:sprites.G_CAST[new]=dict(sprites.G_CAST[old],skin=skin,head=head,extras=extras,g=cloth,G=shade,h=wrap,H=wrap_shade,child=False)
def generate(data,art_root):
 dest=Path(art_root);dest.mkdir(parents=True,exist_ok=True)
 # The existing Mountain palette is shared by the terrain and every new object.
 base=mountain_module();p={**data['palette'],**base.mountain_module().mountain_module().mountain_module().ridge_module().RIDGE_PALETTE}
 for key,meta in data['assets'].items():
  if not key.startswith('pass-') or key.startswith('pass-word-'):continue
  assert meta.get('original')==BUILDER
  name=key.removeprefix('pass-');w,h=meta['w'],meta['h'];im=Image.new('RGBA',(w,h));d=ImageDraw.Draw(im)
  def box(b,t,e=None):d.rectangle(b,fill=p[t],outline=p[e] if e else None)
  def line(b,t,width=1):d.line(b,fill=p[t],width=width)
  def board(x,y,ww,hh):
   box((x,y,x+ww,y+hh),'woodTop','woodInk');line((x+2,y+2,x+ww-2,y+2),'woodLight')
  def paper(x,y,ww,hh):box((x,y,x+ww,y+hh),'clothWhite','woodInk')
  def roof(x,y,ww,hh):
   d.polygon([(x,y+hh),(x+ww//2,y),(x+ww,y+hh)],fill=p['roof'],outline=p['roofInk'])
   for yy in range(y+8,y+hh,8):line((x+ww//2-(yy-y)*ww//hh//2+3,yy,x+ww//2+(yy-y)*ww//hh//2-3,yy),'roofLight')
  def check(x,y,colour='clothBlue'):line((x,y+3,x+3,y+6,x+9,y),colour,2)
  def route(x,y,colour='clothBlue',reverse=False):
   line((x,y+10,x+6,y+10,x+6,y+4,x+15,y+4,x+15,y+10,x+23,y+10),colour,2)
   for xx,yy in [(x,y+10),(x+6,y+4),(x+15,y+10),(x+23,y+10)]:box((xx-1,yy-1,xx+1,yy+1),colour)
   if reverse:line((x+19,y+7,x+23,y+10,x+19,y+13),'clothRed')
  if name.endswith('-front'):
   box((6,39,w-7,h-5),'stoneLight','stoneInk');roof(1,2,w-3,42)
   for yy in range(47,h-8,8):
    line((8,yy,w-9,yy),'stoneShade')
    for xx in range(10+(yy//8%2)*8,w-10,16):line((xx,yy-7,xx,yy),'stoneShade')
   cx=w//2;box((cx-8,h-33,cx+7,h-2),'woodInk');box((cx-7,h-32,cx+6,h-3),'woodSide');line((cx,h-31,cx,h-4),'woodGrain')
   for xx in [15,w-31]:box((xx,51,xx+15,66),'stoneInk');box((xx+2,53,xx+13,64),'sky');line((xx+7,52,xx+7,65),'woodGrain')
   paper(cx-15,47,29,15)
   if name=='council-front':line((cx-10,52,cx+10,52),'clothBlue');line((cx-10,57,cx+7,57),'woodGrain')
   else:route(cx-12,48)
  elif name=='route-board':
   for xx in [7,w-13]:box((xx,24,xx+5,h-3),'woodGrain','woodInk');box((xx-3,h-7,xx+8,h-1),'stoneShade','stoneInk')
   board(8,5,w-17,65);paper(15,11,w-31,47)
   line((22,45,40,45,40,25,64,25,64,45,85,45),'clothBlue',3)
   for xx,yy in [(22,45),(40,25),(64,45),(85,45)]:box((xx-3,yy-3,xx+3,yy+3),'woodGrain','woodInk')
   line((23,64,87,64),'clothRed',2)
  elif name=='stop-shelter':
   roof(0,2,w-1,38)
   for xx in [10,w-15]:box((xx,40,xx+4,h-4),'woodGrain','woodInk');box((xx-3,h-8,xx+7,h-2),'stoneShade','stoneInk')
   board(22,h-29,35,7);board(74,h-39,32,7)
   for xx,yy in [(25,h-22),(51,h-22),(77,h-32),(101,h-32)]:box((xx,yy,xx+3,h-7),'woodGrain','woodInk')
   paper(27,h-38,24,7);line((29,h-36,48,h-36),'clothBlue');box((80,h-51,98,h-40),'clothRed','woodInk');line((82,h-48,96,h-48),'clothWhite')
   line((34,h-3,70,h-3),'stoneLight',2)
  elif name=='pass-arch':
   for xx in [3,w-21]:
    box((xx,23,xx+17,h-4),'stoneLight','stoneInk')
    for yy in range(31,h-7,8):line((xx+1,yy,xx+16,yy),'stoneShade')
   d.polygon([(3,23),(18,8),(w-19,8),(w-4,23),(w-20,29),(20,29)],fill=p['stoneShade'],outline=p['stoneInk'])
   line((20,11,w-21,11),'stoneLight',2);line((23,29,w-24,29),'stoneInk')
  elif name=='station-rack':
   for xx in [3,w-8]:box((xx,5,xx+4,h-1),'woodGrain','woodInk')
   for yy in [8,28,48]:board(4,yy,w-9,5)
   for xx,yy in [(12,15),(34,15),(12,35),(34,35)]:paper(xx,yy,15,10);line((xx+3,yy+3,xx+12,yy+3),'clothBlue')
  elif name.endswith('-marker'):
   box((w//2-2,12,w//2+2,h-2),'woodGrain','woodInk');box((4,3,w-5,22),'clothWhite','woodInk')
   if name=='quiet-marker':board(9,14,13,3);line((9,8,22,8),'clothBlue')
   elif name=='account-marker':line((8,8,24,8),'clothBlue');line((8,12,21,12),'woodGrain');check(15,14)
   else:line((8,17,16,7,24,17),'stoneInk',2);line((13,12,20,12),'clothBlue')
  elif name=='held-route-book':
   box((0,1,w-1,h-2),'woodInk');paper(1,2,w-3,h-5);line((w//2,2,w//2,h-3),'woodGrain');line((3,5,6,5),'clothBlue');line((10,7,13,7),'clothBlue')
  elif name=='rest-support':
   board(2,12,w-5,7)
   for xx in [5,w-10]:box((xx,20,xx+3,h-2),'woodGrain','woodInk')
   paper(7,5,w-16,6);line((9,7,w-11,7),'clothBlue')
  else:
   assert name in ['earlier-plan','current-plan','condition-card','weather-account','needs-account','earlier-retelling','corrected-retelling','rehearsal-card','onward-card'],name
   paper(2,2,w-5,h-5)
   if name in ['earlier-plan','current-plan','rehearsal-card','onward-card']:
    route(4,4,'clothRed' if name=='earlier-plan' else 'clothBlue',name=='onward-card')
    if name=='current-plan':check(17,14)
    if name=='rehearsal-card':line((8,18,13,18),'woodGrain')
   elif name=='condition-card':line((6,7,15,7),'clothBlue');line((6,11,15,11),'woodGrain');line((18,7,25,11,18,15),'clothBlue');check(8,15)
   elif name=='weather-account':d.ellipse((5,5,17,12),fill=p['stoneShade'],outline=p['stoneInk']);line((20,7,25,7,23,10),'clothBlue');line((6,17,25,17),'woodGrain')
   elif name=='needs-account':line((15,5,15,19),'woodGrain');board(5,13,7,3);box((19,8,26,16),'clothRed','woodInk')
   else:
    for yy in [6,10,14]:line((6,yy,24,yy),'woodGrain')
    if name=='earlier-retelling':line((5,18,26,18),'clothRed')
    else:check(18,14)
  assert im.getbbox(),key;im.save(dest/(key+'.png'))
def build_ground(data,art_root):mountain_module().build_ground(data,art_root)
