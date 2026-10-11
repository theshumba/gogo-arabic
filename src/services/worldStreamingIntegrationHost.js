import {createNativeRuntimeEditionHost} from './nativeRuntimeEditionHost.js';
import {worldStreamingIntegrationPictures} from './worldStreamingIntegrationSelection.js';
import {createWorldStreamingIntegrationAudio} from './worldStreamingIntegrationAudio.js';
// Real native store/access/atomic commit/verified pack bytes stay in the frozen host.
export async function createWorldStreamingIntegrationHost(options){
 const modelURLs=new Map(),modelURLAPI=options.urls||URL,create=options.createAudio||(url=>new Audio(url));
 const releaseModels=()=>{for(const [url,{node,done}]of modelURLs){node?.pause();node.removeEventListener?.('ended',done);node.removeEventListener?.('error',done);modelURLAPI.revokeObjectURL(url);}modelURLs.clear();};
 const trackedAudio=url=>{if(modelURLs.size){modelURLAPI.revokeObjectURL(url);throw Error('Only one owned canonical model may play');}let node;try{node=create(url);}catch(error){modelURLAPI.revokeObjectURL(url);throw error;}const done=()=>{if(modelURLs.delete(url))modelURLAPI.revokeObjectURL(url);node.removeEventListener?.('ended',done);node.removeEventListener?.('error',done);};modelURLs.set(url,{node,done});node.addEventListener?.('ended',done,{once:true});node.addEventListener?.('error',done,{once:true});return node;};
 const actual=await createNativeRuntimeEditionHost({...options,createAudio:trackedAudio}),audio=createWorldStreamingIntegrationAudio({audio:actual.audio,models:actual.edition.models,onStop:releaseModels});let closed=false;
 const preview=(scene,id)=>actual.preview(id,scene.nativeRuntimeEditionActionsFor(id));
 const stopModels=()=>{audio.stop();releaseModels();};
 return {...actual,audio:{...audio,stop:stopModels},setMoment(value){stopModels();actual.setMoment(value);},modelLifetime:()=>({ownedModelURLs:modelURLs.size,...audio.inspect()}),
  sceneBindings(scene,emitReady){const before=actual.sceneBindings(scene,emitReady);return {...before,stopModels,describe:(s,id)=>{before.describe(s,id);const map=preview(s,id),manifest=actual.edition.packs[actual.edition.maps[id].district];return {pictures:worldStreamingIntegrationPictures(map,s.worldStreamingIntegrationPictureHints(id),manifest)};}};},
  requiresPictures(scene,projected){const manifest=actual.edition.packs[actual.edition.maps[projected.id].district],keys=worldStreamingIntegrationPictures(projected,scene.worldStreamingIntegrationPictureHints(projected.id),manifest);return keys.some(key=>!scene.worldStreaming?.cache.assertBinding(manifest.assets.find(a=>a.key===key)));},
  dispose(){if(closed)return;closed=true;audio.dispose();releaseModels();actual.dispose();}};
}
