// Prepare the remaining real player interfaces without changing the running game.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {transform} from 'esbuild';
import {execFileSync} from 'node:child_process';

const base='.local/complete-game-evidence/coastalBoatyard-player-registration';
const out='.local/complete-game-evidence/coastalBoatyard-player-bridge-registration';
const sha=bytes=>createHash('sha256').update(bytes).digest('hex'),files=new Map();
const previous=JSON.parse(await fs.readFile(base+'/shared-proposals.json','utf8'));
for(const row of previous.files){
 assert.equal(sha(await fs.readFile(row.file)),row.beforeSHA256,row.file);
 assert.equal(sha(await fs.readFile(row.candidate)),row.afterSHA256,row.candidate);
}
async function open(file){
 if(!files.has(file)){const text=await fs.readFile(file,'utf8');files.set(file,{file,beforeSHA256:sha(text),text,edits:[]});}
 return files.get(file);
}
async function edit(file,before,after){
 const row=await open(file);
 assert.equal(row.text.split(before).length-1,1,'One current anchor: '+file+' '+before.slice(0,80));
 row.text=row.text.replace(before,after);row.edits.push({before,after});
}
async function prepend(file,imports){const row=await open(file),anchor=row.text.split('\n')[0]+'\n';await edit(file,anchor,imports+anchor);}
function create(file,text){assert(!files.has(file));files.set(file,{file,beforeSHA256:null,text,edits:[{newFile:true}]});}

const journey='src/store/slices/oasisJourneySlice.js';
await prepend(journey,`import {freshCoastalBoatyard,validateCoastalBoatyard} from '../../data/oasis/coastalBoatyard.js';
import {coastalBoatyardDemoMoment} from '../../data/oasis/coastalBoatyardDemo.js';
import {coastalBoatyardStoryReady} from '../../data/oasis/coastalBoatyardReadiness.js';
import {coastalBoatyardAvailable} from '../../data/oasis/coastalBoatyardCommands.js';
import {coastalBoatyardCommandAction,coastalBoatyardTrialAction} from '../../data/oasis/coastalBoatyardPlayerBridge.js';
import {rememberCoastalBoatyard} from './openingSlice.js';
`);
await edit(journey,"  setCoastalArrivalState(state,{payload})",`  setCoastalBoatyardState(state,{payload}) {state.coastalBoatyard=validateCoastalBoatyard(payload,{demo:IS_DEMO});},
  resetDemoCoastalBoatyard(state) {if(IS_DEMO)state.coastalBoatyard=freshCoastalBoatyard();},
  setDemoCoastalBoatyardMoment(state,{payload}) {if(IS_DEMO){const next=coastalBoatyardDemoMoment(payload?.id,payload?.variant);if(next)state.coastalBoatyard=next;}},
  setCoastalArrivalState(state,{payload})`);
