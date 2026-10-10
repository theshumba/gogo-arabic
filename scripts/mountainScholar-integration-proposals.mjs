// Prepare exact guarded shared edits for the root agent. Never applies them.
import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {transform} from 'esbuild';
import {spawnSync} from 'node:child_process';
const files=new Map();
const hash=s=>createHash('sha256').update(s).digest('hex');
async function edit(file,before,after){
 if(!files.has(file)){const text=await readFile(file,'utf8');files.set(file,{file,beforeSHA256:hash(text),text,edits:[]});}
 const p=files.get(file);assert.equal(p.text.split(before).length-1,1,`Expected one exact anchor in ${file}: ${before}`);p.text=p.text.replace(before,after);p.edits.push({before,after});
}
async function prefix(file,anchor,imports){await edit(file,anchor,imports+'\n'+anchor);}
const trials='src/data/oasis/districtTrials.js';
await prefix(trials,"import {MOUNTAIN_PASS_TRIAL}","import {MOUNTAIN_SCHOLAR_TRIAL} from './mountainScholarCurriculum.js';\nimport {MOUNTAIN_SCHOLAR_TRIAL_MOMENT} from './mountainScholarPlaces.js';");
await edit(trials,'  mountainPass:MOUNTAIN_PASS_TRIAL,','  mountainPass:MOUNTAIN_PASS_TRIAL,\n  mountainMaster:MOUNTAIN_SCHOLAR_TRIAL,');
await edit(trials,"  mountainPass:{id:'passnabilcoordinator',activity:'pass-trial',map:'passcourt',trial:true},","  mountainPass:{id:'passnabilcoordinator',activity:'pass-trial',map:'passcourt',trial:true},\n  mountainMaster:MOUNTAIN_SCHOLAR_TRIAL_MOMENT,");
await edit('src/data/oasis/campaignJourney.js',"const PAGE_WORLDS=['oasis_village','ancient_library','desert_marketplace','farmland','bedouin_camp'];","const PAGE_WORLDS=['oasis_village','ancient_library','desert_marketplace','farmland','bedouin_camp','mountain_village'];");
const journey='src/data/oasis/journey.js';
await prefix(journey,"import {freshMountainPass,validateMountainPass}","import {freshMountainScholar,validateMountainScholar} from './mountainScholar.js';");
await edit(journey,'version: 1, mountainPass:freshMountainPass()','version: 1, mountainScholar:freshMountainScholar(), mountainPass:freshMountainPass()');
await edit(journey,'version: 1, mountainPass:validateMountainPass(value.mountainPass,{demo})','version: 1, mountainScholar:validateMountainScholar(value.mountainScholar), mountainPass:validateMountainPass(value.mountainPass,{demo})');
const slice='src/store/slices/oasisJourneySlice.js';
const first=(await readFile(slice,'utf8')).split('\n')[0];
await prefix(slice,first,"import {freshMountainScholar,applyMountainScholarEvent} from '../../data/oasis/mountainScholar.js';\nimport {canonicalMountainScholarCommand} from '../../data/oasis/mountainScholarCommands.js';");
await edit(slice,'  mountainPassEvent(state,{payload}) {',`  mountainScholarEvent(state,{payload}) {
    const next=JSON.parse(JSON.stringify(state.mountainScholar||freshMountainScholar()));
    if(applyMountainScholarEvent(next,payload))state.mountainScholar=next;
  },
  resetDemoMountainScholar(state) {if(!IS_DEMO)return;state.mountainScholar=freshMountainScholar();const c=state.campaign??=freshCampaignJourney();c.met=c.met.filter(w=>w!=='mountain_village');c.pages=c.pages.filter(w=>w!=='mountain_village');},
  mountainPassEvent(state,{payload}) {`);
await edit(slice,"  if(event?.world==='bedouin_camp'&&['meet','page'].includes(event.type))",`  if(event?.world==='mountain_village'&&['meet','page'].includes(event.type)){const canonical=canonicalMountainScholarCommand(s,event,IS_DEMO);if(canonical){dispatch(slice.actions.campaignEvent(canonical));if(canonical.type==='meet')dispatch(slice.actions.mountainScholarEvent({type:'meet'}));}return;}
  if(event?.world==='bedouin_camp'&&['meet','page'].includes(event.type))`);
const demo='src/store/slices/demoSlice.js';
// Both the normal-mode refusal and the allowed-demo list must gain the fact.
for(const anchor of ["'mountainPassPassed'].includes(action.payload)&&!IS_DEMO", "'mountainPassPassed'].includes(action.payload)) return;"])
 await edit(demo,anchor,anchor.replace("'mountainPassPassed']","'mountainPassPassed','mountainMasterPassed']"));
await edit(demo,'    resetDemoOpening(state) {',`    resetDemoMountainScholarChecks(state) {if(!IS_DEMO)return;for(const key of Object.keys(state.completedChecks))if(key.startsWith('mountainMaster:')||key.startsWith('mountainScholar:')||key==='campaign:mountain-page')delete state.completedChecks[key];if(state.opening?.facts)delete state.opening.facts.mountainMasterPassed;},
    resetDemoOpening(state) {`);
