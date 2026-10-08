"""Unregistered Herds scenes through the production placement compiler and renderer."""
from pathlib import Path
from PIL import Image,ImageDraw
import importlib.util,json,subprocess,sys,hashlib
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'docs/stills-bedouin-herds-study';ART=OUT/'assets'
ART.mkdir(parents=True,exist_ok=True)
def module(name,path):
    spec=importlib.util.spec_from_file_location(name,ROOT/path);m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m);return m
code="""
import assert from 'node:assert/strict';
import {buildOpeningPlacements,openingBlocked,OPENING_PLACE_IDS} from './src/data/opening/placements.js';
import {BEDOUIN_HERDS_SPACES as spaces,BEDOUIN_HERDS_IDS as ids,BEDOUIN_HERDS_ART as assets,BEDOUIN_HERDS_CAST as cast,BEDOUIN_HERDS_GROUPS as groups,herdCamel} from './src/data/oasis/bedouinHerdsPlaces.js';
const compile=s=>buildOpeningPlacements({spaces:s,ids,assets,cast});
const full=compile(spaces),data={...full,maps:Object.fromEntries(Object.keys(ids).map(id=>[id,full.maps[id]]))};
assert(!OPENING_PLACE_IDS.some(id=>ids[id]),'Construction must remain unregistered');
for(const map of Object.values(data.maps))map.review={composition:'inspected reference relationships, unregistered native construction; pending owner review',language:'pending-native-review',audio:'not-authored'};
const states=Object.fromEntries(Object.entries(data.maps).map(([id,map])=>[id,{map,player:map.start,constructionOnly:true}]));
for(const [id,x,y] of [['tree-comparison',29,21],['rock-comparison',29,31]])states[id]={map:data.maps.grazingroute,player:{x,y,dir:'left'},constructionOnly:true};
const variants={};
for(const [groupId,g] of Object.entries(groups))for(const stage of ['moving','water']){
 const atWater=stage==='water',home=spaces.grazingroute;
 const s={...spaces,grazingroute:{...home,objects:home.objects.filter(o=>!g.members.includes(o.id)),people:[]}};
 const target=atWater?'waterstop':'grazingroute',x=atWater?g.water.x:54,y=g.home.y;
 s[target]={...s[target],objects:[...s[target].objects,...g.members.map((id,i)=>herdCamel(id,x-i*6,y,'right',atWater?'idle':'walk'))],people:[...s[target].people,{...home.people[0],x:x+6,y,dir:'right'}]};
 if(atWater){
  s[target].people=s[target].people.map(p=>p.id===home.people[0].id?{...p,x:32,y:y-2}:p);
  s[target].objects=s[target].objects.map(o=>o.id==='herds-water-'+groupId+'-trough'?{...o,asset:'camp-herds-trough-used'}:o);
  s.feedshelter={...s.feedshelter,objects:s.feedshelter.objects.map(o=>o.id==='herds-feed-rack'?{...o,asset:'camp-herds-feed-rack-used'}:o)};
 }
 const compiled=compile(s),map=compiled.maps[target];map.review=data.maps[target].review;
 const id=groupId+'-'+stage;states[id]={map,player:{x:atWater?33:57,y:y+(atWater?2:1),dir:'up'},constructionOnly:true};
 variants[id]=Object.fromEntries(Object.keys(ids).map(id=>[id,compiled.maps[id]]));
 assert.equal(Object.values(variants[id]).flatMap(m=>m.interactions.filter(o=>o.herdMember)).length,4,'Static branch must conserve four animals');
}
for(const [id,state] of Object.entries(states))assert(!openingBlocked(state.map,state.player.x,state.player.y), 'Blocked study player: '+id);
console.log(JSON.stringify({data,states,variants}));
"""
result=json.loads(subprocess.check_output(['node','--input-type=module','-e',code],cwd=ROOT,text=True))
data,states=result['data'],result['states']
assets=module('herds_assets','scripts/build-bedouin-herds-assets.py');assets.generate(data,ART)
camp=module('camp_assets','scripts/build-bedouin-welcome-assets.py');camp.build_ground(data,ART)
assets.finish_ground(data,ART)
needed={s['asset'] for state in states.values() for s in state['map']['sprites']}
for name in needed:
    path=ART/(name+'.png')
    if not path.exists():path.write_bytes((ROOT/'public/assets/opening'/(name+'.png')).read_bytes())
sys.path.insert(0,str(ROOT/'docs/stills'));import sprites
old=Image.open(ROOT/'public/assets/opening/people.png').convert('RGBA')
base_rows=old.height//24;assert base_rows==144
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
(OUT/'placements.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
(OUT/'variants.json').write_text(json.dumps(result['variants'],ensure_ascii=False,indent=2)+'\n')
# Exact native cells and costumes, shown together at one whole-number inspection zoom.
im=Image.new('RGBA',(384,232),data['palette']['sand']);d=ImageDraw.Draw(im)
for row,dir in enumerate(('left','right')):
    sheet=Image.open(ART/('camp-herds-camel-walk-'+dir+'.png')).convert('RGBA');im.alpha_composite(sheet,(0,row*40+12));d.text((290,row*40+16),dir,fill=data['palette']['woodInk'])
for i,id in enumerate(new_rows):
    crop=people.crop((0,(base_rows+i)*24,64,(base_rows+i+1)*24));im.alpha_composite(crop,(i*64,94));d.text((i*64,122),id.split('herd')[0][:8],fill=data['palette']['woodInk'])
for i,key in enumerate(('marker-triangle','marker-square','trough-full','feed-rack-full')):
    a=Image.open(ART/('camp-herds-'+key+'.png'))
    assert a.size==(data['assets']['camp-herds-'+key]['w'],data['assets']['camp-herds-'+key]['h'])
    im.alpha_composite(a,(i*96,232-a.height))
im.resize((1152,696),Image.Resampling.NEAREST).save(OUT/'native-atlas.png')
print(json.dumps({'constructionOnly':True,'maps':len(data['maps']),'states':len(states),'renderedViews':len(screens),'castRows':len(data['peopleRows']),'preservedRows':base_rows,'newArtEntries':sum(k.startswith('camp-herds-') for k in data['assets']),'releaseReady':False}))
