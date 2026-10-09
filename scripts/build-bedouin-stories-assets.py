"""Original native account cards; isolated studies and production use the same grids."""
from pathlib import Path
from PIL import Image, ImageDraw
ROOT=Path(__file__).resolve().parents[1]
BUILDER='scripts/build-bedouin-stories-assets.py'

def generate(data, art_root):
    dest=Path(art_root);dest.mkdir(parents=True,exist_ok=True);p=data['palette']
    for key,meta in data['assets'].items():
        if not key.startswith('camp-stories-'):continue
        assert meta.get('original')==BUILDER,key
        name=key.removeprefix('camp-stories-');im=Image.new('RGBA',(32,24));d=ImageDraw.Draw(im)
        def box(b,tone,edge=None):d.rectangle(b,fill=p[tone],outline=p[edge] if edge else None)
        def line(b,tone,width=1):d.line(b,fill=p[tone],width=width)
        def person(x,y,tone):
            box((x+2,y,x+5,y+3),'clothWhite','woodInk')
            # One neutral skin block, without eyes, mouth or facial marks.
            box((x+3,y+4,x+4,y+5),'animalShade')
            d.polygon([(x+1,y+6),(x+6,y+6),(x+7,y+12),(x,y+12)],fill=p[tone],outline=p['woodInk'])
            line((x+1,y+13,x+6,y+13),'woodInk')
        def cloth(x,y,variant):
            box((x,y,x+12,y+9),'clothBlue' if variant=='stripes' else 'clothRed','woodInk')
            if variant=='stripes':
                for yy in (y+3,y+6):line((x+1,yy,x+11,yy),'clothWhite')
            else:
                for xx,yy in [(x+2,y+2),(x+8,y+2),(x+5,y+5)]:box((xx,yy,xx+2,yy+2),'clothWhite')
        box((0,0,31,23),'clothWhite','woodInk');line((2,1,29,1),'woodLight')
        if name.startswith('account-'):
            teller=name.endswith('storyteller');person(3,4,'clothGreen' if teller else 'clothRed')
            for yy in (6,10,14,18):line((14,yy,27-(yy%3),yy),'woodGrain')
            # Blue and ochre tabs identify different account owners, not truth or error.
            box((24,0,29,3),'clothBlue' if teller else 'clothYellow','woodInk')
        elif name.startswith('detail-'):
            cloth(3,5,name.split('-')[-1]);line((21,5,26,5),'woodGrain');line((21,9,27,9),'woodGrain')
            line((19,18,22,21,29,14),'leaf',2)
        elif name.startswith('personal-'):
            box((3,3,8,6),'clothBlue' if name.endswith('first') else 'clothYellow','woodInk')
            for yy in (10,14,18):line((4,yy,26,yy),'woodGrain')
        elif name=='shared-empty':
            for yy in (7,12,17):line((4,yy,27,yy),'woodLight')
        elif name=='shared-compared':
            for x,tone in ((3,'clothBlue'),(17,'clothYellow')):
                box((x,3,x+10,19),'clothWhite','woodSide');box((x+1,4,x+4,6),tone)
                for yy in (10,14):line((x+2,yy,x+8,yy),'woodGrain')
        elif name.startswith(('shared-revised-','shared-checked-','shared-reported-')):
            cloth(3,4,name.split('-')[-1]);box((21,4,26,6),'clothBlue');box((21,9,26,11),'clothYellow')
            line((4,18,14,18),'woodGrain')
            if 'revised' in name:line((19,16,27,20),'woodInk',2);line((19,15,27,19),'woodLight')
            else:line((19,17,22,20,29,13),'leaf',2)
            if 'reported' in name:box((2,20,15,21),'clothGreen')
        else:raise AssertionError('Missing Stories grid: '+name)
        assert im.size==(meta['w'],meta['h']) and im.getbbox(),key
        im.save(dest/(key+'.png'))

def finish_ground(data, art_root):
    import importlib.util
    spec=importlib.util.spec_from_file_location('herds_ground',ROOT/'scripts/build-bedouin-herds-assets.py')
    module=importlib.util.module_from_spec(spec);spec.loader.exec_module(module);module.finish_ground(data,art_root)
