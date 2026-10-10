"""Original native Hearth Lane work art, written only to an explicit output folder."""
from pathlib import Path
from PIL import Image,ImageDraw
import importlib.util
ROOT=Path(__file__).resolve().parents[1]
BUILDER='scripts/build-mountain-hearth-assets.py'
def mountain_module():
    spec=importlib.util.spec_from_file_location('hearth_mountain_ground',ROOT/'scripts/build-mountain-healer-assets.py');m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m);return m
def generate(data,art_root):
    dest=Path(art_root);dest.mkdir(parents=True,exist_ok=True)
    p={**data['palette'],**mountain_module().ridge_module().RIDGE_PALETTE}
    for key,meta in data['assets'].items():
        if not key.startswith('hearth-'):continue
        assert meta.get('original')==BUILDER
        name=key.removeprefix('hearth-');w,h=meta['w'],meta['h'];im=Image.new('RGBA',(w,h));d=ImageDraw.Draw(im)
        def box(b,t,e=None):d.rectangle(b,fill=p[t],outline=p[e] if e else None)
        def line(b,t,width=1):d.line(b,fill=p[t],width=width)
        def loaf(x,y,ww=20,hh=10):
            d.ellipse((x,y,x+ww,y+hh),fill=p['woodLight'],outline=p['woodInk'])
            for dx in range(5,ww-1,5):line((x+dx,y+2,x+dx-2,y+hh-2),'woodGrain')
        def bowl(x,y,ww=22,hh=12,fill='clothWhite'):
            d.ellipse((x,y+3,x+ww,y+hh),fill=p['stoneShade'],outline=p['woodInk']);d.ellipse((x,y,x+ww,y+7),fill=p[fill],outline=p['woodInk']);line((x+3,y+2,x+ww-3,y+2),'stoneLight')
        def bench(top=15):
            box((2,top,w-3,top+12),'woodTop','woodInk');line((4,top+3,w-5,top+3),'woodLight');box((5,top+13,w-6,h-6),'woodSide','woodInk')
            for x in [7,w-12]:box((x,h-8,x+4,h-1),'woodGrain','woodInk')
        if name.startswith('word-'):
            noun=name.removeprefix('word-')
            # Teaching diagrams use native original furniture/material motifs, never held icons.
            if noun in ['wajba','fatur','ashaa','ghadaa','diyafa']:
                box((2,7,29,18),'clothWhite','woodInk');bowl(5,9,10,6,'grass');loaf(18,8,9,7)
                if noun=='fatur':d.ellipse((3,1,9,6),fill=p['woodLight'],outline=p['woodInk'])
                elif noun=='ashaa':d.ellipse((3,1,9,6),fill=p['clothBlue'],outline=p['woodInk'])
                elif noun=='ghadaa':d.ellipse((22,1,28,6),fill=p['woodLight'],outline=p['woodInk'])
                elif noun=='diyafa':bowl(18,2,8,5)
            elif noun in ['qidr','mawqid']:
                box((7,7,25,20),'stoneShade','woodInk');d.ellipse((6,4,26,11),fill=p['stone'],outline=p['woodInk'])
                if noun=='mawqid':d.polygon([(12,20),(11,15),(17,11),(21,20)],fill=p['clothRed'],outline=p['woodInk'])
                else:line((3,11,7,11),'woodInk',2);line((25,11,29,11),'woodInk',2)
            elif noun in ['milaqa','mighrafa']:
                ww=9 if noun=='milaqa' else 15;d.ellipse((3,2,3+ww,9),fill=p['woodTop'],outline=p['woodInk']);line((7+ww//2,8,24,21),'woodGrain',2)
            elif noun=='tabaq':
                d.ellipse((3,5,29,20),fill=p['clothWhite'],outline=p['woodInk']);d.ellipse((7,8,25,16),outline=p['clothBlue'])
            elif noun=='tahin':bowl(3,6,25,14)
            elif noun=='ajin':
                d.ellipse((3,8,28,20),fill=p['woodLight'],outline=p['woodInk']);line((7,13,15,10,24,13),'clothWhite')
            elif noun=='hatab':
                for y in [5,11,17]:box((3,y,28,y+4),'woodGrain','woodInk');line((5,y+2,25,y+2),'woodLight')
            elif noun=='mandil':box((4,4,27,20),'clothWhite','woodInk');line((7,7,24,7),'clothBlue');line((7,17,24,17),'clothBlue')
            elif noun=='maida':
                box((2,6,29,12),'woodTop','woodInk');box((5,13,8,22),'woodGrain','woodInk');box((23,13,26,22),'woodGrain','woodInk');bowl(11,2,9,6)
            elif noun=='hissa':bowl(3,8,16,10,'grass');loaf(22,8,7,9)
            elif noun in ['farah','huzn']:
                box((3,7,28,20),'clothWhite','woodInk');colour='woodLight' if noun=='farah' else 'clothBlue';d.ellipse((10,3,21,14),fill=p[colour],outline=p['woodInk']);line((7,18,25,18),'woodGrain')
            elif noun in ['nuas','yaqaza']:
                box((3,12,28,19),'woodTop','woodInk');box((3,6,12,12),'clothWhite','woodInk')
                if noun=='yaqaza':d.ellipse((21,2,28,9),fill=p['woodLight'],outline=p['woodInk'])
                else:line((21,3,27,3,21,8,27,8),'clothBlue')
            elif noun in ['amal','sabr','niyya','takhtit']:
                box((4,2,27,21),'clothWhite','woodInk');line((8,7,23,7),'clothBlue');line((8,12,22,12),'woodGrain')
                if noun=='amal':line((10,18,16,14,22,18),'grassShade')
                elif noun=='sabr':line((13,15,18,15,15,19,19,19),'clothBlue')
                elif noun=='niyya':d.ellipse((14,15,19,20),outline=p['clothBlue'])
                else:line((8,17,23,17),'woodGrain');line((10,5,10,19),'clothBlue')
            else:raise AssertionError('Missing Hearth teaching diagram '+noun)
        elif name.endswith('-front'):
            if name!='pantry-front':
                box((18,6,28,31),'stoneShade','stoneInk');box((16,5,30,9),'stoneLight','stoneInk')
            box((8,34,w-9,h-8),'stoneLight','stoneInk')
            for y in range(42,h-10,8):
                line((10,y,w-11,y),'stoneShade')
                for x in range(12+(y//8%2)*8,w-10,16):line((x,y-7,x,y),'stoneShade')
            d.polygon([(1,32),(w//2,2),(w-2,32),(w-5,40),(4,40)],fill=p['roof'],outline=p['roofInk'])
            for y in range(14,38,6):line((w//2-y*2+8,y,w//2+y*2-8,y),'roofLight')
            cx=w//2;box((cx-10,h-39,cx+9,h-8),'woodSide','woodInk');line((cx,h-37,cx,h-9),'woodGrain');d.point((cx+5,h-23),fill=p['woodLight'])
            for x in [16,w-32]:box((x,47,x+14,61),'woodInk');box((x+2,49,x+12,59),'sky');line((x+7,48,x+7,60),'woodGrain')
            box((5,h-7,w-6,h-1),'stoneShade','stoneInk');line((7,h-5,w-8,h-5),'stoneLight')
            box((cx-14,43,cx+13,54),'clothWhite','woodInk')
            if name=='kitchen-front':bowl(cx-9,45,17,7,'clothBlue')
            elif name=='pantry-front':
                for x in [cx-8,cx,cx+8]:box((x-2,47,x+2,51),'woodTop','woodInk')
            else:loaf(cx-10,45,20,7)
        elif name=='meal-awning':
            d.polygon([(3,15),(15,2),(w-17,2),(w-4,14),(w-2,28),(2,28)],fill=p['clothRed'],outline=p['woodInk'])
            for x in range(14,w-7,15):line((x,5,x-4,23),'woodLight',2)
            line((4,29,w-5,29),'woodGrain',2)
        elif name=='meal-table':
            box((2,9,w-3,43),'woodTop','woodInk');box((4,6,w-5,36),'clothWhite','woodInk');line((6,9,w-7,9),'clothBlue');line((6,33,w-7,33),'clothBlue')
            box((6,44,w-7,52),'woodSide','woodInk')
            for x in [8,w-13]:box((x,50,x+4,63),'woodGrain','woodInk')
            for slot in meta['portionSlots']:
                x,y=slot['x'],slot['y'];surface=meta['surface']
                assert x-6>=surface['x'] and x+9<=surface['x']+surface['w'] and y-6>=surface['y'] and y+5<=surface['y']+surface['h']
                d.ellipse((x-6,y-6,x+6,y+5),fill=p['clothWhite'],outline=p['woodInk']);d.ellipse((x-3,y-3,x+3,y+2),outline=p['clothBlue']);line((x+9,y-5,x+9,y+4),'woodGrain')
        elif name in ['hearth','hearth-idle']:
            box((5,9,w-6,h-4),'stoneShade','stoneInk');box((10,3,w-11,11),'stone','stoneInk')
            for y in [17,25,33,41,49]:line((7,y,w-8,y),'stoneInk');line((9,y+1,w-10,y+1),'stoneLight')
            d.ellipse((15,23,w-16,h-8),fill=p['woodInk'],outline=p['stoneLight']);box((16,40,w-17,h-8),'woodInk')
            if name=='hearth':
                d.polygon([(23,52),(19,46),(27,38),(28,44),(35,35),(41,47),(37,52)],fill=p['clothRed'],outline=p['woodGrain']);d.polygon([(27,50),(27,45),(33,40),(36,49)],fill=p['woodLight'])
            box((4,h-4,w-5,h-1),'stoneLight','stoneInk')
        elif name in ['pantry-shelf','bread-rack','pantry-shelf-empty','bread-rack-empty']:
            box((3,3,w-4,h-1),'woodGrain','woodInk');box((6,6,w-7,h-5),'woodSide')
            for y in [25,49]:
                box((4,y,w-5,y+3),'woodTop','woodInk')
                if name=='bread-rack':
                    for x in [8,26]:loaf(x,y-11,12,9)
                elif name=='pantry-shelf':
                    for x in [10,34]:bowl(x,y-11,18,10,'clothWhite')
        elif name in ['kneading-bench','kneading-empty','kneading-flour','kneading-dough']:
            bench()
            if name in ['kneading-bench','kneading-flour']:bowl(8,16,17,8)
            if name in ['kneading-bench','kneading-dough']:d.ellipse((32,17,51,25),fill=p['woodLight'],outline=p['woodInk']);line((34,20,48,20),'clothWhite')
            line((31,12,55,12),'woodGrain',3)
        elif name in ['firewood-rack','firewood-rack-empty']:
            for x in [3,w-7]:box((x,5,x+3,h-1),'woodGrain','woodInk')
            box((2,h-8,w-3,h-5),'woodSide','woodInk')
            if name=='firewood-rack':
                for y in [9,16,23]:box((7,y,w-8,y+5),'woodGrain','woodInk');line((10,y+2,w-12,y+2),'woodLight')
        elif name=='terrace-rail':
            for x in [3,29,57]:box((x,4,x+3,h-1),'woodGrain','woodInk')
            for y in [3,15]:box((1,y,w-2,y+3),'woodTop','woodInk');line((3,y+1,w-4,y+1),'woodLight')
        elif name in ['meal-plan','changed-plan','portion-ledger','bakery-note','terrace-account']:
            box((1,1,w-2,h-2),'clothWhite','woodInk')
            if name in ['meal-plan','changed-plan']:
                d.ellipse((5,5,12,12),fill=p['woodLight'],outline=p['woodInk']);d.ellipse((21,5,27,11),fill=p['clothBlue'],outline=p['woodInk']);line((5,17,26,17),'woodGrain')
                if name=='changed-plan':line((13,8,19,8,17,6),'clothRed',2);line((5,20,26,20),'clothBlue')
            elif name=='portion-ledger':
                for x in [6,12,18,24]:line((x,6,x,13),'clothBlue',2)
                line((5,18,26,18),'woodGrain')
            elif name=='bakery-note':loaf(6,5,20,10);line((6,19,25,19),'clothBlue')
            else:line((6,7,24,7),'clothBlue');line((6,12,20,12),'woodGrain');line((6,17,24,17),'grassShade')
        elif name=='tablecloth':
            box((1,3,w-2,h-3),'clothWhite','woodInk');line((4,6,w-5,6),'clothBlue');line((4,h-6,w-5,h-6),'clothBlue')
        elif name in ['portion-tray','tray-empty','held-tray','held-tray-empty','held-tray-1','held-tray-2','held-tray-3']:
            box((0,h//2,w-1,h-2),'woodTop','woodInk');line((2,h-3,w-3,h-3),'woodLight')
            count=4 if name in ['portion-tray','held-tray'] else int(name[-1]) if name[-1].isdigit() else 0
            for x,y in ([(2,1),(9,1),(2,5),(9,5)] if name.startswith('held') else [(3,4),(19,4),(3,10),(19,10)])[:count]:bowl(x,y,4 if name.startswith('held') else 8,4 if name.startswith('held') else 7,'clothBlue')
        elif name in ['held-ingredients','held-flour','held-dough','held-bread','held-pot']:
            if name=='held-ingredients':
                for x,y in [(1,1),(9,1),(1,6),(9,6)]:bowl(x,y,5,4)
            elif name=='held-flour':bowl(2,1,11,9)
            elif name=='held-dough':d.ellipse((1,3,14,10),fill=p['woodLight'],outline=p['woodInk']);line((4,6,10,5),'clothWhite')
            elif name=='held-bread':
                for x,y in [(1,1),(9,1),(1,6),(9,6)]:loaf(x,y,5,4)
            else:d.ellipse((2,2,13,10),fill=p['stoneShade'],outline=p['woodInk']);d.ellipse((2,1,13,5),fill=p['stone'],outline=p['woodInk']);line((0,5,2,5),'woodInk');line((13,5,15,5),'woodInk')
        elif name in ['pot','pot-cooked']:
            d.ellipse((6,7,26,22),fill=p['stoneShade'],outline=p['woodInk']);d.ellipse((5,5,27,12),fill=p['stone'],outline=p['woodInk']);line((8,8,24,8),'stoneLight');d.arc((0,8,10,17),90,270,fill=p['woodInk'],width=2);d.arc((22,8,31,17),270,90,fill=p['woodInk'],width=2)
            if name=='pot-cooked':d.ellipse((8,6,24,11),fill=p['grass'],outline=p['woodInk']);line((11,8,20,8),'woodLight')
        elif name in ['flour-bowl','flour-bowl-half']:
            bowl(4,6,24,14,'clothWhite' if name=='flour-bowl' else 'stoneShade')
            if name=='flour-bowl-half':d.ellipse((7,9,25,13),fill=p['clothWhite'],outline=p['woodInk'])
        elif name=='serving':
            bowl(0,3,9,7,'grass');loaf(10,2,5,6)
        elif name=='dough':
            d.ellipse((3,9,28,20),fill=p['woodLight'],outline=p['woodInk']);line((9,13,16,11,23,14),'clothWhite')
        elif name=='bread':loaf(4,7,24,13)
        elif name=='plate':
            d.ellipse((1,4,14,14),fill=p['clothWhite'],outline=p['woodInk']);d.ellipse((4,6,11,11),outline=p['clothBlue'])
        elif name=='spoon':
            d.ellipse((3,1,9,7),fill=p['woodTop'],outline=p['woodInk']);line((7,7,12,14),'woodGrain',2)
        else:raise AssertionError('Missing purposeful Hearth picture '+name)
        im.save(dest/(key+'.png'))
def build_ground(data,art_root):
    # Exactly the established Mountain stone/grass and boards, from the same place data.
    mountain_module().build_ground(data,art_root)
