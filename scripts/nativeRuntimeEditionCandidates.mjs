// Independent exact current/future semantic candidates. Never apply stale full WorldStreaming files.
import fs from 'node:fs/promises';import path from 'node:path';import assert from 'node:assert/strict';
import { transform } from 'esbuild';
import {nativeRuntimeEditionCompile,nativeRuntimeEditionSHA as sha} from './nativeRuntimeEditionCompile.mjs';
import{worldContentPacksStableJSON as stable}from'../src/services/worldContentPacksManifest.js';
const base='.local/nativeRuntimeEdition';
function once(text,anchor,replacement){assert.equal(text.split(anchor).length,2,'Exact semantic anchor: '+anchor.slice(0,90));return text.replace(anchor,replacement);}
export async function nativeRuntimeEditionCandidates(id) {
  const compiled=await nativeRuntimeEditionCompile(id),e=compiled.edition,future=id==='futureBoatyard237';
  const application=JSON.parse(await fs.readFile('.local/complete-game-evidence/coastalBoatyard-document-ready-native-application/application-candidates.json'));
  const source=async file=>future&&application.rows.find(r=>r.file===file)?.candidate||file;
  const dir=base+'/candidates/'+id;await fs.mkdir(dir,{recursive:true});const receipts=[];
  async function retain(file,text,edits) {const before=await fs.readFile(await source(file)),name=path.basename(file),original=dir+'/NativeRuntimeEdition-'+name+'.before';
    await fs.writeFile(original,before);const target=dir+'/NativeRuntimeEdition-'+name;await fs.writeFile(target,text);
    await transform(text,{loader:file.endsWith('.jsx')?'jsx':'js',format:'esm'});
    receipts.push({file,beforeSource:await source(file),beforeSHA256:sha(before),beforeArchive:original,candidate:target,afterSHA256:sha(text),edits,applied:false});}
  const sceneFile='src/game/scenes/OpeningScene.js',sceneBefore=(await fs.readFile(await source(sceneFile))).toString();let scene=sceneBefore;
  const rawEntry=scene.slice(scene.indexOf('  enter(id, position) {'),scene.indexOf('  createPeople(map) {'));
  const lifeMatch=rawEntry.match(/ {4}if \((.+)\) store.dispatch\(startOasisLife\(store.getState\(\).time.totalGameMinutes\)\);/);assert(lifeMatch,'Actual life predicate');
  const preStart=scene.indexOf('  preload() {'),preEnd=scene.indexOf('  create() {',preStart);assert(preStart>0&&preEnd>preStart);
  scene=scene.slice(0,preStart)+`  init() {
    this.nativeRuntimeEditionHost=this.registry.get('worldStreamingOpeningHost');
    if(!this.nativeRuntimeEditionHost?.sceneBindings)throw Error('Exact native runtime host is required');
    this.worldStreamingDisposed=false;
    this.worldStreaming=createWorldStreamingOpening(this,this.nativeRuntimeEditionHost.sceneBindings(this,value=>EventBus.emit(EVENTS.OPENING_READY,value)));
  }
  preload() {this.loadFailed=false;}
  nativeRuntimeEditionActionsFor(id) {
    return (${lifeMatch[1]}) ? [startOasisLife(store.getState().time.totalGameMinutes)] : [];
  }
  enter(id,position) {
    this.nativeRuntimeEditionLastRequest={id,position};
    return this.worldStreaming.gate.enter(this,id,position).catch(error=>{
      if(!this.worldStreamingDisposed)EventBus.emit(EVENTS.OPENING_LOAD_FAILED,{message:error.message+'. Your last usable place is retained.'});return false;
    });
  }
`+scene.slice(preEnd);
  scene=once(scene,rawEntry,rawEntry.replace('  enter(id, position) {','  enterPrepared(id, position) {')
    .replace(lifeMatch[0],'    this.nativeRuntimeEditionDeferredActions=this.nativeRuntimeEditionActionsFor(id);')
    .replace('getOpeningMap(id, facts, store.getState().oasisLife, store.getState().villageLife, store.getState().oasisJourney)','this.nativeRuntimeEditionHost.preview(id,this.nativeRuntimeEditionDeferredActions)')
    .replace('    this.savePosition(id, point);\n    EventBus.emit(EVENTS.OPENING_READY, { map: id, name: map.name });','    return {map:id,position:point,name:map.name};'));
  scene=once(scene,'    this.commandHandler = ({ command, map, position }) => {',`    this.commandHandler = ({ command, map, position }) => {
      if(this.worldStreamingDisposed)return;
      if(this.worldStreamingBusy&&(command==='close'||command==='freeze')){this.worldStreamingResumeFrozen=command==='freeze';return;}
      if(this.worldStreamingBusy&&command!=='travel')return;`);
  scene=once(scene,"if (command === 'freeze') { this.frozen = true; this.walker.path = []; }","if (command === 'freeze') { this.frozen = true; if(this.walker)this.walker.path = []; }");
  scene=once(scene,'  update(_time, delta) {','  update(_time, delta) {\n    if(this.worldStreamingBusy||this.worldStreamingDisposed)return;');
  scene=once(scene,'  shutdown() {','  shutdown() {\n    if(!this.worldStreamingDisposed){this.worldStreamingDisposed=true;this.worldStreaming?.destroy().catch(()=>{});}');
  scene="import {createWorldStreamingOpening} from '../../services/worldStreamingOpening.js';\n"+scene;
  // Every geometry/collision/held-art line remains exact except the named preview and commit effects.
  const expectedBody=rawEntry.replace('  enter(id, position) {','  enterPrepared(id, position) {')
    .replace(lifeMatch[0],'    this.nativeRuntimeEditionDeferredActions=this.nativeRuntimeEditionActionsFor(id);')
    .replace('getOpeningMap(id, facts, store.getState().oasisLife, store.getState().villageLife, store.getState().oasisJourney)','this.nativeRuntimeEditionHost.preview(id,this.nativeRuntimeEditionDeferredActions)')
    .replace('    this.savePosition(id, point);\n    EventBus.emit(EVENTS.OPENING_READY, { map: id, name: map.name });','    return {map:id,position:point,name:map.name};');assert(scene.includes(expectedBody));
  const portalBody=sceneBefore.slice(sceneBefore.indexOf('  portal(target) {'),sceneBefore.indexOf('  tap(x, y) {'));assert(scene.includes(portalBody));
  await retain(sceneFile,scene,{originalGeometryBodySHA256:sha(rawEntry),preparedBodySHA256:sha(expectedBody),originalPortalBodySHA256:sha(portalBody),eagerPreloadRemoved:true,existingLifePredicate:lifeMatch[1],existingModeScopedDemoLifeRetained:true});
  const catalogueName=future?'nativeRuntimeEditionFutureBoatyard':'nativeRuntimeEditionCurrent';
  const storeFile='src/store/store.js';let store=(await fs.readFile(await source(storeFile))).toString();
  store=once(store,'const persistedReducer = persistReducer(persistConfig, withLoadSave(rootReducer));',`export const nativeRuntimeEditionAtomicInstalled=nativeRuntimeEditionCatalogue.sourceCohort;
const persistedReducer = persistReducer(persistConfig, withLoadSave(nativeRuntimeEditionRootReducer(rootReducer,[nativeRuntimeEditionCatalogue],{demo:IS_DEMO})));`);
  store=`import {nativeRuntimeEditionRootReducer} from '../services/nativeRuntimeEditionCommit.js';\nimport nativeRuntimeEditionCatalogue from '../services/${catalogueName}.json' with {type:'json'};\n`+store;
  await retain(storeFile,store,{onlyPersistedRootWrapped:true,createFreshGameStateUnchanged:true,middlewareTextUnchanged:true,onlyExistingLifeAndModePositionEffects:true});
  const worldFile='src/components/Opening/OpeningWorld.jsx';let world=(await fs.readFile(await source(worldFile))).toString();
  world=once(world,"import { createOpeningAudio } from '../../services/openingAudio.js';",`import {createNativeRuntimeEditionHost} from '../../services/nativeRuntimeEditionHost.js';
import {nativeRuntimeEditionManifest} from '../../services/nativeRuntimeEditionManifest.js';
import {worldContentPacksStorage} from '../../services/worldContentPacksStorage.js';
import {createWorldStreamingLifecycle,worldStreamingDisposeOpeningGame,worldStreamingGameConfig} from '../../services/worldStreamingLifecycle.js';
import {nativeRuntimeEditionAtomicInstalled} from '../../store/store.js';
import {getOpeningMap} from '../../data/opening/placements.js';
import NativeRuntimeEditionDownload from '../../services/NativeRuntimeEditionDownload.jsx';`);
  world=once(world,'  const audio = useRef(null); audio.current ??= createOpeningAudio();',`  const nativeRuntimeEditionHost=useRef(null), [nativeDownload,setNativeDownload]=useState(false);
  const audio = useRef(null); audio.current ??= {stop(){},play:()=>Promise.reject(Error('The current teaching voice is not ready'))};`);
  world=once(world,'const interacted = (target) => { setMoment(target); setLetter(target.demoLetter ?? null); };','const interacted = (target) => { nativeRuntimeEditionHost.current?.setMoment(target); setMoment(target); setLetter(target.demoLetter ?? null); };');
  const start=world.indexOf('    const instance = new Phaser.Game('),end=world.indexOf('  }, []);',start);assert(start>0&&end>start);
  const originalConfig=world.slice(start,world.indexOf('    game.current = instance;',start)).replace('    const instance = new Phaser.Game(','').replace(/\);\s*$/,'');
  world=world.slice(0,start)+`    let disposed=false,life=null,host=null;
    nativeRuntimeEditionManifest('${id}').then(rawEdition=>createNativeRuntimeEditionHost({rawEdition,project:getOpeningMap,store,IS_DEMO,
      storage:worldContentPacksStorage(),baseURL:new URL(import.meta.env.BASE_URL,window.location.href).href,
      atomicInstalled:nativeRuntimeEditionAtomicInstalled,onStatus:status=>{if(status.phase==='ready')setError(null);if(['failed','recovery-failed'].includes(status.phase)){setReady(false);setError(status.message);}}})).then(actual=>{
      host=actual;if(disposed){host.dispose();return;}
      nativeRuntimeEditionHost.current=host;audio.current=host.audio;
      life=createWorldStreamingLifecycle({createGame:()=>new Phaser.Game(worldStreamingGameConfig(${originalConfig},host)),
        disposeGame:worldStreamingDisposeOpeningGame,stopMedia:()=>{stopSpeech();host.audio.stop();},
        onFailure:failure=>{if(!disposed){setReady(false);setError(failure.message);}},
        onGame:instance=>{const old=game.current;game.current=instance;if(import.meta.env.DEV){if(instance)window.__OPENING_GAME__=instance;else if(window.__OPENING_GAME__===old)delete window.__OPENING_GAME__;}}});
    }).catch(failure=>{if(!disposed){setReady(false);setError(failure.message);}});
    return ()=>{disposed=true;EventBus.off(EVENTS.OPENING_INTERACT,interacted);EventBus.off(EVENTS.OPENING_READY,loaded);EventBus.off(EVENTS.OPENING_LOAD_FAILED,failed);
      nativeRuntimeEditionHost.current=null;stopSpeech();audio.current.stop();
      if(life)life.dispose().finally(()=>host?.dispose()).catch(()=>{});else host?.dispose();};
`+world.slice(end);
  world=once(world,"    EventBus.emit(EVENTS.OPENING_COMMAND, { command: moment || tools ? 'freeze' : 'close' });","    nativeRuntimeEditionHost.current?.setMoment(moment);\n    EventBus.emit(EVENTS.OPENING_COMMAND, { command: moment || tools || nativeDownload ? 'freeze' : 'close' });");
  world=once(world,'  }, [moment, tools]);','  }, [moment, tools, nativeDownload]);');
  world=once(world,'  return <main className={styles.world}>',`  return <main className={styles.world}>
    {ready && !nativeDownload && <button onClick={()=>setNativeDownload(true)}>Keep this place on this device</button>}
    {nativeDownload && nativeRuntimeEditionHost.current && <NativeRuntimeEditionDownload host={nativeRuntimeEditionHost.current}
      onClose={()=>setNativeDownload(false)} onContinue={()=>window.location.reload()}
      onBackup={()=>window.location.assign(modeURL(IS_DEMO?'demo':'normal','save-load'))}/>} `);
  world=once(world,"<p>{error || 'Opening the village...'}</p><button onClick={returnToWorld}>","<p>{error || 'Opening the village...'}</p>{error&&<><button onClick={()=>{const scene=game.current?.scene.getScene('OpeningScene'),request=scene?.nativeRuntimeEditionLastRequest;if(scene&&request)scene.enter(request.id,request.position);}}>Retry this place</button><button onClick={()=>window.location.reload()}>Reopen my saved place</button></>}<button onClick={returnToWorld}>");
  await retain(worldFile,world,{originalPhaserConfigSHA256:sha(originalConfig),sceneMeaningAndModelCallbacksUnchanged:true,actualPackStoreOnly:true,finiteLifecycleReused:true,publicBackupRouteReused:true});
  // A new prospective source cohort, separate from the actual before-input graph. No old guard is refreshed.
  e.inputSourceCohort=e.sourceCohort;
  for(const row of receipts)e.sourceHashes['unapplied-host:'+row.file]=row.afterSHA256;
  for(const n of (await fs.readdir('src/services')).filter(n=>/^(nativeRuntimeEdition|NativeRuntimeEdition).*\.(js|jsx)$/.test(n)&&!n.includes('.test.')))
    e.sourceHashes['src/services/'+n]=sha(await fs.readFile('src/services/'+n));
  e.sourceCohort=sha(stable(e.sourceHashes));for(const manifest of Object.values(e.packs)){manifest.sourceCohort=e.sourceCohort;const{version,...body}=manifest;manifest.version=sha(stable(body));}
  e.hostComposition=receipts;e.actualApplied=false;
  const src='src/services/'+catalogueName+'.json';await fs.writeFile(src,JSON.stringify(e,null,2)+'\n');
  await fs.writeFile(base+'/editions/'+id+'/nativeRuntimeEdition.json',JSON.stringify(e,null,2)+'\n');
  const receipt={schema:1,edition:id,inputSourceCohort:e.inputSourceCohort,composedSourceCohort:e.sourceCohort,sourceOnly:true,applied:false,rows:receipts,catalogue:{file:src,sha256:sha(await fs.readFile(src))},models:Object.keys(e.models).length,unresolvedMeanings:e.unresolvedMeanings,applicationPrerequisite:future?{file:'.local/complete-game-evidence/coastalBoatyard-document-ready-native-application/application-candidates.json',sha256:compiled.applicationSHA256}:null};
  await fs.writeFile(dir+'/nativeRuntimeEdition-candidates.json',JSON.stringify(receipt,null,2)+'\n');return receipt;
}
if(process.argv[1]===new URL(import.meta.url).pathname)for(const id of ['current231','futureBoatyard237'])console.log(JSON.stringify(await nativeRuntimeEditionCandidates(id)));
