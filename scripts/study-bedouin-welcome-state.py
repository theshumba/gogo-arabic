"""Render earned Camp projections from actual guarded controller events, without registering Camp."""
from pathlib import Path
import importlib.util,json,subprocess
root=Path(__file__).resolve().parents[1]
result=json.loads(subprocess.check_output(['node','scripts/exercise-bedouin-welcome-physical.mjs'],cwd=root,text=True))
spec=importlib.util.spec_from_file_location('opening_stills',root/'docs/stills/opening.py')
opening=importlib.util.module_from_spec(spec);spec.loader.exec_module(opening)
out=root/'docs/stills-bedouin-welcome-state'
opening.render(result['states'],out/'png',[
 ('phone',390,844,2),('laptop',1280,768,3),('monitor',1920,1080,3),
],art_dir=root/'docs/stills-bedouin-welcome-study/assets',placement_data=result['data'])
Path('/tmp/gogo-bedouin-welcome-physical-construction.json').write_text(json.dumps(result['proof'],indent=2)+'\n')
print('Rendered seven saved-state constructions from both physical guest routes. Camp remains unregistered.')
