"""Hand-authored native workshop pixels. Writes only the requested isolated output."""
from pathlib import Path
from PIL import Image,ImageDraw
import importlib.util
ROOT=Path(__file__).resolve().parents[1]
BUILDER='scripts/build-mountain-shelter-assets.py'
def mountain_module():
 spec=importlib.util.spec_from_file_location('shelter_mountain_ground',ROOT/'scripts/build-mountain-weather-assets.py');m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m);return m
def register_cast(sprites):
 for new,old,skin,head,extras,cloth,shade,wrap,wrap_shade in [
  ('shelter_basim','hearth_fawzi','medium','ghutra',['front','belt'],(144,119,91),(92,73,57),(169,178,155),(105,116,92)),
  ('shelter_rahat','hearth_salwa','dark','shayla',['tail','pin'],(115,145,155),(65,94,108),(178,142,114),(116,85,66)),
  ('shelter_imad','hearth_rashid','tan','kufi',['front','belt'],(157,139,111),(98,83,65),(130,145,157),(75,92,108)),
  ('shelter_nuha','hearth_nayla','light','khimar',['khimar','pin'],(135,148,111),(82,101,66),(179,157,167),(111,88,105)),
  ('shelter_sami','hearth_harun','deep','turban',['imamah_tail','belt'],(154,131,157),(99,77,108),(176,162,132),(111,97,72)),
  ('shelter_rana','hearth_lubna','medium','hijab',['pattern','pin'],(177,150,109),(111,91,65),(124,158,154),(72,104,101)),
 ]:sprites.G_CAST[new]=dict(sprites.G_CAST[old],skin=skin,head=head,extras=extras,g=cloth,G=shade,h=wrap,H=wrap_shade,child=False)
