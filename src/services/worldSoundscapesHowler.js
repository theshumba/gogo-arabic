import{Howl}from'howler';
// No global mute/volume/pos, no runtime generation. Construct only after local assets and an explicit user gesture.
export function worldSoundscapesHowlerFactory({url,loop,onload,onerror,onend}){return new Howl({src:[url],format:['wav'],loop,autoplay:false,preload:true,volume:0,pool:2,onload,onloaderror:(id,error)=>onerror(error),onplayerror:(id,error)=>onerror(error),onend});}
