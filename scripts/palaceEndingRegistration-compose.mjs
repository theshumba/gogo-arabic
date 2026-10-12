// Compose only the pinned frozen Scholar prefix into new private Ending candidates.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {PALACE_ENDING_REGISTRATION_PROPOSAL,palaceEndingRegistrationBytes as bytes,palaceEndingRegistrationJSON as json,palaceEndingRegistrationSHA as sha,palaceEndingRegistrationSpace as space} from './palaceEndingRegistration-io.mjs';

const ROOT=process.cwd(),OUT=path.dirname(PALACE_ENDING_REGISTRATION_PROPOSAL);
const baseline=await json('.local/palaceEndingRegistration/composition-baseline.json');assert.equal(baseline.scholarGraphPinned,true);assert.equal(baseline.compositionReady,false);
for(const[f,h]of Object.entries(baseline.pins))assert.equal(sha(await bytes(f)),h,f);
await space(8388608);assert.equal(await fs.stat(OUT).catch(()=>null),null,'Use a fresh Ending candidate graph');
const base=await json(baseline.previousSource),rows=new Map(base.files.map(row=>[row.file,row])),inputs=new Map(base.baseInputs.map(row=>[row.file,row.sha256])),changed=[];
inputs.set(baseline.previousSource,baseline.previousSourceSHA256);inputs.set(baseline.previousReady,baseline.previousReadySHA256);
for(const row of base.files)inputs.set(row.candidate,row.afterSHA256);
const original=await json('.local/palaceEnding/source-evidence.json');for(const[f,h]of Object.entries(original.ownedHashes))inputs.set(f,h);
const once=(text,from,to)=>{assert.equal(text.split(from).length-1,1,'One exact source adapter: '+from.slice(0,100));return text.replace(from,to);};
async function source(file){const row=rows.get(file);return(await bytes(row?.candidate||file)).toString();}
async function put(file,text,before){
 const previous=rows.get(file),candidate=OUT+'/candidates/'+file;
 if(before===undefined)before=previous?.beforeSHA256??sha(await bytes(file));
 await fs.mkdir(path.dirname(candidate),{recursive:true});await fs.writeFile(candidate,text,{flag:'wx'});
 const row={file,candidate,beforeSHA256:before,afterSHA256:sha(Buffer.from(text)),predecessorSHA256:previous?.afterSHA256??before};
 rows.set(file,row);changed.push(row);
}
const prep=await json('.local/palaceEndingRegistration/independent-preparation.json');
for(const row of prep.candidateRows)await put(row.file,(await bytes(row.candidate)).toString(),row.beforeSHA256);

