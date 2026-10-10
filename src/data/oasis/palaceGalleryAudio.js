import {PALACE_GALLERY_WORDS} from './palaceGalleryWords.js';
import {PALACE_GALLERY_LINES} from './palaceGalleryLines.js';
export const palaceGalleryAudioSources=()=>({...PALACE_GALLERY_WORDS,...PALACE_GALLERY_LINES});
// Manifest data never substitutes for actual playback. The screen records hearing only on resolution.
export function palaceGalleryAudioBinding(id,manifest){
 const source=palaceGalleryAudioSources()[id],clip=manifest?.clips?.[id];
 if(!source||!clip||clip.ar!==source.ar||clip.en!==source.en||clip.source!==source.source||clip.review!=='pending-native-review'||clip.nativeHumanRecording!==false||clip.generatedForPalaceGallery!==true||!/^[a-f0-9]{64}$/.test(clip.sha256)||!Number.isFinite(clip.seconds)||clip.seconds<=0||typeof clip.file!=='string'||clip.file!=='.local/palaceGallery/audio/'+id+'.wav')return null;
 return {audioId:id,file:clip.file,sha256:clip.sha256,ar:source.ar,en:source.en,source:source.source,review:clip.review,nativeHumanRecording:false};
}
export function palaceGalleryAudioOverlay(earlier,manifest){
 const source=palaceGalleryAudioSources();if(Object.keys(manifest?.clips||{}).sort().join('|')!==Object.keys(source).sort().join('|'))throw Error('Incomplete Reading Gallery audio manifest.');
 const overlay={...earlier},bindings={};for(const id of Object.keys(source)){const binding=palaceGalleryAudioBinding(id,manifest);if(!binding||Object.hasOwn(earlier,id))throw Error('Invalid or conflicting Reading Gallery audio: '+id);overlay[id]={...manifest.clips[id]};bindings[id]=binding;}return {overlay,bindings};
}
