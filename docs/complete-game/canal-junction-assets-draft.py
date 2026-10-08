"""Unconnected original native canal drawings; do not execute during a live learner driver."""
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[2]

def generate(data):
    p = data['palette']
    for key, meta in data['assets'].items():
        if meta.get('original') != 'scripts/build-canal-junction-assets.py':
            continue
        name = key.removeprefix('canal-')
        im = Image.new('RGBA', (meta['w'], meta['h']))
        d = ImageDraw.Draw(im)
        def box(b, colour, edge=None):
            d.rectangle(b, fill=p[colour], outline=p[edge] if edge else None)
        def paper(x=3, y=3, w=25, h=17):
            box((x, y, x+w, y+h), 'clothWhite', 'woodInk')
        def arrow(x, y, direction, colour='clothBlue', size=8):
            tip = x + size * direction
            d.line((x, y, tip, y), fill=p[colour], width=2)
            d.line((tip-3*direction, y-3, tip, y, tip-3*direction, y+3), fill=p[colour], width=2)
        def stand(x, y, w, h):
            box((x, y, x+w-1, y+h-1), 'woodInk')
            box((x+1, y+1, x+w-2, y+h-7), 'woodTop')
            box((x+2, y+h-6, x+w-3, y+h-2), 'woodSide')
            d.line((x+2, y+2, x+w-3, y+2), fill=p['woodLight'])
        def gate(x, y, opened):
            box((x, y, x+18, y+16), 'channelInk')
            box((x+3, y+2, x+15, y+14), 'water' if opened else 'soil')
            for xx in (x+1, x+16):
                box((xx, y-3, xx+2, y+18), 'woodSide', 'woodInk')
            yy = y-2 if opened else y+7
            box((x, yy, x+18, yy+3), 'woodTop', 'woodInk')
        def basin(x, y, w, h, filled):
            box((x, y, x+w-1, y+h-1), 'channelInk')
            box((x+1, y+1, x+w-2, y+h-2), 'channelStone', 'channelEdge')
            box((x+6, y+7, x+w-7, y+h-12), 'waterDeep' if filled else 'soil')
            if filled:
                box((x+7, y+8, x+w-8, y+h-13), 'water')
                for yy in range(y+12, y+h-13, 7):
                    d.line((x+11, yy, x+w-13, yy), fill=p['waterLight'])
            else:
                for xx in range(x+12, x+w-10, 12):
                    d.line((xx, y+12, xx-2, y+17, xx+2, y+20), fill=p['furrow'])
            box((x+w-8, y+3, x+w-1, y+9), 'channelInk')
            box((x+w-7, y+5, x+w-1, y+7), 'water' if filled else 'soil')
        def person(x, y):
            d.ellipse((x+2, y, x+6, y+4), fill=p['woodLight'])
            box((x, y+5, x+8, y+12), 'clothBlue', 'woodInk')
            d.line((x+1, y+13, x+1, y+17), fill=p['woodInk'])
            d.line((x+7, y+13, x+7, y+17), fill=p['woodInk'])
        if name.startswith('flow-') or name.startswith('pipe-'):
            direction = name.split('-')[1]
            wet = name.endswith('wet')
            for frame in range(meta.get('frames', 1)):
                ox = frame*16
                box((ox, 0, ox+15, 15), 'channelStone')
                if name.startswith('pipe-'):
                    box((ox, 5, ox+15, 11), 'woodInk')
                    box((ox, 6, ox+15, 10), 'channelEdge')
                    box((ox+3, 7, ox+12, 9), 'water' if wet else 'soil')
                elif direction == 'h':
                    box((ox, 2, ox+15, 13), 'water' if wet else 'soil')
                    d.line((ox, 0, ox+15, 0), fill=p['channelEdge'])
                    d.line((ox, 15, ox+15, 15), fill=p['channelInk'])
                else:
                    box((ox+2, 0, ox+13, 15), 'water' if wet else 'soil')
                    d.line((ox, 0, ox, 15), fill=p['channelEdge'])
                    d.line((ox+15, 0, ox+15, 15), fill=p['channelInk'])
                if wet:
                    yy = 4+(frame*3)%7
                    d.line((ox+3, yy, ox+7, yy), fill=p['waterLight'])
                    d.line((ox+9, 12-yy//2, ox+13, 12-yy//2), fill=p['waterDeep'])
                elif not name.startswith('pipe-'):
                    d.line((ox+4, 5, ox+7, 8, ox+5, 11), fill=p['furrow'])
        elif name.startswith('junction-'):
            box((0, 0, 15, 15), 'channelStone')
            box((2, 0, 13, 8), 'water')
            box((2, 9, 13, 13), 'soil')
            if name.endswith('left'):
                box((0, 6, 10, 12), 'water')
            elif name.endswith('right'):
                box((5, 6, 15, 12), 'water')
            else:
                box((1, 8, 14, 10), 'woodSide', 'woodInk')
        elif name.startswith('basin-'):
            basin(0, 4, 64, 44, name.endswith('full'))
        elif name.startswith('gate-'):
            stand(0, 19, 32, 13)
            gate(6, 4, name.endswith('open'))
            box((24, 15, 28, 26), 'woodSide', 'woodInk')
            d.line((24, 15, 30, 10 if name.endswith('open') else 20), fill=p['woodInk'], width=2)
        elif name.startswith('selector-'):
            stand(0, 20, 48, 12)
            paper(3, 1, 40, 18)
            if name.endswith('left'):
                arrow(25, 11, -1, size=16)
            elif name.endswith('right'):
                arrow(21, 11, 1, size=16)
            else:
                d.line((15, 6, 32, 16), fill=p['woodSide'], width=2)
                d.line((15, 16, 32, 6), fill=p['woodSide'], width=2)
        elif name == 'source-post':
            box((13, 11, 17, 29), 'woodSide', 'woodInk')
            box((6, 29, 25, 31), 'woodTop', 'woodInk')
            paper(2, 1, 27, 18)
            d.polygon([(16, 4), (10, 12), (12, 16), (20, 16), (22, 12)], fill=p['water'], outline=p['waterDeep'])
        elif name.startswith('plan-'):
            stand(0, 7, 80, 41)
            for x in (5, 30, 55):
                paper(x, 10, 20, 24)
            arrow(18, 21, -1)
            gate(31, 17, name != 'plan-open')
            arrow(59, 21, 1)
            if name != 'plan-open':
                d.line((11, 31, 14, 34, 21, 27), fill=p['leaf'], width=2)
            if name == 'plan-done':
                d.line((61, 31, 64, 34, 71, 27), fill=p['leaf'], width=2)
        elif name == 'pump-bench':
            stand(0, 7, 80, 41)
            box((31, 12, 45, 35), 'channelStone', 'woodInk')
            box((24, 34, 51, 39), 'channelEdge', 'woodInk')
            d.line((38, 13, 53, 3), fill=p['woodSide'], width=3)
            d.line((53, 3, 63, 3), fill=p['woodInk'], width=3)
            d.line((31, 19, 23, 19, 23, 26), fill=p['channelInk'], width=3)
            box((7, 12, 18, 29), 'woodTop', 'woodInk')
        elif name in ('iftahi', 'aghliqi', 'wajjihi', 'aftah', 'ughliq', 'uwajjih'):
            statement = name in ('aftah', 'ughliq', 'uwajjih')
            if statement:
                person(2, 3)
                d.line((10, 10, 16, 12), fill=p['woodLight'], width=2)
            else:
                arrow(3, 5, 1, size=7)
            if name in ('wajjihi', 'uwajjih'):
                paper(14, 6, 15, 14)
                arrow(26, 13, -1)
            else:
                gate(13, 6, name in ('iftahi', 'aftah'))
        elif name == 'qanaa':
            box((2, 7, 29, 19), 'channelStone', 'channelInk')
            box((2, 10, 29, 16), 'water')
            d.line((7, 12, 13, 12), fill=p['waterLight'])
        elif name == 'hawd':
            basin(1, 2, 30, 22, True)
        elif name == 'hadiqa':
            box((2, 8, 29, 22), 'soil', 'woodSide')
            for x in (7, 15, 23):
                d.line((x, 18, x, 9), fill=p['leaf'], width=2)
                d.ellipse((x-4, 9, x, 13), fill=p['leafLight'])
                d.ellipse((x, 7, x+4, 11), fill=p['leaf'])
        else:
            paper()
            if name in ('yasar', 'card-left'):
                arrow(23, 12, -1, size=14)
            elif name in ('yamin', 'card-right'):
                arrow(8, 12, 1, size=14)
            elif name == 'awwalan':
                box((8, 7, 13, 15), 'clothBlue', 'woodInk')
                for x in (18, 23):
                    d.rectangle((x, 8, x+3, 14), outline=p['woodSide'])
            elif name == 'thumma':
                box((6, 8, 11, 15), 'clothGreen', 'woodInk')
                arrow(13, 12, 1)
                box((23, 8, 27, 15), 'clothBlue', 'woodInk')
            else:
                for yy in (7, 11, 15):
                    d.line((7, yy, 23, yy), fill=p['woodSide'])
        im.save(ROOT / 'public/assets/opening' / (key + '.png'))
