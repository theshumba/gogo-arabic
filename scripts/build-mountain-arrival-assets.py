"""Original native Ridge Arrival art and stone/grass grounds, without borrowed pixels."""
from pathlib import Path
from PIL import Image,ImageDraw
import sys
BUILDER='scripts/build-mountain-arrival-assets.py'
# Semantic drawing colours, separate from the older districts' fixed palette.
RIDGE_PALETTE={'stone':(148,149,137),'stoneLight':(187,188,170),'stoneShade':(105,111,109),'stoneInk':(67,77,77),'grass':(115,137,104),'grassLight':(155,172,125),'grassShade':(83,107,82),'roof':(116,109,96),'roofLight':(158,147,124),'roofInk':(77,75,70),'snow':(224,230,219),'sky':(163,191,191)}
def generate(data,art_root):
    dest=Path(art_root);dest.mkdir(parents=True,exist_ok=True);p={**data['palette'],**RIDGE_PALETTE}
    sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'docs/stills'))
    from sprites import ridge_rest_sprite
    for key,meta in data['assets'].items():
        if not key.startswith('ridge-arrival-'):continue
        assert meta.get('original')==BUILDER
        name=key.removeprefix('ridge-arrival-');w,h=meta['w'],meta['h'];im=Image.new('RGBA',(w,h));d=ImageDraw.Draw(im)
        def box(b,t,e=None):d.rectangle(b,fill=p[t],outline=p[e] if e else None)
        def line(b,t,width=1):d.line(b,fill=p[t],width=width)
        def cloud(x,y):
            for xx,yy,r in [(x,y+3,4),(x+4,y,5),(x+9,y+3,4)]:d.ellipse((xx,yy,xx+r*2,yy+r*2),fill=p['snow'],outline=p['stoneShade'])
        def bench(cover=False):
            box((3,11,w-4,18),'woodTop','woodInk');box((5,3,w-6,9),'woodGrain','woodInk');line((7,5,w-8,5),'woodLight');line((7,14,w-8,14),'woodLight')
            for x in [5,w-9]:box((x,18,x+3,23),'woodSide','woodInk')
            if cover:box((10,8,29,15),'clothBlue','woodInk');line((12,11,27,11),'clothWhite')
        if name=='seated-kamal':im=ridge_rest_sprite()
        elif name=='cliff':
            d.polygon([(0,9),(9,4),(18,6),(27,2),(39,4),(47,9),(47,44),(39,47),(5,46),(0,41)],fill=p['stoneShade'],outline=p['stoneInk'])
            d.polygon([(1,9),(9,5),(18,7),(27,3),(39,5),(46,10),(40,15),(7,15)],fill=p['stoneLight'],outline=p['stoneShade'])
            for y in [23,33,43]:line((3,y,44,y-1),'stoneInk');line((5,y+1,42,y),'stone')
            line((18,18,16,27,20,34,17,44),'stoneInk')
        elif name=='pine':
            box((14,47,18,62),'woodGrain','woodInk')
            for y,half in [(3,8),(14,12),(29,15)]:
                d.polygon([(16,y),(16+half,y+20),(18,y+18),(9,y+22),(16-half,y+20)],fill=p['grassShade'],outline=p['stoneInk']);line((16-half+4,y+17,16,y+4,16+half-4,y+17),'grass',2)
        elif name.endswith('-front'):
            roofh=29;left=8;right=w-9;bottom=h-1
            box((left,roofh,right,bottom-7),'stone','stoneInk');box((left+2,roofh+2,right-2,bottom-11),'stoneLight')
            for yy in range(roofh+8,bottom-9,8):
                line((left+2,yy,right-2,yy),'stoneShade')
                for xx in range(left+3+(yy//8%2)*8,right-2,16):line((xx,yy-7,xx,yy),'stoneShade')
            d.polygon([(1,roofh),(w//2,2),(w-2,roofh),(w-5,roofh+7),(4,roofh+7)],fill=p['roof'],outline=p['roofInk'])
            for yy in range(12,roofh+6,5):line((w//2-yy*2+7,yy,w//2+yy*2-7,yy),'roofLight')
            cx=w//2;box((cx-9,bottom-34,cx+9,bottom-8),'woodInk','stoneInk');box((cx-7,bottom-32,cx+6,bottom-9),'woodSide');line((cx,bottom-30,cx,bottom-10),'woodGrain');d.point((cx+4,bottom-20),fill=p['woodLight'])
            for xx in [left+8,right-23]:box((xx,roofh+18,xx+13,roofh+31),'woodInk');box((xx+2,roofh+20,xx+11,roofh+29),'sky');line((xx+6,roofh+19,xx+6,roofh+30),'woodGrain')
            box((left-2,bottom-7,right+2,bottom),'stoneShade','stoneInk');line((left,bottom-5,right,bottom-5),'stoneLight')
        elif name=='stair':
            for y in range(0,h,6):box((1,y,w-2,min(h-1,y+5)),'stoneLight','stoneShade');line((2,y+1,w-3,y+1),'snow')
        elif name in ['bench','covered-bench']:bench(name=='covered-bench')
        elif name=='chair':
            box((4,4,19,15),'woodGrain','woodInk');line((6,7,17,7),'woodLight');box((3,17,20,24),'woodTop','woodInk')
            for x in [4,17]:box((x,24,x+2,31),'woodSide','woodInk')
        elif name=='bed':
            box((1,1,w-2,h-1),'woodSide','woodInk');box((3,5,w-4,h-5),'clothWhite','woodGrain');box((6,8,w-7,15),'snow','woodGrain');box((4,23,w-5,h-7),'clothBlue','woodInk');line((7,27,w-8,27),'clothWhite')
        elif name=='shade-post':
            box((5,0,8,h-1),'woodGrain','woodInk');line((6,1,6,h-3),'woodLight')
        elif name=='shade':
            d.polygon([(1,13),(15,3),(w-17,3),(w-2,13),(w-4,24),(3,24)],fill=p['clothBlue'],outline=p['woodInk'])
            for x in range(10,w-10,9):line((x,6,x-4,21),'clothWhite')
        elif name in ['weather-frame','weather-wind','weather-fog']:
            box((4,1,w-5,h-15),'woodGrain','woodInk');box((7,4,w-8,h-19),'sky','woodInk')
            for x in [9,w-15]:box((x,h-15,x+5,h-1),'woodSide','woodInk')
            cloud(12,10)
            if name!='weather-fog':line((42,11,66,11,61,8),'stoneInk');line((39,17,65,17,61,20),'stoneInk')
            if name=='weather-frame':
                for y in [29,33,37]:line((13,y,65,y),'snow',2)
            else:
                d.polygon([(27,44),(37,27),(44,27),(58,44)],fill=p['stoneLight'],outline=p['stoneInk'])
                if name=='weather-fog':
                    for y in [11,17,29,35,41]:line((12,y,66,y),'snow',2)
        elif name=='pine-planter':
            box((3,19,28,31),'stone','stoneInk');line((5,23,26,23),'stoneLight');box((14,11,17,19),'woodGrain')
            d.polygon([(16,1),(27,14),(20,12),(24,19),(7,19),(11,12),(4,14)],fill=p['grassShade'],outline=p['stoneInk'])
        elif name=='cup':
            d.ellipse((1,11,14,15),fill=p['woodLight'],outline=p['woodGrain']);box((4,3,11,12),'clothWhite','stoneInk');d.arc((9,5,15,11),270,90,fill=p['stoneInk'],width=2);line((5,4,10,4),'stoneShade')
        else:
            box((0,0,w-1,h-1),'clothWhite','woodInk')
            if name=='blanket':
                box((3,4,w-4,h-4),'clothBlue','woodInk');line((6,9,w-7,9),'clothWhite');line((6,15,w-7,15),'clothWhite');line((9,6,9,h-6),'clothGreen');line((23,6,23,h-6),'clothGreen')
            elif name=='body-sheet' or name.startswith('body-'):
                # Rear cloth silhouette and limb markers, without facial features.
                box((13,3,18,7),'clothBlue','woodInk');box((10,8,21,15),'clothBlue','woodInk');line((9,9,7,16),'woodInk',2);line((22,9,24,16),'woodInk',2);line((13,16,12,21),'woodInk',2);line((18,16,19,21),'woodInk',2)
                if name=='body-sheet':
                    for x,y in [(7,14),(10,9),(18,18),(12,21)]:box((x-1,y-1,x+1,y+1),'clothRed')
                elif name=='body-whole':d.rectangle((6,2,25,22),outline=p['clothRed'])
                else:
                    x,y={'body-foot':(12,21),'body-back':(16,11),'body-knee':(18,18),'body-forearm':(7,14),'body-shoulder':(10,9)}[name];box((x-1,y-1,x+1,y+1),'clothRed')
            elif name=='snow-card':
                cloud(5,3)
                for x in [7,16,25]:line((x,17,x,21),'stoneShade');line((x-2,19,x+2,19),'stoneShade')
            elif name=='fog-card':
                for y in [7,11,15,19]:line((4,y,w-5,y),'stoneShade',2)
            elif name in ['heat-card','cold-card']:
                box((14,3,18,18),'stoneInk');box((15,4,17,17),'clothWhite');d.ellipse((11,14,21,22),fill=p['clothRed' if name=='heat-card' else 'clothBlue'],outline=p['stoneInk']);line((16,7 if name=='heat-card' else 15,16,18),'clothRed' if name=='heat-card' else 'clothBlue',2)
            elif name=='step-card':
                for x,y in [(4,17),(11,12),(18,7)]:box((x,y,x+7,y+4),'stoneLight','stoneInk')
            elif name=='shelter-picture':
                d.polygon([(3,10),(11,3),(19,10)],fill=p['roof'],outline=p['stoneInk']);box((5,11,17,21),'stoneLight','stoneInk');box((10,15,13,21),'woodInk');line((22,9,27,9),'clothBlue',2);line((21,13,28,13),'clothBlue',2)
            elif name=='rest-account':
                box((4,5,12,9),'clothBlue','woodInk');box((18,5,26,9),'clothGreen','woodInk');line((5,14,25,14),'woodGrain');line((5,18,23,18),'woodGrain');line((13,7,16,7),'woodGrain')
            elif name=='rest-shade':
                d.polygon([(3,8),(8,3),(24,3),(29,8),(28,11),(4,11)],fill=p['clothBlue'],outline=p['woodInk']);line((5,11,5,22),'woodGrain',2);line((26,11,26,22),'woodGrain',2);box((8,14,23,18),'woodTop','woodInk')
            elif name=='rest-room':
                d.polygon([(3,10),(16,2),(29,10)],fill=p['roof'],outline=p['stoneInk']);box((5,11,26,22),'stoneLight','stoneInk');box((13,14,18,22),'woodSide','woodInk')
            elif name=='condition-card':
                for y,tone in [(6,'clothBlue'),(14,'clothGreen')]:d.ellipse((4,y,9,y+5),fill=p[tone],outline=p['woodInk']);line((13,y+2,26,y+2),'woodGrain')
            elif name=='feeling-card':
                line((5,6,9,6,12,15,16,8,19,17,24,6,27,6),'woodGrain',2)
            elif name=='help-card':
                box((5,10,12,16),'clothBlue','woodInk');box((19,10,26,16),'clothGreen','woodInk');line((13,13,18,13),'woodGrain',2);line((9,7,9,3,23,3,23,7),'woodGrain')
            else:raise ValueError('Unhandled native Ridge asset '+name)
        im.save(dest/(key+'.png'))
def build_ground(data,art_root):
    dest=Path(art_root);p={**data['palette'],**RIDGE_PALETTE}
    for id,m in data['maps'].items():
        if not id in ('ridgeentry','ridgesquare','travellerslodge','restcourtyard','ridgeguidehouse','lowerlookout'):continue
        w,h=m['width']*16,m['height']*16;im=Image.new('RGBA',(w,h),p['grass']);d=ImageDraw.Draw(im)
        if m['interior']:
            d.rectangle((0,0,w-1,h-1),fill=p['woodTop'])
            for y in range(34,h,8):d.line((0,y,w-1,y),fill=p['woodGrain']);d.line((0,y+1,w-1,y+1),fill=p['woodLight'])
            for y in range(34,h,16):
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
                    if c in 'B#':d.rectangle((X,Y,X+15,Y+15),fill=p['stoneShade']);d.line((X+2,Y+7,X+13,Y+7),fill=p['stoneInk']);d.line((X+4,Y+2,X+4,Y+6),fill=p['stone'])
                    elif c=='=':
                        d.rectangle((X,Y,X+15,Y+15),fill=p['stone']);d.line((X,Y+15,X+15,Y+15),fill=p['stoneShade']);d.line((X+15,Y,X+15,Y+14),fill=p['stoneShade'])
                        if (x*17+y*13)%4==0:d.line((X+3,Y+4,X+8,Y+4),fill=p['stoneLight'])
                    elif (x*17+y*13)%7==0:
                        d.line((X+4,Y+10,X+7,Y+7,X+10,Y+10),fill=p['grassLight']);d.point((X+9,Y+13),fill=p['grassShade'])
        im.save(dest/('ground-'+id+'.png'))
