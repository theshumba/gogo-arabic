"""Native existing caravan cuts and original small route/weather diagrams."""
from pathlib import Path
from PIL import Image, ImageDraw
ROOT=Path(__file__).resolve().parents[1]
ART=ROOT/'public/assets/opening'
def generate(data):
    p=data['palette']
    for key,meta in data['assets'].items():
        if not key.startswith('caravan-'): continue
        if meta.get('existing'):
            im=Image.open(ROOT/meta['existing']).convert('RGBA')
            if meta.get('crop'):
                x,y,w,h=meta['crop'];im=im.crop((x,y,x+w,y+h))
            assert im.size==(meta['w'],meta['h']),(key,im.size)
        else:
            im=Image.new('RGBA',(meta['w'],meta['h']));d=ImageDraw.Draw(im);name=key[8:]
            if name=='dune':
                d.ellipse((0,1,62,22),fill=p['path']);d.ellipse((10,8,67,28),fill=p['sand']);d.arc((0,1,62,22),200,335,fill=p['woodLight']);d.line((20,23,52,23),fill=p['sandDetail'])
            elif name=='rope':
                d.ellipse((1,3,14,13),outline=p['woodInk'],width=3);d.ellipse((2,4,13,12),outline=p['woodLight']);d.line((4,13,2,15),fill=p['woodSide'])
            elif name in ['north','south','east','west','compass']:
                d.ellipse((0,0,31,31),fill=p['woodInk']);d.ellipse((2,2,29,29),fill=p['ringLight']);d.line((15,3,15,28),fill=p['woodGrain']);d.line((3,15,28,15),fill=p['woodGrain'])
                points={'north':[(15,4),(10,12),(20,12)],'south':[(15,27),(10,19),(20,19)],'east':[(27,15),(19,10),(19,20)],'west':[(4,15),(12,10),(12,20)]}
                if name=='compass':
                    for k,v in points.items():d.polygon(v,fill=p['clothRed'] if k=='north' else p['clothBlue'])
                else:d.polygon(points[name],fill=p['clothRed'])
            elif name in ['sun','hot']:
                d.ellipse((6,6,17,17),fill=p['ringGold'],outline=p['woodInk'])
                for a,b in [((11,1),(11,4)),((11,19),(11,22)),((1,11),(4,11)),((19,11),(22,11)),((3,3),(5,5)),((18,18),(20,20)),((3,20),(5,18)),((18,5),(20,3))]:d.line((a,b),fill=p['ringGold'])
                if name=='hot':d.line((0,19,3,14,2,9),fill=p['clothRed']);d.line((21,18,23,13,22,8),fill=p['clothRed'])
            elif name=='wind':
                for y in [6,12,18]:d.line((2,y,23,y),fill=p['clothBlue'],width=2);d.arc((20,y-4,29,y+3),190,360,fill=p['clothBlue'],width=2)
            elif name in ['cloud','rain']:
                w=meta['w'];d.ellipse((2,7,w-3,17),fill=p['moonLight'],outline=p['woodInk']);d.ellipse((5,3,w-6,15),fill=p['moonLight'],outline=p['woodInk']);d.rectangle((6,8,w-7,15),fill=p['moonLight'])
                if name=='rain':
                    for x in [5,11,17]:d.line((x,19,x-1,22),fill=p['clothBlue'],width=2)
            elif name=='journey':
                d.rectangle((0,0,31,31),fill=p['ringLight'],outline=p['woodInk']);d.line((5,25,13,18,10,12,25,6),fill=p['clothBlue'],width=2)
                for x,y in [(5,25),(13,18),(25,6)]:d.rectangle((x-1,y-1,x+1,y+1),fill=p['clothRed'])
            elif name=='traveller':
                d.rectangle((0,0,23,31),fill=p['ringLight'],outline=p['woodInk']);d.ellipse((8,3,15,10),fill=p['clothBlue']);d.rectangle((7,11,16,24),fill=p['clothBlue']);d.line((8,25,8,29),fill=p['woodInk'],width=2);d.line((15,25,15,29),fill=p['woodInk'],width=2);d.line((19,11,19,29),fill=p['woodSide'])
            elif name.startswith('marker-'):
                d.rectangle((0,0,11,11),fill=p['ringLight'],outline=p['woodInk'])
                if name=='marker-checked':d.line((2,6,5,9,9,3),fill=p['leaf'],width=2)
            elif name.startswith('plan-'):
                d.rectangle((0,0,31,23),fill=p['woodInk']);d.rectangle((2,2,29,21),fill=p['ringLight'])
                for y in [6,11,16]:d.line((20,y,26,y),fill=p['woodGrain'])
                if name=='plan-water':
                    d.rectangle((8,5,13,7),fill=p['clothBlue']);d.polygon([(8,8),(13,8),(16,12),(16,18),(5,18),(5,12)],fill=p['clothBlue']);d.line((8,11,8,16),fill=p['moonLight'])
                elif name=='plan-rope':
                    d.ellipse((5,7,16,17),outline=p['woodInk'],width=2);d.ellipse((7,9,14,15),outline=p['woodSide']);d.line((7,17,4,19),fill=p['woodSide'])
                elif name=='plan-tent':
                    d.polygon([(4,18),(11,5),(18,18)],fill=p['clothRed'],outline=p['woodInk']);d.polygon([(8,18),(11,11),(14,18)],fill=p['woodInk'])
                elif name=='plan-complete':
                    for y in [6,11,16]:d.line((5,y,7,y+2,12,y-2),fill=p['leaf'],width=2)
            elif name.startswith('route-'):
                d.rectangle((0,0,31,23),fill=p['woodInk']);d.rectangle((2,2,29,21),fill=p['ringLight']);d.line((6,18,14,11,25,6),fill=p['clothBlue'],width=2)
                if name=='route-ready':
                    for x,y in [(6,18),(14,11),(25,6)]:d.rectangle((x-2,y-2,x+2,y+2),fill=p['leaf'])
            else:raise ValueError(name)
        im.save(ART/f'{key}.png')
