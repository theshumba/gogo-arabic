// Complete additive player-registration candidates. Shared files are read, never written here.
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {transform} from 'esbuild';
const out='.local/complete-game-evidence/coastalArrival-player-registration';
const sha=value=>createHash('sha256').update(value).digest('hex'),hash=async file=>sha(await fs.readFile(file));
const files=new Map();
async function edit(file,before,after){
 if(!files.has(file)){const text=await fs.readFile(file,'utf8');files.set(file,{file,beforeSHA256:sha(text),text,edits:[]});}
 const entry=files.get(file);assert.equal(entry.text.split(before).length-1,1,'One exact anchor in '+file+': '+before.slice(0,90));
 entry.text=entry.text.replace(before,after);entry.edits.push({before,after});
}
async function prepend(file,imports){
 const text=files.get(file)?.text??await fs.readFile(file,'utf8'),line=text.split('\n')[0]+'\n';
 await edit(file,line,imports+line);
}
const scaffold=JSON.parse(await fs.readFile('docs/complete-game/coastalArrivalIntegrationProposal.json','utf8'));
for(const [file,digest]of Object.entries(scaffold.expectedFiles))assert.equal(await hash(file),digest,'Refresh the scaffolding guard: '+file);
for(const p of scaffold.edits)await edit(p.path,p.before,p.after);
const media=JSON.parse(await fs.readFile('.local/complete-game-evidence/coastalArrival-media-registration/shared-proposals.json','utf8'));
for(const p of media.files){assert.equal(await hash(p.file),p.beforeSHA256,p.file);for(const e of p.edits)await edit(p.file,e.before,e.after);}

const placements='src/data/opening/placements.js';
await prepend(placements,"import {COASTAL_ARRIVAL_IDS,COASTAL_ARRIVAL_CAST,COASTAL_ARRIVAL_NAMES} from '../oasis/coastalArrivalPlaces.js';\nimport {COASTAL_ARRIVAL_ART} from '../oasis/coastalArrivalArt.js';\nimport {COASTAL_ARRIVAL_WORD_ART} from '../oasis/coastalArrivalTeaching.js';\nimport {coastalArrivalConnectedInitialSpaces} from '../oasis/coastalArrivalConnection.js';\nimport {projectCoastalArrivalMap} from '../oasis/coastalArrivalProjection.js';\n");
await edit(placements,'const mapIds = {','const mapIds = {\n  ...COASTAL_ARRIVAL_IDS,');
await edit(placements,'const peopleRows = [...atlas.people.rows, ...Object.keys(castKeys)];','Object.assign(castKeys,Object.fromEntries(COASTAL_ARRIVAL_CAST.map(([id,,key])=>[id,key])));\nconst peopleRows = [...atlas.people.rows, ...Object.keys(castKeys)];');
await edit(placements,'const people = {','const people = { ...Object.fromEntries(COASTAL_ARRIVAL_CAST.map(([id,name])=>[id,{name,look:id}])),');
await edit(placements,'  const assets = {','  const assets = { ...COASTAL_ARRIVAL_ART, ...COASTAL_ARRIVAL_WORD_ART,');
await edit(placements,'Object.assign(spaces, MOUNTAIN_SCHOLAR_SPACES, extra.spaces || {});','Object.assign(spaces, MOUNTAIN_SCHOLAR_SPACES, coastalArrivalConnectedInitialSpaces(), extra.spaces || {});');
await edit(placements,'composition: MOUNTAIN_SCHOLAR_SPACES[id] ?','composition: COASTAL_ARRIVAL_IDS[id] ? \'original-native-two-supported-crates-retained-manifest-correction-and-physical-returns; pending-owner-review\' : MOUNTAIN_SCHOLAR_SPACES[id] ?');
await edit(placements,'  if(MOUNTAIN_SCHOLAR_IDS[id])return projectMountainScholarMap(source,facts,journey.campaign);','  if(COASTAL_ARRIVAL_IDS[id])return projectCoastalArrivalMap(source,journey.coastalArrival||freshOasisJourney().coastalArrival);\n  if(MOUNTAIN_SCHOLAR_IDS[id])return projectMountainScholarMap(source,facts,journey.campaign);');

