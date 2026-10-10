import {PALACE_ARRIVAL_WORDS} from './palaceArrivalWords.js';
import {PALACE_ARRIVAL_LINES} from './palaceArrivalLines.js';
export const palaceArrivalAudioSources=()=>({...PALACE_ARRIVAL_WORDS,...PALACE_ARRIVAL_LINES});
// Manifest data never substitutes for actual playback. The screen records hearing only on resolution.
export function palaceArrivalAudioBinding(id,manifest){
 const source=palaceArrivalAudioSources()[id],clip=manifest?.clips?.[id];
 if(!source||!clip||clip.ar!==source.ar||clip.en!==source.en||clip.source!==source.source||clip.review!=='pending-native-review'||clip.nativeHumanRecording!==false||clip.generatedForPalaceArrival!==true||!/^[a-f0-9]{64}$/.test(clip.sha256)||!Number.isFinite(clip.seconds)||clip.seconds<=0||typeof clip.file!=='string'||clip.file!=='.local/palaceArrival/audio/'+id+'.wav')return null;
 return {audioId:id,file:clip.file,sha256:clip.sha256,ar:source.ar,en:source.en,source:source.source,review:clip.review,nativeHumanRecording:false};
}
export function palaceArrivalAudioOverlay(earlier,manifest){
 const source=palaceArrivalAudioSources();if(Object.keys(manifest?.clips||{}).sort().join('|')!==Object.keys(source).sort().join('|'))throw Error('Incomplete Palace Arrival audio manifest.');
 const overlay={...earlier},bindings={};for(const id of Object.keys(source)){const binding=palaceArrivalAudioBinding(id,manifest);if(!binding||Object.hasOwn(earlier,id))throw Error('Invalid or conflicting Palace Arrival audio: '+id);overlay[id]={...manifest.clips[id]};bindings[id]=binding;}return {overlay,bindings};
}
