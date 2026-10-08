"""Native original herd supports and unchanged Kenmi camel cells, no animal repainting."""
from pathlib import Path
from PIL import Image, ImageDraw
ROOT=Path(__file__).resolve().parents[1]
BUILDER='scripts/build-bedouin-herds-assets.py'

def generate(data, art_root):
    dest=Path(art_root);dest.mkdir(parents=True,exist_ok=True);p=data['palette']
    for key,meta in data['assets'].items():
        if not key.startswith('camp-herds-'):continue
        if meta.get('derive'):
            x,y,w,h=meta['nativeCrop'];im=Image.open(dest/('camp-herds-'+meta['derive']+'.png')).convert('RGBA').crop((x,y,x+w,y+h))
        elif meta.get('crop'):
            x,y,w,h=meta['crop'];im=Image.open(ROOT/meta['source']).convert('RGBA').crop((x,y,x+w,y+h))
            if meta.get('flipCells'):
                flipped=Image.new('RGBA',im.size);cw=meta['cellWidth']
                for xx in range(0,w,cw):flipped.alpha_composite(im.crop((xx,0,xx+cw,h)).transpose(Image.Transpose.FLIP_LEFT_RIGHT),(xx,0))
                im=flipped
        else:
            assert meta.get('original')==BUILDER,key
            name=key.removeprefix('camp-herds-');im=Image.new('RGBA',(meta['w'],meta['h']));d=ImageDraw.Draw(im)
            def box(b,c,e=None):d.rectangle(b,fill=p[c],outline=p[e] if e else None)
            def mark(x,y,shape,size=10):
                if shape=='triangle':d.polygon([(x+size//2,y),(x+size,y+size),(x,y+size)],fill=p['clothWhite'])
                else:box((x,y,x+size,y+size),'clothWhite')
            def line(x,y,w=12):d.line((x,y,x+w,y),fill=p['clothWhite'],width=2)
            def map_lines():
                for y in (8,17):d.line((4,y,27,y),fill=p['woodGrain']);box((23,y-2,27,y+2),'clothBlue')
                mark(6,3,'triangle',5);mark(6,12,'square',5)
            if name.startswith('marker-'):
                # Foot, narrow pole and tied cloth keep every marker supported.
                box((14,3,18,61),'woodSide','woodInk');d.line((15,4,15,59),fill=p['woodLight']);box((6,61,27,63),'soil','woodInk')
                d.polygon([(2,5),(28,5),(28,32),(15,29),(2,32)],fill=p['clothGreen'],outline=p['woodInk'])
                mark(9,10,name.split('-')[1],12);line(7,26,16)
                box((13,4,19,6),'woodGrain');box((13,32,19,34),'woodGrain')
            elif name=='route-board':
                for x in (4,39):box((x,21,x+4,61),'woodSide','woodInk');box((x-2,61,x+7,63),'soil','woodInk')
                box((0,1,47,39),'woodTop','woodInk');box((3,4,44,35),'clothWhite','woodSide')
                for y in (14,27):d.line((6,y,40,y),fill=p['woodGrain'],width=2);box((35,y-3,40,y+3),'clothBlue','woodInk')
                d.polygon([(8,7),(11,12),(5,12)],fill=p['clothGreen']);box((6,20,11,25),'clothGreen')
                # A tree canopy and a low rock, schematic marks on supported paper.
                d.ellipse((15,6,24,10),fill=p['leaf']);d.line((20,10,20,13),fill=p['woodSide'])
                d.polygon([(15,24),(18,21),(23,22),(25,25)],fill=p['channelShade'],outline=p['woodInk'])
            elif name.startswith('feed-rack-'):
                for x in (4,55):box((x,17,x+4,45),'woodSide','woodInk')
                box((0,17,63,26),'woodTop','woodInk');d.line((3,19,60,19),fill=p['woodLight']);box((5,36,59,40),'woodSide','woodInk')
                count=4 if name.endswith('full') else 3
                for i in range(count):
                    x=2+i*15;box((x,2,x+12,17),'clothYellow','woodInk')
                    for dx in (3,7,10):d.line((x+dx,4,x+dx,15),fill=p['woodLight'])
                    box((x,8,x+12,10),'clothGreen');d.line((x+5,2,x+5,17),fill=p['woodGrain'])
            elif name.startswith('trough-'):
                # Water is strictly inside the rim. Feet and front board share its footprint.
                for x in (6,66):box((x,17,x+6,30),'woodSide','woodInk')
                d.polygon([(1,4),(78,4),(74,24),(5,24)],fill=p['woodSide'],outline=p['woodInk'])
                d.polygon([(6,7),(73,7),(70,17),(9,17)],fill=p['woodInk'])
                if not name.endswith('empty'):
                    level=9 if name.endswith('full') else 13
                    d.polygon([(8,level),(71,level),(69,16),(10,16)],fill=p['water'])
                    for x in range(13,65,13):d.line((x,level+2,x+5,level+2),fill=p['waterLight'])
                d.line((6,18,73,18),fill=p['woodLight']);d.line((8,21,70,21),fill=p['woodGrain'])
            else:
                box((1,1,30,22),'clothWhite','woodInk')
                if name=='route-slip':map_lines()
                elif name=='comparison-card':
                    for x,shape in ((4,'triangle'),(18,'square')):box((x,4,x+9,17),'clothGreen');mark(x+2,6,shape,5);line(x+1,15,7)
                elif name.startswith('group-record-'):
                    map_lines()
                    if name.endswith('done'):d.line((17,19,20,21,27,14),fill=p['leaf'],width=2)
                elif name=='keeper-notice':
                    d.ellipse((5,5,14,10),fill=p['leaf']);d.line((10,10,10,15),fill=p['woodSide'])
                    d.polygon([(18,14),(21,10),(26,11),(28,15)],fill=p['channelShade'],outline=p['woodInk'])
                    d.line((4,19,27,19),fill=p['woodGrain'])
                elif name in ('near-card','far-card'):
                    # A location diagram, never newly drawn animal art.
                    d.ellipse((4,4,12,9),fill=p['leaf']);d.line((8,9,8,17),fill=p['woodSide'])
                    x=14 if name=='near-card' else 25
                    box((x,12,x+3,17),'clothGreen');d.line((11,19,x+2,19),fill=p['woodGrain'])
                elif name in ('similar-card','different-card'):
                    for x in (4,19):box((x,5,x+8,17),'clothGreen');mark(x+2,7,'square' if x==19 and name=='different-card' else 'triangle',4)
                elif name=='follow-card':
                    for x,y in ((6,10),(20,4)):
                        box((x+1,y,x+3,y+3),'clothWhite','woodInk');box((x,y+4,x+4,y+10),'clothGreen','woodInk')
                    d.line((12,16,17,8),fill=p['woodGrain']);d.line((14,8,17,8,17,11),fill=p['woodGrain'])
                else:raise AssertionError('Missing herd grid: '+name)
        assert im.size==(meta['w'],meta['h']) and im.getbbox(),key
        im.save(dest/(key+'.png'))

def finish_ground(data, art_root):
    """Wear the sandy route edges and rasterise the same native fence footprints."""
    dest=Path(art_root);p=data['palette']
    fences=Image.open(ROOT/'public/assets/kenmi/base/outdoor-decoration/fences.png').convert('RGBA')
    tile=fences.crop((32,0,48,16))
    for id,definition in data['maps'].items():
        if definition['interior']:continue
        path=dest/('ground-'+id+'.png');im=Image.open(path).convert('RGBA');d=ImageDraw.Draw(im)
        ground=definition['ground']
        for y,row in enumerate(ground):
            for x,cell in enumerate(row):
                if cell!='=':continue
                X,Y=x*16,y*16;wear=2+(x*7+y*11)%3
                if y and ground[y-1][x]=='.':
                    for dx in range(0,16,4):d.rectangle((X+dx,Y,X+dx+3,Y+((dx+x)%3+wear)),fill=p['sand'])
                if y+1<len(ground) and ground[y+1][x]=='.':
                    for dx in range(0,16,4):d.rectangle((X+dx,Y+15-((dx+y)%3+wear),X+dx+3,Y+15),fill=p['sand'])
                if x and row[x-1]=='.':d.rectangle((X,Y,X+wear,Y+15),fill=p['sand'])
                if x+1<len(row) and row[x+1]=='.':d.rectangle((X+15-wear,Y,X+15,Y+15),fill=p['sand'])
        for o in definition['interactions']:
            if o['kind']!='fence-horizontal':continue
            for xx in range(o['w']):im.alpha_composite(tile,((o['x']+xx)*16,o['y']*16))
        im.save(path)
