import manifest from '../opening/professionDepthCompletePreviewAudioModels.json' with {type:'json'};
import {professionDepthAudioBindings} from './professionDepthAudio.js';
export const PROFESSION_DEPTH_COMPLETE_BINDINGS=professionDepthAudioBindings(manifest);
export const professionDepthCompletePreviewBinding=id=>Object.hasOwn(PROFESSION_DEPTH_COMPLETE_BINDINGS,id)?PROFESSION_DEPTH_COMPLETE_BINDINGS[id]:null;
let professionAudioOwner=null;
// At most one clip exists. It loads on an explicit Hear action and settles only
// on the real ended/error callback. No microphone, autoplay or bulk sound preload.
export function createProfessionDepthCompletePreviewAudio(nativeAudio,{AudioClass=globalThis.Audio,baseURL=import.meta.env?.BASE_URL||'/'}={}) {
  let current=null;
  const stop=()=>{const playing=current;current=null;if(professionAudioOwner===service)professionAudioOwner=null;if(playing){playing.audio.pause();playing.finish(Error('Playback stopped'));}};
  const service={stop,play(id){
    professionAudioOwner?.stop();stop();nativeAudio?.stop?.();const binding=professionDepthCompletePreviewBinding(id);
    if(!binding||typeof AudioClass!=='function')return Promise.reject(Error('This model voice is not available'));
    return new Promise((resolve,reject)=>{
      const audio=new AudioClass(baseURL+'assets/opening/audio/'+binding.file);audio.preload='none';let settled=false;
      const playing={audio,finish(error){if(settled)return;settled=true;audio.onended=null;audio.onerror=null;if(current===playing)current=null;if(professionAudioOwner===service)professionAudioOwner=null;error?reject(error):resolve();}};
      current=playing;professionAudioOwner=service;audio.onended=()=>playing.finish();audio.onerror=()=>playing.finish(Error('The model voice could not play'));
      try{Promise.resolve(audio.play()).catch(()=>playing.finish(Error('The model voice could not play')));}catch{playing.finish(Error('The model voice could not play'));}
    });
  },active(){return current?.audio||null;}};return service;
}
