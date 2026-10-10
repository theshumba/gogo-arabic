// Exact district-qualified audio reaches models, native words, readings and speech.
import {PALACE_PLAYER_MODULES} from './palacePlayerIntegrationRegistry.js';
export const palacePlayerAudioId=(scope,id)=>`${scope}:${id}`;
export function palacePlayerAudioRegistry(earlier,manifests){
 const registry={...earlier},local={},collisions=[],seen={};
 for(const [scope,d] of Object.entries(PALACE_PLAYER_MODULES)){
  const sources=d.sources(),manifest=manifests[scope];
  if(Object.keys(sources).sort().join('|')!==Object.keys(manifest?.clips||{}).sort().join('|'))throw Error('Incomplete exact audio: '+scope);
  local[scope]={};
  for(const [id,source] of Object.entries(sources)){
   const b=d.binding(id,manifest);if(!b)throw Error('Changed exact audio source/file binding: '+scope+':'+id);
   const qualified=palacePlayerAudioId(scope,id);if(Object.hasOwn(registry,qualified))throw Error('Qualified audio collision: '+qualified);
   registry[qualified]={...manifest.clips[id],canonicalLocalId:id,scope};local[scope][id]=qualified;
   if(seen[id])collisions.push({id,first:seen[id],second:scope,textIdentical:sources[id].ar===PALACE_PLAYER_MODULES[seen[id]].sources()[id].ar});else seen[id]=scope;
  }
 }
 return{registry,local,collisions};
}
export function palacePlayerScopedAudio(scope,audio,bindings,canonicalWords={}){
 const mapping=bindings.local?.[scope];if(!mapping||typeof audio?.play!=='function')throw Error('Exact scoped audio is unavailable.');
 return{play(id){const qualified=mapping[id];if(qualified)return audio.play(qualified);const owner=Object.values(PALACE_PLAYER_MODULES).find(d=>Object.hasOwn(d.words||{},id));if(owner)return audio.play(bindings.local[owner.key][id]);if(Object.hasOwn(canonicalWords,id))return audio.play(id);return Promise.reject(Error('Unbound model/word: '+scope+':'+id));},stop(){audio.stop?.();}};
}
// This production adapter is a guarded file-copy proposal, never a production write.
export function palacePlayerProductionAudio(bindings){return Object.fromEntries(Object.entries(bindings.registry).filter(([,c])=>c.scope).map(([id,c])=>[id,{...c,privateSourceFile:c.file,file:id.replace(':','--')+'.wav'}]));}
