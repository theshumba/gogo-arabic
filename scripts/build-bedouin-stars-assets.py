"""Original native ridge and supported fictional route studies, without copied pixels."""
from pathlib import Path
from PIL import Image,ImageDraw
import importlib.util
ROOT=Path(__file__).resolve().parents[1]
BUILDER='scripts/build-bedouin-stars-assets.py'
def generate(data,art_root):
    dest=Path(art_root);dest.mkdir(parents=True,exist_ok=True);p=data['palette']
    for key,meta in data['assets'].items():
        if not key.startswith('camp-stars-'):continue
        assert meta.get('original')==BUILDER
        name=key.removeprefix('camp-stars-');w,h=meta['w'],meta['h'];im=Image.new('RGBA',(w,h));d=ImageDraw.Draw(im)
        def box(bounds,tone,edge=None):d.rectangle(bounds,fill=p[tone],outline=p[edge] if edge else None)
        def line(points,tone,width=1):d.line(points,fill=p[tone],width=width)
        if name=='ridge-face':
            d.polygon([(0,9),(5,5),(12,6),(16,3),(24,5),(31,9),(31,45),(27,47),(4,47),(0,44)],fill=p['woodSide'],outline=p['woodInk'])
            d.polygon([(1,9),(6,6),(12,7),(16,4),(24,6),(30,10),(28,15),(4,15)],fill=p['sandDetail'],outline=p['woodGrain'])
            for y,x in [(20,2),(29,7),(38,1)]:line((x,y,29,y),'woodGrain');line((x+1,y+1,28,y+1),'woodLight')
            line((8,17,6,26,10,33,8,43),'woodInk');line((24,17,22,27,25,34,24,44),'woodGrain')
        elif name=='hill':
            d.polygon([(0,26),(9,18),(14,10),(23,5),(31,12),(38,18),(47,25),(45,30),(2,30)],fill=p['sandDetail'],outline=p['woodGrain'])
            line((13,15,22,10,27,11),'woodLight');line((4,26,16,21,30,23,42,26),'woodGrain')
        elif name=='slope':
            d.polygon([(0,39),(7,35),(13,30),(21,22),(33,16),(47,10),(63,6),(63,46),(0,46)],fill=p['sandDetail'],outline=p['woodGrain'])
            line((3,40,15,34,25,27,39,23,60,18),'woodLight')
            line((7,44,23,37,39,34,61,28),'woodGrain');line((30,43,45,39,62,37),'woodGrain')
        elif name=='horizon-frame':
            # A complete wooden support, not a 96px paper on a 32px table.
            box((6,3,89,48),'woodGrain','woodInk');box((10,7,85,43),'clothBlue','woodInk')
            d.polygon([(11,33),(23,21),(35,29),(49,17),(66,30),(84,25),(84,42),(11,42)],fill=p['sandDetail'],outline=p['woodGrain'])
            line((11,35,31,35,44,29,57,33,84,33),'woodLight')
            for x,y in [(21,14),(38,11),(62,13),(76,10)]:line((x-1,y,x+1,y),'clothWhite');line((x,y-1,x,y+1),'clothWhite')
            box((12,48,17,61),'woodSide','woodInk');box((78,48,83,61),'woodSide','woodInk');line((14,55,81,55),'woodGrain',3)
        else:
            box((0,0,w-1,h-1),'clothWhite','woodInk');line((2,1,w-3,1),'woodLight')
            if name=='sky-pattern':
                box((3,3,28,20),'clothBlue','woodInk')
                for x,y in [(8,7),(16,10),(23,6),(20,17)]:line((x-1,y,x+1,y),'clothWhite');line((x,y-1,x,y+1),'clothWhite')
            elif name.startswith('route-'):
                line((6,17,14,14,17,9,25,6),'woodGrain')
                for x,y in [(6,17),(17,9),(25,6)]:box((x-1,y-1,x+1,y+1),'clothBlue' if name.endswith('outward') else 'clothYellow','woodInk')
                if 'empty' in name:
                    for y in [7,12,17]:line((5,y,26,y),'woodLight')
                elif 'proposed' in name:line((18,13,25,17),'clothRed')
                else:line((20,16,23,19,29,12),'leaf',2)
                if 'reported' in name:line((3,21,15,21),'clothGreen',2)
            elif name.startswith('observation-'):
                if name.endswith('hill'):d.polygon([(3,16),(10,7),(17,16)],fill=p['sandDetail'],outline=p['woodGrain'])
                elif name.endswith('slope'):line((4,5,17,17),'woodGrain',3)
                else:line((3,7,9,16,17,7),'woodGrain',2)
                line((21,8,27,8),'woodGrain');line((21,13,27,13),'woodGrain')
            elif name.startswith('personal-'):
                box((3,3,8,6),'clothYellow','woodInk')
                if name=='personal-peak':d.polygon([(5,18),(14,9),(23,18)],fill=p['sandDetail'],outline=p['woodGrain'])
                elif name=='personal-horizon':line((4,13,26,13),'woodGrain');line((4,18,26,18),'woodLight')
                elif name=='personal-view':
                    for y in [10,14,18]:line((4,y,26,y),'woodGrain')
                else:raise AssertionError(name)
            else:raise AssertionError(name)
        assert im.size==(w,h) and im.getbbox(),key
        im.save(dest/(key+'.png'))
def build_ground(data,art_root):
    spec=importlib.util.spec_from_file_location('camp_ground',ROOT/'scripts/build-bedouin-welcome-assets.py');camp=importlib.util.module_from_spec(spec);spec.loader.exec_module(camp)
    camp.build_ground(data,art_root)
    spec=importlib.util.spec_from_file_location('camp_wear',ROOT/'scripts/build-bedouin-herds-assets.py');wear=importlib.util.module_from_spec(spec);spec.loader.exec_module(wear);wear.finish_ground(data,art_root)
    # Blocked valley cells share the collision contract and visibly lie below the ridge.
    for id,definition in data['maps'].items():
        if definition['interior']:continue
        path=Path(art_root)/('ground-'+id+'.png');im=Image.open(path).convert('RGBA');d=ImageDraw.Draw(im);p=data['palette']
        for y,row in enumerate(definition['ground']):
            for x,cell in enumerate(row):
                if cell!='#':continue
                X,Y=x*16,y*16;d.rectangle((X,Y,X+15,Y+15),fill=p['boundaryGround'])
                if (x+y)%3==0:d.line((X+3,Y+9,X+10,Y+9),fill=p['sandDetail'])
        if id=='ridgeroute':
            # Descending, bounded contours distinguish the low basin from a flat wall.
            X,Y=62*16,19*16
            d.line((X,Y,X,Y+12*16-1),fill=p['ledgeSide'],width=2)
            for offset,tone in [(5,'ledgeTop'),(11,'sandDetail'),(22,'path'),(30,'woodLight')]:
                d.line((X+offset,Y+offset,X+offset,Y+12*16-offset,X+12*16-offset,Y+12*16-offset),fill=p[tone],width=2)
        im.save(path)
