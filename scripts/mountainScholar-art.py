"""Original native scholar folio and faceless cast; writes only the requested folder."""
from pathlib import Path
from PIL import Image,ImageDraw
import importlib.util
ROOT=Path(__file__).resolve().parents[1]
def ridge_module():
    spec=importlib.util.spec_from_file_location('scholar_ridge_art',ROOT/'scripts/build-mountain-arrival-assets.py')
    m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m);return m
def register_cast(sprites):
    sprites.G_CAST['mountain_scholar_adila']=dict(sprites.G_CAST['pass_khadija'],name='Adila',skin='deep',head='khimar',extras=['khimar','pattern','pin'],g=(128,155,144),G=(73,106,91),h=(178,151,116),H=(111,86,61),child=False)
def generate(data,art_root):
    dest=Path(art_root);dest.mkdir(parents=True,exist_ok=True);p={**data['palette'],**ridge_module().RIDGE_PALETTE}
    for stage in ['closed','open']:
        key='mountain-scholar-folio-'+stage;meta=data['assets'][key]
        assert set(meta) in ({'w','h','original'},{'w','h','original','path'}),key
        assert {k:meta[k] for k in ('w','h','original')}=={'w':32,'h':24,'original':'scripts/mountainScholar-art.py'},key
        assert 'path' not in meta or meta['path']=='assets/opening/'+key+'.png',key
        im=Image.new('RGBA',(32,24));d=ImageDraw.Draw(im)
        if stage=='closed':
            d.rectangle((3,3,28,20),fill=p['woodInk']);d.rectangle((4,4,27,19),fill=p['clothGreen']);d.line((7,4,7,19),fill=p['woodGrain'])
            d.rectangle((10,7,23,16),fill=p['clothWhite'],outline=p['woodInk']);d.line((12,10,21,10),fill=p['clothBlue']);d.line((12,13,19,13),fill=p['woodGrain'])
        else:
            d.rectangle((1,2,30,21),fill=p['woodInk']);d.rectangle((2,3,29,20),fill=p['clothWhite']);d.line((15,3,15,20),fill=p['woodGrain'])
            for x in [5,19]:
                for y in [6,10,14]:
                    d.rectangle((x,y,x+7,y+2),fill=p['clothBlue']);d.line((x+8,y,x+9,y+1,x+11,y-1),fill=p['clothGreen'])
            d.line((5,18,12,18),fill=p['clothRed']);d.line((19,18,26,18),fill=p['clothBlue'])
        assert im.getbbox();im.save(dest/(key+'.png'))
def build_ground(data,art_root):
    # Same authored Mountain timber and stone palette, no new terrain style.
    dest=Path(art_root);dest.mkdir(parents=True,exist_ok=True);p={**data['palette'],**ridge_module().RIDGE_PALETTE}
    m=data['maps']['mountainscholarroom'];w,h=m['width']*16,m['height']*16
    im=Image.new('RGBA',(w,h),p['woodTop']);d=ImageDraw.Draw(im)
    for y in range(34,h,8):d.line((0,y,w-1,y),fill=p['woodGrain']);d.line((0,y+1,w-1,y+1),fill=p['woodLight'])
    for y in range(34,h,16):
        for x in range(8+(y//16%2)*24,w,48):d.line((x,y,x,y+7),fill=p['woodSide'])
    d.rectangle((0,0,w-1,31),fill=p['stone'])
    for y in [7,15,23,31]:d.line((0,y,w-1,y),fill=p['stoneInk'])
    for x in range(0,w,16):d.line((x,0,x,31),fill=p['stoneShade'])
    for x in [0,w-4]:d.rectangle((x,31,x+3,h-1),fill=p['stoneShade'])
    d.rectangle((0,h-5,w-1,h-1),fill=p['stoneShade'])
    for o in m['interactions']:
        if o.get('warp'):d.rectangle((o['x']*16-3,h-5,o['x']*16+18,h-1),fill=p['stoneLight'])
    im.save(dest/'ground-mountainscholarroom.png')