def generate(data,art_root):
 dest=Path(art_root);dest.mkdir(parents=True,exist_ok=True)
 p={**data['palette'],**mountain_module().mountain_module().mountain_module().ridge_module().RIDGE_PALETTE}
 for key,meta in data['assets'].items():
  if not key.startswith('shelter-'):continue
  assert meta.get('original')==BUILDER
  name=key.removeprefix('shelter-');w,h=meta['w'],meta['h'];im=Image.new('RGBA',(w,h));d=ImageDraw.Draw(im)
  def box(b,t,e=None):d.rectangle(b,fill=p[t],outline=p[e] if e else None)
  def line(b,t,width=1):d.line(b,fill=p[t],width=width)
  def board(x,y,ww=24,hh=7):
   box((x,y,x+ww,y+hh),'woodTop','woodInk');line((x+2,y+2,x+ww-2,y+2),'woodLight');line((x+4,y+hh-2,x+ww-3,y+hh-2),'woodGrain')
  def cloth(x,y,ww=23,hh=15,colour='clothBlue'):
   box((x,y,x+ww,y+hh),colour,'woodInk');line((x+2,y+2,x+ww-2,y+2),'clothWhite');line((x+2,y+hh-2,x+ww-2,y+hh-2),'clothWhite')
   for xx in range(x+5,x+ww-1,5):line((xx,y+3,xx,y+hh-3),'stoneShade')
  def saw(x=3,y=4):
   box((x,y,x+6,y+10),'woodGrain','woodInk');box((x+2,y+2,x+4,y+7),'stoneInk');d.polygon([(x+7,y+2),(x+24,y+5),(x+21,y+11),(x+7,y+10)],fill=p['stoneLight'],outline=p['stoneInk'])
   for xx in range(x+8,x+22,3):line((xx,y+9,xx+1,y+11),'stoneInk')
  def hammer(x=5,y=3):
   box((x+5,y+3,x+7,y+17),'woodGrain','woodInk');box((x,y,x+14,y+5),'stoneShade','stoneInk');line((x+2,y+1,x+12,y+1),'stoneLight')
  def needle(x=4,y=4):
   line((x,y,x+9,y+13),'stoneLight',2);d.ellipse((x-1,y-1,x+2,y+2),outline=p['stoneInk']);line((x+1,y+1,x+8,y-1,x+17,y+4,x+12,y+9),'clothBlue')
  def card(colour='clothBlue'):
   box((2,2,w-3,h-3),'clothWhite','woodInk');line((5,6,w-6,6),colour)
   for yy in [10,14,18]:
    if yy<h-4:line((6,yy,w-7,yy),'woodGrain')
  def roof(x,y,ww,hh):
   d.polygon([(x,y+hh),(x+ww//2,y),(x+ww,y+hh)],fill=p['roof'],outline=p['roofInk'])
   for yy in range(y+8,y+hh,8):line((x+ww//2-(yy-y)*ww//hh//2+3,yy,x+ww//2+(yy-y)*ww//hh//2-3,yy),'roofLight')
  def cushion(x=5,y=7,ww=22,hh=12):
   box((x,y,x+ww,y+hh),'clothWhite','woodInk');line((x+2,y+2,x+ww-2,y+2),'clothBlue');line((x+2,y+hh-2,x+ww-2,y+hh-2),'clothBlue')
  if name.endswith('-front'):
   box((6,39,w-7,h-5),'stoneLight','stoneInk');roof(1,2,w-3,42)
   for yy in range(47,h-8,8):
    line((8,yy,w-9,yy),'stoneShade')
    for xx in range(10+(yy//8%2)*8,w-10,16):line((xx,yy-7,xx,yy),'stoneShade')
   cx=w//2;box((cx-8,h-33,cx+7,h-2),'woodInk');box((cx-7,h-32,cx+6,h-3),'woodSide');line((cx,h-31,cx,h-4),'woodGrain')
   for xx in [15,w-31]:box((xx,51,xx+15,66),'stoneInk');box((xx+2,53,xx+13,64),'sky');line((xx+7,52,xx+7,65),'woodGrain')
   box((cx-15,47,cx+14,61),'clothWhite','woodInk')
   if name=='cloth-front':cloth(cx-8,49,16,9)
   elif name=='repair-front':board(cx-10,51,20,6)
   else:line((cx-9,51,cx+9,51,cx+9,58,cx-9,58,cx-9,51),'woodGrain')
  elif name=='court-frame':
   for xx in [8,w-13]:box((xx,9,xx+5,h-5),'woodGrain','woodInk');box((xx-3,h-9,xx+8,h-2),'stoneShade','stoneInk')
   box((8,9,w-8,16),'woodTop','woodInk');line((13,13,w-14,13),'woodLight');box((17,h-28,w-18,h-19),'woodTop','woodInk');line((20,h-25,w-21,h-25),'woodLight')
   cloth(19,22,29,45);board(59,29,32,7);board(59,42,32,7);line((59,56,91,56),'clothRed',2)
  elif name.endswith('-rack') or name=='tool-board':
   for xx in [3,w-8]:box((xx,5,xx+4,h-1),'woodGrain','woodInk')
   for yy in [8,28,48]:board(4,yy,w-9,5)
   if name=='cloth-rack':cloth(11,14,17,12);cloth(33,14,17,12,'clothRed');cloth(12,34,38,11)
   elif name=='tool-board':saw(10,12);hammer(37,11);line((14,38,46,38),'stoneLight',2)
   else:board(11,16,39,5);board(11,36,39,5);cloth(13,53,32,7)
  elif name.startswith('quiet-bay') or name.startswith('dry-bay'):
   quiet=name.startswith('quiet');ready=name.endswith('ready');fabric=ready or name.endswith(('curtain','cover'));wood=ready or name.endswith(('bench','shelf'));roof(0,2,w-1,45)
   for xx in [10,w-15]:box((xx,45,xx+4,h-4),'woodGrain','woodInk');box((xx-3,h-8,xx+7,h-2),'stoneShade','stoneInk')
   line((15,51,w-16,51),'woodInk',3)
   if quiet:
    cloth(17,54,24,40 if fabric else 18);cloth(w-42,54,24,40 if fabric else 18)
    board(39,h-28,49,7) if wood else line((39,h-22,88,h-22),'woodGrain',2)
    for xx in [43,79]:box((xx,h-20,xx+4,h-8),'woodGrain','woodInk')
    if wood:cushion(45,h-37,34,8)
   else:
    if fabric:cloth(20,47,w-41,19,'clothRed')
    else:line((21,48,w-22,48),'clothBlue',2)
    board(41,h-41,45,7) if wood else line((41,h-35,86,h-35),'woodGrain',2)
    for xx in [43,79]:box((xx,h-33,xx+4,h-8),'woodGrain','woodInk')
    if wood:cloth(48,h-54,29,10,'clothRed')
   # A visible clear threshold remains between the corner posts.
   line((37,h-4,w-38,h-4),'stoneLight',2)
  elif name in ['cloth-panels','curtain-folded','cover-folded','patch']:
   cloth(2,3,w-5,h-7,'clothRed' if name=='cover-folded' else 'clothBlue')
   if name=='cloth-panels':line((w//2,4,w//2,h-5),'clothWhite')
   if name=='patch':line((5,6,w-6,h-6),'clothWhite');line((w-6,6,5,h-6),'clothWhite')
  elif name in ['boards','bench-top','shelf-top']:
   board(2,5,w-5,7)
   if name=='boards':board(2,15,w-5,6)
   else:line((5,15,w-6,15),'woodGrain');line((6,18,w-7,18),'woodGrain')
  elif name=='fasteners':
   box((1,3,w-2,h-3),'woodSide','woodInk')
   for xx in [6,15]:
    for yy in [6,11]:line((xx,yy,xx+4,yy),'stoneLight');line((xx+2,yy,xx+2,yy+4),'stoneLight')
  elif name=='needle-reel':needle(4,5);box((23,6,28,18),'clothBlue','woodInk');line((21,5,30,5),'woodGrain',2);line((21,19,30,19),'woodGrain',2)
  elif name=='tool-pair':saw(2,2);hammer(19,5)
  elif name.startswith('held-'):
   if name in ['held-curtain','held-cover']:cloth(1,1,w-3,h-3,'clothBlue' if name=='held-curtain' else 'clothRed')
   else:board(0,1,w-1,h-3)
  elif name.endswith('-card') or name.endswith('-test'):
   card('clothRed' if name=='old-card' else 'clothBlue')
   if name in ['requests-card','corrected-card','old-card']:line((w//2,8,w//2,h-4),'clothBlue')
   if name=='quiet-test':line((22,9,22,16),'clothBlue');line((24,10,26,12,24,14),'clothBlue')
   if name=='dry-test':line((23,8,21,13,25,13,23,8),'clothBlue');line((20,17,27,17),'woodLight')
  elif name.startswith('word-'):
   noun=name[5:]
   if noun=='minshar':saw()
   elif noun in ['saqf','jidar','ataba','sitar']:
    if noun=='saqf':roof(2,2,27,16);line((5,18,5,22),'woodInk',2);line((27,18,27,22),'woodInk',2)
    elif noun=='jidar':
     box((3,3,28,21),'stoneLight','stoneInk')
     for yy in [9,15]:line((4,yy,27,yy),'stoneShade')
     for xx,yy in [(10,4),(19,10),(10,16)]:line((xx,yy,xx,yy+4),'stoneShade')
    elif noun=='ataba':box((5,2,9,21),'woodGrain','woodInk');box((23,2,27,21),'woodGrain','woodInk');board(9,18,14,3)
    else:line((4,3,28,3),'woodInk',2);cloth(6,5,20,16)
   elif noun in ['wisada','battaniya','firash','hasir']:
    if noun=='wisada':cushion()
    elif noun=='battaniya':cloth(3,4,26,16,'clothRed')
    elif noun=='firash':board(2,14,27,5);cushion(3,8,25,8);line((5,20,5,23),'woodInk',2);line((27,20,27,23),'woodInk',2)
    else:
     box((3,4,28,20),'woodLight','woodInk')
     for xx in range(5,28,3):line((xx,6,xx,18),'woodGrain')
     for yy in range(7,19,3):line((5,yy,26,yy),'woodGrain')
   elif noun in ['raf','haml','daf']:
    # A supported action diagram, distinct from a world-carried object.
    board(4,11,16,6)
    if noun=='raf':line((25,21,25,3,21,8,25,3,29,8),'clothBlue',2)
    elif noun=='haml':line((6,4,6,10,19,10,19,4),'clothBlue',2);line((8,21,20,21,24,18),'clothBlue',2)
    else:line((3,5,24,5,19,2,24,5,19,8),'clothBlue',2)
   elif noun in ['fahs','ikhtibar','aman']:
    board(3,12,25,6);d.ellipse((10,2,20,12),outline=p['clothBlue'],width=2);line((19,10,25,16),'clothBlue',2)
    if noun=='aman':line((7,20,11,22,17,16),'grassShade',2)
    if noun=='ikhtibar':line((5,5,7,7,11,3),'clothBlue',2)
   elif noun=='tathbit':board(2,9,27,7);line((15,3,15,15),'stoneLight',2);line((11,3,19,3),'stoneInk',2)
   elif noun=='rabt':
    board(3,6,25,5);board(3,14,25,5);line((13,3,13,21),'clothRed',2);d.ellipse((10,9,18,15),outline=p['clothRed'],width=2)
   elif noun=='khiyata':cloth(3,7,25,13);needle(6,3)
   elif noun=='dif':cloth(3,10,25,10,'clothRed');line((10,7,8,5,10,2),'woodLight',2);line((22,7,20,5,22,2),'woodLight',2)
   elif noun in ['dajij','sukun']:
    box((10,6,20,18),'stoneLight','stoneInk')
    if noun=='dajij':
     for xx in [4,24]:line((xx,5,xx+3,10,xx,15,xx+3,20),'clothRed',2)
    else:line((3,12,7,12),'clothBlue');line((24,12,28,12),'clothBlue')
   elif noun=='qufl':d.arc((9,2,23,17),180,360,fill=p['stoneInk'],width=2);box((7,10,25,21),'woodLight','woodInk');line((16,14,16,18),'woodInk',2)
   elif noun=='fath':box((6,2,25,22),'woodInk');d.polygon([(8,3),(17,7),(17,19),(8,21)],fill=p['woodTop'],outline=p['woodGrain']);line((22,5,28,5),'clothBlue',2)
   elif noun=='tayya':cloth(3,5,25,15);d.polygon([(3,5),(15,5),(15,12),(3,9)],fill=p['clothWhite'],outline=p['woodInk'])
   elif noun=='hafa':cloth(3,5,25,15);line((28,5,28,20),'clothRed',2)
   elif noun=='matana':board(3,9,25,8);box((13,3,19,9),'stoneShade','stoneInk');line((5,20,26,20),'grassShade',2)
   else:raise AssertionError(noun)
  else:raise AssertionError(name)
  assert im.getbbox(),key
  im.save(dest/(key+'.png'))
def build_ground(data,art_root):mountain_module().build_ground(data,art_root)
