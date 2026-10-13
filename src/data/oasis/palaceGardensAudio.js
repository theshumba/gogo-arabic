import {PALACE_GARDENS_WORDS} from './palaceGardensWords.js';
import {PALACE_GARDENS_LINES} from './palaceGardensLines.js';
export const palaceGardensAudioSources=()=>({...PALACE_GARDENS_WORDS,...PALACE_GARDENS_LINES});
// Manifest data never substitutes for actual playback. The screen records hearing only on resolution.
export function palaceGardensAudioBinding(id,manifest){
 const source=palaceGardensAudioSources()[id],clipID=id==='siyana'?'palaceGardensMaintenance':id,clip=manifest?.clips?.[clipID];
 if(!source||!clip||clip.ar!==source.ar||clip.en!==source.en||clip.source!==source.source||clip.review!=='pending-native-review'||clip.nativeHumanRecording!==false||clip.generatedForPalaceGardens!==true||!/^[a-f0-9]{64}$/.test(clip.sha256)||!Number.isFinite(clip.seconds)||clip.seconds<=0||typeof clip.file!=='string'||clip.file!=='.local/palaceGardens/audio/'+clipID+'.wav')return null;
 return {audioId:id,file:clip.file,sha256:clip.sha256,ar:source.ar,en:source.en,source:source.source,review:clip.review,nativeHumanRecording:false};
}
export function palaceGardensAudioOverlay(earlier,manifest){
 const source=palaceGardensAudioSources();if(Object.keys(manifest?.clips||{}).map(id=>id==='palaceGardensMaintenance'?'siyana':id).sort().join('|')!==Object.keys(source).sort().join('|'))throw Error('Incomplete Palace Gardens audio manifest.');
 const overlay={...earlier},bindings={};for(const id of Object.keys(source)){const binding=palaceGardensAudioBinding(id,manifest);if(!binding||Object.hasOwn(earlier,id)&&id!=='siyana')throw Error('Invalid or conflicting Palace Gardens audio: '+id);if(id==='siyana'&&Object.hasOwn(earlier,id)){if(earlier[id].ar!==source[id].ar||earlier[id].en!==source[id].en)throw Error('Mismatched canonical maintenance voice.');bindings[id]={...binding,audioId:'siyana',canonicalReuse:true};}else{overlay[id]={...manifest.clips[id]};bindings[id]=binding;}}return {overlay,bindings};
}
