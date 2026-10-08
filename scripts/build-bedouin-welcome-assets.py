"""Native Camp grids and cloth ground, usable in isolated studies and later runtime builds."""
from pathlib import Path
from PIL import Image, ImageDraw
import sys
ROOT=Path(__file__).resolve().parents[1]
BUILDER='scripts/build-bedouin-welcome-assets.py'

def generate(data, art_root=None):
    dest=Path(art_root) if art_root else ROOT/'public/assets/opening'
    dest.mkdir(parents=True,exist_ok=True)
    p=data['palette']
    sys.path.insert(0,str(ROOT/'docs/stills'))
    from sprites import camp_action_sprite
    for key,meta in data['assets'].items():
        if not key.startswith('camp-welcome-'):continue
        if key in ('camp-welcome-seated-rania','camp-welcome-seated-munira'):
            im=camp_action_sprite('camp_'+key.rsplit('-',1)[1],'seated')
        elif key=='camp-welcome-working-qudama':
            im=Image.new('RGBA',(64,24))
            for frame in range(4):im.alpha_composite(camp_action_sprite('camp_qudama','working',frame),(frame*16,0))
        elif meta.get('crop'):
            x,y,w,h=meta['crop']
            im=Image.open(ROOT/meta['source']).convert('RGBA').crop((x,y,x+w,y+h))
        elif meta.get('original')==BUILDER:
            name=key.removeprefix('camp-welcome-')
            im=Image.new('RGBA',(meta['w'],meta['h']));d=ImageDraw.Draw(im)
            def box(b,c,e=None):d.rectangle(b,fill=p[c],outline=p[e] if e else None)
            def paper():box((1,1,30,22),'clothWhite','woodInk')
            def human(x,y,colour='clothBlue',wrap='clothWhite'):
                box((x+3,y,x+7,y+3),wrap,'woodInk');box((x+4,y+4,x+6,y+5),'animalShade')
                d.polygon([(x+2,y+6),(x+8,y+6),(x+10,y+13),(x,y+13)],fill=p[colour],outline=p['woodInk'])
                for xx in (3,7):d.line((x+xx,y+13,x+xx,y+15),fill=p['woodInk'])
            def tick(x,y):d.line((x,y+4,x+3,y+7,x+9,y),fill=p['leaf'],width=2)
            if name.startswith('shade-') and name!='shade-post':
                # Upper roof and tied side stay above the clear gathering floor.
                loose=name=='shade-loose';working=name=='shade-working'
                d.polygon([(0,17),(70,0),(143,17),(137,50 if loose else 43),(8,43)],fill=p['clothWhite'],outline=p['woodInk'])
                for x in range(12,139,12):
                    bottom=47 if loose and x>100 else 40
                    d.line((70,2,x,bottom),fill=p['woodLight'])
                d.line((8,43,137,50 if loose else 43),fill=p['clothRed'],width=3)
                for x in (2,137):box((x,43,x+3,63),'woodSide','woodInk')
                if loose:d.line((134,49,125,58),fill=p['woodGrain']);d.line((125,58,122,56),fill=p['woodGrain'])
                else:
                    d.line((136,44,140,58),fill=p['woodGrain']);box((136,44,141,46),'woodGrain')
                    if working:d.line((115,49,128,53),fill=p['clothYellow'])
                    else:box((12,44,16,47),'woodGrain')
            elif name=='welcome-banner':
                box((14,0,18,62),'woodSide','woodInk');box((5,60,26,63),'soil','woodInk')
                d.polygon([(2,4),(25,4),(25,30),(14,25),(2,30)],fill=p['clothRed'],outline=p['woodInk'])
                d.line((4,8,23,8),fill=p['clothYellow']);d.line((4,21,23,21),fill=p['clothYellow'])
            elif name=='rest-bench':
                box((1,5,46,15),'woodTop','woodInk');d.line((3,8,44,8),fill=p['woodLight'])
                for x in (4,39):box((x,15,x+4,30),'woodSide','woodInk')
                box((8,24,38,27),'woodSide','woodInk')
            elif name=='shade-post':
                box((6,0,10,62),'woodSide','woodInk');d.line((7,2,7,60),fill=p['woodLight']);box((3,61,13,63),'soil','woodInk')
            elif name=='scarf-frame':
                # Both are green. The contrasting lengths, not the colour, explain the comparison.
                for x in (2,89):
                    box((x,2,x+4,76),'woodSide','woodInk');box((x-1,76,x+6,79),'soil','woodInk')
                box((0,2,95,7),'woodTop','woodInk');d.line((5,4,90,4),fill=p['woodLight'])
                for x,end in ((18,63),(57,37)):
                    box((x,5,x+18,end),'clothGreen','woodInk')
                    for y in range(10,end-4,8):d.line((x+3,y,x+15,y),fill=p['clothWhite'])
                    for xx in range(x+2,x+18,4):d.line((xx,end,xx,end+3),fill=p['clothGreen'])
            elif name in ('pole-rack','cloth-rack'):
                for x in (4,55):box((x,18,x+4,45),'woodSide','woodInk')
                box((0,16,63,25),'woodTop','woodInk');box((5,36,58,40),'woodSide','woodInk')
                if name=='pole-rack':
                    for y in (4,8,12):box((4,y,59,y+3),'woodSide','woodInk');d.line((7,y,55,y),fill=p['woodLight'])
                    for x in (17,47):box((x,4,x+2,15),'clothRed')
                else:
                    for i,c in enumerate(('clothGreen','clothBlue','clothRed')):
                        x=3+i*20;box((x,3,x+17,15),c,'woodInk');d.line((x+2,7,x+15,7),fill=p['clothWhite']);d.line((x+2,12,x+15,12),fill=p['woodLight'])
            else:
                paper()
                if name in ('mudif','zaair','latif'):
                    human(4,4,'clothRed');human(17,4,'clothGreen','clothGreen')
                    if name!='zaair':d.line((13,13,19,13),fill=p['animalShade'])
                elif name in ('mashghul','mutab','mustaid'):
                    human(5,4)
                    if name=='mashghul':box((18,11,27,14),'woodTop','woodInk');box((20,6,25,10),'clothGreen','woodInk')
                    elif name=='mutab':box((17,13,27,16),'woodSide','woodInk');d.line((20,16,20,19),fill=p['woodInk'])
                    else:tick(17,8)
                elif name in ('tawil','wishah'):
                    d.polygon([(8,5),(23,5),(24,10),(13,10),(13,19),(7,19)],fill=p['clothGreen'],outline=p['woodInk'])
                    if name=='tawil':d.line((26,5,26,19),fill=p['woodInk']);d.line((25,5,27,5),fill=p['woodInk']);d.line((25,19,27,19),fill=p['woodInk'])
                    else:d.line((8,17,12,17),fill=p['clothWhite'])
                elif name=='description-card':
                    human(3,4,'clothRed','clothGreen');human(18,4,'clothYellow','clothGreen');d.line((13,6,15,6),fill=p['woodInk'])
                elif name=='introduction-card':human(11,3,'clothRed','clothGreen');d.line((4,19,26,19),fill=p['woodGrain'])
                elif name=='name-card':
                    for y in (6,11,16):box((5,y,7,y+2),'clothGreen');d.line((11,y+1,26,y+1),fill=p['woodGrain'])
                elif name.startswith('welcome-record-'):
                    human(3,4,'clothRed','clothGreen');human(18,4,'clothYellow','clothGreen')
                    if name!='welcome-record-open':tick(13,9)
                    if name=='welcome-record-done':d.line((4,20,27,20),fill=p['leaf'],width=2)
                elif name=='discovery-card':
                    d.polygon([(4,7),(16,3),(27,7),(24,13),(7,13)],fill=p['clothWhite'],outline=p['woodInk'])
                    for x in (6,25):d.line((x,13,x,20),fill=p['woodSide'])
                else:raise AssertionError('Missing Camp native grid: '+name)
        else:continue
        assert im.size==(meta['w'],meta['h']) and im.getbbox(),key
        im.save(dest/(key+'.png'))

