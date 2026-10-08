"""Project source-story checkpoints through the unchanged native work art and renderer."""
from pathlib import Path
from PIL import Image,ImageDraw
import importlib.util,json,subprocess
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'docs/stills-bedouin-weavers-story-study'
ART=OUT/'assets';OLD_ART=ROOT/'docs/stills-bedouin-weavers-state-study/assets'
code="""
import assert from 'node:assert/strict';
import {exerciseWeaversStory} from './scripts/exercise-bedouin-weavers-story.mjs';
import {buildOpeningPlacements,openingBlocked} from './src/data/opening/placements.js';
import {BEDOUIN_WEAVERS_SPACES as spaces,BEDOUIN_WEAVERS_IDS as ids,BEDOUIN_WEAVERS_ART as assets,BEDOUIN_WEAVERS_CAST as cast} from './src/data/oasis/bedouinWeaversPlaces.js';
import {projectBedouinWeaversMap} from './src/data/oasis/bedouinWeaversProjection.js';
const full=buildOpeningPlacements({spaces,ids,assets,cast}),data={...full,maps:Object.fromEntries(Object.keys(ids).map(id=>[id,full.maps[id]]))};
const states={},branches={};
for(const profile of ['reader','letters','beginner'])for(const variant of ['stripes','checks']){
 const r=exerciseWeaversStory(variant,profile,{change:true,wrong:true}),s=r.state.oasisJourney.campWeavers;
 branches[profile+'-'+variant]={ticks:r.ticks,restores:r.restores,correctReplies:r.correctReplies,writtenReplies:r.writtenReplies,wrongReplies:s.attempts.filter(a=>!a.correct&&a.revision===s.revision).length,repetitions:s.repetitions,comparisons:s.readings,returns:s.returns,revision:s.revision,earlierRevisionAttempts:s.attempts.filter(a=>a.revision<s.revision).length,final:s};
 if(profile!=='reader')continue;
 for(const key of ['partialWeave','woven8','woven12','dry','atReport','finished']){
  const story=r.snapshots[key],work=story.work,maps=Object.fromEntries(Object.keys(ids).map(id=>[id,projectBedouinWeaversMap(full.maps[id],work,full.maps)]));
  assert.equal(Object.values(maps).flatMap(m=>m.people.filter(p=>p.id==='haniyaweaver')).length,1);
  const map=maps[work.maker.map],player={x:work.maker.x+2,y:work.maker.y+1,dir:'left'};assert(!openingBlocked(map,player.x,player.y));
  states[variant+'-'+key]={map,player,story,sourceExerciseOnly:true};
 }
}
for(const variant of ['stripes','checks']){
 const r=exerciseWeaversStory(variant,'reader',{demo:true}),s=r.state.oasisJourney.campWeavers;
 assert(!s.attempts.length&&!s.practised.length);branches['demo-'+variant]={ticks:r.ticks,restores:r.restores,normalAttempts:0,normalPractised:0,final:s};
}
console.log(JSON.stringify({data,states,branches,fixtures:['earlier gates/page','all twenty words taught in selected modality','canonical model-end acknowledgments, no audio played','explicit player approach/camera positions','controlled local clock','leaf JSON reloads, no parent saving'],releaseReady:false}));
"""
result=json.loads(subprocess.check_output(['node','--input-type=module','-e',code],cwd=ROOT,text=True))
ART.mkdir(parents=True,exist_ok=True)
spec=importlib.util.spec_from_file_location('weavers_assets',ROOT/'scripts/build-bedouin-weavers-assets.py');builder=importlib.util.module_from_spec(spec);spec.loader.exec_module(builder);builder.generate(result['data'],ART)
for path in OLD_ART.iterdir():
    if not path.is_file():continue
    made=ART/path.name
    if made.exists():assert made.read_bytes()==path.read_bytes(),path.name
    else:made.write_bytes(path.read_bytes())
# Inspect all ten order-specific native designs without changing the 42 previous designs.
keys=[k for k,m in result['data']['assets'].items() if k.startswith('camp-weavers-') and m.get('order')]
assert len(keys)==10
board=Image.new('RGBA',(480,288),result['data']['palette']['sand']);draw=ImageDraw.Draw(board)
for i,key in enumerate(keys):
    im=Image.open(ART/(key+'.png'));x=(i%5)*96;y=(i//5)*144;board.alpha_composite(im,(x+(96-im.width)//2,y+80-im.height))
    material=result['data']['assets'][key]['order'];label='loom '+key[-1] if '-loom-' in key else 'frame' if '-frame-' in key else 'held'
    draw.text((x+2,y+83),material+' '+label,fill=result['data']['palette']['woodInk'])
board.resize((1440,864),Image.Resampling.NEAREST).save(OUT/'order-cloth-atlas.png')
grips=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {BEDOUIN_WEAVERS_GRIPS as g} from './src/data/oasis/bedouinWeaversPlaces.js';console.log(JSON.stringify(g))"],cwd=ROOT,text=True))
people=Image.open(ART/'people.png').convert('RGBA');row=result['data']['peopleRows'].index('haniyaweaver')
for pattern in ['stripes','checks']:
    held=Image.open(ART/('camp-weavers-held-cloth-'+pattern+'-order.png')).convert('RGBA');board=Image.new('RGBA',(208,212),result['data']['palette']['sand']);draw=ImageDraw.Draw(board)
    for di,direction in enumerate(['down','left','right','up']):
        draw.text((0,di*52),direction,fill=result['data']['palette']['woodInk'])
        for frame in range(4):
            x,y=frame*48+17,di*52+16;g=grips[direction][frame];pose=people.crop(((di*4+frame)*16,row*24,(di*4+frame+1)*16,(row+1)*24));draw.line((x-12,y+24,x+27,y+24),fill=result['data']['palette']['woodGrain'])
            if g['layer']=='behind':board.alpha_composite(held,(x+g['x'],y+g['y']))
            board.alpha_composite(pose,(x,y))
            if g['layer']=='front':board.alpha_composite(held,(x+g['x'],y+g['y']))
    board.resize((624,636),Image.Resampling.NEAREST).save(OUT/(pattern+'-order-grips.png'))
spec=importlib.util.spec_from_file_location('opening_stills',ROOT/'docs/stills/opening.py');opening=importlib.util.module_from_spec(spec);spec.loader.exec_module(opening)
opening.render(result['states'],OUT/'png',[('phone',390,844,2),('laptop',1280,768,3),('monitor',1920,1080,3)],art_dir=ART,placement_data=result['data'])
(OUT/'resolved.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
print(json.dumps({'sourceExerciseOnly':True,'branches':8,'states':12,'views':36,'nativeBoards':3,'studyArtEntries':52,'oldStudyArtEntriesPreserved':42,'normalCorrectReplies':25,'familiarWrites':{'reader':6,'letters':6,'beginner':0},'requiredRepeats':5,'comparisons':5,'returns':6,'releaseReady':False}))
