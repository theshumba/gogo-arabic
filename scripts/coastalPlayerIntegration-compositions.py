"""Render combined private original compositions, never Firefox or a production build."""
from pathlib import Path
import json,importlib.util,hashlib
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'.local/coastalPlayerIntegration';ART=OUT/'art'
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
data=json.loads((OUT/'placements.json').read_text());states=json.loads((OUT/'render-states.json').read_text());copies={}
for name in {s['asset'] for state in states.values() for s in state['map']['sprites']}:
 if (ART/(name+'.png')).exists():continue
 source=ROOT/'public/assets/opening'/(name+'.png');(ART/(name+'.png')).write_bytes(source.read_bytes());copies[str(source.relative_to(ROOT))]=sha(source)
spec=importlib.util.spec_from_file_location('coastalPlayerIntegration_compositor',ROOT/'docs/stills/opening.py');m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m);m.render(states,OUT/'compositions/png',[('phone',390,844,2),('laptop',1280,768,3)],art_dir=ART,placement_data=data)
views=json.loads((OUT/'compositions/things.json').read_text())['screens'];proof={'sourceOnly':True,'states':len(states),'views':len(views),'nativeScale':1,'nativeCast':[16,24],'allObservedMovementIsFixture':True,'earlierReadOnlyCopies':copies,'actualBrowsers':0,'actualJourneys':0,'ownerNativeReview':'pending','releaseReady':False};(OUT/'composition-proof.json').write_text(json.dumps(proof,indent=2)+'\n');print(json.dumps({k:v for k,v in proof.items() if k!='earlierReadOnlyCopies'}))