// Ending has no trial descriptor. Only native IDs, art and cast join the compiler exports.
let file='src/data/oasis/coastalPlayerIntegrationRegistry.js',text=await source(file);
text="import{PALACE_ENDING_IDS,PALACE_ENDING_CAST,PALACE_ENDING_ART}from'./palaceEndingPlaces.js';\n"+text;
text=once(text,'Object.assign({},...COASTAL_PLAYER_INTEGRATION_DISTRICTS.map(d=>d.ids));','Object.assign({},...COASTAL_PLAYER_INTEGRATION_DISTRICTS.map(d=>d.ids),PALACE_ENDING_IDS);');
text=once(text,'COASTAL_PLAYER_INTEGRATION_DISTRICTS.flatMap(d=>d.cast);','[...COASTAL_PLAYER_INTEGRATION_DISTRICTS.flatMap(d=>d.cast),...PALACE_ENDING_CAST];');
text=once(text,'Object.assign({},...COASTAL_PLAYER_INTEGRATION_DISTRICTS.map(d=>d.art));','Object.assign({},...COASTAL_PLAYER_INTEGRATION_DISTRICTS.map(d=>d.art),PALACE_ENDING_ART);');await put(file,text);
file='src/data/oasis/coastalPlayerIntegrationSpaces.js';text=await source(file);
text="import{palaceEndingRegistrationSpaces}from'./PalaceEndingRegistrationBridge.js';\n"+text;
text=once(text,'return Object.fromEntries(Object.entries(spaces).map','if(options.includeEnding||!options.registered)spaces=palaceEndingRegistrationSpaces(spaces,journey,Boolean(options.demo));\n return Object.fromEntries(Object.entries(spaces).map');await put(file,text);
file='src/data/oasis/coastalPlayerIntegrationProjection.js';text=await source(file);
text="import{palaceEndingRegistrationProjectMap}from'./PalaceEndingRegistrationBridge.js';\n"+text;
text=once(text,'if(!source)return null;','if(!source)return null;if(source.id==="palaceEndingRoom")return palaceEndingRegistrationProjectMap(source,journey,{demo});');await put(file,text);
const prefix='["coastalTravel","coastalIslets","coastalDeliveries","coastalVoyage","coastalScholar","palaceArrival","palaceChancery","palaceGallery","palaceGardens","palaceCouncil","palaceAudience","palaceScholar"]';
for(file of ['src/data/opening/placements.js','src/game/scenes/OpeningScene.js']){
 text=await source(file);const lines=text.split('\n');
 for(let i=0;i<lines.length;i++)if(/^const COASTAL_PLAYER_INTEGRATION_(ART|CAST|IDS)=/.test(lines[i])){assert(lines[i].includes(prefix),file);lines[i]=lines[i].replace(prefix,prefix.slice(0,-1)+',"palaceEnding"]');}
 text=lines.join('\n');
 if(file.endsWith('placements.js')){
  text=once(text,'coastalPlayerIntegrationSpaces({}, {registered:'+prefix+'})','coastalPlayerIntegrationSpaces({}, {includeEnding:true,registered:'+prefix+'})');
 }else{
  text="import{palaceEndingRegistrationContinueRoute}from'../../data/oasis/PalaceEndingRegistrationBridge.js';import{coastalPlayerIntegrationPhysicalCurrent}from'../../data/oasis/coastalPlayerIntegrationActions.js';\n"+text;
  text=once(text,'coastalPlayerIntegrationGate,coastalPlayerIntegrationDrawCarry,coastalPlayerIntegrationDestinationAllowed','coastalPlayerIntegrationGate,coastalPlayerIntegrationDrawCarry,coastalPlayerIntegrationDestinationAllowed,coastalPlayerIntegrationPhysical');
  text=once(text,"if (command === 'talk') this.talk();","if(command==='palace-ending-return'){const root=store.getState(),route=palaceEndingRegistrationContinueRoute(root,'return-to-earlier-worlds',IS_DEMO),physical=coastalPlayerIntegrationPhysical(this);if(!route||!coastalPlayerIntegrationPhysicalCurrent(root,physical,IS_DEMO))return;this.frozen=false;this.lastInteraction=null;this.tap(route.x,route.y);return;}\n      if (command === 'talk') this.talk();");
 }await put(file,text);
}
file='src/data/oasis/coastalPlayerIntegrationScene.js';text=await source(file);
text="import{IS_DEMO}from'../../services/playMode.js';import{palaceEndingDrawCarry}from'./palaceEndingSceneBridge.js';import{palaceEndingRegistrationAvailable}from'./PalaceEndingRegistrationBridge.js';\n"+text;
text=once(text,'export function coastalPlayerIntegrationGate(root,target,demo=false){if(demo)return true;','export function coastalPlayerIntegrationGate(root,target,demo=false){if(demo)return true;if(target?.requiresPalaceEndingSequence&&!palaceEndingRegistrationAvailable(root,false))return false;');
text=once(text,'export function coastalPlayerIntegrationDrawCarry(scene,sprite,journey){if(!sprite)return false;','export function coastalPlayerIntegrationDrawCarry(scene,sprite,journey){if(!sprite)return false;if(scene.map?.id==="palaceEndingRoom")return palaceEndingDrawCarry(scene,sprite,journey.palaceEnding,{demo:IS_DEMO});');
text=once(text,'export function coastalPlayerIntegrationDestinationAllowed(root,map,demo=false){','export function coastalPlayerIntegrationDestinationAllowed(root,map,demo=false){if(map==="palaceEndingRoom")return palaceEndingRegistrationAvailable(root,demo);');await put(file,text);
file='src/data/oasis/journey.js';text=await source(file);
text="import{freshPalaceEnding,validatePalaceEnding,palaceEndingContract}from'./palaceEnding.js';\n"+text;
text=once(text,'coastalBoatyard:freshCoastalBoatyard(),','palaceEnding:freshPalaceEnding(),coastalBoatyard:freshCoastalBoatyard(),');
text=once(text,'coastalBoatyard:validateCoastalBoatyard(value.coastalBoatyard,{demo}),','palaceEnding:validatePalaceEnding(value.palaceEnding,{demo}),coastalBoatyard:validateCoastalBoatyard(value.coastalBoatyard,{demo}),');
text=once(text,'campaign:validateCampaignJourney(value.campaign,{demo,scholar:value.palaceScholar})','campaign:validateCampaignJourney(value.campaign,{demo,scholar:value.palaceScholar,ending:value.palaceEnding})');
text=once(text,'const road = value?.road;','const road = value?.road;const ending=validatePalaceEnding(value?.palaceEnding,{demo});if(Boolean(palaceEndingContract(ending,{demo}))!==Boolean(value?.campaign?.ending))throw Error("The final manuscript record must retain its exact actual acknowledgement projection.");');await put(file,text);
file='src/data/oasis/campaignJourney.js';text=await source(file);
text="import{validatePalaceEndingCampaign}from'./palaceEndingCampaign.js';\n"+text;
text=once(text,'export function validateCampaignJourney(value,{demo=false,scholar}={}){','export function validateCampaignJourney(value,{demo=false,scholar,ending}={}){');
text=once(text,"if(!value||typeof value!=='object')fail();","if(!value||typeof value!=='object'||Array.isArray(value)||Object.keys(value).some(key=>!['met','pages','arrivals','ending'].includes(key)))fail();");
text=once(text,'return out;','return validatePalaceEndingCampaign({...out,...(value.ending?{ending:value.ending}:{})},{demo,scholar,ending});');await put(file,text);
file='src/store/slices/oasisJourneySlice.js';text=await source(file);
text="import{freshPalaceEnding,palaceEndingContract}from'../../data/oasis/palaceEnding.js';import{palaceEndingDemoMoment}from'../../data/oasis/palaceEndingDemo.js';import{palaceEndingRegistrationCommandAction,palaceEndingRegistrationRetainsEarlier}from'../../data/oasis/PalaceEndingRegistrationBridge.js';\n"+text;
const endingReducers=String.raw`setPalaceEndingRegistrationState(state,{payload}){const next=validateOasisJourney(payload,{demo:IS_DEMO});if(!palaceEndingRegistrationRetainsEarlier(state,next))return;state.palaceEnding=next.palaceEnding;state.campaign=next.campaign;},
  setDemoPalaceEndingRegistrationMoment(state,{payload}){if(!IS_DEMO)return;const leaf=palaceEndingDemoMoment(payload);if(!leaf)return;state.palaceEnding=leaf;const ending=palaceEndingContract(leaf,{demo:true});if(ending)state.campaign.ending=ending;else delete state.campaign.ending;},
  resetDemoPalaceEndingRegistration(state){if(!IS_DEMO)return;state.palaceEnding=freshPalaceEnding();delete state.campaign.ending;},
  `;
