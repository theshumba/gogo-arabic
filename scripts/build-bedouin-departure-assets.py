"""Original native packing props and supported fictional plans. No copied pixels."""
from pathlib import Path
from PIL import Image,ImageDraw
import importlib.util
ROOT=Path(__file__).resolve().parents[1]
BUILDER='scripts/build-bedouin-departure-assets.py'
def generate(data,art_root):
    dest=Path(art_root);dest.mkdir(parents=True,exist_ok=True);p=data['palette']
    for key,meta in data['assets'].items():
        if not key.startswith('camp-departure-'):continue
        assert meta.get('original')==BUILDER
        name=key.removeprefix('camp-departure-');w,h=meta['w'],meta['h'];im=Image.new('RGBA',(w,h));d=ImageDraw.Draw(im)
        def box(b,t,e=None):d.rectangle(b,fill=p[t],outline=p[e] if e else None)
        def line(points,t,width=1):d.line(points,fill=p[t],width=width)
        def tick(x,y):line((x,y+3,x+3,y+6,x+9,y),'leaf',2)
        def bundle(x,y,tone):
            d.polygon([(x+2,y+3),(x+7,y),(x+17,y+1),(x+21,y+5),(x+20,y+12),(x+3,y+13),(x,y+9)],fill=p[tone],outline=p['woodInk'])
            line((x+8,y+1,x+10,y+12),'clothWhite');line((x+1,y+7,x+20,y+6),'clothWhite');line((x+10,y+5,x+13,y+3,x+14,y+6,x+10,y+6),'woodGrain')
        if name=='cliff':
            d.polygon([(0,9),(9,5),(18,7),(27,2),(38,5),(47,10),(47,45),(39,47),(5,46),(0,41)],fill=p['woodSide'],outline=p['woodInk'])
            d.polygon([(1,9),(9,6),(19,8),(27,3),(38,6),(46,11),(40,16),(7,15)],fill=p['sandDetail'],outline=p['woodGrain'])
            for y in [23,33,42]:line((3,y,44,y-1),'woodGrain');line((6,y+1,42,y),'woodLight')
            line((18,18,15,28,20,35,17,44),'woodInk')
        elif name.endswith('-frame') or name.startswith('council-frame-'):
            box((5,2,90,48),'woodGrain','woodInk');box((9,6,86,43),'clothWhite','woodInk')
            for x in [12,78]:box((x,48,x+5,61),'woodSide','woodInk')
            line((14,54,81,54),'woodGrain',3)
            if name.startswith('council-frame'):
                # Three contribution slips lead to one common plan.
                for x,tone in [(14,'clothBlue'),(38,'clothGreen'),(62,'clothRed')]:
                    box((x,10,x+18,26),tone,'woodInk');line((x+3,15,x+14,15),'clothWhite');line((x+3,20,x+12,20),'clothWhite')
                line((23,27,23,33,71,33,71,27),'woodGrain');line((47,27,47,38),'woodGrain');box((37,37,57,40),'clothYellow','woodInk')
                if name.endswith('-delayed'):line((59,37,77,37),'clothRed',2)
                elif name!='council-frame':tick(64,30)
                if name.endswith('-reported'):line((14,40,29,40),'leaf',2)
            else:
                # Fictional landmarks on the left, a separate onward destination on the right.
                line((13,34,30,29,40,17),'woodGrain',2)
                d.polygon([(13,22),(20,13),(27,22)],fill=p['sandDetail'],outline=p['woodGrain'])
                line((32,13,43,22),'woodGrain',2);line((47,9,47,39),'clothRed')
                d.polygon([(57,34),(68,15),(77,24),(83,34)],fill=p['sandDetail'],outline=p['woodGrain']);line((53,39,82,39),'clothYellow',2)
        elif name.startswith('bundle-'):bundle(1,1,'clothBlue' if name.endswith('blue') else 'clothGreen')
        elif name.startswith('held-'):
            # A native world grip derived from the tied bundle, never an inventory icon.
            tone='clothBlue' if name.endswith('blue') else 'clothGreen'
            d.polygon([(0,3),(3,0),(10,1),(13,3),(12,8),(2,9),(0,7)],fill=p[tone],outline=p['woodInk'])
            line((5,1,6,8),'clothWhite');line((1,5,12,4),'clothWhite');line((6,3,8,2,9,4,6,4),'woodGrain')
        elif name in ['bread-reserve','bread-covered']:
            box((1,11,26,15),'woodTop','woodInk')
            for x in [3,10,17]:
                d.ellipse((x,2,x+7,10),fill=p['clothYellow'],outline=p['woodGrain']);line((x+3,4,x+3,7),'woodLight')
            if name=='bread-covered':
                d.polygon([(9,0),(26,2),(27,9),(21,12),(8,10)],fill=p['clothWhite'],outline=p['woodGrain']);line((12,2,13,9),'woodLight');line((21,3,23,10),'woodLight')
        else:
            box((0,0,w-1,h-1),'clothWhite','woodInk')
            if name.startswith('plan-') and name!='plan-book':
                for x,t in [(4,'clothBlue'),(12,'clothGreen'),(20,'clothRed')]:box((x,4,x+5,8),t,'woodGrain')
                line((6,10,6,13,24,13,24,10),'woodGrain');line((15,10,15,17),'woodGrain');line((6,19,25,19),'woodLight')
                if name=='plan-delayed':line((18,17,26,17),'clothRed',2)
                elif name!='plan-open':tick(18,14)
                if name=='plan-reported':line((4,21,15,21),'leaf',2)
            elif name.startswith('manifest-'):
                for y,t in [(5,'clothBlue'),(13,'clothGreen')]:box((4,y,10,y+4),t,'woodGrain');line((13,y+2,24,y+2),'woodGrain')
                if name in ['manifest-blue','manifest-loaded','manifest-reported']:tick(20,3)
                if name in ['manifest-green','manifest-loaded','manifest-reported']:tick(20,11)
                if name=='manifest-reported':line((4,21,16,21),'leaf',2)
            elif name.startswith('sequence-'):
                for x,t in [(4,'clothBlue'),(20,'clothGreen')]:box((x,7,x+6,14),t,'woodInk')
                reverse=name=='sequence-after';line((11,11,19,11),'woodGrain');line((15 if reverse else 16,8,12 if reverse else 19,11,15 if reverse else 16,14),'woodGrain')
            elif name=='promise':
                line((6,6,24,6),'woodGrain');line((6,11,20,11),'woodGrain');tick(12,13)
            elif name in ['morning','evening']:
                box((3,3,28,19),'clothBlue','woodInk')
                if name=='morning':
                    d.ellipse((10,6,20,16),fill=p['clothYellow']);line((6,17,25,17),'sandDetail')
                else:
                    d.ellipse((11,5,20,15),fill=p['clothWhite']);d.ellipse((14,3,23,13),fill=p['clothBlue']);line((5,17,25,17),'sandDetail')
            elif name=='timeline':
                d.polygon([(3,13),(7,6),(11,13)],fill=p['sandDetail'],outline=p['woodGrain']);line((13,10,18,10),'woodGrain');line((15,7,18,10,15,13),'woodGrain');box((21,7,27,14),'clothGreen','woodInk');line((23,8,24,13),'clothWhite')
                line((4,19,26,19),'woodLight')
            elif name=='folio-page':
                box((1,2,30,21),'woodGrain','woodInk');box((2,3,14,19),'clothWhite','woodInk');box((16,3,29,19),'clothWhite','woodInk')
                for y in [6,10,14]:line((4,y,11,y),'woodGrain');line((19,y,26,y),'woodGrain')
                for x in [5,9,13,17,21]:box((x,20,x+1,21),'clothBlue')
                line((15,4,15,18),'clothRed');tick(19,12)
            elif name=='plan-book':
                box((1,2,30,21),'woodGrain','woodInk');box((2,3,14,19),'clothWhite','woodInk');box((16,3,29,19),'clothWhite','woodInk')
                for y in [7,11,15]:line((4,y,11,y),'woodGrain');line((19,y,26,y),'woodGrain')
                line((15,4,15,20),'clothRed')
            elif name in ['yesterday','tomorrow']:
                box((4,5,12,16),'clothBlue','woodInk');box((20,5,27,16),'clothYellow','woodInk');line((14,11,18,11),'woodGrain')
                line((17,8,14,11,17,14) if name=='yesterday' else (15,8,18,11,15,14),'woodGrain')
            elif name=='rest':
                box((5,12,26,16),'woodTop','woodInk');box((7,16,9,20),'woodSide');box((22,16,24,20),'woodSide');line((7,6,24,6),'clothGreen')
            elif name=='personal':
                for y in [6,11,16]:box((4,y,7,y+2),'clothBlue');line((11,y+1,26,y+1),'woodGrain')
            else:raise AssertionError(name)
        assert im.size==(w,h) and im.getbbox(),key
        im.save(dest/(key+'.png'))
def build_ground(data,art_root):
    for name,path in [('camp_ground','scripts/build-bedouin-welcome-assets.py'),('camp_wear','scripts/build-bedouin-herds-assets.py')]:
        spec=importlib.util.spec_from_file_location(name,ROOT/path);m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
        if name=='camp_ground':m.build_ground(data,art_root)
        else:m.finish_ground(data,art_root)
