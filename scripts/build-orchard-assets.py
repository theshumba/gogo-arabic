"""Original native fruit trees, supported sorting benches and held basket grids."""
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]

def generate(data):
    p = data['palette']
    for key, meta in data['assets'].items():
        if meta.get('original') != 'scripts/build-orchard-assets.py':
            continue
        name = key.removeprefix('orchard-')
        im = Image.new('RGBA', (meta['w'], meta['h']))
        d = ImageDraw.Draw(im)
        def box(b, colour, edge=None):
            d.rectangle(b, fill=p[colour], outline=p[edge] if edge else None)
        def paper(x=3, y=3, w=25, h=17):
            box((x, y, x+w, y+h), 'clothWhite', 'woodInk')
        def apple(x, y, colour='clothRed', tiny=False):
            if tiny:
                box((x, y+1, x+2, y+3), colour)
                d.point((x+1, y), fill=p['leafLight'])
                d.point((x, y+1), fill=p['woodLight'])
            else:
                d.polygon([(x+1,y+3),(x+3,y+1),(x+5,y+2),(x+7,y+1),(x+9,y+3),(x+9,y+7),(x+7,y+9),(x+3,y+9),(x+1,y+7)], fill=p[colour], outline=p['woodInk'])
                d.line((x+5,y+2,x+5,y-1), fill=p['woodGrain'])
                d.line((x+6,y,x+8,y-1), fill=p['leaf'])
                d.line((x+3,y+3,x+3,y+5), fill=p['woodLight'])
        def grapes(x, y, tiny=False):
            points = [(0,1),(2,1),(1,3)] if tiny else [(1,0),(5,0),(0,4),(4,4),(8,4),(2,8),(6,8),(4,12)]
            for dx, dy in points:
                box((x+dx,y+dy,x+dx+(1 if tiny else 3),y+dy+(1 if tiny else 3)), 'clothBlue', None if tiny else 'woodInk')
                if not tiny:d.point((x+dx+1,y+dy+1), fill=p['clothWhite'])
            d.line((x+2,y,x+4,y-2), fill=p['leafLight'])
        def pomegranate(x, y, tiny=False):
            apple(x,y,'clothRed',tiny)
            if tiny:d.point((x+1,y),fill=p['clothYellow'])
            if not tiny:
                box((x+3,y-1,x+7,y+1),'clothRed','woodInk')
                d.point((x+5,y-2),fill=p['clothRed'])
        def fruit(x,y,kind,tiny=False):
            if kind=='grapes':grapes(x,y,tiny)
            elif kind=='pomegranates':pomegranate(x,y,tiny)
            else:apple(x,y,'clothGreen' if kind=='green-apples' else 'clothRed',tiny)
        def basket(x,y,kind):
            # World fruit is a separate tiny grid, never an enlarged word icon.
            box((x,y+4,x+11,y+9),'woodSide','woodInk')
            d.line((x+1,y+6,x+10,y+6),fill=p['woodLight'])
            d.line((x+2,y+8,x+9,y+8),fill=p['woodGrain'])
            for xx in (x+3,x+8):d.line((xx,y+5,xx,y+9),fill=p['woodTop'])
            fruit(x+2,y,kind,True);fruit(x+7,y+1,kind,True)
        def bench():
            box((0,14,79,29),'woodInk')
            box((1,15,78,25),'woodTop')
            d.line((2,16,77,16),fill=p['woodLight'])
            for yy in (20,24):d.line((2,yy,77,yy),fill=p['woodGrain'])
            box((3,29,7,44),'woodSide','woodInk');box((72,29,76,44),'woodSide','woodInk')
            box((7,37,72,40),'woodSide','woodInk')
        def card(kind):
            paper();fruit(10,6,kind)
        if name in ('apple-tree','pomegranate-tree'):
            box((21,32,27,59),'woodSide','woodInk')
            d.line((23,35,23,57),fill=p['woodLight'])
            d.line((23,41,12,28),fill=p['woodGrain'],width=3)
            d.line((26,39,36,25),fill=p['woodGrain'],width=3)
            d.polygon([(1,20),(4,12),(9,8),(13,3),(24,1),(32,4),(39,8),(43,14),(47,19),(44,29),(39,34),(29,39),(18,38),(8,34),(3,29)],fill=p['woodInk'])
            for x,y,w,h in [(5,13,15,17),(12,5,18,18),(27,9,15,17),(18,22,17,15),(3,22,16,11),(32,22,12,10)]:
                d.ellipse((x,y,x+w,y+h),fill=p['orchardLeafDeep'])
                d.ellipse((x+1,y,x+w-1,y+h-5),fill=p['leaf'])
                d.arc((x+2,y+1,x+w-2,y+h-6),190,310,fill=p['orchardLeafHighlight'])
                for dx,dy in [(4,3),(7,4),(3,7),(8,9),(6,12)]:
                    d.line((x+dx,y+dy,x+dx+2,y+dy),fill=p['orchardLeafMid'])
                d.line((x+3,y+4,x+6,y+3),fill=p['leafLight'])
                d.line((x+w-4,y+h-7,x+w-1,y+h-7),fill=p['orchardLeafDeep'])
            for x,y in [(7,20),(31,13),(24,29),(14,12),(37,26)]:
                fruit(x,y,'pomegranates' if name.startswith('pomegranate') else 'apples',True)
            d.line((22,59,17,62),fill=p['woodInk'],width=2)
            d.line((26,59,31,62),fill=p['woodInk'],width=2)
            d.line((20,61,28,61),fill=p['soil'])
        elif name=='grape-vine':
            for x in (2,58):box((x,2,x+3,30),'woodSide','woodInk')
            box((1,5,62,8),'woodTop','woodInk')
            for x in range(7,56,9):
                d.line((x,7,x+2,19),fill=p['leaf'])
                d.polygon([(x-2,10),(x+1,8),(x+5,11),(x+3,14)],fill=p['leafLight'])
                grapes(x,15,True)
        elif name=='gate-post':
            box((12,9,18,45),'woodSide','woodInk');paper(2,3,27,20)
            fruit(9,8,'apples');box((7,45,25,47),'soil')
        elif name.startswith('stock-'):
            lot,count=name.removeprefix('stock-').rsplit('-',1);count=int(count)
            kind={'firm-apples':'apples','soft-apples':'green-apples','sweet-grapes':'grapes','sour-pomegranates':'pomegranates'}[lot]
            bench()
            for i in range(count):basket(9+i*16,12,kind)
            paper(53,1,22,10)
            # Quantity ticks and shape persist even when no basket remains.
            for i in range(count):d.line((56+i*4,4,56+i*4,8),fill=p['woodInk'])
        elif name.startswith('packing-') or name.startswith('receiving-'):
            bench()
            kind=name.split('-')[-1]
            if kind!='empty':
                for i in range(2 if kind=='apples' else 3):basket(14+i*17,12,kind)
            paper(56,1,18,10)
            if kind!='empty':fruit(61,3,kind,True)
        elif name.startswith('plan-'):
            bench();paper(5,0,68,24)
            fruit(10,5,'apples');fruit(43,4,'grapes')
            for i in range(2):d.line((23+i*4,8,23+i*4,15),fill=p['woodInk'])
            for i in range(3):d.line((54+i*4,8,54+i*4,15),fill=p['woodInk'])
            if name in ('plan-store','plan-done'):d.line((10,21,16,23,24,18),fill=p['leaf'],width=2)
            if name=='plan-done':d.line((45,21,51,23,59,18),fill=p['leaf'],width=2)
        elif name.startswith('carried-'):
            basket(1,1,name.removeprefix('carried-'))
        elif name in ('card-apples','card-grapes'):
            card(name.removeprefix('card-'))
        elif name=='discovery-note':
            paper();fruit(6,7,'apples',True);fruit(19,7,'green-apples',True)
            d.line((5,17,26,17),fill=p['woodInk'])
        elif name=='compare-size':
            paper();fruit(5,7,'apples');fruit(21,10,'apples',True)
        elif name=='compare-taste':
            paper();fruit(5,5,'grapes');fruit(20,8,'pomegranates',True)
        elif name in ('tuffah','inab','rumman'):
            paper();fruit(10,5,{'tuffah':'apples','inab':'grapes','rumman':'pomegranates'}[name])
        else:
            paper()
            if name in ('akhtar','afriz'):
                fruit(5,9,'apples',True);fruit(20,9,'grapes',True)
                d.line((11,11,17,11),fill=p['woodInk'],width=2)
                d.line((14,8,17,11,14,14),fill=p['woodInk'])
            elif name=='nadij':
                fruit(10,5,'apples');d.line((21,16,24,19,29,12),fill=p['leaf'])
            elif name=='tari':
                fruit(10,5,'grapes');d.line((6,16,8,14,10,16),fill=p['woodInk'])
            elif name=='sulb':
                fruit(10,5,'apples');d.line((7,19,25,19),fill=p['woodInk'],width=2)
            elif name in ('hulw','hamidTaste'):
                fruit(10,5,'grapes' if name=='hulw' else 'pomegranates')
                box((23,7,27,11),'clothYellow' if name=='hulw' else 'clothGreen','woodInk')
            else:raise ValueError(name)
        assert im.size==(meta['w'],meta['h']) and im.getbbox(),key
        im.save(ROOT/'public/assets/opening'/f'{key}.png')

if __name__=='__main__':
    import json
    generate(json.loads((ROOT/'public/assets/opening/placements.json').read_text()))