const placements='src/data/opening/placements.js';
await prefix(placements,"import {projectMountainPassMap}","import {MOUNTAIN_SCHOLAR_IDS,MOUNTAIN_SCHOLAR_SPACES,MOUNTAIN_SCHOLAR_ART,MOUNTAIN_SCHOLAR_CAST,MOUNTAIN_SCHOLAR_ENTRY} from '../oasis/mountainScholarPlaces.js';\nimport {projectMountainScholarMap} from '../oasis/mountainScholarProjection.js';");
await edit(placements,'const mapIds = {','const mapIds = {\n  ...MOUNTAIN_SCHOLAR_IDS,');
await edit(placements,'const peopleRows = [...atlas.people.rows, ...Object.keys(castKeys)];','Object.assign(castKeys,Object.fromEntries(MOUNTAIN_SCHOLAR_CAST.map(([id,,key])=>[id,key])));\nconst peopleRows = [...atlas.people.rows, ...Object.keys(castKeys)];');
await edit(placements,'const people = {','const people = { ...Object.fromEntries(MOUNTAIN_SCHOLAR_CAST.map(([id,name])=>[id,{name,look:id}])),');
await edit(placements,'const assets = { ...MOUNTAIN_PASS_ART,','const assets = { ...MOUNTAIN_SCHOLAR_ART, ...MOUNTAIN_PASS_ART,');
await edit(placements,'  Object.assign(spaces, extra.spaces || {});',`  Object.assign(spaces, MOUNTAIN_SCHOLAR_SPACES, extra.spaces || {});
  if(!spaces.passlanding.objects.some(o=>o.id===MOUNTAIN_SCHOLAR_ENTRY.id))spaces.passlanding={...spaces.passlanding,objects:[...spaces.passlanding.objects,MOUNTAIN_SCHOLAR_ENTRY]};`);
await edit(placements,'review: { composition: MOUNTAIN_PASS_SPACES[id] ?',"review: { composition: MOUNTAIN_SCHOLAR_SPACES[id] ? 'original-native-supported-six-regional-accounts-and-folio; pending-owner-review' : MOUNTAIN_PASS_SPACES[id] ?");
await edit(placements,"source: ['src/data/oasis/mountainPassPlaces.js'","source: ['src/data/oasis/mountainScholarPlaces.js','src/data/oasis/mountainPassPlaces.js'");
await edit(placements,'  if(MOUNTAIN_PASS_IDS[id])return projectMountainPassMap(',"  if(MOUNTAIN_SCHOLAR_IDS[id])return projectMountainScholarMap(source,facts,journey.campaign);\n  if(MOUNTAIN_PASS_IDS[id])return projectMountainPassMap(");
const scene='src/game/scenes/OpeningScene.js';
await edit(scene,'      if(target.requiresMasterPage&&',"      if(target.requiresMasterPages?.some(id=>!store.getState().oasisJourney.campaign?.pages.includes(id))){emit({gateMessage:target.pageGateMessage});return;}\n      if(target.requiresMasterPage&&");
const world='src/components/Opening/OpeningWorld.jsx';
const worldFirst=(await readFile(world,'utf8')).split('\n')[0];
await prefix(world,worldFirst,"import MountainScholarMoment from './MountainScholarMoment.jsx';\nimport {mountainScholarObjective} from '../../data/oasis/mountainScholar.js';\nimport {MOUNTAIN_SCHOLAR_NAMES,MOUNTAIN_SCHOLAR_POSE} from '../../data/oasis/mountainScholarPlaces.js';\nimport {resetDemoMountainScholar} from '../../data/oasis/mountainScholarActions.js';");
await edit(world,'const names = {','const names = { ...MOUNTAIN_SCHOLAR_NAMES,');
await edit(world,"body = moment.activity.startsWith('pass-') ?","body = moment.activity.startsWith('mountain-scholar') ? <MountainScholarMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} /> : moment.activity.startsWith('pass-') ?");
await edit(world,'  const next = (MOUNTAIN_PASS_NAMES', '  const next = mountainScholarObjective(opening.map,journey.campaign,facts) || (MOUNTAIN_PASS_NAMES');
await edit(world,"or return to Shelter Workshop.':mountainPassObjective", "enter the manuscript room at the east side of the onward landing to meet Adila, or return to Shelter Workshop.':mountainPassObjective");
await edit(world,'      <label>Pass Departure moment <select',`      <button onClick={()=>{dispatch(resetDemoMountainScholar());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',...MOUNTAIN_SCHOLAR_POSE});}}>Enter Mountain scholar</button>
      <button onClick={()=>{dispatch(resetDemoMountainScholar());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',...MOUNTAIN_SCHOLAR_POSE});}}>Reset Mountain scholar</button>
      <label>Pass Departure moment <select`);
