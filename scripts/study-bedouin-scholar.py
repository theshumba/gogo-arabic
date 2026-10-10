"""Construction study using the existing council-tent desk, cast and native five-page folio stamp."""
from pathlib import Path
import importlib.util,json,subprocess
root=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('opening_stills',root/'docs/stills/opening.py')
opening=importlib.util.module_from_spec(spec);spec.loader.exec_module(opening)
code="""
import {getOpeningMap,openingBlocked} from './src/data/opening/placements.js';
const states={};
for(const stage of ['before','after']){
 const map=getOpeningMap('counciltent');
 if(openingBlocked(map,16,10))throw new Error('Scholar study player must stand on a clear square');
 const folio=map.sprites.find(s=>s.objectId==='departure-master-folio-card');
 if(folio.supportId!=='departure-master-folio-table')throw new Error('Folio must stay on its desk');
 if(stage==='after')folio.asset='camp-departure-folio-page';
 states['bedouin-scholar-'+stage]={map,player:{x:16,y:10,dir:'up'},constructionOnly:true};
}
console.log(JSON.stringify(states));
"""
states=json.loads(subprocess.check_output(['node','--input-type=module','-e',code],cwd=root,text=True))
opening.render(states,root/'docs/stills-bedouin-scholar-study/png',[
 ('phone',390,844,2),('laptop',1280,768,4),('monitor',1920,1080,4)])