const demo='src/store/slices/demoSlice.js';
await edit(demo,"'mountainMasterPassed'].includes(action.payload)&&!IS_DEMO","'mountainMasterPassed','coastalArrivalReady','coastalArrivalPassed'].includes(action.payload)&&!IS_DEMO");
await edit(demo,"'mountainMasterPassed'].includes(action.payload)) return;","'mountainMasterPassed','coastalArrivalReady','coastalArrivalPassed'].includes(action.payload)) return;");
await edit(demo,'    resetDemoMountainPassChecks(state) {','    resetDemoCoastalArrivalChecks(state) {if(!IS_DEMO)return;for(const key of Object.keys(state.completedChecks))if(key.startsWith(\'coastalArrival:\'))delete state.completedChecks[key];if(state.opening?.facts)for(const key of [\'coastalArrivalReady\',\'coastalArrivalPassed\'])delete state.opening.facts[key];},\n    resetDemoMountainPassChecks(state) {');
await edit(demo,'export const {resetDemoMountainPassChecks,','export const {resetDemoCoastalArrivalChecks,resetDemoMountainPassChecks,');

const world='src/components/Opening/OpeningWorld.jsx';
await prepend(world,"import CoastalArrivalConnectedMoment from './CoastalArrivalConnectedMoment.jsx';\nimport {freshCoastalArrival,coastalArrivalObjective} from '../../data/oasis/coastalArrival.js';\nimport {COASTAL_ARRIVAL_NAMES} from '../../data/oasis/coastalArrivalPlaces.js';\nimport {COASTAL_ARRIVAL_DEMO_MOMENTS,coastalArrivalDemoPose} from '../../data/oasis/coastalArrivalDemo.js';\nimport {resetDemoCoastalArrival,setDemoCoastalArrivalMoment} from '../../store/slices/oasisJourneySlice.js';\nimport {resetDemoCoastalArrivalChecks} from '../../store/slices/demoSlice.js';\n");
await edit(world,'const names = {','const names = { ...COASTAL_ARRIVAL_NAMES,');
await edit(world,"  const [passMoment,setPassMoment]=useState('welcome'),","  const [coastalArrivalMoment,setCoastalArrivalMoment]=useState('welcome'),[coastalArrivalVariant,setCoastalArrivalVariant]=useState('warehouse-first');\n  const [passMoment,setPassMoment]=useState('welcome'),");
const physical="()=>{const scene=game.current?.scene.getScene('OpeningScene');return {halted:document.hidden||!scene||scene.map?.id!==moment.map,playerTarget:scene?.walker?.motion?{map:scene.map.id,...scene.walker.motion.to}:null};}";
await edit(world,"body = moment.activity.startsWith('mountain-scholar') ?",`body = moment.activity.startsWith('coastal-arrival-') ? <CoastalArrivalConnectedMoment key={\`${'${moment.id}:${moment.map}'}\`} moment={moment} audio={audio.current} onClose={close} physical={${physical}} /> : moment.activity.startsWith('mountain-scholar') ?`);
await edit(world,'  const next = mountainScholarObjective(','  const next = (COASTAL_ARRIVAL_NAMES[opening.map]?(facts.coastalArrivalPassed?\'Amin remembers the arrival and both completed deliveries. Revisit the people and retained accounts, or return through Adila’s Mountain room.\':coastalArrivalObjective(journey.coastalArrival||freshCoastalArrival())):null) || mountainScholarObjective(');
const controls=`      <label>Arrival Quay moment <select aria-label="Arrival Quay moment" value={coastalArrivalMoment} onChange={e=>setCoastalArrivalMoment(e.target.value)}>{Object.entries(COASTAL_ARRIVAL_DEMO_MOMENTS).map(([id,p])=><option key={id} value={id}>{p.title}</option>)}</select></label>
      <label>Arrival Quay account <select aria-label="Arrival Quay account" value={coastalArrivalVariant} onChange={e=>setCoastalArrivalVariant(e.target.value)}><option value="warehouse-first">Storehouse first, then travellers’ court</option><option value="court-first">Travellers’ court first, then storehouse</option></select></label>
      <button onClick={()=>{const p=coastalArrivalDemoPose(coastalArrivalMoment,coastalArrivalVariant);dispatch(setDemoCoastalArrivalMoment({id:coastalArrivalMoment,variant:coastalArrivalVariant}));dispatch(resetDemoCoastalArrivalChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',...p});}}>Enter Arrival Quay moment</button>
      <button onClick={()=>{dispatch(resetDemoCoastalArrival());dispatch(resetDemoCoastalArrivalChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:'harbourarrival'});}}>Reset Arrival Quay</button>
`;
await edit(world,'      <label>Pass Departure moment ',controls+'      <label>Pass Departure moment ');

