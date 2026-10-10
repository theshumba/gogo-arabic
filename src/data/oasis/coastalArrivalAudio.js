// Private media binding only. No production audio import or native voice approval.
import {COASTAL_ARRIVAL_WORDS} from './coastalArrivalWords.js';
import {COASTAL_ARRIVAL_LINES} from './coastalArrivalLines.js';
export const coastalArrivalAudioSources=()=>({...COASTAL_ARRIVAL_WORDS,...COASTAL_ARRIVAL_LINES});
export function coastalArrivalAudioBinding(id,manifest){
 const source=coastalArrivalAudioSources()[id],clip=manifest?.clips?.[id];
 if(!source||!clip||clip.ar!==source.ar||clip.en!==source.en||clip.source!==source.source||
  clip.review!=='pending-native-review'||clip.nativeHumanRecording!==false||
  !/^[a-f0-9]{64}$/.test(clip.sha256)||!Number.isFinite(clip.seconds)||clip.seconds<=0)return null;
 if(clip.reusedFrom&&(!clip.canonicalAudioId||!clip.reusedSource||clip.generatedForArrival!==false))return null;
 return {audioId:clip.canonicalAudioId||id,file:clip.file,sha256:clip.sha256,ar:source.ar,en:source.en,
  source:source.source,reusedSource:clip.reusedSource||null,review:clip.review,nativeHumanRecording:false};
}
export function coastalArrivalAudioOverlay(earlier,manifest){
 const source=coastalArrivalAudioSources();
 if(Object.keys(manifest?.clips||{}).sort().join('|')!==Object.keys(source).sort().join('|'))throw Error('Incomplete Arrival audio manifest');
 const overlay={...earlier},bindings={};
 for(const id of Object.keys(source)){
  const clip=manifest.clips[id],binding=coastalArrivalAudioBinding(id,manifest);
  if(!binding)throw Error('Invalid Arrival audio binding: '+id);
  if(clip.reusedFrom){
   const prior=earlier[binding.audioId];
   if(!prior||prior.ar!==binding.ar||prior.en!==binding.en||prior.source!==clip.reusedSource||prior.sha256!==binding.sha256)throw Error('Earlier clip guard differs: '+id);
  }else{
   if(Object.hasOwn(earlier,id)||clip.generatedForArrival!==true)throw Error('Arrival audio ID collision: '+id);
   overlay[id]={...clip};
  }
  bindings[id]=binding;
 }
 return {overlay,bindings};
}
