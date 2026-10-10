import {PALACE_CHANCERY_WORDS} from './palaceChanceryWords.js';
import {PALACE_CHANCERY_LINES} from './palaceChanceryLines.js';
export const palaceChanceryAudioSources=()=>({...PALACE_CHANCERY_WORDS,...PALACE_CHANCERY_LINES});
// Manifest data never substitutes for actual playback. The screen records hearing only on resolution.
export function palaceChanceryAudioBinding(id,manifest){
 const source=palaceChanceryAudioSources()[id],clip=manifest?.clips?.[id];
 if(!source||!clip||clip.ar!==source.ar||clip.en!==source.en||clip.source!==source.source||clip.review!=='pending-native-review'||clip.nativeHumanRecording!==false||clip.generatedForPalaceChancery!==true||!/^[a-f0-9]{64}$/.test(clip.sha256)||!Number.isFinite(clip.seconds)||clip.seconds<=0||typeof clip.file!=='string'||clip.file!=='.local/palaceChancery/audio/'+id+'.wav')return null;
 return {audioId:id,file:clip.file,sha256:clip.sha256,ar:source.ar,en:source.en,source:source.source,review:clip.review,nativeHumanRecording:false};
}
export function palaceChanceryAudioOverlay(earlier,manifest){
 const source=palaceChanceryAudioSources();if(Object.keys(manifest?.clips||{}).sort().join('|')!==Object.keys(source).sort().join('|'))throw Error('Incomplete Letter Chancery audio manifest.');
 const overlay={...earlier},bindings={};for(const id of Object.keys(source)){const binding=palaceChanceryAudioBinding(id,manifest);if(!binding||Object.hasOwn(earlier,id))throw Error('Invalid or conflicting Letter Chancery audio: '+id);overlay[id]={...manifest.clips[id]};bindings[id]=binding;}return {overlay,bindings};
}
