"""Original native Weather Ridge art, written only to the requested isolated folder."""
from pathlib import Path
from PIL import Image,ImageDraw
import importlib.util
ROOT=Path(__file__).resolve().parents[1]
BUILDER='scripts/build-mountain-weather-assets.py'
def mountain_module():
    spec=importlib.util.spec_from_file_location('weather_mountain_ground',ROOT/'scripts/build-mountain-hearth-assets.py');m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m);return m

def register_cast(sprites):
    for new,old,skin,head,extras,cloth,shade,wrap,wrap_shade in [
        ('weather_nadir','hearth_fawzi','deep','kufi',['front','belt'],(106,135,153),(63,85,103),(169,156,116),(106,92,68)),
        ('weather_lamia','hearth_salwa','medium','hijab',['pattern','pin'],(155,128,159),(100,76,105),(135,163,161),(79,107,108)),
        ('weather_aziz','hearth_rashid','tan','ghutra',['front','belt'],(125,151,130),(74,100,82),(178,114,105),(118,70,68)),
        ('weather_widad','hearth_nayla','light','khimar',['khimar','pin'],(178,156,121),(117,97,75),(177,184,176),(113,121,117)),
        ('weather_husam','hearth_harun','dark','turban',['imamah_tail','belt'],(152,138,105),(97,86,65),(157,164,138),(94,104,82)),
        ('weather_bushra','hearth_lubna','tan','shayla',['tail','pin'],(117,147,166),(65,94,111),(168,145,135),(105,85,80)),
    ]:sprites.G_CAST[new]=dict(sprites.G_CAST[old],skin=skin,head=head,extras=extras,g=cloth,G=shade,h=wrap,H=wrap_shade,child=False)

