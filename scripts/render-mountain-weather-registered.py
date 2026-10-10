"""Weather chapter pictures from registered maps and current production pixels."""
from pathlib import Path
import hashlib,importlib.util,json,subprocess
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'docs/stills-mountain-weather-registered'
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def main():
    folders=[ROOT/'public/assets/opening',ROOT/'docs/review-tool/data',ROOT/'docs/reference-library/media']+[p for p in (ROOT/'docs').glob('stills*') if p.is_dir() and p!=OUT]
    protected={str(p.relative_to(ROOT)):sha(p) for folder in folders for p in folder.rglob('*') if p.is_file()}
    code="""
import assert from 'node:assert/strict';
import {OPENING_PLACEMENTS,getOpeningMap,openingBlocked} from './src/data/opening/placements.js';
import {MOUNTAIN_WEATHER_IDS} from './src/data/oasis/mountainWeatherPlaces.js';
import {mountainWeatherStillRecipes} from './scripts/mountain-weather-still-recipes.mjs';
const states={},recipes=mountainWeatherStillRecipes();
for(const[id,s]of Object.entries(recipes)){const map=getOpeningMap(s.map,{},null,undefined,s.journey);assert(!openingBlocked(map,s.player.x,s.player.y));states[id]={...s,map};}
for(const id of Object.keys(MOUNTAIN_WEATHER_IDS)){const map=getOpeningMap(id);states[id]={map,player:map.start,evidence:'Registered base scene, not earned story or owner approval.'};}
states.hearthterrace={map:getOpeningMap('hearthterrace'),player:{x:71,y:28,dir:'right'},evidence:'Eastern Weather path; controlled fixture, pending owner review.'};
console.log(JSON.stringify({states,data:OPENING_PLACEMENTS,registeredMaps:Object.keys(OPENING_PLACEMENTS.maps).length}));
"""
    result=json.loads(subprocess.check_output(['node','--input-type=module','-e',code],cwd=ROOT,text=True))
    spec=importlib.util.spec_from_file_location('opening_stills',ROOT/'docs/stills/opening.py');opening=importlib.util.module_from_spec(spec);spec.loader.exec_module(opening)
    opening.render(result['states'],OUT/'png',[('phone',390,844,2),('laptop',1280,768,4),('monitor',1920,1080,4)],placement_data=result['data'])
    screens=json.loads((OUT/'things.json').read_text())['screens']
    for id in ['weatherridge','weatherinstruments','weatherlookout','weatherrecords','weathercovered','weatherrelay','hearthterrace']:
        state=result['states'][id];m=state['map'];opening.render({id:state},OUT/'full'/id/'png',[('full',m['width']*32,m['height']*32,2)],placement_data=result['data']);screens.update(json.loads((OUT/'full'/id/'things.json').read_text())['screens'])
    (OUT/'things.json').write_text(json.dumps({'screens':screens},indent=2)+'\n')
    changed=[p for p,h in protected.items() if not (ROOT/p).is_file() or sha(ROOT/p)!=h];assert not changed,changed
    proof={'registeredMaps':result['registeredMaps'],'states':len(result['states']),'renderedViews':len(screens),'chapterPresets':72,'protectedFiles':len(protected),'protectedChanged':changed,'limits':'Registered map projection using explicit authored demo chapters and current generated production pixels. Static fixtures, not earned play, human approval or new normal/browser learning evidence.','releaseReady':False}
    (OUT/'resolved.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n');(OUT/'evidence.json').write_text(json.dumps(proof,indent=2)+'\n');print(json.dumps(proof))
if __name__=='__main__':main()
