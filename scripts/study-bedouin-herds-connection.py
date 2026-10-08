"""Inspect the shared Camp onward road before registering Herds in runtime."""
from pathlib import Path
import importlib.util,json,subprocess
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'docs/stills-bedouin-herds-connection';ART=OUT/'assets'
ART.mkdir(parents=True,exist_ok=True)
def module(name,path):
    spec=importlib.util.spec_from_file_location(name,ROOT/path);m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m);return m
code="""
import assert from 'node:assert/strict';
import {buildOpeningPlacements,openingBlocked} from './src/data/opening/placements.js';
import {BEDOUIN_HERDS_SPACES as spaces,BEDOUIN_HERDS_IDS as ids,BEDOUIN_HERDS_ART as assets,BEDOUIN_HERDS_CAST as cast} from './src/data/oasis/bedouinHerdsPlaces.js';
const full=buildOpeningPlacements({spaces,ids,assets,cast});
const data={...full,maps:Object.fromEntries(['tentlane','herdgate'].map(id=>[id,full.maps[id]]))};
const states={tentlane:{map:data.maps.tentlane,player:{x:65,y:31,dir:'right'}},herdgate:{map:data.maps.herdgate,player:{x:7,y:28,dir:'right'}}};
for(const [id,s]of Object.entries(states))assert(!openingBlocked(s.map,s.player.x,s.player.y),id+' arrival');
console.log(JSON.stringify({data,states}));
"""
result=json.loads(subprocess.check_output(['node','--input-type=module','-e',code],cwd=ROOT,text=True))
data,states=result['data'],result['states']
herds=module('herds','scripts/build-bedouin-herds-assets.py');herds.generate(data,ART)
camp=module('camp','scripts/build-bedouin-welcome-assets.py');camp.build_ground(data,ART)
herds.finish_ground({**data,'maps':{'herdgate':data['maps']['herdgate']}},ART)
for name in {s['asset'] for m in data['maps'].values() for s in m['sprites']}|{'people'}:
    path=ART/(name+'.png')
    if not path.exists():
        source=ROOT/'docs/stills-bedouin-herds-state-study/assets'/(name+'.png')
        if not source.exists():source=ROOT/'public/assets/opening'/(name+'.png')
        path.write_bytes(source.read_bytes())
opening=module('opening','docs/stills/opening.py')
opening.render(states,OUT/'png',[('phone',390,844,2),('laptop',1280,768,3),('monitor',1920,1080,3)],art_dir=ART,placement_data=data)
screens=json.loads((OUT/'things.json').read_text())['screens']
for id,m in data['maps'].items():
    opening.render({id:states[id]},OUT/'full/png',[('full',m['width']*32,m['height']*32,2)],art_dir=ART,placement_data=data)
    screens.update(json.loads((OUT/'full/things.json').read_text())['screens'])
(OUT/'things.json').write_text(json.dumps({'screens':screens},indent=2)+'\n')
(OUT/'placements.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
print(json.dumps({'sharedConnectionViews':len(screens),'ownerReview':'pending'}))
