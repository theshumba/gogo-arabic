"""Actual guarded source work states, drawn through the shared native projection."""
from pathlib import Path
import hashlib,importlib.util,json,subprocess,sys
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'docs/stills-bedouin-stories-work';ART=OUT/'assets';OLD=ROOT/'docs/stills-bedouin-stories-study'
def sha(path):return hashlib.sha256(path.read_bytes()).hexdigest()
def main():
    protected={str(p.relative_to(ROOT)):sha(p) for folder in ['public/assets/opening','docs/stills-complete-opening','docs/review-tool/data',str(OLD.relative_to(ROOT))] for p in (ROOT/folder).rglob('*') if p.is_file()}
    code="""
import fs from 'node:fs';import crypto from 'node:crypto';import assert from 'node:assert/strict';
import {exerciseBedouinStoriesWork} from './scripts/exercise-bedouin-stories-work.mjs';
import {buildOpeningPlacements,openingBlocked} from './src/data/opening/placements.js';
import {BEDOUIN_STORIES_SPACES as spaces,BEDOUIN_STORIES_IDS as ids,BEDOUIN_STORIES_ART as assets,BEDOUIN_STORIES_CAST as cast} from './src/data/oasis/bedouinStoriesPlaces.js';
import {projectBedouinStoriesMap} from './src/data/oasis/bedouinStoriesProjection.js';
const full=buildOpeningPlacements({spaces,ids,assets,cast}),data={...full,maps:Object.fromEntries(Object.keys(ids).map(id=>[id,full.maps[id]]))},states={},branches={};
for(const variant of ['stripes','checks']){
 const result=exerciseBedouinStoriesWork(variant);branches[variant]=result;
 for(const[id,s]of Object.entries(result.snapshots)){
  const maps=Object.fromEntries(Object.keys(ids).map(map=>[map,projectBedouinStoriesMap(data.maps[map],s.work,data.maps)]));
  for(const person of ['yusrastoryteller','arwawitness','burhanrecorder'])assert.equal(Object.values(maps).flatMap(m=>m.people.filter(p=>p.id===person)).length,1);
  assert(!openingBlocked(maps[s.map],s.player.x,s.player.y),id+' camera');states[variant+'-'+id]={map:maps[s.map],player:s.player,sourceExerciseOnly:true,evidence:s.evidence};
 }
}
const ledger=JSON.parse(fs.readFileSync('docs/complete-game/normal-checkpoint-replay-evidence.json','utf8'));
for(const profile of ['reader','letters','beginner']){
 const stage=ledger.stages.find(s=>s.district==='bedouin-weavers'&&s.profile===profile),raw=fs.readFileSync(stage.checkpoint.path);
 assert.equal(crypto.createHash('sha256').update(raw).digest('hex'),stage.checkpoint.sha256);
 const input=JSON.parse(raw),result=exerciseBedouinStoriesWork(input.oasisJourney.campWeavers.work.design,{predecessor:input});
 branches['actual-predecessor-'+profile]={...result,predecessor:{...stage.checkpoint},profile};
}
console.log(JSON.stringify({data,states,branches}));
"""
    result=json.loads(subprocess.check_output(['node','--input-type=module','-e',code],cwd=ROOT,text=True));data=result['data'];states=result['states'];ART.mkdir(parents=True,exist_ok=True)
    needed={s['asset']+'.png' for state in states.values() for s in state['map']['sprites']}|{'people.png'}|{'ground-'+id+'.png' for id in data['maps']}
    for file in needed:(ART/file).write_bytes((OLD/'assets'/file).read_bytes())
    sys.path.insert(0,str(ROOT/'docs/stills'))
    spec=importlib.util.spec_from_file_location('opening_stills',ROOT/'docs/stills/opening.py');opening=importlib.util.module_from_spec(spec);spec.loader.exec_module(opening)
    opening.render(states,OUT/'png',[('phone',390,844,2),('laptop',1280,768,3),('monitor',1920,1080,3)],art_dir=ART,placement_data=data)
    (OUT/'resolved.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
    screens=json.loads((OUT/'things.json').read_text())['screens'];changed=[p for p,h in protected.items() if not (ROOT/p).is_file() or sha(ROOT/p)!=h];assert not changed,changed
    proof={'sourceExerciseOnly':True,'branches':{id:{'ticks':b['ticks'],'steps':len([e for e in b['events'] if e['type']=='worker-step']),'warps':len([e for e in b['events'] if e['type']=='worker-warp']),'restores':b['restores'],'earlierLeavesAndLearningUnchanged':b['earlierLeavesAndLearningUnchanged'],'predecessor':b.get('predecessor')} for id,b in result['branches'].items()},'renderedViews':len(screens),'protectedFiles':len(protected),'protectedChanged':changed,'fixtureLimits':'Prior pass/page/display for synthetic variants, agreed/corrected dialogue flags, approaches/camera squares and two new clock minutes are source inputs. Actual three Weavers checkpoint hashes verified; their earlier leaves/learning/trial/page evidence is preserved. No normal Stories browser, audio, dialogue or save migration proof.','releaseReady':False}
    (OUT/'work-evidence.json').write_text(json.dumps(proof,indent=2)+'\n');(OUT/'protected-hashes.json').write_text(json.dumps(protected,indent=2)+'\n')
    print(json.dumps({k:v for k,v in proof.items() if k!='branches'}));print(json.dumps({id:{'ticks':b['ticks'],'steps':b['steps'],'warps':b['warps'],'restores':len(b['restores'])} for id,b in proof['branches'].items()}))
if __name__=='__main__':main()