await edit(journey,'export const {resetDemoCoastalArrival,setDemoCoastalArrivalMoment}=slice.actions;',`export const {resetDemoCoastalBoatyard,setDemoCoastalBoatyardMoment}=slice.actions;
export const coastalBoatyardCommand=(event,physical)=>(dispatch,getState)=>{
 const changed=dispatch(coastalBoatyardCommandAction(event,physical,{demo:IS_DEMO,replaceLeaf:leaf=>slice.actions.setCoastalBoatyardState(leaf)}));
 if(!changed)return false;
 const state=getState();
 if(!IS_DEMO&&coastalBoatyardAvailable(state)&&coastalBoatyardStoryReady(state.oasisJourney.coastalBoatyard))dispatch(rememberCoastalBoatyard());
 return true;
};
export const startCoastalBoatyardTrial=(payload,physical)=>coastalBoatyardTrialAction(payload,{startTrial:startOpeningTrial,demo:IS_DEMO,physical});
export const {resetDemoCoastalArrival,setDemoCoastalArrivalMoment}=slice.actions;`);
const opening='src/store/slices/openingSlice.js';
await edit(opening,'  rememberCoastalArrival(state)',"  rememberCoastalBoatyard(state) {if(state.facts.coastalArrivalPassed)state.facts.coastalBoatyardReady=true;},\n  rememberCoastalArrival(state)");
await edit(opening,'export const { recordOpeningVoice } = slice.actions;',"export const {rememberCoastalBoatyard}=slice.actions;\nexport const { recordOpeningVoice } = slice.actions;");
const demo='src/store/slices/demoSlice.js';
await edit(demo,"'coastalArrivalReady','coastalArrivalPassed'].includes(action.payload)&&!IS_DEMO", "'coastalArrivalReady','coastalArrivalPassed','coastalBoatyardReady','coastalBoatyardPassed'].includes(action.payload)&&!IS_DEMO");
await edit(demo,"'coastalArrivalReady','coastalArrivalPassed'].includes(action.payload))", "'coastalArrivalReady','coastalArrivalPassed','coastalBoatyardReady','coastalBoatyardPassed'].includes(action.payload))");
await edit(demo,'    resetDemoCoastalArrivalChecks(state)',`    resetDemoCoastalBoatyardChecks(state) {if(!IS_DEMO)return;for(const key of Object.keys(state.completedChecks))if(key.startsWith('coastalBoatyard:'))delete state.completedChecks[key];if(state.opening?.facts)for(const key of ['coastalBoatyardReady','coastalBoatyardPassed'])delete state.opening.facts[key];},
    resetDemoCoastalArrivalChecks(state)`);
await edit(demo,'export const {resetDemoCoastalArrivalChecks,', 'export const {resetDemoCoastalBoatyardChecks,resetDemoCoastalArrivalChecks,');
const word='src/components/Opening/NativeWord.jsx';
await edit(word,"'coastalArrival', 'campaign'", "'coastalArrival', 'coastalBoatyard', 'campaign'");