text=once(text,'setCoastalPlayerIntegrationState(state,{payload}){',endingReducers+'setCoastalPlayerIntegrationState(state,{payload}){');
text+='\nexport const {setDemoPalaceEndingRegistrationMoment,resetDemoPalaceEndingRegistration}=slice.actions;\nexport const palaceEndingRegistrationCommand=({event,physical})=>(dispatch,getState)=>dispatch(palaceEndingRegistrationCommandAction(event,physical,{demo:IS_DEMO,replaceJourney:account=>slice.actions.setPalaceEndingRegistrationState(account)}));\n';await put(file,text);
file='src/store/slices/demoSlice.js';text=await source(file);
text=once(text,'resetDemoCoastalPlayerIntegrationChecks(state,{payload}){',"resetDemoPalaceEndingRegistrationChecks(state){if(!IS_DEMO)return;for(const key of Object.keys(state.completedChecks))if(key.startsWith('palaceEnding:'))delete state.completedChecks[key];},\n    resetDemoCoastalPlayerIntegrationChecks(state,{payload}){");
text+='\nexport const {resetDemoPalaceEndingRegistrationChecks}=demoSlice.actions;\n';await put(file,text);
file='src/components/Opening/OpeningWorld.jsx';text=await source(file);
text="import PalaceEndingRegistrationPlayerMoment from'./PalaceEndingRegistrationPlayerMoment.jsx';import{PALACE_ENDING_DEMO_MOMENTS}from'../../data/oasis/palaceEndingDemo.js';import{palaceEndingRegistrationDemoPose}from'../../data/oasis/PalaceEndingRegistrationBridge.js';import{setDemoPalaceEndingRegistrationMoment,resetDemoPalaceEndingRegistration}from'../../store/slices/oasisJourneySlice.js';import{resetDemoPalaceEndingRegistrationChecks}from'../../store/slices/demoSlice.js';\n"+text;
text=once(text,'const names = {','const names = { palaceEndingRoom:"The assembled manuscript room",');
text=once(text,'if (moment?.activity) body = coastalPlayerIntegrationScreen(moment.activity) ?',"if (moment?.activity) body = moment.activity.startsWith('palace-ending') ? <PalaceEndingRegistrationPlayerMoment key={`${moment.id}:${moment.map}`} moment={moment} audio={audio.current} onClose={close} physical={()=>{const scene=game.current?.scene.getScene('OpeningScene');return document.hidden||!scene||scene.map?.id!==moment.map?null:coastalPlayerIntegrationPhysical(scene);}}/> : coastalPlayerIntegrationScreen(moment.activity) ?");
const demoControls=String.raw`<fieldset><legend>Palace ending demo moments</legend>{Object.entries(PALACE_ENDING_DEMO_MOMENTS).map(([chapter,p])=><button key={chapter} onClick={()=>{const pose=palaceEndingRegistrationDemoPose(chapter);if(!pose)return;dispatch(setDemoPalaceEndingRegistrationMoment(chapter));dispatch(resetDemoPalaceEndingRegistrationChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',...pose});}}>Palace ending {p.title}</button>)}<button onClick={()=>{dispatch(resetDemoPalaceEndingRegistration());dispatch(resetDemoPalaceEndingRegistrationChecks());close();setTools(false);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:'palaceScholarRoom'});}}>Reset Palace ending</button></fieldset>
      `;
