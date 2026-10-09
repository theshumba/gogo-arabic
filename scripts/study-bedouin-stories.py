"""Isolated Stories geometry and art through the shared compiler and native still renderer."""
from pathlib import Path
from PIL import Image,ImageDraw
import hashlib,importlib.util,json,subprocess,sys
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'docs/stills-bedouin-stories-study';ART=OUT/'assets'
def sha(path):return hashlib.sha256(path.read_bytes()).hexdigest()
def module(name,path):
    spec=importlib.util.spec_from_file_location(name,ROOT/path);m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m);return m
def main():
    # A study may add files only in its own output, never rewrite production or owner records.
    protected=['public/assets/opening','docs/stills-complete-opening','docs/review-tool/data']
    baseline={str(p.relative_to(ROOT)):sha(p) for folder in protected for p in (ROOT/folder).rglob('*') if p.is_file()}
    ART.mkdir(parents=True,exist_ok=True)
    code="""
import assert from 'node:assert/strict';
import {buildOpeningPlacements,openingBlocked,OPENING_PLACE_IDS} from './src/data/opening/placements.js';
import {BEDOUIN_STORIES_SPACES as spaces,BEDOUIN_STORIES_IDS as ids,BEDOUIN_STORIES_ART as assets,BEDOUIN_STORIES_CAST as cast,BEDOUIN_STORIES_STATIONS as stations} from './src/data/oasis/bedouinStoriesPlaces.js';
const compile=s=>buildOpeningPlacements({spaces:s,ids,assets,cast}),base=buildOpeningPlacements(),full=compile(spaces);
assert(!Object.keys(ids).some(id=>OPENING_PLACE_IDS.includes(id)));
for(const[id,map]of Object.entries(base.maps))assert.deepEqual(full.maps[id],map);
assert.deepEqual(full.peopleRows.slice(0,base.peopleRows.length),base.peopleRows);
const data={...full,maps:Object.fromEntries(Object.keys(ids).map(id=>[id,full.maps[id]]))};
const evidence='Static construction pose, not a controller event, earned story, walk, language outcome or owner approval.';
const states=Object.fromEntries(Object.entries(data.maps).map(([id,map])=>[id,{map,player:map.start,constructionOnly:true,evidence}]));
const meeting=()=>{
 const s=structuredClone(spaces);
 for(const actor of Object.values(stations)){
  for(const space of Object.values(s))space.people=space.people.filter(p=>p.id!==actor.person);
  const p=actor.meeting||actor.work;s[p.map].people.push({id:actor.person,...p,activity:'camp-stories-account'});
 }
 return s;
};
for(const variant of ['stripes','checks'])for(const stage of ['compared','revised','checked','reported']){
 const s=meeting();s.storycircle.objects=s.storycircle.objects.map(o=>o.id==='stories-shared-account-card'?{...o,asset:'camp-stories-shared-'+stage+(stage==='compared'?'':'-'+variant)}:o);
 s.memorypath.objects=s.memorypath.objects.map(o=>o.id==='stories-overlooked-detail-card'?{...o,asset:'camp-stories-detail-'+variant}:o);
 const maps=compile(s).maps,map=maps.storycircle;
 for(const actor of Object.values(stations))assert.equal(Object.keys(ids).flatMap(id=>maps[id].people.filter(p=>p.id===actor.person)).length,1,'One witness/recorder only');
 states[variant+'-'+stage]={map,player:{x:33,y:26,dir:'up'},constructionOnly:true,evidence};
}
for(const[id,s]of Object.entries(states))assert(!openingBlocked(s.map,s.player.x,s.player.y),id+' camera square');
console.log(JSON.stringify({data,states,registeredMaps:Object.keys(base.maps).length,registeredCastRows:base.peopleRows.length}));
"""
    result=json.loads(subprocess.check_output(['node','--input-type=module','-e',code],cwd=ROOT,text=True));data=result['data'];states=result['states']
    builder=module('stories_art','scripts/build-bedouin-stories-assets.py');builder.generate(data,ART)
    camp=module('camp_ground','scripts/build-bedouin-welcome-assets.py');camp.build_ground(data,ART);builder.finish_ground(data,ART)
    for name in {s['asset'] for state in states.values() for s in state['map']['sprites']}:
        path=ART/(name+'.png')
        if not path.exists():path.write_bytes((ROOT/'public/assets/opening'/(name+'.png')).read_bytes())
    sys.path.insert(0,str(ROOT/'docs/stills'));import sprites
    old=Image.open(ROOT/'public/assets/opening/people.png').convert('RGBA');base_rows=old.height//24
    assert base_rows==result['registeredCastRows']
    people=Image.new('RGBA',(256,len(data['peopleRows'])*24));people.alpha_composite(old)
    new_rows=data['peopleRows'][base_rows:];assert len(new_rows)==6
    for index,id in enumerate(new_rows,base_rows):
        key=data['castKeys'][id];assert key.startswith('stories_')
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
    people.save(ART/'people.png');assert people.crop((0,0,old.width,old.height)).tobytes()==old.tobytes()
    opening=module('opening_stills','docs/stills/opening.py')
    opening.render(states,OUT/'png',[('phone',390,844,2),('laptop',1280,768,3),('monitor',1920,1080,3)],art_dir=ART,placement_data=data)
    screens=json.loads((OUT/'things.json').read_text())['screens']
    for id,map_data in data['maps'].items():
        opening.render({id:states[id]},OUT/'full'/id/'png',[('full',map_data['width']*32,map_data['height']*32,2)],art_dir=ART,placement_data=data)
        screens.update(json.loads((OUT/'full'/id/'things.json').read_text())['screens'])
    (OUT/'things.json').write_text(json.dumps({'screens':screens},indent=2)+'\n')
    (OUT/'placements.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
    keys=[k for k in data['assets'] if k.startswith('camp-stories-')]
    board=Image.new('RGBA',(320,((len(keys)+3)//4)*64+48),data['palette']['sand']);draw=ImageDraw.Draw(board)
    for i,key in enumerate(keys):
        im=Image.open(ART/(key+'.png'));assert im.size==(32,24) and im.getbbox()
        x,y=(i%4)*80,(i//4)*64;board.alpha_composite(im,(x+24,y+8))
        label=key.removeprefix('camp-stories-').replace('account-storyteller','teller').replace('account-witness','witness').replace('shared-','')
        parts=label.split('-');draw.text((x+3,y+34),parts[0],fill=data['palette']['woodInk'])
        if len(parts)>1:draw.text((x+3,y+45),'-'.join(parts[1:]),fill=data['palette']['woodInk'])
    for i,id in enumerate(new_rows):board.alpha_composite(people.crop((0,(base_rows+i)*24,48,(base_rows+i+1)*24)),(i*52,board.height-30))
    board.resize((board.width*3,board.height*3),Image.Resampling.NEAREST).save(OUT/'native-atlas.png')
    changed=[p for p,h in baseline.items() if not (ROOT/p).is_file() or sha(ROOT/p)!=h];assert not changed,changed
    proof={'constructionOnly':True,'maps':len(data['maps']),'states':len(states),'renderedViews':len(screens),'castRows':len(data['peopleRows']),'preservedCastRows':base_rows,'registeredMapsUnchanged':result['registeredMaps'],'newArtEntries':len(keys),'protectedFiles':len(baseline),'protectedChanged':changed,'output':str(OUT.relative_to(ROOT)),'releaseReady':False,'evidence':'Static isolated construction, no runtime registration or earned story. Human language, art, voice and learner review pending.'}
    (OUT/'construction.json').write_text(json.dumps(proof,indent=2)+'\n');(OUT/'protected-hashes.json').write_text(json.dumps(baseline,indent=2)+'\n')
    print(json.dumps(proof))
if __name__=='__main__':main()
