import {createWorldStreamingCache} from './worldStreamingCache.js';
import {createWorldStreamingPhaserLoader} from './worldStreamingPhaserLoader.js';
import {createWorldStreamingGate} from './worldStreamingGate.js';
import {worldStreamingNativeScene} from './worldStreamingNative.js';
import {worldStreamingContinuationDisplays} from './worldStreamingContinuationDisplays.js';
import {worldStreamingIntegrationSelection} from './worldStreamingIntegrationSelection.js';
import {createWorldStreamingIntegrationURLs} from './worldStreamingIntegrationURLs.js';
export function createWorldStreamingIntegrationOpening(scene,host){
 const urls=createWorldStreamingIntegrationURLs(),cache=createWorldStreamingCache({textures:scene.textures,limits:host.limits}),loader=createWorldStreamingPhaserLoader({scene,cache,readBytes:host.readBytes,sourceCohort:host.sourceCohort,limits:host.limits,select:worldStreamingIntegrationSelection,objectURLs:urls});
 const rows=[];let disposed=false;
 const observe=detail=>{if(rows.length===256)rows.shift();const row={...detail,sourceCohort:host.sourceCohort,declaredPictureLedger:cache.inspect(),temporaryURLs:urls.inspect(),loaderListeners:{complete:scene.load.listenerCount('complete'),filecomplete:scene.load.listenerCount('filecomplete'),loaderror:scene.load.listenerCount('loaderror')}};rows.push(row);try{scene.sys.events.emit('world-streaming-integration',row);}catch{/* A measurement observer cannot change a committed place. */}};
 const gate=createWorldStreamingGate({loader,cache,selectManifest:host.selectManifest,canEnter:host.canEnter,context:host.context,describe:host.describe,draw:(s,id,position)=>s.enterPrepared(id,position),
  validate:(s,receipt)=>{const result=worldStreamingNativeScene(s,receipt);worldStreamingContinuationDisplays(s,receipt);return result;},commit:host.commit,rollback:host.rollback,
  onStatus:status=>{if(status.phase==='loading'){host.stopModels?.();scene.worldAccess?.clear?.();}host.onStatus?.(status);observe(status);}});
 const destroyDisplays=()=>{for(const display of scene.displays||[])display.destroy();scene.displays=[];scene.objectArts?.clear();scene.peopleArts?.clear();};
 return {gate,loader,cache,urls,cancel:()=>gate.cancel(),inspect:()=>({disposed,current:gate.current()?.receipt||null,cache:cache.inspect(),ownedKeys:[...cache.owned().keys()].sort(),urls:urls.inspect(),observations:rows.slice()}),
  async destroy(){if(disposed)return;disposed=true;scene.worldStreamingDisposed=true;host.stopModels?.();await gate.cancel();destroyDisplays();try{await gate.destroy();}finally{urls.close();observe({phase:'disposed',ownedDisplays:scene.displays.length});}}};
}
