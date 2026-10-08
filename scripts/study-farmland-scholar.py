"""Construction study using the existing seed-library desk, cast and two native folio grids."""
from pathlib import Path
import importlib.util,json,subprocess
root=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('opening_stills',root/'docs/stills/opening.py')
opening=importlib.util.module_from_spec(spec);spec.loader.exec_module(opening)
code="""
import {getOpeningMap,openingBlocked} from './src/data/opening/placements.js';
const states={};
for(const stage of ['before','after']){
 const map=getOpeningMap('seedlibrary');
 if(openingBlocked(map,23,15))throw new Error('Scholar study player must stand on a clear square');
 const folio=map.sprites.find(s=>s.objectId==='harvest-scholar-folio');
 if(folio.supportId!=='harvest-scholar-desk')throw new Error('Folio must stay on its desk');
 if(stage==='after')folio.asset='farm-harvest-folio-page';
 states['farmland-scholar-'+stage]={map,player:{x:23,y:15,dir:'up'},constructionOnly:true};
}
console.log(JSON.stringify(states));
"""
states=json.loads(subprocess.check_output(['node','--input-type=module','-e',code],cwd=root,text=True))
opening.render(states,root/'docs/stills-farmland-scholar-study/png',[
 ('phone',390,844,2),('laptop',1280,768,4),('monitor',1920,1080,4)])
