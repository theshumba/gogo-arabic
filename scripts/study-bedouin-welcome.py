"""Unconnected Camp construction through the actual placement compiler and still renderer."""
from pathlib import Path
from PIL import Image
import importlib.util,json,subprocess,sys,hashlib
root=Path(__file__).resolve().parents[1]
out=root/'docs/stills-bedouin-welcome-study';art=out/'assets'
art.mkdir(parents=True,exist_ok=True)
def module(name,path):
    spec=importlib.util.spec_from_file_location(name,root/path)
    m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m);return m
code="""
import {buildOpeningPlacements,openingBlocked,OPENING_PLACE_IDS} from './src/data/opening/placements.js';
import {BEDOUIN_WELCOME_SPACES as spaces,BEDOUIN_WELCOME_IDS as ids,BEDOUIN_WELCOME_ART as assets,BEDOUIN_WELCOME_CAST as cast,BEDOUIN_WELCOME_STATIONS as stations} from './src/data/oasis/bedouinWelcomePlaces.js';
const full=buildOpeningPlacements({spaces,ids,assets,cast});
if(OPENING_PLACE_IDS.some(id=>ids[id]))throw new Error('Construction must remain unregistered');
const data={...full,maps:Object.fromEntries(Object.keys(ids).map(id=>[id,full.maps[id]]))};
for(const map of Object.values(data.maps))map.review={composition:'unregistered construction; pending owner review',language:'pending-native-review',audio:'not-authored'};
const states=Object.fromEntries(Object.entries(data.maps).map(([id,map])=>[id,{map,player:map.start,constructionOnly:true}]));
for(const [id,place,x,y] of [['arrival-rest','welcomecircle',14,29],['scarf-comparison','tentlane',16,14],['quiet-reading','tentlane',54,34],['shelter-reading','meetingshelter',40,16]]){
 const map=data.maps[place];
 if(openingBlocked(map,x,y))throw new Error('Blocked construction view: '+id);
 states[id]={map,player:{x,y,dir:'up'},constructionOnly:true};
}
for(const stage of ['loose','working','ready']){
 const map=structuredClone(data.maps.meetingshelter);
 map.sprites.find(p=>p.objectId==='camp-meeting-shade').asset='camp-welcome-shade-'+stage;
 if(stage!=='loose'){
  const p=stations.maker.site,old=full.maps.tentlane.people.find(p=>p.id===stations.maker.person);
  map.people.push({...old,...p,xPx:p.x*16,yPx:p.y*16-8,depth:(p.y+1)*16});
 }
 if(stage==='ready')for(const id of ['rania','munira']){
  const p=stations[id].seat,old=full.maps.guesttent.people.find(p=>p.id===stations[id].person);
  map.people.push({...old,...p,frame:Math.floor(old.frame/16)*16+12,xPx:p.x*16,yPx:p.y*16-8,depth:(p.y+1)*16});
 }
 for(const p of map.people)if(openingBlocked(map,p.x,p.y,false))throw new Error('Blocked construction pose: '+p.id);
 if(stage==='ready')map.sprites.find(p=>p.objectId==='camp-meeting-record').asset='camp-welcome-welcome-record-done';
 states['camp-shade-'+stage]={map,player:map.start,constructionOnly:true};
}
console.log(JSON.stringify({data,states}));
"""
result=json.loads(subprocess.check_output(['node','--input-type=module','-e',code],cwd=root,text=True))
data,states=result['data'],result['states']
assets=module('camp_assets','scripts/build-bedouin-welcome-assets.py')
assets.generate(data,art);assets.build_ground(data,art)
needed={s['asset'] for state in states.values() for s in state['map']['sprites']}
for name in needed:
    path=art/(name+'.png')
    if not path.exists():path.write_bytes((root/'public/assets/opening'/(name+'.png')).read_bytes())
sys.path.insert(0,str(root/'docs/stills'));import sprites
old=Image.open(root/'public/assets/opening/people.png').convert('RGBA')
people=Image.new('RGBA',(256,len(data['peopleRows'])*24));people.alpha_composite(old)
assert old.height==137*24,'Study must append to the inspected 137-row source'
for index,(id,key) in enumerate(list(data['castKeys'].items())[129:],137):
    # Seven added rows, never a rewrite of the earlier sheet.
    assert key.startswith('camp_'),(id,key)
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
people.save(art/'people.png')
assert people.crop((0,0,256,old.height)).tobytes()==old.tobytes()
opening=module('opening_stills','docs/stills/opening.py')
opening.render(states,out/'png',[
    ('phone',390,844,2),('laptop',1280,768,3),('monitor',1920,1080,3)
],art_dir=art,placement_data=data)
# Full views use each actual district's dimensions, without resizing individual pieces.
full_screens={}
for id,map_data in data['maps'].items():
    opening.render({id:states[id]},out/'full/png',[
        ('full',map_data['width']*16*2,map_data['height']*16*2,2)
    ],art_dir=art,placement_data=data)
    full_screens.update(json.loads((out/'full/things.json').read_text())['screens'])
(out/'full/things.json').write_text(json.dumps({'screens':full_screens},indent=2)+'\n')
(out/'placements.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
evidence={'status':'construction only; no runtime registration, walking, saves, audio or player learning proof','places':list(data['maps']),'castRows':len(data['peopleRows']),'earlierCastRowsPreserved':137,'constructionStates':list(states),'nativeSquarePx':16,'newArtEntries':len([k for k in data['assets'] if k.startswith('camp-welcome-')]),'releaseReady':False}
(root/'docs/complete-game/bedouin-welcome-construction-evidence.json').write_text(json.dumps(evidence,indent=2)+'\n')
print('Camp construction uses six unregistered places and seven appended study costumes.')
