"""Original native Healer's Court art, built into an explicitly supplied folder."""
from pathlib import Path
from PIL import Image,ImageDraw
import importlib.util,sys
ROOT=Path(__file__).resolve().parents[1];BUILDER='scripts/build-mountain-healer-assets.py'
def ridge_module():
    spec=importlib.util.spec_from_file_location('healer_ridge_ground',ROOT/'scripts/build-mountain-arrival-assets.py');m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m);return m
def generate(data,art_root):
    dest=Path(art_root);dest.mkdir(parents=True,exist_ok=True);p={**data['palette'],**ridge_module().RIDGE_PALETTE}
    sys.path.insert(0,str(ROOT/'docs/stills'));import sprites
    for key,meta in data['assets'].items():
        if not key.startswith('healer-'):continue
        assert meta.get('original')==BUILDER
        name=key.removeprefix('healer-');w,h=meta['w'],meta['h'];im=Image.new('RGBA',(w,h));d=ImageDraw.Draw(im)
        def box(b,t,e=None):d.rectangle(b,fill=p[t],outline=p[e] if e else None)
        def line(b,t,width=1):d.line(b,fill=p[t],width=width)
        def towel(x,y,width=22,height=13):
            box((x,y,x+width,y+height),'clothWhite','woodInk');line((x+3,y+4,x+width-3,y+4),'clothBlue');line((x+3,y+height-3,x+width-3,y+height-3),'clothBlue')
        def chair():
            box((4,4,19,15),'woodGrain','woodInk');line((6,7,17,7),'woodLight');box((3,17,20,24),'woodTop','woodInk')
            for x in [4,17]:box((x,24,x+2,31),'woodSide','woodInk')
        def bench():
            box((3,11,w-4,18),'woodTop','woodInk');box((5,3,w-6,9),'woodGrain','woodInk');line((7,5,w-8,5),'woodLight')
            for x in [5,w-9]:box((x,18,x+3,23),'woodSide','woodInk')
        if name=='seated-badr':im=sprites.healer_rest_sprite()
        elif name.endswith('-front'):
            box((9,31,w-10,h-9),'stoneLight','stoneInk')
            for y in range(39,h-11,8):
                line((10,y,w-11,y),'stoneShade')
                for x in range(13+(y//8%2)*8,w-10,16):line((x,y-7,x,y),'stoneShade')
            d.polygon([(2,30),(w//2,2),(w-3,30),(w-5,39),(4,39)],fill=p['roof'],outline=p['roofInk'])
            for y in range(12,36,6):line((w//2-y*2+6,y,w//2+y*2-6,y),'roofLight')
            cx=w//2;box((cx-10,h-38,cx+9,h-9),'woodSide','woodInk');d.arc((cx-10,h-45,cx+9,h-27),180,360,fill=p['stoneInk'],width=2);line((cx,h-36,cx,h-10),'woodInk')
            for x in [17,w-34]:
                box((x,45,x+15,59),'woodInk');box((x+2,47,x+13,57),'sky');line((x+7,46,x+7,58),'woodGrain')
            box((6,h-8,w-7,h-1),'stoneShade','stoneInk');line((8,h-6,w-9,h-6),'stoneLight')
            # Different work signs, mounted on the front instead of loose props.
            box((cx-17,43,cx+16,51),'clothWhite','woodInk')
            if name=='reception-front':line((cx-12,46,cx+10,46),'clothBlue');line((cx-12,49,cx+4,49),'woodGrain')
            elif name=='quiet-front':box((cx-5,45,cx+4,49),'clothBlue','woodInk')
            else:line((cx-12,45,cx,50,cx+12,45),'woodInk')
        elif name=='desk':
            box((2,15,w-3,31),'woodTop','woodInk');line((4,18,w-5,18),'woodLight');box((7,32,w-8,44),'woodSide','woodInk')
            for x in [10,w-17]:box((x,43,x+5,47),'woodGrain','woodInk')
            box((14,19,38,28),'clothWhite','woodInk');line((17,23,35,23),'clothBlue');box((53,19,65,27),'clothGreen','woodInk')
        elif name=='partition':
            for x in [2,18,34]:box((x,2,x+12,58),'woodGrain','woodInk');box((x+2,6,x+10,50),'clothBlue','woodInk');line((x+4,9,x+8,47),'clothWhite')
            for x in [4,37]:box((x,58,x+4,63),'woodSide','woodInk')
        elif name=='laundry-shelf':
            box((3,3,w-4,h-1),'woodGrain','woodInk');box((6,6,w-7,h-7),'woodSide')
            for y in [19,34]:box((4,y,w-5,y+3),'woodTop','woodInk');towel(9,y-11,27,8)
        elif name=='message-board':
            box((3,1,w-4,28),'woodGrain','woodInk');box((6,4,w-7,25),'clothWhite','woodInk')
            for y in [9,14,19]:line((10,y,w-12,y),'woodGrain')
            for x in [7,w-11]:box((x,29,x+4,h-1),'woodSide','woodInk')
        elif name in ['towel','held-towel']:
            towel(1 if name=='held-towel' else 4,1 if name=='held-towel' else 5,w-3 if name=='held-towel' else 23,h-3 if name=='held-towel' else 13)
        elif name=='prepared-chair':chair();towel(5,17,13,6)
        elif name=='prepared-bench':bench();towel(15,10,19,7)
        elif name=='garden-bed':
            box((2,14,w-3,h-2),'stoneShade','stoneInk');box((4,12,w-5,h-9),'soil','woodInk');line((4,h-7,w-5,h-7),'stoneLight')
            for x,y in [(10,16),(25,15),(42,16),(16,29),(34,28),(51,29)]:
                line((x,y+8,x,y-4),'grassShade',2);d.polygon([(x,y),(x-6,y-4),(x-3,y-8),(x,y-4),(x+4,y-8),(x+7,y-4)],fill=p['grass'],outline=p['grassShade']);d.point((x+2,y-5),fill=p['grassLight'])
        elif name=='spring-pool':
            d.ellipse((1,4,w-2,h-1),fill=p['stoneShade'],outline=p['stoneInk']);d.ellipse((6,8,w-7,h-7),fill=p['waterDeep'],outline=p['stoneLight']);d.ellipse((10,11,w-11,h-11),fill=p['water'])
            for x,y in [(16,20),(43,17),(32,30),(58,29)]:line((x,y,x+10,y),'waterLight');line((x+3,y+2,x+7,y+2),'sky')
        elif name=='wash-stand':
            box((4,16,w-5,h-7),'stone','stoneInk');d.ellipse((2,6,w-3,24),fill=p['stoneLight'],outline=p['stoneInk']);d.ellipse((7,10,w-8,20),fill=p['water'],outline=p['stoneShade']);box((8,h-7,w-9,h-1),'stoneShade','stoneInk')
        elif name=='soap-dish':
            d.ellipse((0,8,15,15),fill=p['woodTop'],outline=p['woodInk']);box((3,4,12,10),'clothWhite','woodInk');line((5,6,10,6),'clothBlue')
        else:
            box((0,0,w-1,h-1),'clothWhite','woodInk')
            if name in ['request-record','changed-record','family-message']:
                box((4,5,11,11),'clothBlue','woodInk');box((20,5,27,11),'clothGreen','woodInk');line((5,17,26,17),'woodGrain')
                if name=='changed-record':line((12,7,18,7,16,5),'clothRed');line((5,19,26,19),'clothBlue')
                elif name=='family-message':line((5,6,15,13,26,6),'woodInk')
            else:
                id=name.removeprefix('word-')
                if id in ['siha','marad','tanaffus','sadr','isaba','jurh']:
                    box((13,3,18,7),'clothBlue','woodInk');box((10,8,21,16),'clothBlue','woodInk');line((11,17,10,21),'woodInk',2);line((20,17,21,21),'woodInk',2)
                    if id in ['isaba','jurh']:line((19,11,24,15),'clothRed',2)
                    elif id in ['tanaffus','sadr']:d.rectangle((12,9,19,14),outline=p['clothRed'])
                    elif id=='marad':line((24,6,26,10,24,14),'clothRed',2)
                    else:line((4,10,6,13,9,7),'grassShade',2)
                elif id in ['tabib','mumarrid']:
                    box((12,3,18,7),'clothBlue','woodInk');box((8,8,23,21),'clothBlue','woodInk');box((19,12,26,19),'woodTop','woodInk');line((20,14,24,14),'clothWhite')
                    if id=='mumarrid':line((10,12,16,12),'clothWhite',2)
                elif id=='minshafa':towel(5,5,21,14)
                elif id=='nazafa':box((5,12,15,18),'clothBlue','woodInk');d.ellipse((19,4,25,10),outline=p['sky']);line((17,17,21,12,27,13),'woodInk',2)
                elif id=='udhun':d.arc((9,3,23,21),220,140,fill=p['woodInk'],width=2);d.arc((12,6,19,16),230,130,fill=p['stoneShade'],width=2)
                elif id=='aynEye':d.polygon([(5,12),(12,7),(20,7),(27,12),(20,17),(12,17)],outline=p['woodInk']);d.ellipse((13,8,19,16),fill=p['clothBlue'],outline=p['woodInk'])
                elif id=='sinn':d.polygon([(9,4),(15,6),(22,4),(23,12),(20,21),(16,16),(12,21),(9,13)],fill=p['snow'],outline=p['woodInk'])
                elif id in ['humma','sudaa','nabd']:
                    if id=='humma':box((14,4,18,17),'stoneLight','woodInk');d.ellipse((12,15,20,22),fill=p['clothRed'],outline=p['woodInk']);line((16,7,16,17),'clothRed')
                    elif id=='nabd':line((4,13,10,13,13,6,16,18,20,11,27,11),'clothRed',2)
                    else:d.ellipse((11,7,21,17),fill=p['clothBlue'],outline=p['woodInk']);line((6,5,9,8),'clothRed',2);line((24,4,22,8),'clothRed',2)
                elif id=='dimad':d.polygon([(6,10),(25,5),(27,14),(8,19)],fill=p['clothWhite'],outline=p['woodInk']);line((10,10,22,7),'clothBlue');line((12,14,23,11),'clothBlue')
                elif id=='iyada':box((6,8,25,20),'stoneLight','stoneInk');d.polygon([(4,8),(16,2),(27,8)],fill=p['roof'],outline=p['roofInk']);box((14,13,18,20),'woodSide','woodInk')
                elif id=='intizar':d.ellipse((9,4,23,18),outline=p['woodInk'],width=2);line((16,6,16,12,21,12),'clothBlue',2)
                elif id in ['inaya','idhn','qalaq']:
                    box((5,9,12,14),'clothBlue','woodInk');box((19,9,26,14),'clothGreen','woodInk')
                    if id=='inaya':line((12,12,19,12),'woodInk',2)
                    elif id=='idhn':line((14,18,17,20,23,16),'grassShade',2)
                    else:line((14,4,17,3,19,5,17,8,17,10),'woodInk',2);d.point((17,13),fill=p['woodInk'])
                else:raise AssertionError('Every new word needs a purpose-specific picture: '+id)
        im.save(dest/(key+'.png'))
def build_ground(data,art_root):
    dest=Path(art_root);p={**data['palette'],**ridge_module().RIDGE_PALETTE}
    for id,m in data['maps'].items():
        w,h=m['width']*16,m['height']*16;im=Image.new('RGBA',(w,h),p['grass']);d=ImageDraw.Draw(im)
        if m['interior']:
            d.rectangle((0,0,w-1,h-1),fill=p['woodTop'])
            for y in range(32,h,8):d.line((0,y,w-1,y),fill=p['woodGrain']);d.line((0,y+1,w-1,y+1),fill=p['woodLight'])
            for y in range(32,h,16):
                for x in range(8+(y//16%2)*24,w,48):d.line((x,y,x,y+7),fill=p['woodSide'])
            d.rectangle((0,0,w-1,31),fill=p['stone'])
            for y in [7,15,23,31]:d.line((0,y,w-1,y),fill=p['stoneInk'])
            for x in range(0,w,16):d.line((x,0,x,31),fill=p['stoneShade'])
            for x in [0,w-4]:d.rectangle((x,31,x+3,h-1),fill=p['stoneShade'])
            d.rectangle((0,h-5,w-1,h-1),fill=p['stoneShade'])
            for o in m['interactions']:
                if o.get('warp'):d.rectangle((o['x']*16-3,h-5,o['x']*16+18,h-1),fill=p['stoneLight'])
        else:
            for y,row in enumerate(m['ground']):
                for x,c in enumerate(row):
                    X,Y=x*16,y*16
                    if c in 'B#':d.rectangle((X,Y,X+15,Y+15),fill=p['stoneShade']);d.line((X+2,Y+7,X+13,Y+7),fill=p['stoneInk'])
                    elif c=='=':
                        d.rectangle((X,Y,X+15,Y+15),fill=p['stone']);d.line((X,Y+15,X+15,Y+15),fill=p['stoneShade']);d.line((X+15,Y,X+15,Y+14),fill=p['stoneShade'])
                        if (x*17+y*13)%4==0:d.line((X+3,Y+4,X+8,Y+4),fill=p['stoneLight'])
                    elif (x*17+y*13)%7==0:d.line((X+4,Y+10,X+7,Y+7,X+10,Y+10),fill=p['grassLight'])
        im.save(dest/('ground-'+id+'.png'))
