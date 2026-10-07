"""Small original native reading-room props and word diagrams."""
from pathlib import Path
import sys
from PIL import Image, ImageDraw
ROOT=Path(__file__).resolve().parents[1]
ART=ROOT/'public/assets/opening'

def generate(data):
    p=data['palette']
    sys.path.insert(0,str(ROOT/'docs/stills'))
    import sprites
    for key,meta in data['assets'].items():
        if not key.startswith('library-'):continue
        im=Image.new('RGBA',(meta['w'],meta['h']));d=ImageDraw.Draw(im);name=key[8:]
        def book(x,y,w=12,h=10,old=False):
            d.rectangle((x,y,x+w-1,y+h-1),fill=p['woodInk'])
            d.rectangle((x+1,y+1,x+w-2,y+h-2),fill=p['woodLight'] if old else p['clothBlue'])
            d.rectangle((x+2,y+2,x+w-3,y+h-3),fill=p['ringLight'])
            d.line((x+w//2,y+2,x+w//2,y+h-3),fill=p['woodGrain'])
            if old:d.line((x+2,y+1,x+3,y+2,x+2,y+3),fill=p['woodInk']);d.point((x+w-2,y+h-2),fill=p['ringLight'])
        if name=='chair':
            d.rectangle((2,1,13,13),fill=p['woodInk']);d.rectangle((4,3,11,11),fill=p['woodLight'])
            d.rectangle((1,12,14,18),fill=p['woodInk']);d.rectangle((2,13,13,16),fill=p['woodSide'])
            d.rectangle((2,19,4,23),fill=p['woodInk']);d.rectangle((11,19,13,23),fill=p['woodInk'])
        elif name=='reader': im=sprites.cast_sprite('leen_reader','down')
        elif name=='letter':
            d.rectangle((0,0,15,11),fill=p['woodInk']);d.rectangle((1,1,14,10),fill=p['ringLight']);d.line((1,1,7,6,14,1),fill=p['woodSide']);d.rectangle((6,5,8,7),fill=p['clothRed'])
        elif name.startswith('visitor-board'):
            d.rectangle((0,0,31,23),fill=p['woodInk']);d.rectangle((2,2,29,21),fill=p['ringLight'])
            for i in range(3):
                x=5+i*9;d.rectangle((x,5,x+4,10),outline=p['woodSide']);d.line((x,14,x+4,14),fill=p['clothBlue'])
                if name!='visitor-board':d.line((x,17,x+2,19,x+5,15),fill=p['leaf'])
            if name.endswith('done'):d.rectangle((22,3,27,6),fill=p['ringGold'])
        elif name=='joining-board':
            d.rectangle((0,0,47,31),fill=p['woodInk']);d.rectangle((2,2,45,29),fill=p['leaf'])
            # Word-shape marks are diagrams. Correctly joined Arabic is rendered by the text layer.
            for yy in [8,18]:
                for x in [9,20,31]:d.rectangle((x,yy,x+6,yy+4),outline=p['ringLight'])
                d.line((15,yy+4,20,yy+4),fill=p['ringLight']);d.line((26,yy+4,31,yy+4),fill=p['ringLight'])
        else:
            d.rectangle((0,0,31,23),fill=p['woodInk']);d.rectangle((1,1,30,22),fill=p['ringLight'])
            if name=='tea':
                d.rectangle((9,7,21,16),fill=p['woodInk']);d.rectangle((10,8,20,13),fill=p['ringGold']);d.rectangle((21,9,25,14),outline=p['woodInk']);d.line((7,19,25,19),fill=p['woodSide'])
            elif name=='room':
                d.rectangle((5,4,26,19),outline=p['woodSide'],width=2);d.rectangle((14,16,19,21),fill=p['ringLight']);book(8,8)
            elif name in ['big','small']:
                book(4,7,14,13);book(22,13,6,7)
                x,y,w=(3,6,16) if name=='big' else (21,12,8)
                d.rectangle((x,y,x+w-1,21),outline=p['leaf'])
            elif name in ['new','old']:book(8,6,16,13,name=='old')
            elif name in ['reading','this-book']:book(11,7,16,12)
            else:
                d.rectangle((12,5,26,18),outline=p['woodSide']);d.line((14,9,23,9),fill=p['clothBlue']);d.line((14,12,22,12),fill=p['clothBlue'])
            if name=='writing':d.line((8,18,19,5),fill=p['woodInk'],width=2);d.point((7,19),fill=p['clothBlue'])
            if name.startswith('this-'):d.line((4,8,8,12,4,16),fill=p['clothRed'],width=2)
        assert im.size==(meta['w'],meta['h']),(key,im.size)
        im.save(ART/f'{key}.png')