const scene='src/game/scenes/OpeningScene.js';
await prepend(scene,"import {COASTAL_ARRIVAL_IDS} from '../../data/oasis/coastalArrivalPlaces.js';\nimport {coastalArrivalPlayerCarry} from '../../data/oasis/coastalArrivalProjection.js';\nimport {MOUNTAIN_SCHOLAR_IDS} from '../../data/oasis/mountainScholarPlaces.js';\n");
await edit(scene,'    this.departurePlayerCargoArt=BEDOUIN_DEPARTURE_IDS[id]?',"    this.coastalArrivalCargoArt=COASTAL_ARRIVAL_IDS[id]?this.add.image(0,0,'opening:coastal-arrival-crate').setOrigin(0).setVisible(false):null;\n    if(this.coastalArrivalCargoArt)this.displays.push(this.coastalArrivalCargoArt);\n    this.departurePlayerCargoArt=BEDOUIN_DEPARTURE_IDS[id]?");
await edit(scene,'    const departure=store.getState().oasisJourney.campDeparture?.work;',"    const coastalCarry=COASTAL_ARRIVAL_IDS[this.map.id]?coastalArrivalPlayerCarry(store.getState().oasisJourney.coastalArrival?.work,direction):null;\n    this.coastalArrivalCargoArt?.setVisible(Boolean(coastalCarry));\n    if(coastalCarry){const g=coastalCarry.carryGrip;this.coastalArrivalCargoArt.setTexture('opening:'+coastalCarry.carryAsset).setPosition(x+g.x,y+g.y).setDepth(this.playerArt.depth+(g.layer==='front'?1:-1));}\n    const departure=store.getState().oasisJourney.campDeparture?.work;");
await edit(scene,'inset=MOUNTAIN_PASS_IDS[this.map.id]||','inset=COASTAL_ARRIVAL_IDS[this.map.id]||MOUNTAIN_SCHOLAR_IDS[this.map.id]||MOUNTAIN_PASS_IDS[this.map.id]||');

