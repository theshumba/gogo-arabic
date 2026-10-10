import {validateWorldAccessPreferences} from './worldAccessPreferences.js';
export function worldAccessValidateSave(root,{demo=false}={}){validateWorldAccessPreferences(root.worldAccess);if(demo&&root.demo)validateWorldAccessPreferences(root.demo.worldAccess);return root;}
export function worldAccessBackup(root,nativeBuild,{demo=false}={}){worldAccessValidateSave(root,{demo});return nativeBuild(root);}
export function worldAccessRestore(root,text,nativeRead,{demo=false}={}){try{const save=nativeRead(text);if(save.mode!==(demo?'demo':'normal'))return root;const data=worldAccessValidateSave(save.data,{demo});return demo?{...root,demo:{...root.demo,...data.demo}}:data;}catch{return root;}}
