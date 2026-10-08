"""Actual isolated work states, with native cargo and four-frame work contact boards."""
from pathlib import Path
from PIL import Image,ImageDraw
import importlib.util,json,subprocess
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'docs/stills-bedouin-weavers-state-study';ART=OUT/'assets'
def module(name,path):
    spec=importlib.util.spec_from_file_location(name,ROOT/path);m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m);return m
def build():
    ART.mkdir(parents=True,exist_ok=True)
    result=json.loads(subprocess.check_output(['node','scripts/resolve-bedouin-weavers-work.mjs'],cwd=ROOT,text=True))
    data,states=result['data'],result['states']
    builder=module('weavers_assets','scripts/build-bedouin-weavers-assets.py');builder.generate(data,ART)
    camp=module('camp_assets','scripts/build-bedouin-welcome-assets.py');camp.build_ground(data,ART);builder.finish_ground(data,ART)
    needed={s['asset'] for state in states.values() for s in state['map']['sprites']}
    needed.update(p['carryAsset'] for state in states.values() for p in state['map']['people'] if p.get('carryAsset'))
    for name in needed:
        path=ART/(name+'.png')
        if not path.exists():path.write_bytes((ROOT/'public/assets/opening'/(name+'.png')).read_bytes())
    people=Image.open(ROOT/'docs/stills-bedouin-weavers-study/assets/people.png').convert('RGBA')
    old=Image.open(ROOT/'public/assets/opening/people.png').convert('RGBA')
    assert old.height==150*24 and people.size==(256,156*24)
    assert people.crop((0,0,256,old.height)).tobytes()==old.tobytes()
    people.save(ART/'people.png')
    # All 31 historical construction art entries retain their exact native pixels.
    historical=json.loads((ROOT/'docs/stills-bedouin-weavers-study/placements.json').read_text())
    keys=[k for k in historical['assets'] if k.startswith('camp-weavers-')];assert len(keys)==31
    for key in keys:assert (ART/(key+'.png')).read_bytes()==(ROOT/'docs/stills-bedouin-weavers-study/assets'/(key+'.png')).read_bytes(),key
    opening=module('opening_stills','docs/stills/opening.py')
    opening.render(states,OUT/'png',[('phone',390,844,2),('laptop',1280,768,3),('monitor',1920,1080,3)],art_dir=ART,placement_data=data)
    # Every cargo uses exactly the same sixteen grips as the projected character.
    grips=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {BEDOUIN_WEAVERS_GRIPS as grips} from './src/data/oasis/bedouinWeaversPlaces.js';console.log(JSON.stringify(grips))"],cwd=ROOT,text=True))
    row=data['peopleRows'].index('haniyaweaver');assert row==150
    cargo=['held-thread-wool','held-thread-cotton','held-dye-blue','held-dye-red','held-cloth-stripes','held-cloth-checks']
    for key in cargo:
        held=Image.open(ART/('camp-weavers-'+key+'.png')).convert('RGBA')
        board=Image.new('RGBA',(208,212),data['palette']['sand']);draw=ImageDraw.Draw(board)
        for di,direction in enumerate(('down','left','right','up')):
            draw.text((0,di*52),direction,fill=data['palette']['woodInk'])
            for frame in range(4):
                x,y=frame*48+17,di*52+16;g=grips[direction][frame]
                pose=people.crop(((di*4+frame)*16,row*24,(di*4+frame+1)*16,(row+1)*24))
                draw.line((x-12,y+24,x+27,y+24),fill=data['palette']['woodGrain'])
                if g['layer']=='behind':board.alpha_composite(held,(x+g['x'],y+g['y']))
                board.alpha_composite(pose,(x,y))
                if g['layer']=='front':board.alpha_composite(held,(x+g['x'],y+g['y']))
        board.resize((624,636),Image.Resampling.NEAREST).save(OUT/(key+'-grips.png'))
    rack=Image.open(ART/'camp-weavers-thread-rack-full.png').convert('RGBA')
    for key,box in [('wool',(17,2,30,19)),('cotton',(2,2,15,19))]:assert Image.open(ART/('camp-weavers-held-thread-'+key+'.png')).convert('RGBA').tobytes()==rack.crop(box).tobytes()
    strip=Image.open(ART/'camp-weavers-working-haniya-right.png').convert('RGBA');assert strip.size==(64,24)
    assert len({strip.crop((f*16,0,(f+1)*16,24)).tobytes() for f in range(4)})==4
    board=Image.new('RGBA',(480,112),data['palette']['sand']);draw=ImageDraw.Draw(board)
    loom=Image.open(ART/'camp-weavers-loom-stripes-1.png').convert('RGBA');cord=Image.open(ART/'camp-weavers-loom-pull-cord.png').convert('RGBA')
    for frame in range(4):
        x=frame*120
        board.alpha_composite(loom,(x+16,12));board.alpha_composite(cord,(x+12,76));board.alpha_composite(strip.crop((frame*16,0,(frame+1)*16,24)),(x,68))
        draw.text((x,98),'work frame '+str(frame),fill=data['palette']['woodInk'])
    board.resize((1440,336),Image.Resampling.NEAREST).save(OUT/'loom-work-frames.png')
    (OUT/'resolved.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
    print(json.dumps({'sourceExerciseOnly':True,'states':len(states),'sceneViews':len(states)*3,'nativeBoards':7,'oldArtEntriesPreserved':31,'castRows':156,'publicCastRowsPreserved':150,'branches':{k:{'ticks':v['ticks'],'restores':v['restores'],'acceptedEvents':len(v['trace'])} for k,v in result['branches'].items()},'releaseReady':False}))
if __name__=='__main__':build()