text=once(text,'{COASTAL_PLAYER_INTEGRATION_DISTRICTS.map(d=><fieldset',demoControls+'{COASTAL_PLAYER_INTEGRATION_DISTRICTS.map(d=><fieldset');await put(file,text);

let bridge=(await bytes('scripts/palaceEndingRegistration-source.mjs')).toString().replaceAll('../src/data/oasis/','./');
bridge+="\nimport{PALACE_ENDING_DEMO_MOMENTS,palaceEndingDemoMoment}from'./palaceEndingDemo.js';import{projectPalaceEndingMap}from'./palaceEndingProjection.js';\n";
bridge+=String.raw`export function palaceEndingRegistrationDemoPose(chapter){if(!PALACE_ENDING_DEMO_MOMENTS[chapter])return null;const point=chapter==='assemble'?{x:7,y:8,dir:'left'}:chapter==='take'?{x:22,y:9,dir:'up'}:chapter==='place'?{x:14,y:16,dir:'up'}:{x:12,y:18,dir:'up'};return{map:PALACE_ENDING_MAP,position:point};}
export function palaceEndingRegistrationProjectMap(map,journey,{demo=false}={}){if(map?.id!==PALACE_ENDING_MAP)return map;const leaf=validatePalaceEnding(journey.palaceEnding,{demo}),current=projectPalaceEndingMap(map,leaf.work),space=palaceEndingRegistrationSpaces({palaceScholarRoom:{objects:[{id:'palaceScholar-ending-door',warp:{to:PALACE_ENDING_MAP}}]}},journey,demo)[PALACE_ENDING_MAP],objects=new Map(space.objects.map(o=>[o.id,o]));return{...current,interactions:current.interactions.map(old=>{const object=objects.get(old.id);return object?{...old,...object,bounds:old.bounds}:old;})};}
`;await put('src/data/oasis/PalaceEndingRegistrationBridge.js',bridge,null);
const connected=String.raw`import{useMemo,useState}from'react';import PalaceEndingMoment from'./PalaceEndingMoment.jsx';import{freshPalaceEnding}from'../../data/oasis/palaceEnding.js';import{palaceEndingRegistrationAudioBinding,palaceEndingRegistrationMomentTarget,palaceEndingRegistrationContinueRoute}from'../../data/oasis/PalaceEndingRegistrationBridge.js';
export default function PalaceEndingRegistrationConnectedMoment({snapshot,moment,demo=false,audio,manifest,physical,command,onContinue,NativeWordComponent,onClose}){const[study,setStudy]=useState(null),[note,setNote]=useState(''),bound=useMemo(()=>({play(id){const binding=palaceEndingRegistrationAudioBinding(id,manifest);return binding?audio.play(binding.audioId):Promise.reject(Error('The exact final manuscript voice is unavailable'));},stop(){audio?.stop?.();}}),[audio,manifest]),target=palaceEndingRegistrationMomentTarget(snapshot,moment,{demo});if(!target)return<><p>The Palace scholar challenge and all eight earned pages are required.</p><button onClick={onClose}>Back to the world</button></>;if(study&&NativeWordComponent)return<NativeWordComponent id={study} map={moment.map} scope="palaceEnding" audio={audio} onDone={()=>setStudy(null)} onClose={()=>setStudy(null)}/>;const send=event=>{const p=physical?.();if(!p||!command){setNote('Wait until this native approach is still.');return false;}return command(event,p);},continueWorld=action=>{const route=palaceEndingRegistrationContinueRoute(snapshot,action,demo);if(!route||!onContinue){setNote('Complete the actual acknowledgement before returning.');return false;}return onContinue(action);};return<><PalaceEndingMoment moment={target} state={snapshot.oasisJourney.palaceEnding||freshPalaceEnding()} opening={demo?snapshot.demo.opening:snapshot.opening} demo={demo} audio={bound} command={send} onContinue={continueWorld} onStudyWord={setStudy} onClose={onClose}/><p role="status">{note}</p></>;}
`;await put('src/components/Opening/PalaceEndingRegistrationConnectedMoment.jsx',connected,null);
const player=String.raw`import{useMemo}from'react';import{useDispatch,useSelector}from'react-redux';import{IS_DEMO}from'../../services/playMode.js';import{EventBus}from'../../utils/eventBus.js';import{EVENTS}from'../../utils/eventBusTypes.js';import{palaceEndingRegistrationCommand}from'../../store/slices/oasisJourneySlice.js';import manifests from'../../data/opening/coastalPlayerIntegrationAudioBindings.json';import PalaceEndingRegistrationConnectedMoment from'./PalaceEndingRegistrationConnectedMoment.jsx';import NativeWord from'./NativeWord.jsx';
export default function PalaceEndingRegistrationPlayerMoment({moment,audio,physical,onClose}){const dispatch=useDispatch(),opening=useSelector(s=>s.opening),demo=useSelector(s=>s.demo),oasisJourney=useSelector(s=>s.oasisJourney),time=useSelector(s=>s.time),snapshot=useMemo(()=>({opening,demo,oasisJourney,time}),[opening,demo,oasisJourney,time]);return<PalaceEndingRegistrationConnectedMoment snapshot={snapshot} moment={moment} demo={IS_DEMO} audio={audio} manifest={manifests.palaceEnding} physical={physical} command={(event,p)=>dispatch(palaceEndingRegistrationCommand({event,physical:p}))} NativeWordComponent={NativeWord} onClose={onClose} onContinue={()=>{onClose();EventBus.emit(EVENTS.OPENING_COMMAND,{command:'palace-ending-return'});return true;}}/>;}
`;await put('src/components/Opening/PalaceEndingRegistrationPlayerMoment.jsx',player,null);

