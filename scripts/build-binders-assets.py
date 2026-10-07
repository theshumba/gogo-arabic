"""Original native workshop pieces. Missing manuscript text is never invented."""
from pathlib import Path
from PIL import Image, ImageDraw
ROOT=Path(__file__).resolve().parents[1]
ART=ROOT/'public/assets/opening'

def generate(data):
    p=data['palette']
    for key,meta in data['assets'].items():
        if not key.startswith('binder-'): continue
        im=Image.new('RGBA',(meta['w'],meta['h']));d=ImageDraw.Draw(im);name=key[7:]
        def sheet(x,y,w=12,h=10,wet=False):
            d.rectangle((x,y,x+w-1,y+h-1),fill=p['woodInk']);d.rectangle((x+1,y+1,x+w-2,y+h-2),fill=p['clothBlue'] if wet else p['ringLight'])
        def book(x,y,w=15,h=12,closed=False):
            d.rectangle((x,y,x+w-1,y+h-1),fill=p['woodInk']);d.rectangle((x+1,y+1,x+w-2,y+h-2),fill=p['clothGreen'] if closed else p['ringLight'])
            d.line((x+(2 if closed else w//2),y+1,x+(2 if closed else w//2),y+h-2),fill=p['woodSide'])
        if name=='press':
            for x in [5,38]:
                d.rectangle((x,5,x+4,43),fill=p['woodInk']);d.line((x+1,7,x+1,42),fill=p['woodLight']);d.rectangle((x-2,43,x+6,47),fill=p['woodInk'])
            d.rectangle((3,5,44,11),fill=p['woodInk']);d.rectangle((5,6,42,9),fill=p['woodSide']);d.line((6,6,41,6),fill=p['woodLight'])
            d.rectangle((22,0,25,28),fill=p['woodInk'])
            for y in range(3,27,4):d.line((22,y,25,y+1),fill=p['woodLight'])
            d.rectangle((16,1,31,3),fill=p['woodInk']);d.line((18,1,29,1),fill=p['woodSide'])
            d.rectangle((10,27,37,31),fill=p['woodInk']);d.rectangle((12,28,35,30),fill=p['woodSide'])
            sheet(14,32,20,5);d.rectangle((8,37,39,41),fill=p['woodInk']);d.rectangle((10,38,37,39),fill=p['woodLight'])
        elif name.startswith('rack'):
            for x in [3,41]:d.rectangle((x,2,x+3,39),fill=p['woodInk']);d.line((x+1,3,x+1,37),fill=p['woodLight'])
            for y in [5,18,31]:
                d.rectangle((3,y,44,y+3),fill=p['woodSide']);d.line((5,y,42,y),fill=p['woodLight'])
                for x in [8,23]:sheet(x,y-4,12,5,name=='rack')
        elif name=='vowel-board':
            for x in [3,41]:
                d.rectangle((x,27,x+3,39),fill=p['woodInk']);d.line((x+1,30,x+1,37),fill=p['woodLight']);d.rectangle((x-2,38,x+5,39),fill=p['woodInk'])
            d.rectangle((0,0,47,31),fill=p['woodInk']);d.rectangle((2,2,45,29),fill=p['leaf'])
            # These are visual cue shapes; the text layer renders the actual Arabic.
            for x in [10,23,36]:d.rectangle((x,14,x+4,21),outline=p['ringLight'])
            d.line((9,9,15,7),fill=p['clothWhite']);d.line((23,24,28,22),fill=p['clothWhite']);d.line((35,8,36,10,38,7,40,9,42,6),fill=p['clothWhite'])
        elif name=='page':sheet(0,0,16,14)
        elif name=='cover':book(0,0,16,16,True)
        elif name=='needle':
            d.line((3,13,12,3),fill=p['channelInk'],width=2);d.line((3,12,12,2),fill=p['clothWhite']);d.ellipse((10,0,14,5),outline=p['channelInk']);d.point((12,2),fill=p['clothWhite'])
        elif name=='scissors':
            d.line((5,10,12,1),fill=p['channelInk'],width=2);d.line((10,10,3,1),fill=p['channelInk'],width=2);d.line((6,8,11,2),fill=p['clothWhite']);d.line((9,8,4,2),fill=p['clothWhite'])
            d.ellipse((0,9,6,15),outline=p['woodInk'],width=2);d.ellipse((9,9,15,15),outline=p['woodInk'],width=2);d.point((7,8),fill=p['ringGold'])
        elif name in ['glue','ink']:
            d.rectangle((2,2,9,10),fill=p['woodInk']);d.rectangle((3,3,8,9),fill=p['ringLight'] if name=='glue' else p['clothBlue']);d.rectangle((3,0,8,2),fill=p['woodSide']);d.line((4,4,4,7),fill=p['clothWhite'])
        elif name=='brush':
            d.line((3,14,10,5),fill=p['woodInk'],width=3);d.line((3,13,10,4),fill=p['woodLight']);d.polygon([(8,3),(11,0),(15,3),(12,7)],fill=p['woodInk']);d.line((10,3,13,5),fill=p['clothWhite'])
        elif name=='leather':
            d.polygon([(3,1),(20,0),(23,4),(20,8),(22,13),(4,15),(0,11),(2,7),(0,3)],fill=p['woodSide'],outline=p['woodInk']);d.line((5,3,17,2),fill=p['woodLight']);d.line((4,12,17,11),fill=p['woodGrain'])
        elif name=='ruler':
            d.rectangle((0,0,23,7),fill=p['woodInk']);d.rectangle((1,1,22,6),fill=p['woodLight'])
            for x in range(3,23,3):d.line((x,1,x,4 if x%2 else 3),fill=p['woodInk'])
        elif name=='flag':
            d.rectangle((2,0,3,23),fill=p['woodInk']);d.polygon([(4,1),(14,1),(11,6),(14,10),(4,10)],fill=p['clothRed']);d.line((5,2,12,2),fill=p['ringLight']);d.line((0,23,6,23),fill=p['woodInk'])
        elif name=='bookmark':
            sheet(0,0,16,12);d.rectangle((6,1,9,9),fill=p['clothBlue']);d.line((7,2,8,2),fill=p['ringGold']);d.point((7,5),fill=p['clothWhite']);d.polygon([(6,9),(9,9),(9,11),(7,10),(6,11)],fill=p['clothBlue'])
        elif name in ['loose-book','ordered-book','bound-book','reported-book']:
            if name=='loose-book':
                sheet(1,2,12,16);sheet(12,6,12,16);sheet(19,0,12,16)
            elif name=='ordered-book':
                for x,y in [(3,5),(5,3),(7,1)]:sheet(x,y,19,17)
            else:
                book(4,3,24,18,True);d.line((8,6,24,6),fill=p['ringGold'])
                if name=='reported-book':d.rectangle((19,6,22,20),fill=p['clothRed'])
        else:
            sheet(0,0,32,24)
            if name in ['wet','dry','torn']:
                book(6,5,20,14)
                if name=='wet':
                    for x,y in [(9,8),(18,12),(22,8)]:d.rectangle((x,y,x+2,y+2),fill=p['clothBlue'])
                elif name=='torn':d.line((15,5,12,9,17,12,14,17),fill=p['woodInk'],width=2)
                else:d.line((9,9,11,11,15,7),fill=p['leaf'])
            elif name=='sentences':
                for y,w in [(6,20),(11,15),(16,19)]:
                    for x in range(5,5+w,5):d.line((x,y,x+3,y),fill=p['woodSide']);d.point((x+1,y-2),fill=p['clothBlue'])
            elif name=='knowledge':
                book(4,10,13,10);book(17,8,11,12,True);d.line((14,2,14,6),fill=p['ringGold']);d.line((10,4,12,6),fill=p['ringGold']);d.line((17,3,16,6),fill=p['ringGold'])
            elif name in ['row','order']:
                for i,x in enumerate([5,13,21]):
                    sheet(x,8,6,10)
                    if name=='order':
                        for j in range(i+1):d.point((x+2,10+j*2),fill=p['clothBlue'])
            elif name=='binding':
                book(8,5,20,15,True)
                for y in [8,12,16]:d.line((7,y,11,y),fill=p['clothWhite'])
        assert im.size==(meta['w'],meta['h']),(key,im.size)
        im.save(ART/(key+'.png'))
