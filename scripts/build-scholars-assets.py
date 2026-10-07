"""Native existing buildings and small original study props, from shared metadata."""
from pathlib import Path
from PIL import Image, ImageDraw
ROOT=Path(__file__).resolve().parents[1]
ART=ROOT/'public/assets/opening'

def generate(data):
    p=data['palette']
    for key,meta in data['assets'].items():
        if not key.startswith('scholars-'): continue
        if meta.get('existing'):
            im=Image.open(ROOT/meta['existing']).convert('RGBA')
            assert im.size==(meta['w'],meta['h']), (key,im.size)
        else:
            im=Image.new('RGBA',(meta['w'],meta['h']));d=ImageDraw.Draw(im);name=key[9:]
            if name=='board':
                d.rectangle((0,0,79,39),fill=p['woodInk']);d.rectangle((2,2,77,37),fill=p['woodLight']);d.rectangle((4,4,75,33),fill=p['leaf'])
                d.rectangle((58,34,70,36),fill=p['woodSide']);d.line((8,35,15,35),fill=p['clothWhite'])
            elif name in ['book','gold']:
                d.rectangle((0,1,11,9),fill=p['woodInk']);d.rectangle((1,1,10,8),fill=p['ringGold'] if name=='gold' else p['clothBlue'])
                d.rectangle((2,2,9,7),fill=p['ringLight']);d.line((5,2,5,7),fill=p['woodGrain'])
                if name=='gold':d.rectangle((3,3,8,6),outline=p['ringGold'])
            elif name=='pen':
                d.rectangle((0,4,4,9),fill=p['woodInk']);d.rectangle((1,5,3,8),fill=p['clothBlue']);d.line((5,7,10,1),fill=p['woodInk'],width=2);d.line((5,6,9,1),fill=p['woodLight'])
            elif name=='globe':
                d.line((11,17,11,24),fill=p['woodInk'],width=3);d.rectangle((3,25,20,27),fill=p['woodSide']);d.line((4,25,19,25),fill=p['woodLight'])
                d.ellipse((1,0,22,21),fill=p['woodInk']);d.ellipse((2,1,21,20),fill=p['clothBlue']);d.ellipse((5,2,18,19),outline=p['waterLight']);d.line((2,10,21,10),fill=p['waterLight'])
                d.polygon([(5,4),(10,3),(13,7),(11,10),(7,8)],fill=p['leafLight']);d.polygon([(12,12),(17,11),(18,16),(15,19),(12,16)],fill=p['leaf'])
            elif name=='road':
                d.rectangle((18,0,30,31),fill=p['path']);d.line((18,0,18,31),fill=p['pathEdge']);d.line((30,0,30,31),fill=p['pathEdge'])
                for y in range(3,32,8):d.line((24,y,24,y+3),fill=p['ringLight'])
            elif name=='shade':
                d.polygon([(0,3),(14,3),(46,27),(31,27)],fill=p['boundaryGround'])
            elif name.startswith('label-'):
                d.rectangle((0,0,11,9),fill=p['ringLight'],outline=p['woodInk'])
                if name=='label-book':d.rectangle((3,2,8,7),outline=p['clothBlue']);d.line((5,2,5,7),fill=p['clothBlue'])
                if name=='label-pen':d.line((3,7,8,2),fill=p['clothBlue'])
                if name=='label-gold':d.rectangle((3,3,8,6),fill=p['ringGold'],outline=p['woodSide'])
            elif name in ['paper','name','record-well','record-market','record-school']:
                d.rectangle((0,0,11,9),fill=p['woodInk']);d.rectangle((1,1,10,8),fill=p['ringLight'])
                if name=='name':
                    d.line((3,3,8,3),fill=p['clothBlue']);d.line((3,6,6,6),fill=p['clothBlue'])
                elif name=='record-well':
                    d.line((3,3,8,3),fill=p['woodSide']);d.rectangle((3,4,8,7),fill=p['water']);d.line((4,5,7,5),fill=p['waterLight'])
                elif name=='record-market':
                    d.ellipse((3,3,8,6),fill=p['woodSide']);d.line((4,4,7,4),fill=p['woodLight'])
                elif name=='record-school':
                    d.line((3,7,8,2),fill=p['clothBlue']);d.line((3,6,7,2),fill=p['woodInk'])
            else:raise ValueError(name)
        im.save(ART/f'{key}.png')
