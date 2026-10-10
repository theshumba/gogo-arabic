// Copy existing native reducer/component source privately, with guarded registry imports.
// No shared source, asset or build is written. Generated files are not a Vite build.
import fs from 'node:fs/promises';import path from 'node:path';import assert from 'node:assert/strict';import{createHash}from'node:crypto';
const root=path.resolve('.'),out='.local/palacePlayerIntegration/candidate',sha=b=>createHash('sha256').update(b).digest('hex');
const privatePaths={'src/components/Demo/DemoCheckActions.jsx':'DemoCheckActionsNormal.jsx','src/services/saveManager.js':'saveManager.js','src/data/opening/learning.js':'learning.js','src/store/slices/openingSlice.js':'openingSlice.js','src/components/Opening/OpeningLesson.jsx':'OpeningLesson.jsx','src/components/Opening/NativeWord.jsx':'NativeWord.jsx','src/components/Opening/DistrictTrial.jsx':'DistrictTrial.jsx','src/data/opening/questionChoices.js':'questionChoices.js'};
export async function palacePlayerGenerateCandidates(){
 await fs.mkdir(out,{recursive:true});const receipts=[];
 for(const [original,file] of Object.entries(privatePaths)){
  const bytes=await fs.readFile(original),source=bytes.toString('utf8');let next=source;
  if(file==='DemoCheckActionsNormal.jsx')next=next.replace("import { store } from '../../store/store.js';","import {useDispatch} from 'react-redux';").replace("  const [revealed,","  const dispatch=useDispatch();\n  const [revealed,").replace('store.dispatch(', 'dispatch(');
  if(file==='saveManager.js')next=next.replace("import { validateOasisJourney } from '../data/oasis/journey.js';","import {palacePlayerValidateJourney as validateOasisJourney} from '../data/oasis/palacePlayerIntegrationStore.js';");
  if(file==='learning.js'){const exact="import { NATIVE_WORDS as WORDS, NATIVE_LETTERS as LETTERS, nativeLetterFor } from '../oasis/roadCurriculum.js';";assert.equal(next.split(exact).length,2);next=next.replace(exact,"import { NATIVE_LETTERS as LETTERS, nativeLetterFor } from '../oasis/roadCurriculum.js';\nimport {PALACE_PLAYER_WORDS as WORDS} from '../oasis/palacePlayerIntegrationRegistry.js';");}
  if(file==='questionChoices.js')next=next.replace("import {NATIVE_WORDS as WORDS} from '../oasis/roadCurriculum.js';","import {PALACE_PLAYER_WORDS as WORDS} from '../oasis/palacePlayerIntegrationRegistry.js';");
  if(file==='openingSlice.js'||file==='DistrictTrial.jsx')next=next.replace(/import \{ NATIVE_TRIALS \} from '[^']+';/,"import {PALACE_PLAYER_TRIALS as NATIVE_TRIALS} from '../../data/oasis/palacePlayerIntegrationRegistry.js';");
  if(file==='openingSlice.js'){const exact="import { OPENING_PLACE_IDS } from '../../data/opening/placements.js';";assert(next.includes(exact));next=next.replace(exact,"import { OPENING_PLACE_IDS as EARLIER_PLACE_IDS } from '../../data/opening/placements.js';\nimport {PALACE_PLAYER_MAP_IDS} from '../../data/oasis/palacePlayerIntegrationRegistry.js';\nconst OPENING_PLACE_IDS=[...EARLIER_PLACE_IDS,...PALACE_PLAYER_MAP_IDS];");}
  if(file==='OpeningLesson.jsx'){const exact='word-${id}.png';assert(next.includes(exact));next=next.replace(exact,"${WORDS[id]?.icon||'word-'+id}.png");}
  const originalDir=path.dirname(path.resolve(original));
  next=next.replace(/(from\s*['"])(\.[^'"]+)(['"])/g,(_,a,s,b)=>{const absolute=path.resolve(originalDir,s),relative=path.relative(root,absolute),privateFile=privatePaths[relative];return a+(privateFile?'./'+privateFile:absolute)+b;});
  await fs.writeFile(`${out}/${file}`,next);
  receipts.push({original,originalSHA256:sha(bytes),candidate:`${out}/${file}`,candidateSHA256:sha(next),onlyPrivateCopy:true,changes:'Append-only registry rebinding; image uses its registered existing icon. Native reducer/FSRS/modality/actual playback handlers remain source-identical.'});
 }
 await fs.writeFile(`${out}/demoMode.js`,"export const IS_DEMO=true;export const PLAY_MODE='demo';\n");
 let demoSave=await fs.readFile(`${out}/saveManager.js`,'utf8');demoSave=demoSave.replace(/import \{ gameStorage, PLAY_MODE \} from ([^;]+);/,"import {gameStorage} from $1;import {PLAY_MODE} from './demoMode.js';");await fs.writeFile(`${out}/saveManagerDemo.js`,demoSave);
 for(const file of ['NativeWord.jsx','DistrictTrial.jsx']){let copy=await fs.readFile(`${out}/${file}`,'utf8');copy=copy.replace('./DemoCheckActionsNormal.jsx','./DemoCheckActions.jsx');copy=copy.replace(/(from ['"])[^'"]+\/services\/playMode\.js(['"])/g,"$1./demoMode.js$2").replace(/(from ['"])[^'"]+\/Demo\/DemoCheckActions\.jsx(['"])/g,"$1./DemoCheckActions.jsx$2");await fs.writeFile(`${out}/${file.replace('.jsx','Demo.jsx')}`,copy);}
 let checks=await fs.readFile('src/components/Demo/DemoCheckActions.jsx','utf8');checks=checks.replace("import { store } from '../../store/store.js';","import {useDispatch} from 'react-redux';").replace("  const [revealed,","  const dispatch=useDispatch();\n  const [revealed,").replace('store.dispatch(', 'dispatch(');checks=checks.replace(/(from ['"])(\.[^'"]+)(['"])/g,(_,a,s,b)=>a+(s.endsWith('services/playMode.js')?'./demoMode.js':path.resolve('src/components/Demo',s))+b);await fs.writeFile(`${out}/DemoCheckActions.jsx`,checks);
 await fs.writeFile('.local/palacePlayerIntegration/candidate-source.json',JSON.stringify({sourceOnly:true,actualBuild:false,sharedWrites:0,receipts},null,2)+'\n');return receipts;
}
if(process.argv[1]?.endsWith('/palacePlayerIntegrationCandidates.mjs'))console.log(JSON.stringify(await palacePlayerGenerateCandidates()));