const collection='src/components/Opening/CampaignMoment.jsx';
await prefix(collection,"import LibraryEntranceMoment", "import {MOUNTAIN_SCHOLAR_PAGE} from '../../data/oasis/mountainScholar.js';");
await edit(collection,":'native world still being built'}",":world.id==='mountain_village'?'meet Adila in the Mountain manuscript room after the six Mountain trials':'native world still being built'}");
await edit(collection,"{campaign.pages.includes('bedouin_camp')&&<button onClick={()=>setView('bedouin-page')}>Read the Camp page</button>}","{campaign.pages.includes('bedouin_camp')&&<button onClick={()=>setView('bedouin-page')}>Read the Camp page</button>}{campaign.pages.includes('mountain_village')&&<button onClick={()=>setView('mountain-page')}>Read the Mountain page</button>}");
await edit(collection,"  if(view==='bedouin-page'", "  if(view==='mountain-page'&&campaign.pages.includes('mountain_village'))return <><h2>{MOUNTAIN_SCHOLAR_PAGE.title}</h2><p>{MOUNTAIN_SCHOLAR_PAGE.heading}</p><img className={styles.observationPicture} src={import.meta.env.BASE_URL+'assets/opening/mountain-scholar-folio-open.png'} width=\"256\" height=\"192\" alt=\"An original Mountain folio keeps six checked accounts on Adila’s supported desk\" /><p>{MOUNTAIN_SCHOLAR_PAGE.text}</p><button onClick={()=>setView('campaign-worlds')}>View the eight-page journey</button>{back}</>;\n  if(view==='bedouin-page'");
const sprites='docs/stills/sprites.py';
await edit(sprites,'_pass_module.register_cast(_WeatherNamespace(G_CAST=G_CAST))',`_pass_module.register_cast(_WeatherNamespace(G_CAST=G_CAST))
_mountainScholar_spec=_weather_import.spec_from_file_location('mountainScholar_cast_builder',_WeatherPath(__file__).resolve().parents[2]/'scripts/mountainScholar-art.py')
_mountainScholar_module=_weather_import.module_from_spec(_mountainScholar_spec);_mountainScholar_spec.loader.exec_module(_mountainScholar_module)
_mountainScholar_module.register_cast(_WeatherNamespace(G_CAST=G_CAST))`);
const builder='scripts/build-opening-assets.py';
await edit(builder,'    pass_assets.generate(DATA, ART)',`    pass_assets.generate(DATA, ART)
    spec = importlib.util.spec_from_file_location('mountainScholar_assets', ROOT / 'scripts/mountainScholar-art.py')
    mountainScholar_assets = importlib.util.module_from_spec(spec); spec.loader.exec_module(mountainScholar_assets)
    mountainScholar_assets.generate(DATA, ART)`);
await edit(builder,'    print(f"Built {len(DATA[\'maps\'])}', '    mountainScholar_assets.build_ground(DATA, ART)\n    print(f"Built {len(DATA[\'maps\'])}');
const build='scripts/build-opening.mjs';
await prefix(build,"import {MOUNTAIN_PASS_ART}","import {MOUNTAIN_SCHOLAR_ART} from '../src/data/oasis/mountainScholarPlaces.js';");
for(const name of ['required','generated'])await edit(build,`const ${name} = new Set([...Object.keys(MOUNTAIN_PASS_ART)`,`const ${name} = new Set([...Object.keys(MOUNTAIN_SCHOLAR_ART),...Object.keys(MOUNTAIN_PASS_ART)`);
await edit(build,'Object.keys({...MOUNTAIN_PASS_ART,','Object.keys({...MOUNTAIN_SCHOLAR_ART,...MOUNTAIN_PASS_ART,');
const out='.local/complete-game-evidence/mountainScholar-composition/integration-proposals.json';
const syntax={js:0,python:0};
for(const p of files.values()){
 assert.equal(hash(await readFile(p.file,'utf8')),p.beforeSHA256,'Shared source changed while preparing proposals');
 if(p.file.endsWith('.py')){const r=spawnSync('python3',['-c','import sys;compile(sys.stdin.read(),sys.argv[1],"exec")',p.file],{input:p.text,encoding:'utf8'});assert.equal(r.status,0,r.stderr);syntax.python++;}
 else {await transform(p.text,{loader:p.file.endsWith('.jsx')?'jsx':'js',sourcefile:p.file});syntax.js++;}
}
await mkdir(new URL('../.local/complete-game-evidence/mountainScholar-composition/',import.meta.url),{recursive:true});
await writeFile(out,JSON.stringify({unapplied:true,noAcceptanceInferred:true,syntaxChecked:syntax,guard:'Check beforeSHA256 and every before anchor before applying. Never apply during live Pass browser jobs.',files:[...files.values()].map(({text,...p})=>({...p,afterSHA256:hash(text)}))},null,2)+'\n');
console.log(JSON.stringify({unapplied:true,files:files.size,edits:[...files.values()].reduce((n,p)=>n+p.edits.length,0),syntaxChecked:syntax,output:out}));
