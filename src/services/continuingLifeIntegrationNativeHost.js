import { createWorldStreamingHostBindings } from './worldStreamingHost.js';
import { createWorldStreamingActivation, worldStreamingIndex } from './worldStreamingActivation.js';
import { createWorldStreamingModels } from './worldStreamingModels.js';
import { worldStreamingProjectedPictures } from './worldStreamingManifest.js';
import { worldStreamingOpeningRollback } from './worldStreamingOpening.js';
import { createWorldStreamingBytes } from './worldStreamingBytes.js';
import { worldContentPacksCanonicalModelID as canonical, worldContentPacksStableJSON as stable, worldContentPacksSHA, worldContentPacksVerifyManifest } from './worldContentPacksManifest.js';
import { createWorldContentPacksDownload } from './worldContentPacksDownload.js';
import { nativeRuntimeEditionIndex } from './continuingLifeIntegrationIndex.js';
import { nativeRuntimeEditionCanEnter, nativeRuntimeEditionRevision } from './continuingLifeIntegrationAccess.js';
import { nativeRuntimeEditionCommit } from './continuingLifeIntegrationCommit.js';
import { createNativeRuntimeEditionAudio } from './nativeRuntimeEditionAudio.js';
import oasisLifeReducer from '../store/slices/oasisLifeSlice.js';
import { setOpeningPosition } from '../store/slices/openingSlice.js';
import { setDemoOpeningPosition } from '../store/slices/demoSlice.js';
const hash = value => worldContentPacksSHA(new TextEncoder().encode(stable(value)));
async function selection(edition,base,ids) {
  ids=[...new Set(ids.map(canonical))].sort();if(ids.length>64)throw Error('Select at most 64 current teaching models');
  const assets=base.assets.filter(a=>a.kind==='image').map(a=>structuredClone(a)),models=[];
  for(const id of ids){const row=edition.models[id];if(!row?.en)throw Error('Retained teaching meaning is unavailable: '+id);
    if(row.wordPicture&&!assets.some(a=>a.path===row.wordPicture.path))assets.push(structuredClone(row.wordPicture));
    if(!assets.some(a=>a.path===row.path))assets.push({path:row.path,sha256:row.sha256,bytes:row.bytes,kind:'audio'});
    models.push(row);}
  const {version,...original}=base,body={...original,assets,models,bytes:assets.reduce((n,a)=>n+a.bytes,0)};
  return {...body,version:await hash(body)};
}
function exactDownloadedSelection(edition,base,m) {
  if(m?.sourceCohort!==edition.sourceCohort || m.id!==base.id || stable(m.maps)!==stable(base.maps)
    || stable(m.nativePeopleAtlas)!==stable(base.nativePeopleAtlas))return false;
  const pictures=m.assets.filter(a=>a.kind==='image');
  if(base.assets.some(a=>!pictures.some(b=>stable(a)===stable(b))))return false;
  if(pictures.some(a=>!base.assets.some(b=>stable(a)===stable(b))&&!m.models.some(row=>stable(edition.models[row.id]?.wordPicture)===stable(a))))return false;
  return m.models.every(row=>stable(row)===stable(edition.models[row.id]))
    && m.assets.filter(a=>a.kind==='audio').every(a=>m.models.some(row=>row.path===a.path&&row.sha256===a.sha256&&row.bytes===a.bytes));
}
// Reuse the one existing pack store and frozen gate/activation/bytes/lifecycle. Nothing awards learning.
export async function createNativeRuntimeEditionHost({ rawEdition, project, store, IS_DEMO,
  storage, baseURL, atomicInstalled, network=globalThis.fetch,
  offline=()=>globalThis.navigator?.onLine===false, onStatus, createAudio, urls }) {
  if(!storage?.read||!storage?.bytes||!storage?.atomic||typeof project!=='function'||atomicInstalled!==rawEdition?.sourceCohort)
    throw Error('Existing pack storage, real projection and applied atomic root binding are required');
  const edition=await nativeRuntimeEditionIndex(rawEdition),snapshot=await storage.read(),packs={};
  // A completed same-source selected download may contain extra exact model rows. Snapshot its
  // real manifest/version into this document's immutable activation index. Never forge an active pack.
  for(const [district,base]of Object.entries(edition.packs)){
    const pack=snapshot.packs[base.id];let resolved=base;
    for(const m of [pack?.active,pack?.previous])if(exactDownloadedSelection(edition,base,m)){
      await worldContentPacksVerifyManifest(m,m.version);resolved=m;break;}
    packs[district]=resolved;
  }
  const graph={places:edition.maps,packs}, context=()=>stable({mode:IS_DEMO?'demo':'normal',source:edition.sourceCohort,revision:nativeRuntimeEditionRevision(store.getState(),IS_DEMO)});
  const canEnter=id=>nativeRuntimeEditionCanEnter(edition,id,store.getState(),IS_DEMO);
  const activation=createWorldStreamingActivation({index:worldStreamingIndex(graph),sourceCohort:edition.sourceCohort,
    canEnter,context,manifestFor:row=>packs[edition.maps[row.map].district]});
  const options={sourceCohort:edition.sourceCohort,storage,baseURL,network,offline:offline(),
    canEnter:(id,state,{demo})=>nativeRuntimeEditionCanEnter(edition,id,state,demo),
    projectionRevision:nativeRuntimeEditionRevision,selectManifest:activation.selectManifest};
  const bindings=createWorldStreamingHostBindings({store,IS_DEMO,options,onStatus});
  const readBytes=(asset,request)=>createWorldStreamingBytes({...options,offline:offline()})(asset,request);
  let moment=null,disposed=false;
  const saved=()=>IS_DEMO?store.getState().demo?.opening:store.getState().opening;
  const currentMap=()=>saved()?.map;
  const allowed=id=>{
    if(disposed||!moment||!canEnter(currentMap())||!edition.models[id])return false;
    if(edition.maps[currentMap()]?.models.includes(id))return true;
    // Explicit canonical word already learned in this mode, or named by the actual open teaching moment.
    const record=saved()?.words?.[id];if(edition.models[id].meaningKind==='retained-letter-name')return Boolean((IS_DEMO?store.getState().demo?.profile:store.getState().opening?.profile)==='beginner'&&(moment.word===edition.models[id].supportWord));
    return Boolean(record?.heardAt||record?.taughtAt||record?.heard||record?.taught||moment.word===id||moment.teach===id);
  };
  const modelContext=()=>bindings.context()+stable({map:currentMap(),moment});
  const player=createNativeRuntimeEditionAudio({storage,sourceCohort:edition.sourceCohort,readBytes,offline,createAudio,urls});
  const audio=createWorldStreamingModels({audio:player,canUse:allowed,context:modelContext,
    selectManifest:async id=>{const map=currentMap(),base=edition.packs[edition.maps[map]?.district];if(!base)throw Error('No current native map');
      const pack=(await storage.read()).packs[base.id];
      for(const m of [pack?.active,pack?.previous])if(exactDownloadedSelection(edition,base,m)&&m.models.some(row=>row.id===id)){
        await worldContentPacksVerifyManifest(m,m.version);return m;}
      return selection(edition,base,[id]);}});
  return {...bindings,readBytes,edition,storage,baseURL,currentMap,
    modelChoices:()=>[...(edition.maps[currentMap()]?.models||[])].map(id=>edition.models[id]),
    isPackInUse:(id,version)=>Object.values(packs).some(m=>m.id===id&&(version===undefined||m.version===version)),
    sourceIndex:worldStreamingIndex(graph),audio,
    setMoment(value){audio.stop();moment=value?structuredClone(value):null;},
    preview(id,actions=[]){const state=store.getState();let life=state.oasisLife;
      for(const action of actions)life=oasisLifeReducer(life,action);
      return project(id,saved()?.facts||{},life,state.villageLife,state.oasisJourney);},
    sceneBindings(scene,emitReady){return {...bindings,readBytes,
      describe:(_scene,id)=>{const actions=scene.nativeRuntimeEditionActionsFor(id);
        scene.nativeRuntimeEditionExpected=nativeRuntimeEditionRevision(store.getState(),IS_DEMO);
        return {pictures:worldStreamingProjectedPictures(this.preview(id,actions))};},
      commit:(s,outcome)=>{if(!outcome||s.map?.id!==outcome.map)throw Error('Native draw outcome is missing');
        const pose=(IS_DEMO?setDemoOpeningPosition:setOpeningPosition)({map:outcome.map,position:outcome.position});
        const committed=nativeRuntimeEditionCommit(store,edition,IS_DEMO,outcome,[...(s.nativeRuntimeEditionDeferredActions||[]),pose],s.nativeRuntimeEditionExpected,atomicInstalled);
        if(committed.observerError)s.worldStreamingReadyObserverError=committed.observerError;
        s.nativeRuntimeEditionDeferredActions=[];
        try{emitReady({map:outcome.map,name:outcome.name,nativeSceneReady:true});}catch(error){s.worldStreamingReadyObserverError=error;}},
      rollback:(s,previous,receipt)=>{s.nativeRuntimeEditionDeferredActions=[];worldStreamingOpeningRollback(s,previous,receipt);s.nativeRuntimeEditionDeferredActions=[];},
    };},
    async pendingDownload(map){if(!canEnter(map))throw Error('This native journey is not ready');const base=edition.packs[edition.maps[map].district],pending=(await storage.read()).packs[base.id]?.pending?.manifest;if(!pending)return null;
      if(!exactDownloadedSelection(edition,base,pending))throw Error('An earlier unfinished download belongs to a different game edition');
      return worldContentPacksVerifyManifest(pending,pending.version);},
    async downloadManifest(map,ids=[]){if(!canEnter(map))throw Error('This native journey is not ready');
      if(ids.map(canonical).some(id=>!edition.maps[map].models.includes(id)&&!(map===currentMap()&&allowed(id))))throw Error('Voice is outside this current teaching selection');
      return selection(edition,edition.packs[edition.maps[map].district],ids);},
    createDownload(onChange,isPackInUse){return createWorldContentPacksDownload({storage,baseURL,fetch:network,onChange,isPackInUse});},
    dispose(){if(disposed)return;disposed=true;moment=null;audio.dispose();activation.dispose();},
  };
}
