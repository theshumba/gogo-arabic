// Unregistered exact private media overlay. Reused bindings never create alias rows.
import {COASTAL_BOATYARD_WORDS} from './coastalBoatyardWords.js';
import {COASTAL_BOATYARD_LINES} from './coastalBoatyardLines.js';
export const COASTAL_BOATYARD_AUDIO_REUSES={cbRepeatMale:'caRepeatMale',cbRepeatFemale:'caRepeatFemale',cbUnderstood:'mhUnderstood'};
export const coastalBoatyardAudioSources=()=>({...COASTAL_BOATYARD_WORDS,...COASTAL_BOATYARD_LINES});
export function coastalBoatyardAudioBinding(id,manifest){
 const source=coastalBoatyardAudioSources()[id],clip=manifest?.clips?.[id],canonical=COASTAL_BOATYARD_AUDIO_REUSES[id]||id;
 if(!source||!clip||clip.ar!==source.ar||clip.en!==source.en||clip.source!==source.source||clip.canonicalAudioId!==canonical||clip.review!=='pending-native-review'||clip.nativeHumanRecording!==false||!/^[a-f0-9]{64}$/.test(clip.sha256)||!Number.isFinite(clip.seconds)||clip.seconds<=0)return null;
 if(COASTAL_BOATYARD_AUDIO_REUSES[id] ? clip.generatedForBoatyard!==false||!clip.reusedFrom||!clip.reusedSource : clip.generatedForBoatyard!==true||clip.reusedFrom)return null;
 return {audioId:canonical,file:clip.file,sha256:clip.sha256,ar:source.ar,en:source.en,source:source.source,reusedSource:clip.reusedSource||null,nativeHumanRecording:false,review:clip.review};
}
export function coastalBoatyardAudioOverlay(earlier,manifest){
 const sources=coastalBoatyardAudioSources(),overlay={...earlier},bindings={};
 if(Object.keys(manifest?.clips||{}).sort().join('|')!==Object.keys(sources).sort().join('|'))throw Error('Incomplete Boatyard audio manifest');
 for(const id of Object.keys(sources)){
  const binding=coastalBoatyardAudioBinding(id,manifest),clip=manifest.clips[id];if(!binding)throw Error('Invalid Boatyard audio binding: '+id);
  if(COASTAL_BOATYARD_AUDIO_REUSES[id]){
   const prior=earlier[binding.audioId];if(!prior||prior.ar!==binding.ar||prior.en!==binding.en||prior.source!==clip.reusedSource||prior.sha256!==binding.sha256)throw Error('Earlier exact clip guard differs: '+id);
  }else{
   if(Object.hasOwn(earlier,id))throw Error('Boatyard audio ID collision: '+id);overlay[id]={...clip};
  }
  bindings[id]=binding;
 }
 return {overlay,bindings};
}
