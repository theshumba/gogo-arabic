"""Unregistered Weavers composition through the production compiler and still renderer."""
from pathlib import Path
from PIL import Image,ImageDraw
import importlib.util,json,subprocess,sys
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'docs/stills-bedouin-weavers-study';ART=OUT/'assets'
ART.mkdir(parents=True,exist_ok=True)
def module(name,path):
    spec=importlib.util.spec_from_file_location(name,ROOT/path);m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m);return m
code="""
import assert from 'node:assert/strict';
import {buildOpeningPlacements,openingBlocked,OPENING_PLACE_IDS} from './src/data/opening/placements.js';
import {BEDOUIN_WEAVERS_SPACES as spaces,BEDOUIN_WEAVERS_IDS as ids,BEDOUIN_WEAVERS_ART as assets,BEDOUIN_WEAVERS_CAST as cast} from './src/data/oasis/bedouinWeaversPlaces.js';
const compile=s=>buildOpeningPlacements({spaces:s,ids,assets,cast});
const full=compile(spaces),data={...full,maps:Object.fromEntries(Object.keys(ids).map(id=>[id,full.maps[id]]))};
assert(!OPENING_PLACE_IDS.some(id=>ids[id]),'Construction must remain unregistered');
const review={composition:'inspected local reference relationships; unregistered construction, pending owner review',language:'pending-native-review',audio:'not-authored'};
for(const map of Object.values(data.maps))map.review=review;
const states=Object.fromEntries(Object.entries(data.maps).map(([id,map])=>[id,{map,player:map.start,constructionOnly:true}]));
const variants={};
for(const pattern of ['stripes','checks'])for(const stage of [1,2,3,'drying']){
 const drying=stage==='drying';
 const s=structuredClone(spaces);
 s.weaverscourt.objects=s.weaverscourt.objects.map(o=>o.id==='weavers-court-loom'?{...o,asset:'camp-weavers-loom-'+(drying?'empty':pattern+'-'+stage)}:o);
 s.clothshelter.objects=s.clothshelter.objects.map(o=>o.id==='weavers-thread-rack'?{...o,asset:'camp-weavers-thread-rack-used'}:o);
 s.dyestore.objects=s.dyestore.objects.map(o=>o.id==='weavers-store-dyes'?{...o,asset:'camp-weavers-dye-bench-used'}:o);
 s.weaverscourt.people=s.weaverscourt.people.filter(p=>p.id!=='haniyaweaver');
 const target=drying?'dyerslane':'weaverscourt';
 s[target].people.push({id:'haniyaweaver',x:drying?33:30,y:drying?25:23,dir:'up',activity:'camp-weavers-worker'});
 if(drying)s.dyerslane.objects=s.dyerslane.objects.map(o=>o.id==='weavers-drying-frame'?{...o,asset:'camp-weavers-cloth-frame-'+pattern}:o);
 const compiled=compile(s),map=compiled.maps[target];map.review=review;
 const id=pattern+'-'+stage;
 states[id]={map,player:{x:drying?35:33,y:drying?26:23,dir:'left'},constructionOnly:true};
 variants[id]=Object.fromEntries(Object.keys(ids).map(id=>[id,compiled.maps[id]]));
 assert.equal(Object.values(variants[id]).flatMap(m=>m.people.filter(p=>p.id==='haniyaweaver')).length,1,'Static study must retain one maker');
}
for(const [id,state] of Object.entries(states))assert(!openingBlocked(state.map,state.player.x,state.player.y),'Blocked study player: '+id);
console.log(JSON.stringify({data,states,variants}));
"""
result=json.loads(subprocess.check_output(['node','--input-type=module','-e',code],cwd=ROOT,text=True));data=result['data'];states=result['states']
assets=module('weavers_assets','scripts/build-bedouin-weavers-assets.py');assets.generate(data,ART)
camp=module('camp_assets','scripts/build-bedouin-welcome-assets.py');camp.build_ground(data,ART);assets.finish_ground(data,ART)
for name in {s['asset'] for state in states.values() for s in state['map']['sprites']}:
    path=ART/(name+'.png')
    if not path.exists():path.write_bytes((ROOT/'public/assets/opening'/(name+'.png')).read_bytes())
sys.path.insert(0,str(ROOT/'docs/stills'));import sprites
old=Image.open(ROOT/'public/assets/opening/people.png').convert('RGBA');base_rows=old.height//24
assert base_rows==150
people=Image.new('RGBA',(256,len(data['peopleRows'])*24));people.alpha_composite(old)
new_rows=data['peopleRows'][base_rows:];assert len(new_rows)==6
for index,id in enumerate(new_rows,base_rows):
    key=data['castKeys'][id];assert key.startswith('weavers_')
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
(OUT/'placements.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
(OUT/'variants.json').write_text(json.dumps(result['variants'],ensure_ascii=False,indent=2)+'\n')
keys=[key for key in data['assets'] if key.startswith('camp-weavers-')]
atlas=Image.new('RGBA',(480,((len(keys)+4)//5)*96+48),data['palette']['sand']);d=ImageDraw.Draw(atlas)
for i,key in enumerate(keys):
    a=Image.open(ART/(key+'.png'));assert a.size==(data['assets'][key]['w'],data['assets'][key]['h'])
    x=(i%5)*96;y=(i//5)*96;atlas.alpha_composite(a,(x+(96-a.width)//2,y+80-a.height))
    d.text((x+1,y+81),key.removeprefix('camp-weavers-'),fill=data['palette']['woodInk'])
for i,id in enumerate(new_rows):atlas.alpha_composite(people.crop((0,(base_rows+i)*24,64,(base_rows+i+1)*24)),(i*80,atlas.height-28))
atlas.resize((atlas.width*3,atlas.height*3),Image.Resampling.NEAREST).save(OUT/'native-atlas.png')
print(json.dumps({'constructionOnly':True,'maps':len(data['maps']),'states':len(states),'renderedViews':len(screens),'castRows':len(data['peopleRows']),'preservedRows':base_rows,'newArtEntries':len(keys),'releaseReady':False}))