const sprites='docs/stills/sprites.py';
const register="_mountainScholar_module.register_cast(_WeatherNamespace(G_CAST=G_CAST))\n";
await edit(sprites,register,register+"_coastalArrival_spec=_weather_import.spec_from_file_location('coastalArrival_cast_builder',_WeatherPath(__file__).resolve().parents[2]/'scripts/coastalArrival-runtime-art.py')\n_coastalArrival_module=_weather_import.module_from_spec(_coastalArrival_spec);_coastalArrival_spec.loader.exec_module(_coastalArrival_module)\n_coastalArrival_module.register_cast(_WeatherNamespace(G_CAST=G_CAST))\n");
const raster='scripts/build-opening-assets.py';
await edit(raster,'    mountainScholar_assets.generate(DATA, ART)\n',"    mountainScholar_assets.generate(DATA, ART)\n    spec = importlib.util.spec_from_file_location('coastalArrival_assets', ROOT / 'scripts/coastalArrival-runtime-art.py')\n    coastalArrival_assets = importlib.util.module_from_spec(spec); spec.loader.exec_module(coastalArrival_assets)\n    coastalArrival_assets.generate(DATA, ART)\n");
await edit(raster,'    mountainScholar_assets.build_ground(DATA, ART)\n','    mountainScholar_assets.build_ground(DATA, ART)\n    coastalArrival_assets.build_ground(DATA, ART)\n');
const build='scripts/build-opening.mjs';
await prepend(build,"import {COASTAL_ARRIVAL_ART} from '../src/data/oasis/coastalArrivalArt.js';\nimport {COASTAL_ARRIVAL_WORD_ART} from '../src/data/oasis/coastalArrivalTeaching.js';\n");
await edit(build,'const required = new Set([','const required = new Set([...Object.keys(COASTAL_ARRIVAL_ART),...Object.keys(COASTAL_ARRIVAL_WORD_ART),');
await edit(build,'Object.keys({...MOUNTAIN_SCHOLAR_ART,','Object.keys({...COASTAL_ARRIVAL_ART,...COASTAL_ARRIVAL_WORD_ART,...MOUNTAIN_SCHOLAR_ART,');
await edit(build,'const generated = new Set([','const generated = new Set([...Object.keys(COASTAL_ARRIVAL_ART),...Object.keys(COASTAL_ARRIVAL_WORD_ART),');

await fs.mkdir(out,{recursive:true});const proposals=[];
for(const p of files.values()){
 assert.equal(await hash(p.file),p.beforeSHA256,'Shared file changed during preparation: '+p.file);
 if(/\.(js|mjs|jsx)$/.test(p.file))await transform(p.text,{loader:p.file.endsWith('.jsx')?'jsx':'js',sourcefile:p.file});
 const candidate=out+'/'+p.file;await fs.mkdir(candidate.slice(0,candidate.lastIndexOf('/')),{recursive:true});await fs.writeFile(candidate,p.text);
 proposals.push({file:p.file,beforeSHA256:p.beforeSHA256,afterSHA256:sha(p.text),candidate,edits:p.edits});
}
const sourcePaths=['scripts/coastalArrival-player-proposals.mjs','src/components/Opening/CoastalArrivalConnectedMoment.jsx','src/components/Opening/CoastalArrivalMoment.jsx','src/data/oasis/coastalArrivalCommands.js','src/data/oasis/coastalArrivalConnection.js','scripts/coastalArrival-runtime-art.py','scripts/coastalArrivalWordArt.py'];
const sourceHashes=Object.fromEntries(await Promise.all(sourcePaths.map(async p=>[p,await hash(p)])));
const result={unapplied:true,sharedWrites:0,productionWrites:0,actualNormalArrivalJourneys:0,sourceHashes,files:proposals,mediaProposalSHA256:await hash('.local/complete-game-evidence/coastalArrival-media-registration/shared-proposals.json'),runtimeArtReceiptSHA256:await hash('docs/complete-game/coastalArrival-runtime-art.json'),guard:'Apply only at an idle browser checkpoint. Verify every original whole-file hash and unique anchor, reconcile competing candidates, write each file once, then execute the actual root/save/world and player journeys. Never manufacture earned parents.',limits:'Complete candidate registration, including separate demo reveal/skip/reset, native carry rendering, six-page physical road, exact teaching/audio and existing trial. Scholar phone camera inclusion repairs the actually observed hidden-Adila failure. Candidate syntax is checked; no whole build or player acceptance follows from preparation.',releaseReady:false};
await fs.writeFile(out+'/shared-proposals.json',JSON.stringify(result,null,2)+'\n');
await fs.writeFile('docs/complete-game/coastalArrival-player-preparation.json',JSON.stringify({...result,files:proposals.map(({edits,...p})=>({...p,edits:edits.length})),proposalSHA256:await hash(out+'/shared-proposals.json')},null,2)+'\n');
console.log(JSON.stringify({unapplied:true,files:proposals.length,edits:proposals.reduce((n,p)=>n+p.edits.length,0),productionWrites:0,sourceHashes}));