const connected='src/components/Opening/CoastalBoatyardConnectedMoment.jsx';
await edit(connected,'SpeechComponent,onClose})','SpeechComponent,renderDemoCheck,onClose})');
await edit(connected,'onSpeech={setSpeech} onClose={onClose}', 'onSpeech={setSpeech} renderDemoCheck={renderDemoCheck} onClose={onClose}');
const moment='src/components/Opening/CoastalBoatyardMoment.jsx';
await edit(moment,'onTrial,onSpeech,onClose})','onTrial,onSpeech,renderDemoCheck,onClose})');
await edit(moment," const skip=id=>demo&&<button disabled={busy} onClick={()=>call('skip',{id,variant:s.variant||variant})}>Continue the {id} story in demo</button>;", " const skip=id=>demo&&(renderDemoCheck?renderDemoCheck(id,()=>call('skip',{id,variant:s.variant||variant}),busy):<button disabled={busy} onClick={()=>call('skip',{id,variant:s.variant||variant})}>Continue the {id} story in demo</button>);");
create('src/components/Opening/CoastalBoatyardPlayerMoment.jsx',`// The actual player bridge reads the current store and current scene at each action.
import {useMemo} from 'react';
import {useDispatch,useSelector} from 'react-redux';
import {IS_DEMO} from '../../services/playMode.js';
import {NATIVE_WORDS} from '../../data/oasis/roadCurriculum.js';
import {freshCoastalBoatyard,coastalBoatyardTurn,coastalBoatyardLine,coastalBoatyardObjective} from '../../data/oasis/coastalBoatyard.js';
import {coastalBoatyardCommand,startCoastalBoatyardTrial} from '../../store/slices/oasisJourneySlice.js';
import manifest from '../../data/opening/coastalBoatyardAudioBindings.json';
import CoastalBoatyardConnectedMoment from './CoastalBoatyardConnectedMoment.jsx';
import NativeWord from './NativeWord.jsx';
import DistrictTrial from './DistrictTrial.jsx';
import OpeningSpeech from './OpeningSpeech.jsx';
import DemoCheckActions from '../Demo/DemoCheckActions.jsx';

export default function CoastalBoatyardPlayerMoment({moment,audio,physical,onClose}){
 const dispatch=useDispatch(),opening=useSelector(s=>s.opening),demo=useSelector(s=>s.demo),oasisJourney=useSelector(s=>s.oasisJourney);
 const snapshot=useMemo(()=>({opening,demo,oasisJourney}),[opening,demo,oasisJourney]);
 const leaf=oasisJourney.coastalBoatyard||freshCoastalBoatyard(),turn=coastalBoatyardTurn(leaf),line=turn&&coastalBoatyardLine(turn.answer);
 const answer=line?line.ar+'\\n'+line.en:coastalBoatyardObjective(leaf);
 const demoCheck=(id,advance,busy)=><div key={id+':'+leaf.phase+':'+leaf.revision} data-boatyard-check={id}><fieldset disabled={busy} style={{border:0,padding:0,margin:0}}><DemoCheckActions checkId={'coastalBoatyard:'+id} answer={answer} onContinue={advance} onSkip={advance} /></fieldset></div>;
 return <CoastalBoatyardConnectedMoment moment={moment} snapshot={snapshot} demo={IS_DEMO} audio={audio} manifest={manifest} registeredWords={NATIVE_WORDS} command={(event,pose)=>dispatch(coastalBoatyardCommand(event,pose))} physical={physical} startTrial={payload=>startCoastalBoatyardTrial(payload,physical?.())} NativeWordComponent={NativeWord} TrialComponent={DistrictTrial} SpeechComponent={OpeningSpeech} renderDemoCheck={demoCheck} onClose={onClose} />;
}
`);
const world='src/components/Opening/OpeningWorld.jsx';
await prepend(world,`import CoastalBoatyardPlayerMoment from './CoastalBoatyardPlayerMoment.jsx';
import {freshCoastalBoatyard,coastalBoatyardObjective} from '../../data/oasis/coastalBoatyard.js';
import {COASTAL_BOATYARD_NAMES} from '../../data/oasis/coastalBoatyardPlaces.js';
import {COASTAL_BOATYARD_DEMO_MOMENTS,coastalBoatyardDemoPose} from '../../data/oasis/coastalBoatyardDemo.js';
import {coastalBoatyardPhysicalSnapshot} from '../../data/oasis/coastalBoatyardPlayerBridge.js';
import {resetDemoCoastalBoatyard,setDemoCoastalBoatyardMoment} from '../../store/slices/oasisJourneySlice.js';
import {resetDemoCoastalBoatyardChecks} from '../../store/slices/demoSlice.js';
`);
await edit(world,"  const [coastalArrivalMoment,setCoastalArrivalMoment]=useState('welcome')", "  const [coastalBoatyardMoment,setCoastalBoatyardMoment]=useState('welcome-talk'),[coastalBoatyardVariant,setCoastalBoatyardVariant]=useState('two-piece');\n  const [coastalArrivalMoment,setCoastalArrivalMoment]=useState('welcome')");
await edit(world,"body = moment.activity.startsWith('coastal-arrival-') ?", "body = moment.activity.startsWith('coastal-boatyard-') ? <CoastalBoatyardPlayerMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} physical={()=>{const scene=game.current?.scene.getScene('OpeningScene');return document.hidden||!scene||scene.map?.id!==moment.map?null:coastalBoatyardPhysicalSnapshot(scene);}} /> : moment.activity.startsWith('coastal-arrival-') ?");
await edit(world,'  const next = (COASTAL_ARRIVAL_NAMES[opening.map]?',"  const next = (COASTAL_BOATYARD_NAMES[opening.map]?(facts.coastalBoatyardPassed?'Marwan remembers the repaired hull, measured sail and retained old account. Revisit the people and accounts, or return through the harbour passage.':coastalBoatyardObjective(journey.coastalBoatyard||freshCoastalBoatyard())):null) || (COASTAL_ARRIVAL_NAMES[opening.map]?");
await edit(world,'      <label>Arrival Quay moment <select',`      <label>Boatyard moment <select aria-label="Boatyard moment" value={coastalBoatyardMoment} onChange={e=>setCoastalBoatyardMoment(e.target.value)}>{Object.entries(COASTAL_BOATYARD_DEMO_MOMENTS).map(([id,p])=><option key={id} value={id}>{p.title}</option>)}</select></label>
      <label>Boatyard measured patch <select aria-label="Boatyard measured patch" value={coastalBoatyardVariant} onChange={e=>setCoastalBoatyardVariant(e.target.value)}><option value="two-piece">Two-piece measured patch</option><option value="three-piece">Three-piece measured patch</option></select></label>
      <button onClick={()=>{const p=coastalBoatyardDemoPose(coastalBoatyardMoment,coastalBoatyardVariant);if(!p)return;dispatch(setDemoCoastalBoatyardMoment({id:coastalBoatyardMoment,variant:coastalBoatyardVariant}));dispatch(resetDemoCoastalBoatyardChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',...p});}}>Enter boatyard moment</button>
      <button onClick={()=>{dispatch(resetDemoCoastalBoatyard());dispatch(resetDemoCoastalBoatyardChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:'coastalBoatyardGate'});}}>Reset boatyard</button>
      <label>Arrival Quay moment <select`);

