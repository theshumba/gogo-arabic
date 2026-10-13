import {createProfessionDepthModel} from './professionDepthModel.js';
const controllers={normal:null,demo:null};
export function professionDepthCompletePreviewBindModel(mode,controller) {
  if(!Object.hasOwn(controllers,mode)||!controller||typeof controller.consume!=='function')throw Error('Invalid profession model connection');
  controllers[mode]?.stop();controllers[mode]=controller;
  return ()=>{if(controllers[mode]===controller)controllers[mode]=null;controller.destroy();};
}
export const professionDepthCompletePreviewModels=mode=>Object.hasOwn(controllers,mode)?controllers[mode]:null;
export function professionDepthCompletePreviewModelContext(player){
  return JSON.stringify([player?.professionDepth?.mode,player?.professionDepth?.profile,player?.professionDepth?.revision,player?.opening?.map,player?.opening?.position,player?.opening?.profile,Boolean(player?.time?.isPaused),Boolean(globalThis.document?.hidden)]);
}
export function createProfessionDepthCompletePreviewModel(audio,current,onChange=()=>{}){
  if(typeof current!=='function')throw Error('Actual profession context required');
  const native=createProfessionDepthModel(audio,(_receipt,error)=>{if(error)onChange(null,error);});let ready=null,live=true,generation=0;
  return {async hear(id){const ticket=++generation;ready=null;onChange(null);const before=current(),receipt=await native.hear(id);
    if(!live||ticket!==generation)return null;
    if(!receipt||current()!==before){native.stop();onChange(null);return null;}
    ready={id,context:before};onChange(receipt);return receipt;
  },consume(id,context=current()){if(!ready||ready.id!==id||ready.context!==context)return null;const receipt=native.consume(id);ready=null;onChange(null);return receipt;},
  stop(){generation++;ready=null;native.stop();onChange(null);},destroy(){live=false;generation++;ready=null;native.destroy();},current(){return ready&&ready.context===current()?native.current():null;}};
}
