"""Authored owner-demo chapter composition, with explicit unearned replacement state."""
from pathlib import Path
import hashlib,importlib.util,json,subprocess,sys
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'docs/stills-bedouin-stories-demo';ART=OUT/'assets';OLD=ROOT/'docs/stills-bedouin-stories-study'
def sha(path):return hashlib.sha256(path.read_bytes()).hexdigest()
def main():
    folders=['public/assets/opening','docs/stills-complete-opening','docs/review-tool/data','docs/stills-bedouin-stories-study','docs/stills-bedouin-stories-work','docs/stills-bedouin-stories-story']
    protected={str(p.relative_to(ROOT)):sha(p) for folder in folders for p in (ROOT/folder).rglob('*') if p.is_file()}
    code="""
import assert from 'node:assert/strict';
import {buildOpeningPlacements,openingBlocked} from './src/data/opening/placements.js';
import {BEDOUIN_STORIES_SPACES as spaces,BEDOUIN_STORIES_IDS as ids,BEDOUIN_STORIES_ART as assets,BEDOUIN_STORIES_CAST as cast} from './src/data/oasis/bedouinStoriesPlaces.js';
import {projectBedouinStoriesMap} from './src/data/oasis/bedouinStoriesProjection.js';
import {BEDOUIN_STORIES_DEMO_MOMENTS,bedouinStoriesDemoMoment} from './src/data/oasis/bedouinStoriesDemo.js';
const full=buildOpeningPlacements({spaces,ids,assets,cast}),data={...full,maps:Object.fromEntries(Object.keys(ids).map(id=>[id,full.maps[id]]))},states={},chapters={};
for(const variant of ['stripes','checks'])for(const[id,p]of Object.entries(BEDOUIN_STORIES_DEMO_MOMENTS)){
 const story=bedouinStoriesDemoMoment(id,variant,400),maps=Object.fromEntries(Object.keys(ids).map(map=>[map,projectBedouinStoriesMap(data.maps[map],story.work,data.maps,story.personal)]));
 assert(!openingBlocked(maps[p.map],p.position.x,p.position.y),id+' chapter square');
 for(const person of ['yusrastoryteller','arwawitness','burhanrecorder'])assert.equal(Object.values(maps).flatMap(m=>m.people.filter(p=>p.id===person)).length,1);
 assert.deepEqual(story.attempts,[]);assert.deepEqual(story.practised,[]);
 states[variant+'-'+id]={map:maps[p.map],player:p.position,demoReplacement:true,evidence:'Authored source demo replacement and camera square. No normal walks, learning, minutes or owner approval.'};chapters[variant+'-'+id]={story,...p};
}
console.log(JSON.stringify({data,states,chapters}));
"""
    result=json.loads(subprocess.check_output(['node','--input-type=module','-e',code],cwd=ROOT,text=True));data=result['data'];states=result['states'];ART.mkdir(parents=True,exist_ok=True)
    needed={s['asset']+'.png' for state in states.values() for s in state['map']['sprites']}|{'people.png'}|{'ground-'+id+'.png' for id in data['maps']}
    for file in needed:(ART/file).write_bytes((OLD/'assets'/file).read_bytes())
    sys.path.insert(0,str(ROOT/'docs/stills'))
    spec=importlib.util.spec_from_file_location('opening_stills',ROOT/'docs/stills/opening.py');opening=importlib.util.module_from_spec(spec);spec.loader.exec_module(opening)
    opening.render(states,OUT/'png',[('phone',390,844,2),('laptop',1280,768,3),('monitor',1920,1080,3)],art_dir=ART,placement_data=data)
    (OUT/'resolved.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
    screens=json.loads((OUT/'things.json').read_text())['screens'];changed=[p for p,h in protected.items() if not (ROOT/p).is_file() or sha(ROOT/p)!=h];assert not changed,changed
    proof={'demoSourceReplacementOnly':True,'chapterVariants':len(result['chapters']),'renderedViews':len(screens),'normalAttempts':0,'practisedReplies':0,'protectedFiles':len(protected),'protectedChanged':changed,'fixtureLimits':'Eleven chapter replacements for each cloth design, each validated and projected with one of each moving actor. Not earned movement/minutes/learning or normal/demo Firefox UI proof.','releaseReady':False}
    (OUT/'demo-evidence.json').write_text(json.dumps(proof,indent=2)+'\n');(OUT/'protected-hashes.json').write_text(json.dumps(protected,indent=2)+'\n');print(json.dumps(proof))
if __name__=='__main__':main()
