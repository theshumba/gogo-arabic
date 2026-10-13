import {PALACE_COUNCIL_WORDS} from './palaceCouncilWords.js';
import {PALACE_COUNCIL_LINES} from './palaceCouncilLines.js';
export const palaceCouncilAudioSources=()=>({...PALACE_COUNCIL_WORDS,...PALACE_COUNCIL_LINES});
// Manifest data never substitutes for actual playback. The screen records hearing only on resolution.
export function palaceCouncilAudioBinding(id,manifest){
 const source=palaceCouncilAudioSources()[id],clip=manifest?.clips?.[id];
 if(!source||!clip||clip.ar!==source.ar||clip.en!==source.en||clip.source!==source.source||clip.review!=='pending-native-review'||clip.nativeHumanRecording!==false||clip.generatedForPalaceCouncil!==true||!/^[a-f0-9]{64}$/.test(clip.sha256)||!Number.isFinite(clip.seconds)||clip.seconds<=0||typeof clip.file!=='string'||clip.file!=='.local/palaceCouncil/audio/'+(id==='iqtirah'?'palaceCouncilProposal':id==='pcoKeepQuestion'?'pcKeepQuestion':id==='pcoRepeat'?'pcRepeat':id)+'.wav')return null;
 return {audioId:id,file:clip.file,sha256:clip.sha256,ar:source.ar,en:source.en,source:source.source,review:clip.review,nativeHumanRecording:false};
}
export function palaceCouncilAudioOverlay(earlier,manifest){
 const source=palaceCouncilAudioSources();if(Object.keys(manifest?.clips||{}).sort().join('|')!==Object.keys(source).sort().join('|'))throw Error('Incomplete Palace Council audio manifest.');
 const overlay={...earlier},bindings={};for(const id of Object.keys(source)){const binding=palaceCouncilAudioBinding(id,manifest);if(!binding||Object.hasOwn(earlier,id))throw Error('Invalid or conflicting Palace Council audio: '+id);overlay[id]={...manifest.clips[id]};bindings[id]=binding;}return {overlay,bindings};
}