const scene='src/game/scenes/OpeningScene.js';
await prepend(scene,`import {COASTAL_BOATYARD_IDS} from '../../data/oasis/coastalBoatyardPlaces.js';
import {COASTAL_BOATYARD_ART} from '../../data/oasis/coastalBoatyardArt.js';
import {coastalBoatyardAvailable} from '../../data/oasis/coastalBoatyardCommands.js';
import {coastalBoatyardDrawCarry} from '../../data/oasis/coastalBoatyardSceneBridge.js';
`);
await edit(scene,'Boolean(MOUNTAIN_SCHOLAR_ART[id] || COASTAL_ARRIVAL_ART_CONTRACT.pieces[id])','Boolean(MOUNTAIN_SCHOLAR_ART[id] || COASTAL_ARRIVAL_ART_CONTRACT.pieces[id] || COASTAL_BOATYARD_ART[id])');
await edit(scene,'    this.coastalArrivalCargoArt=COASTAL_ARRIVAL_IDS[id]?', "    this.coastalBoatyardCargoArt=COASTAL_BOATYARD_IDS[id]?this.add.image(0,0,'opening:coastalBoatyard-kit-held').setOrigin(0).setVisible(false):null;\n    if(this.coastalBoatyardCargoArt)this.displays.push(this.coastalBoatyardCargoArt);\n    this.coastalArrivalCargoArt=COASTAL_ARRIVAL_IDS[id]?");
await edit(scene,'    const coastalCarry=COASTAL_ARRIVAL_IDS[this.map.id]?',"    if(this.coastalBoatyardCargoArt)coastalBoatyardDrawCarry(this,this.coastalBoatyardCargoArt,store.getState().oasisJourney.coastalBoatyard.work);\n    const coastalCarry=COASTAL_ARRIVAL_IDS[this.map.id]?");
await edit(scene,'inset=COASTAL_ARRIVAL_IDS[this.map.id]||','inset=COASTAL_BOATYARD_IDS[this.map.id]||COASTAL_ARRIVAL_IDS[this.map.id]||');
await edit(scene,'      if(target.requiresMasterPages?.some', "      if(target.requiresCoastalArrivalStory&&!coastalBoatyardAvailable(store.getState())){emit({gateMessage:target.gateMessage});return;}\n      if(target.requiresMasterPages?.some");

