import {PALACE_AUDIENCE_WORDS} from './palaceAudienceWords.js';
import {PALACE_AUDIENCE_LINES} from './palaceAudienceLines.js';
export const palaceAudienceAudioSources=()=>({...PALACE_AUDIENCE_WORDS,...PALACE_AUDIENCE_LINES});
// Manifest data never substitutes for actual playback. The screen records hearing only on resolution.
export function palaceAudienceAudioBinding(id,manifest){
 const source=palaceAudienceAudioSources()[id],clip=manifest?.clips?.[id];
 if(!source||!clip||clip.ar!==source.ar||clip.en!==source.en||clip.source!==source.source||clip.review!=='pending-native-review'||clip.nativeHumanRecording!==false||clip.generatedForPalaceAudience!==true||!/^[a-f0-9]{64}$/.test(clip.sha256)||!Number.isFinite(clip.seconds)||clip.seconds<=0||typeof clip.file!=='string'||clip.file!=='.local/palaceAudience/audio/'+({tasalsul:'palaceAudienceSequence',itar:'palaceAudienceFrame',maqsid:'palaceAudiencePurpose',pauKeep:'paKeep',pauErase:'paErase'}[id]||id)+'.wav')return null;
 return {audioId:id,file:clip.file,sha256:clip.sha256,ar:source.ar,en:source.en,source:source.source,review:clip.review,nativeHumanRecording:false};
}
export function palaceAudienceAudioOverlay(earlier,manifest){
 const source=palaceAudienceAudioSources();if(Object.keys(manifest?.clips||{}).sort().join('|')!==Object.keys(source).sort().join('|'))throw Error('Incomplete Palace Audience audio manifest.');
 const overlay={...earlier},bindings={};for(const id of Object.keys(source)){const binding=palaceAudienceAudioBinding(id,manifest);if(!binding||Object.hasOwn(earlier,id))throw Error('Invalid or conflicting Palace Audience audio: '+id);overlay[id]={...manifest.clips[id]};bindings[id]=binding;}return {overlay,bindings};
}
