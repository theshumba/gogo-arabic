// Unregistered exact private media overlay. Reused bindings never create alias rows.
import {COASTAL_DELIVERIES_WORDS} from './coastalDeliveriesWords.js';
import {COASTAL_DELIVERIES_LINES} from './coastalDeliveriesLines.js';
export const COASTAL_DELIVERIES_AUDIO_REUSES={caRepeatMale:'caRepeatMale',caRepeatFemale:'caRepeatFemale',mhUnderstood:'mhUnderstood'};
export const coastalDeliveriesAudioSources=()=>({...COASTAL_DELIVERIES_WORDS,...COASTAL_DELIVERIES_LINES});
export function coastalDeliveriesAudioBinding(id,manifest){
 const source=coastalDeliveriesAudioSources()[id],clip=manifest?.clips?.[id],canonical=COASTAL_DELIVERIES_AUDIO_REUSES[id]||id;
 if(!source||!clip||clip.ar!==source.ar||clip.en!==source.en||clip.source!==source.source||clip.canonicalAudioId!==canonical||clip.review!=='pending-native-review'||clip.nativeHumanRecording!==false||!/^[a-f0-9]{64}$/.test(clip.sha256)||!Number.isFinite(clip.seconds)||clip.seconds<=0)return null;
 if(COASTAL_DELIVERIES_AUDIO_REUSES[id] ? clip.generatedForDeliveries!==false||!clip.reusedFrom||!clip.reusedSource : clip.generatedForDeliveries!==true||clip.reusedFrom)return null;
 return {audioId:canonical,file:clip.file,sha256:clip.sha256,ar:source.ar,en:source.en,source:source.source,reusedSource:clip.reusedSource||null,nativeHumanRecording:false,review:clip.review};
}
export function coastalDeliveriesAudioOverlay(earlier,manifest){
 const sources=coastalDeliveriesAudioSources(),overlay={...earlier},bindings={};
 if(Object.keys(manifest?.clips||{}).sort().join('|')!==Object.keys(sources).sort().join('|'))throw Error('Incomplete Deliveries audio manifest');
 for(const id of Object.keys(sources)){
  const binding=coastalDeliveriesAudioBinding(id,manifest),clip=manifest.clips[id];if(!binding)throw Error('Invalid Deliveries audio binding: '+id);
  if(COASTAL_DELIVERIES_AUDIO_REUSES[id]){
   const prior=earlier[binding.audioId];if(!prior||prior.ar!==binding.ar||prior.en!==binding.en||prior.source!==clip.reusedSource||prior.sha256!==binding.sha256)throw Error('Earlier exact clip guard differs: '+id);
  }else{
   if(Object.hasOwn(earlier,id))throw Error('Deliveries audio ID collision: '+id);overlay[id]={...clip};
  }
  bindings[id]=binding;
 }
 return {overlay,bindings};
}
