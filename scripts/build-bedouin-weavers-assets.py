"""Original native Weavers supports and cargo, shared by study and eventual game build."""
from pathlib import Path
from PIL import Image, ImageDraw
ROOT=Path(__file__).resolve().parents[1]
BUILDER='scripts/build-bedouin-weavers-assets.py'

def generate(data, art_root):
    dest=Path(art_root);dest.mkdir(parents=True,exist_ok=True);p=data['palette']
    for key,meta in sorted(data['assets'].items(),key=lambda pair:bool(pair[1].get('derive'))):
        if not key.startswith('camp-weavers-'):continue
        assert meta.get('original')==BUILDER,key
        name=key.removeprefix('camp-weavers-')
        if meta.get('derive'):
            x,y,w,h=meta['nativeCrop'];im=Image.open(dest/('camp-weavers-'+meta['derive']+'.png')).convert('RGBA').crop((x,y,x+w,y+h))
            assert im.size==(meta['w'],meta['h']);im.save(dest/(key+'.png'));continue
        if name=='working-haniya-right':
            import sys
            sys.path.insert(0,str(ROOT/'docs/stills'));from sprites import weavers_action_sprite
            im=Image.new('RGBA',(64,24))
            for frame in range(4):im.alpha_composite(weavers_action_sprite(frame),(frame*16,0))
            im.save(dest/(key+'.png'));continue
        im=Image.new('RGBA',(meta['w'],meta['h']));d=ImageDraw.Draw(im)
        def box(b,c,e=None):d.rectangle(b,fill=p[c],outline=p[e] if e else None)
        def line(points,c,width=1):d.line(points,fill=p[c],width=width)
        def feet(xs,top,bottom):
            for x in xs:
                box((x,top,x+4,bottom-2),'woodSide','woodInk')
                line((x+1,top+1,x+1,bottom-4),'woodLight')
                box((x-2,bottom-2,x+7,bottom),'woodSide','woodInk')
        def cloth(bounds,pattern='stripes'):
            x,y,x2,y2=bounds
            if meta.get('order')=='cotton':
                inset=max(2,int((x2-x)*.18));x+=inset;x2-=inset
            box((x,y,x2,y2),'clothRed' if pattern=='checks' else 'clothBlue','woodInk')
            if pattern=='checks':
                for yy in range(y+2,y2-1,6):
                    for xx in range(x+2,x2-1,6):
                        if ((xx-x)//6+(yy-y)//6)%2==0:box((xx,yy,min(xx+4,x2-1),min(yy+4,y2-1)),'clothWhite')
            else:
                for yy in range(y+3,y2-1,7):line((x+2,yy,x2-2,yy),'clothWhite',2)
            line((x+2,y+1,x2-2,y+1),'woodLight')
            if meta.get('order')=='wool':
                for yy in range(y+5,y2-2,7):
                    for xx in range(x+4,x2-2,9):line((xx,yy,xx+1,yy),'woodLight')
            return x,y,x2,y2
        def thread(bounds,tone='clothWhite'):
            x,y,x2,y2=bounds;box(bounds,tone,'woodInk')
            for yy in range(y+3,y2-1,3):line((x+2,yy,x2-2,yy),'woodLight' if tone=='clothWhite' else 'clothWhite')
            line(((x+x2)//2,y+1,(x+x2)//2,y2-1),'clothGreen',2)
        def bowl(x,y,tone,r=10):
            d.ellipse((x,y,x+r*2,y+r),fill=p['woodInk'])
            d.ellipse((x+2,y+2,x+r*2-2,y+r-2),fill=p[tone])
            line((x+4,y+3,x+r*2-5,y+3),'clothWhite')
            d.arc((x,y-2,x+r*2,y+r+5),0,180,fill=p['woodSide'],width=2)
        if name.startswith('loom-') and name!='loom-pull-cord':
            feet((6,85),4,78)
            for y in (6,57):
                box((4,y,91,y+6),'woodTop','woodInk');line((8,y+1,87,y+1),'woodLight')
            # Warp is held by both beams, not a sheet floating between posts.
            for x in range(17,81,3):line((x,12,x,56),'clothWhite')
            if name!='loom-empty':
                pattern=meta.get('pattern',name.split('-')[1]);stage=int(name.rsplit('-',1)[1])
                cloth((16,57-stage*13,80,57),pattern)
            box((10,61,86,65),'woodSide','woodInk');line((14,62,81,62),'woodLight')
            for x in (24,64):box((x,68,x+8,73),'woodTop','woodInk')
            # One native shuttle, passing through the warp at the current fell.
            y=40 if name=='loom-empty' else 56-int(name[-1])*13
            d.polygon([(29,y),(36,y-3),(53,y-3),(59,y),(53,y+3),(36,y+3)],fill=p['woodTop'],outline=p['woodInk'])
            box((39,y-1,49,y+1),'clothRed' if 'checks' in name else 'clothBlue')
        elif name.startswith('cloth-frame-'):
            feet((4,86),5,79);box((2,5,93,11),'woodTop','woodInk');line((6,6,89,6),'woodLight')
            box((9,65,88,69),'woodSide','woodInk')
            if not name.endswith('open'):
                left,_,right,_=cloth((19,10,76,61),meta.get('pattern',name.split('-')[-1]))
                for x in range(left+3,right,4):line((x,62,x,65),'clothWhite')
                for x in (left+6,right-8):line((x,7,x,12),'woodGrain',2)
        elif name.startswith('thread-rack-'):
            feet((4,55),18,46);box((0,18,63,26),'woodTop','woodInk');line((3,19,60,19),'woodLight');box((8,37,57,40),'woodSide','woodInk')
            slots={'wool-one':[0,2,3],'wool-zero':[0,2],'cotton-one':[1,2,3]}
            indices=next((v for suffix,v in slots.items() if name.endswith(suffix)),range(4 if name.endswith('full') else 3))
            for i in indices:thread((2+i*15,2,14+i*15,18),'clothWhite' if i%2==0 else 'clothYellow')
        elif name.startswith('dye-bench-'):
            feet((6,82),22,47);box((0,16,95,26),'woodTop','woodInk');line((3,17,92,17),'woodLight');box((11,36,85,40),'woodSide','woodInk')
            for x,tone in ((11,'clothRed'),(43,'clothBlue')):
                used=name=='dye-bench-used' or name=='dye-bench-'+tone.removeprefix('cloth').lower()+'-used'
                bowl(x,5,tone,9 if used else 11)
            # Stirring sticks rest on the bench, not in the walking lane.
            line((77,10,89,17),'woodInk',3);line((77,9,89,16),'woodLight')
        elif name.startswith('held-'):
            if name=='held-thread':thread((0,0,12,15))
            elif name.startswith('held-dye'):
                box((1,4,12,12),'woodSide','woodInk');box((2,2,11,5),'woodTop','woodInk');box((4,0,9,2),'clothRed' if name.endswith('red') else 'clothBlue','woodInk');line((3,8,10,8),'clothWhite')
            else:cloth((0,0,14,17),meta.get('pattern',name.split('-')[-1]))
        elif name=='loom-pull-cord':
            line((1,6,8,6,10,4),'woodInk',2);line((1,5,8,5,10,3),'clothYellow')
        else:
            box((0,0,31,23),'clothWhite','woodInk')
            if name.startswith('sample-'):
                sample=name.removeprefix('sample-')
                if sample in ('wool','cotton'):
                    tone='clothYellow' if sample=='wool' else 'clothWhite'
                    for x,y,r in ((5,5,8),(12,7,9),(19,4,7)):d.ellipse((x,y,x+r,y+r),fill=p[tone],outline=p['woodSide'])
                    if sample=='wool':
                        for x in (9,15,22):line((x,10,x+2,12,x,14),'woodGrain')
                    else:line((11,19,15,14,19,19),'woodSide')
                elif sample in ('less','more'):
                    for i in range(1 if sample=='less' else 3):thread((3+i*9,4,9+i*9,18),'clothBlue')
                else:
                    x,x2=(3,28) if sample=='wide' else (11,20) if sample=='narrow' else (5,26)
                    box((x,4,x2,18),'clothGreen','woodInk')
                    if sample=='thick':
                        for y in (7,12,17):line((x+2,y,x2-2,y),'clothWhite',3)
                    elif sample=='thin':
                        for y in range(6,18,3):line((x+2,y,x2-2,y),'clothWhite')
                    elif sample=='rough':
                        for y in range(6,18,4):
                            for xx in range(x+2,x2-1,4):line((xx,y,xx+1,y-1,xx+2,y+1),'clothWhite')
                    else:
                        for y in (7,12,16):line((x+2,y,x2-2,y),'clothWhite')
            elif name=='pattern-card':
                cloth((3,4,13,18),'stripes');cloth((18,4,28,18),'checks')
            elif name.startswith('work-record-'):
                for y in (6,11,16):box((4,y,6,y+2),'clothGreen');line((10,y+1,27,y+1),'woodGrain')
                if name.endswith('done'):line((18,17,21,20,28,13),'leaf',2)
            else:raise AssertionError('Missing Weavers grid: '+name)
        assert im.size==(meta['w'],meta['h']) and im.getbbox(),key
        im.save(dest/(key+'.png'))

def finish_ground(data, art_root):
    """Same native sand wear as the preceding Camp routes, scoped to supplied maps."""
    import importlib.util
    spec=importlib.util.spec_from_file_location('herds_ground',ROOT/'scripts/build-bedouin-herds-assets.py')
    module=importlib.util.module_from_spec(spec);spec.loader.exec_module(module)
    module.finish_ground(data,art_root)