// Exact nine earlier voice files remain reused. Eleven original Ending WAVs are sparse references.
file='src/data/opening/coastalPlayerIntegrationAudioModels.json';const bank=JSON.parse(await source(file)),adapted=structuredClone(await json(prep.audioManifest));
adapted.canonicalReuses=prep.canonicalVoiceReuses;
for(const row of prep.audioCopies){assert(!bank[row.id],row.id);const clip=adapted.clips[row.id];assert.equal(sha(await bytes(row.source)),row.sha256);const name=path.basename(row.destination);bank[row.id]={...clip,file:name};clip.productionFile=name;}
for(const[id,reuse]of Object.entries(prep.canonicalVoiceReuses)){assert.equal(bank[reuse.canonicalAudioId].sha256,reuse.sha256);assert.equal(bank[reuse.canonicalAudioId].ar,adapted.clips[id].ar);assert.equal(bank[reuse.canonicalAudioId].en,adapted.clips[id].en);}
await put(file,JSON.stringify(bank,null,2)+'\n');file='src/data/opening/coastalPlayerIntegrationAudioBindings.json';const bindings=JSON.parse(await source(file));assert(!bindings.palaceEnding);bindings.palaceEnding=adapted;await put(file,JSON.stringify(bindings,null,2)+'\n');
for(const[f,h]of Object.entries(baseline.pins))assert.equal(sha(await bytes(f)),h,f);
const result={schema:1,sourceOnly:true,applied:false,previousStage:'PalaceScholar',through:'PalaceEnding',previousSource:baseline.previousSource,previousSourceSHA256:baseline.previousSourceSHA256,previousReady:baseline.previousReady,previousReadySHA256:baseline.previousReadySHA256,scholarGraphPinned:true,baseInputs:[...inputs].map(([file,sha256])=>({file,sha256})),files:[...rows.values()],applicationRows:changed,predecessorMediaReceipts:[...base.predecessorMediaReceipts,{file:baseline.previousMedia,sha256:baseline.previousMediaSHA256}],ownerMixedFilePins:base.ownerMixedFilePins,appliedPythonHostAdmission:base.appliedPythonHostAdmission,priorCounts:baseline.previousCounts,newDefinitions:0,newTrials:0,newPages:0,newLearningStrength:0,canonicalWordReuse:prep.canonicalFamiliarWordReuse,newModelBindings:20,canonicalVoiceReuses:9,audioCopies:prep.audioCopies,actualPlayedParents:0,actualPlayerAcceptance:false,oldGuardRefreshes:0,sharedWrites:0,productionWrites:0,published:false};
await fs.mkdir(OUT,{recursive:true});await fs.writeFile(OUT+'/proposal.json',JSON.stringify(result,null,2)+'\n',{flag:'wx'});
console.log(JSON.stringify({sourceOnly:true,proposal:OUT+'/proposal.json',sha256:sha(await bytes(OUT+'/proposal.json')),graphRows:rows.size,applicationRows:changed.length,newDefinitions:0,newTrials:0,newPages:0,newLearningStrength:0,modelBindings:20,canonicalVoiceReuses:9,newWAVReferences:11,actualBrowser:0,actualBuild:0,sharedWrites:0}));
