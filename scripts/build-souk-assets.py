"""Existing native pieces and small original working props, without individual scaling."""
from pathlib import Path
from PIL import Image, ImageDraw
ROOT = Path(__file__).resolve().parents[1]
ART = ROOT / 'public/assets/opening'

def generate(data):
    p=data['palette']
    for key,meta in data['assets'].items():
        if key.startswith('souk-') and meta.get('existing'):
            im=Image.open(ROOT/meta['existing']).convert('RGBA')
            assert im.size==(meta['w'],meta['h']), (key,im.size)
            im.save(ART/f'{key}.png')
        elif key.startswith('souk-') and meta.get('original'):
            im=Image.new('RGBA',(meta['w'],meta['h'])); d=ImageDraw.Draw(im)
            name=key[5:]
            if name=='loom':
                d.rectangle((1,2,30,31),fill=p['woodInk']);d.rectangle((3,3,28,28),fill=p['woodSide'])
                for x in range(5,28,3):d.line((x,5,x,27),fill=p['clothWhite'])
                d.rectangle((4,15,27,25),fill=p['clothRed'])
                for y in range(17,26,3):d.line((4,y,27,y),fill=p['clothBlue'])
                d.line((1,8,30,8),fill=p['woodLight']);d.line((2,29,29,29),fill=p['woodLight'])
            elif name=='forge':
                d.rectangle((2,2,29,31),fill=p['channelInk']);d.rectangle((4,4,27,25),fill=p['channelStone'])
                d.rectangle((7,11,24,21),fill=p['woodInk']);d.rectangle((9,16,22,21),fill=p['clothRed'])
                for x in [10,14,19]:d.line((x,14,x,20),fill=p['clothYellow'])
                d.rectangle((0,26,31,28),fill=p['woodInk']);d.line((2,26,29,26),fill=p['clothWhite'])
            elif name=='honey':
                d.rectangle((1,3,8,11),fill=p['woodInk']);d.rectangle((2,4,7,10),fill=p['ringGold']);d.line((3,5,3,8),fill=p['ringLight'])
                d.rectangle((2,0,7,2),fill=p['woodSide']);d.line((2,0,7,0),fill=p['woodLight'])
            elif name=='honey-order':
                source=Image.open(ART/'souk-honey.png').convert('RGBA');im.alpha_composite(source,(0,0));im.alpha_composite(source,(8,2))
            elif name=='soap':
                d.rounded_rectangle((0,0,11,6),radius=2,fill=p['clothWhite'],outline=p['woodInk']);d.line((3,2,8,2),fill=p['woodLight'])
            elif name=='coin':
                d.ellipse((0,0,8,8),fill=p['woodInk']);d.ellipse((1,1,7,7),fill=p['ringGold']);d.line((3,2,5,2),fill=p['ringLight']);d.line((4,3,4,6),fill=p['woodSide'])
            elif name=='price':
                d.polygon([(0,0),(7,0),(11,4),(11,11),(0,11)],fill=p['ringLight'],outline=p['woodInk']);d.line((2,5,7,5),fill=p['woodSide']);d.line((2,8,8,8),fill=p['woodSide'])
            elif name.startswith('price-'):
                d.rectangle((0,0,11,11),fill=p['ringLight'],outline=p['woodInk'])
                digits={'4':['10010','10010','10010','11111','00010','00010','00010'],
                        '5':['11111','10000','10000','11110','00001','00001','11110'],
                        '8':['01110','10001','10001','01110','10001','10001','01110']}
                for y,row in enumerate(digits.get(name[6:],[])):
                    for x,cell in enumerate(row):
                        if cell=='1':d.point((x+3,y+2),fill=p['woodInk'])
            elif name=='cloth':
                d.rectangle((0,1,27,11),fill=p['woodInk']);d.rectangle((1,2,26,10),fill=p['clothRed'])
                for y in [4,7]:d.line((1,y,26,y),fill=p['clothBlue'])
                for x in range(2,27,4):d.point((x,10),fill=p['clothWhite'])
            elif name=='thread':
                d.rectangle((1,0,10,11),fill=p['woodInk']);d.rectangle((2,1,9,10),fill=p['woodLight']);d.rectangle((0,3,11,8),fill=p['clothBlue'])
                for y in [4,6,8]:d.line((2,y,10,y),fill=p['clothWhite'])
            elif name=='key':
                d.ellipse((0,0,6,6),outline=p['woodInk']);d.ellipse((1,1,5,5),outline=p['ringGold']);d.line((6,3,12,3),fill=p['ringGold']);d.line((10,3,10,6),fill=p['ringGold']);d.line((12,3,12,5),fill=p['woodInk'])
            elif name=='hammer':
                d.line((5,3,5,11),fill=p['woodInk'],width=3);d.line((5,4,5,10),fill=p['woodLight']);d.rectangle((0,0,10,3),fill=p['channelInk']);d.line((1,0,9,0),fill=p['clothWhite'])
            elif name=='market':
                source=Image.open(ROOT/'docs/mockups/assets/stall-red.png').convert('RGBA');im.alpha_composite(source,(0,-16))
            elif name=='thanks':
                d.rounded_rectangle((1,1,30,17),radius=3,fill=p['clothWhite'],outline=p['woodInk']);d.polygon([(18,17),(21,22),(23,17)],fill=p['clothWhite']);d.line((8,9,13,13,23,5),fill=p['leaf'],width=2)
            else:raise ValueError(name)
            im.save(ART/f'{key}.png')