const sprites='docs/stills/sprites.py';
const spriteAnchor="_coastalArrival_module.register_cast(_WeatherNamespace(G_CAST=G_CAST))";
await edit(sprites,spriteAnchor,spriteAnchor+`\n_coastalBoatyard_spec=_weather_import.spec_from_file_location('coastalBoatyard_cast_builder',_WeatherPath(__file__).resolve().parents[2]/'scripts/coastalBoatyard-runtime-art.py')
_coastalBoatyard_module=_weather_import.module_from_spec(_coastalBoatyard_spec);_coastalBoatyard_spec.loader.exec_module(_coastalBoatyard_module)
_coastalBoatyard_module.register_cast(_WeatherNamespace(G_CAST=G_CAST))`);
const art='scripts/build-opening-assets.py';
await edit(art,'    coastalArrival_assets.generate(DATA, ART)',`    coastalArrival_assets.generate(DATA, ART)
    spec = importlib.util.spec_from_file_location('coastalBoatyard_assets', ROOT / 'scripts/coastalBoatyard-runtime-art.py')
    coastalBoatyard_assets = importlib.util.module_from_spec(spec); spec.loader.exec_module(coastalBoatyard_assets)
    coastalBoatyard_assets.generate(DATA, ART)`);
await edit(art,'    coastalArrival_assets.build_ground(DATA, ART)','    coastalArrival_assets.build_ground(DATA, ART)\n    coastalBoatyard_assets.build_ground(DATA, ART)');

await fs.mkdir(out,{recursive:true});
const proposals=[];
for(const row of files.values()){
 if(row.beforeSHA256===null)await assert.rejects(fs.access(row.file),{code:'ENOENT'});
 else assert.equal(sha(await fs.readFile(row.file)),row.beforeSHA256,row.file);
 const candidate=out+'/candidates/'+row.file;await fs.mkdir(path.dirname(candidate),{recursive:true});await fs.writeFile(candidate,row.text);
 if(row.file.endsWith('.py'))execFileSync('python3',['-c','import ast,sys;ast.parse(open(sys.argv[1]).read())',candidate]);
 else await transform(row.text,{loader:row.file.endsWith('.jsx')?'jsx':'js',format:'esm',target:'esnext'});
 proposals.push({file:row.file,beforeSHA256:row.beforeSHA256,afterSHA256:sha(row.text),candidate,edits:row.edits});
}
for(const row of previous.files)assert.equal(sha(await fs.readFile(row.file)),row.beforeSHA256,row.file);
const result={sourceOnly:true,applied:false,baseProposal:base+'/shared-proposals.json',baseProposalSHA256:sha(await fs.readFile(base+'/shared-proposals.json')),baseFiles:previous.files,files:proposals,generatedJsonCandidates:[{file:'src/data/opening/coastalBoatyardAudioModels.json',candidate:base+'/coastalBoatyardAudioModels.json'},{file:'src/data/opening/coastalBoatyardAudioBindings.json',candidate:base+'/coastalBoatyardAudioBindings.json'}],freshSceneSnapshotAtEveryCommand:true,strictPhysicalTwentyWordTrial:true,separateStoryReadyFact:true,normalSourceDoesNotGrantPassOrPage:true,demoOnlyPresetsAndScopedReset:true,actualNativeWordDistrictTrialSpeechAndDemoControls:true,allDynamicWorldArtPreloaded:true,nativeWalkerCarriesFiniteMaterial:true,actualArrivalParents:0,actualBoatyardJourneys:0,sharedWrites:0,productionWrites:0,acceptedDistricts:35,acceptedPages:5,releaseReady:false,remaining:['Genuine completed same-profile Arrival checkpoints','Apply guarded candidates and generate production assets after active player runs close','Actual normal and public Boatyard journeys','Qualified Arabic, voice, visual and human acceptance']};
await fs.writeFile(out+'/bridge-proposals.json',JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify({baseCandidates:previous.files.length,bridgeCandidates:proposals.length,sharedWrites:0,productionWrites:0,applied:false}));