def build_ground(data, art_root):
    """No paving or stone walls: trampled sand outdoors, woven cloth and curtains indoors."""
    dest=Path(art_root);p=data['palette']
    for map_id,definition in data['maps'].items():
        w,h=definition['width']*16,definition['height']*16
        im=Image.new('RGBA',(w,h),p['sand']);d=ImageDraw.Draw(im)
        if definition['interior']:
            assert definition['floor'].startswith('woven-')
            tone={'red':'clothRed','green':'clothGreen','blue':'clothBlue'}[definition['floor'].split('-')[1]]
            d.rectangle((0,32,w-1,h-1),fill=p['woodTop'])
            for y in range(35,h,8):d.line((0,y,w-1,y),fill=p['woodLight'])
            for x in range(2,w,8):
                for y in range(37,h,8):d.line((x,y,x+1,y),fill=p['woodLight'])
            d.rectangle((0,0,w-1,31),fill=p[tone])
            for x in range(3,w,8):d.line((x,0,x+2,28),fill=p['woodInk']);d.line((x+3,0,x+5,28),fill=p['woodLight'])
            d.line((0,30,w-1,30),fill=p['woodInk'],width=2)
            for x in (0,w-3):d.rectangle((x,31,x+2,h-1),fill=p[tone])
            # One continuous cloth edge with a clear visible opening at the return.
            d.rectangle((0,h-4,w-1,h-1),fill=p[tone])
            for item in definition['interactions']:
                if item.get('warp'):d.rectangle((item['x']*16-3,h-4,item['x']*16+18,h-1),fill=p['woodLight'])
        else:
            for y,row in enumerate(definition['ground']):
                for x,cell in enumerate(row):
                    X,Y=x*16,y*16
                    if cell in 'B=':d.rectangle((X,Y,X+15,Y+15),fill=p['boundaryGround' if cell=='B' else 'path'])
                    if cell=='=' and (x*17+y*13)%5==0:
                        d.line((X+3,Y+5,X+5,Y+5),fill=p['pathEdge']);d.point((X+10,Y+11),fill=p['sandDetail'])
                    if cell=='.' and (x*17+y*13)%11==0 and not any(c['x']<=x<c['x']+c['width'] and c['y']<=y<c['y']+c['height'] for c in definition['collision']):
                        d.line((X+5,Y+10,X+9,Y+10),fill=p['sandDetail']);d.point((X+7,Y+8),fill=p['woodLight'])
            for item in definition['interactions']:
                if item['kind']=='sand-patch':
                    x,y,W,H=[item[k]*16 for k in ['x','y','w','h']]
                    if item.get('shape')=='rect':
                        d.rectangle((x,y,x+W-1,y+H-1),fill=p[item['tone']]);continue
                    d.ellipse((x,y,x+W-1,y+H-1),fill=p['path'])
                    # A few worn edge marks establish the circle without a solid fence.
                    for dx,dy in [(30,40),(W-50,40),(15,H//2),(W-25,H//2),(55,H-30),(W-65,H-30)]:
                        d.line((x+dx,y+dy,x+dx+5,y+dy),fill=p['pathEdge'])
        im.save(dest/('ground-'+map_id+'.png'))
