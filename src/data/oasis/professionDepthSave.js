import {validateProfessionDepth} from './professionDepthState.js';
// Receives actual native buildBackup/readBackup functions, no second save format.
export function professionDepthBackup(root,nativeBuildBackup,{mode='normal'}={}){validateProfessionDepth(root.professionDepth,{mode});return nativeBuildBackup(root);}
export function professionDepthRestore(text,nativeReadBackup,{mode='normal'}={}){const decoded=nativeReadBackup(text);if(decoded.mode!==mode)throw Error('Profession normal/demo backups stay separate');const root=decoded.data;validateProfessionDepth(root.professionDepth,{mode});return root;}
export function professionDepthWrite(storage,key,text){const old=storage.getItem(key);try{JSON.parse(text);storage.setItem(key+'_pending',text);if(storage.getItem(key+'_pending')!==text)throw Error('Save readback failed');storage.setItem(key,text);return {saved:true};}catch(error){return {saved:false,error:error.message,previous:old};}}