def generate(data,art_root):
    dest=Path(art_root);dest.mkdir(parents=True,exist_ok=True)
    p={**data['palette'],**mountain_module().mountain_module().ridge_module().RIDGE_PALETTE}
    for key,meta in data['assets'].items():
        if not key.startswith('weather-'):continue
        assert meta.get('original')==BUILDER
        name=key.removeprefix('weather-');w,h=meta['w'],meta['h'];im=Image.new('RGBA',(w,h));d=ImageDraw.Draw(im)
        def box(b,t,e=None):d.rectangle(b,fill=p[t],outline=p[e] if e else None)
        def line(b,t,width=1):d.line(b,fill=p[t],width=width)
        def cloud(x=4,y=3,ww=23,hh=10):
            for dx in [0,ww//4,ww//2]:d.ellipse((x+dx,y,x+dx+ww//2,y+hh),fill=p['snow'],outline=p['stoneInk'])
            box((x+3,y+hh//2,x+ww-2,y+hh),'snow')
        def vessel(x,y,filled=False,ww=17,hh=17):
            box((x,y+2,x+ww,y+hh-3),'sky','stoneInk');d.ellipse((x,y+hh-6,x+ww,y+hh),fill=p['sky'],outline=p['stoneInk']);box((x+2,y+3,x+ww-2,y+hh-3),'clothWhite')
            if filled:box((x+2,y+hh//2,x+ww-2,y+hh-2),'clothBlue')
            d.ellipse((x,y,x+ww,y+4),fill=p['stoneLight'],outline=p['stoneInk']);line((x+2,y+2,x+ww-2,y+2),'clothWhite')
            for dy in range(4,hh-1,4):line((x+2,y+dy,x+5,y+dy),'stoneInk')
        def note(current=True):
            box((2,3,w-3,h-3),'clothWhite','woodInk');line((5,6,w-6,6),'clothBlue' if current else 'woodGrain')
            for yy in [10,14,18]:
                if yy<h-4:line((6,yy,w-7,yy),'stoneShade')
        if name.endswith('-front'):
            box((3,h-64,w-4,h-3),'stone','stoneInk');d.polygon([(0,h-65),(w//4,3),(w-w//4,3),(w-1,h-65)],fill=p['roof'],outline=p['roofInk'])
            for yy in range(15,h-66,9):line((w//4-yy//8,yy,w-w//4+yy//8,yy),'roofLight')
            for yy in range(h-56,h-3,8):line((5,yy,w-6,yy),'stoneLight')
            box((w//2-8,h-32,w//2+7,h-1),'woodInk');box((11,h-49,29,h-29),'stoneInk');box((13,h-47,27,h-31),'sky')
        elif name=='mast':
            box((29,12,34,h-7),'woodGrain','woodInk');box((13,h-12,51,h-3),'stoneShade','stoneInk');line((10,30,54,30),'woodInk',3)
            d.polygon([(35,13),(60,17),(52,23),(35,23)],fill=p['clothBlue'],outline=p['woodInk']);line((11,30,11,42),'woodInk',2);vessel(5,43,False,12,18)
        elif name in ['collector','vessel-stand']:
            box((5,28,w-6,36),'woodTop','woodInk');box((9,37,13,h-2),'woodGrain','woodInk');box((w-14,37,w-10,h-2),'woodGrain','woodInk')
            if name=='vessel-stand':vessel(16,7,False,16,19)
            else:
                line((31,12,31,27),'stoneInk')
                for yy in range(14,28,4):line((28,yy,31,yy),'stoneInk')
            if name=='collector':d.polygon([(9,6),(39,6),(30,12),(19,12)],fill=p['stoneLight'],outline=p['stoneInk'])
        elif name=='wind-vane':
            line((24,9,24,h-3),'woodInk',3);line((7,14,42,14),'woodInk',2);d.polygon([(36,9),(44,14),(36,19)],fill=p['clothRed'],outline=p['woodInk']);box((17,h-6,31,h-2),'stoneShade','stoneInk')
        elif name=='observation-marker':
            box((13,15,17,h-2),'woodGrain','woodInk');box((3,3,28,20),'clothWhite','woodInk');cloud(7,6,16,7)
        elif name=='shelter-roof':
            d.polygon([(0,h-17),(16,3),(w-17,3),(w-1,h-17)],fill=p['roof'],outline=p['roofInk'])
            for yy in range(12,h-18,8):line((13,yy,w-14,yy),'roofLight')
        elif name in ['wet-rock','frost-rock']:
            d.polygon([(2,h-4),(5,8),(13,3),(27,7),(30,h-4)],fill=p['stoneShade'],outline=p['stoneInk'])
            if name=='frost-rock':line((7,9,13,6,23,8,26,12),'snow',3)
            else:line((8,16,22,18,27,16),'clothBlue',3)
        elif name.startswith('notice-') or name.endswith('-note') or name=='route-alternatives':
            note(name!='notice-old')
            if 'east-note' in name:line((5,6,w-6,6),'clothRed')
            if name=='notice-uncertain':box((22,9,26,15),'woodLight','woodInk')
            if name=='route-alternatives':line((8,19,12,8,17,19),'grassShade',2);line((22,19,22,8,27,8),'clothBlue',2)
        elif name.startswith('vessel-'):vessel(4,3,name=='vessel-filled')
        elif name.startswith('held-vessel-'):vessel(2,0,name.endswith('filled'),11,10)
        elif name.startswith('word-'):
            noun=name[5:]
            if noun in ['barq','raad','asifa']:
                cloud()
                if noun=='barq':d.polygon([(17,9),(11,17),(16,17),(12,23),(23,13),(18,13)],fill=p['woodLight'],outline=p['woodInk'])
                elif noun=='raad':
                    for x in [6,14,22]:line((x,17,x+2,19,x+4,17),'stoneInk')
                else:
                    for x in [7,16,25]:line((x,14,x-3,21),'clothBlue',2)
            elif noun in ['rutuba','balal','dhawaban']:
                box((4,16,28,20),'stoneShade','stoneInk')
                for x in [9,19]:d.polygon([(x,4),(x-3,10),(x,12),(x+3,10)],fill=p['clothBlue'],outline=p['stoneInk'])
                if noun=='dhawaban':box((10,10,18,16),'snow','stoneInk')
                if noun=='rutuba':line((3,4,6,7,3,10),'sky',2)
            elif noun=='saqi':
                box((3,14,29,21),'stoneShade','stoneInk');line((5,14,10,12,16,14,22,12,28,14),'snow',2)
            elif noun in ['himaya','malja']:d.polygon([(2,10),(16,2),(30,10),(25,10),(25,21),(7,21),(7,10)],fill=p['roofLight'],outline=p['roofInk'])
            elif noun=='miqyas':vessel(8,2,True,16,19)
            elif noun=='tahdhir':
                d.polygon([(16,2),(3,21),(29,21)],fill=p['woodLight'],outline=p['woodInk']);line((16,9,16,15),'woodInk',2);box((15,18,16,19),'woodInk')
            elif noun=='tawaqqu':note();line((22,10,27,10,27,16),'clothBlue',2)
            else:raise AssertionError(noun)
        else:raise AssertionError(name)
        im.save(dest/(key+'.png'))

def build_ground(data,art_root):mountain_module().build_ground(data,art_root)
