// Unregistered exact private media overlay. Reused bindings never create alias rows.
import {COASTAL_VOYAGE_WORDS} from './coastalVoyageWords.js';
import {COASTAL_VOYAGE_LINES} from './coastalVoyageLines.js';
export const COASTAL_VOYAGE_AUDIO_REUSES={caRepeatMale:'caRepeatMale',caRepeatFemale:'caRepeatFemale',mhUnderstood:'mhUnderstood'};
export const coastalVoyageAudioSources=()=>({...COASTAL_VOYAGE_WORDS,...COASTAL_VOYAGE_LINES});
export function coastalVoyageAudioBinding(id,manifest){
 const source=coastalVoyageAudioSources()[id],clip=manifest?.clips?.[id],canonical=COASTAL_VOYAGE_AUDIO_REUSES[id]||id;
 if(!source||!clip||clip.ar!==source.ar||clip.en!==source.en||clip.source!==source.source||clip.canonicalAudioId!==canonical||clip.review!=='pending-native-review'||clip.nativeHumanRecording!==false||!/^[a-f0-9]{64}$/.test(clip.sha256)||!Number.isFinite(clip.seconds)||clip.seconds<=0)return null;
 if(COASTAL_VOYAGE_AUDIO_REUSES[id] ? clip.generatedForVoyage!==false||!clip.reusedFrom||!clip.reusedSource : clip.generatedForVoyage!==true||clip.reusedFrom)return null;
 return {audioId:canonical,file:clip.file,sha256:clip.sha256,ar:source.ar,en:source.en,source:source.source,reusedSource:clip.reusedSource||null,nativeHumanRecording:false,review:clip.review};
}
export function coastalVoyageAudioOverlay(earlier,manifest){
 const sources=coastalVoyageAudioSources(),overlay={...earlier},bindings={};
 if(Object.keys(manifest?.clips||{}).sort().join('|')!==Object.keys(sources).sort().join('|'))throw Error('Incomplete Voyage audio manifest');
 for(const id of Object.keys(sources)){
  const binding=coastalVoyageAudioBinding(id,manifest),clip=manifest.clips[id];if(!binding)throw Error('Invalid Voyage audio binding: '+id);
  if(COASTAL_VOYAGE_AUDIO_REUSES[id]){
   const prior=earlier[binding.audioId];if(!prior||prior.ar!==binding.ar||prior.en!==binding.en||prior.source!==clip.reusedSource||prior.sha256!==binding.sha256)throw Error('Earlier exact clip guard differs: '+id);
  }else{
   if(Object.hasOwn(earlier,id))throw Error('Voyage audio ID collision: '+id);overlay[id]={...clip};
  }
  bindings[id]=binding;
 }
 return {overlay,bindings};
}
