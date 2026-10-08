"""Render actual standalone Herds records, without changing the registered game."""
from pathlib import Path
from PIL import Image,ImageDraw
import importlib.util,json,subprocess,sys
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'docs/stills-bedouin-herds-state-study';ART=OUT/'assets'
def module(name,path):
    spec=importlib.util.spec_from_file_location(name,ROOT/path);m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m);return m

def build():
    ART.mkdir(parents=True,exist_ok=True)
    result=json.loads(subprocess.check_output(['node','scripts/resolve-bedouin-herds-states.mjs'],cwd=ROOT,text=True))
    data,states=result['data'],result['states']
    assets=module('herds_assets','scripts/build-bedouin-herds-assets.py');assets.generate(data,ART)
    camp=module('camp_assets','scripts/build-bedouin-welcome-assets.py');camp.build_ground(data,ART);assets.finish_ground(data,ART)
    needed={s['asset'] for state in states.values() for s in state['map']['sprites']}
    needed.update(p['carryAsset'] for state in states.values() for p in state['map']['people'] if p.get('carryAsset'))
    for name in needed:
        path=ART/(name+'.png')
        if not path.exists():path.write_bytes((ROOT/'public/assets/opening'/(name+'.png')).read_bytes())
    sys.path.insert(0,str(ROOT/'docs/stills'));import sprites
    old=Image.open(ROOT/'public/assets/opening/people.png').convert('RGBA');base_rows=old.height//24;assert base_rows==144
    people=Image.new('RGBA',(256,len(data['peopleRows'])*24));people.alpha_composite(old)
    new_rows=data['peopleRows'][base_rows:];assert len(new_rows)==6
    for index,id in enumerate(new_rows,base_rows):
        key=data['castKeys'][id];assert key.startswith('herds_')
        for di,direction in enumerate(('down','left','right','up')):
            base=sprites.cast_sprite(key,'side' if direction in ('left','right') else direction)
            if direction=='left':base=sprites.flip(base)
            for frame in range(4):
                pose=base.copy()
                if frame in (1,3):
                    pose=Image.new('RGBA',(16,24));pose.alpha_composite(base.crop((0,0,16,17)))
                    pose.alpha_composite(base.crop((0,17,16,24)),((1 if frame==1 else -1) if direction in ('left','right') else 0,17))
                    px=pose.load()
                    for x in (range(3,8) if frame==1 else range(8,13)):
                        if px[x,22][3] and px[x,22]!=sprites.INK:px[x,22]=sprites.INK
                people.alpha_composite(pose,((di*4+frame)*16,index*24))
    people.save(ART/'people.png');assert people.crop((0,0,256,old.height)).tobytes()==old.tobytes()
    opening=module('opening_stills','docs/stills/opening.py')
    opening.render(states,OUT/'png',[('phone',390,844,2),('laptop',1280,768,3),('monitor',1920,1080,3)],art_dir=ART,placement_data=data)
    screens=json.loads((OUT/'things.json').read_text())['screens']
    for id,map_data in data['maps'].items():
        opening.render({id:states[id]},OUT/'full/png',[('full',map_data['width']*32,map_data['height']*32,2)],art_dir=ART,placement_data=data)
        screens.update(json.loads((OUT/'full/things.json').read_text())['screens'])
    (OUT/'things.json').write_text(json.dumps({'screens':screens},indent=2)+'\n')
    (OUT/'resolved.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
    # All exact native camel cells, no outline, resizing or repainting.
    board=Image.new('RGBA',(384,112),data['palette']['sand']);draw=ImageDraw.Draw(board)
    for row,direction in enumerate(('left','right')):
        for kind,count,offset in (('idle',2,0),('walk',6,96)):
            im=Image.open(ART/('camp-herds-camel-'+kind+'-'+direction+'.png')).convert('RGBA');assert im.size==(count*48,32)
            board.alpha_composite(im,(offset,row*48+12))
        draw.text((0,row*48),direction+' | two idle, six walking cells',fill=data['palette']['woodInk'])
    board.resize((1152,336),Image.Resampling.NEAREST).save(OUT/'camel-cells.png')
    # Every four-frame directional grip with the actual world bundle.
    grips=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {BEDOUIN_HERDS_FEED_GRIPS as grips} from './src/data/oasis/bedouinHerdsPlaces.js';console.log(JSON.stringify(grips));"],cwd=ROOT,text=True))
    bundle=Image.open(ART/'camp-herds-held-feed.png').convert('RGBA');rack=Image.open(ART/'camp-herds-feed-rack-full.png').convert('RGBA')
    assert bundle.size==(13,16) and bundle.tobytes()==rack.crop((2,2,15,18)).tobytes()
    row=data['peopleRows'].index('sahlaherder');board=Image.new('RGBA',(208,236),data['palette']['sand']);draw=ImageDraw.Draw(board)
    for di,direction in enumerate(('down','left','right','up')):
        draw.text((0,di*48),direction,fill=data['palette']['woodInk'])
        for frame in range(4):
            x,y=frame*48+17,di*48+16;g=grips[direction][frame]
            cast=people.crop(((di*4+frame)*16,row*24,(di*4+frame+1)*16,(row+1)*24))
            draw.line((x-12,y+24,x+27,y+24),fill=data['palette']['woodGrain'])
            if g['layer']=='behind':board.alpha_composite(bundle,(x+g['x'],y+g['y']))
            board.alpha_composite(cast,(x,y))
            if g['layer']=='front':board.alpha_composite(bundle,(x+g['x'],y+g['y']))
    for i,key in enumerate(('near-card','far-card','similar-card','different-card','follow-card')):
        board.alpha_composite(Image.open(ART/('camp-herds-'+key+'.png')),(i*40,206))
    board.resize((832,944),Image.Resampling.NEAREST).save(OUT/'feed-grips.png')
    print(json.dumps({'sourceExerciseOnly':True,'maps':6,'savedStates':len(states),'sceneViews':len(screens),'nativeBoards':2,'studyArtEntries':sum(k.startswith('camp-herds-') for k in data['assets']),'castRows':len(data['peopleRows']),'earlierRowsPreserved':144,'branches':{id:{'ticks':b['ticks'],'restores':b['restores'],'correctReplies':b['correctReplies']} for id,b in result['branches'].items()},'releaseReady':False}))

if __name__=='__main__':build()
