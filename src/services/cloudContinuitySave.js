import { readBackup } from './saveManager.js';
import { PLAY_MODE, gameStorage } from './playMode.js';
import { cloudContinuityNormal, cloudContinuityProject, cloudContinuityPayload, cloudContinuitySlot } from './cloudContinuityPolicy.js';
export function cloudContinuityValidateSave(payload){cloudContinuityNormal(PLAY_MODE);cloudContinuityPayload(payload);return readBackup(payload);}
export function cloudContinuitySaveBridge({mode=PLAY_MODE,storage=gameStorage,validate=cloudContinuityValidateSave}={}){
 cloudContinuityNormal(mode);
 return {
  read(slot){cloudContinuitySlot(slot);return storage.getItem('gogo_save_'+slot);},
  project(raw){const p=cloudContinuityProject(raw);validate(p);return p;},
  // Called only after explicit Keep cloud. Compare bytes again after asynchronous backup persistence.
  write(slot,payload,expected){cloudContinuitySlot(slot);validate(payload);const key='gogo_save_'+slot,pending='cloudContinuity_slot_'+slot+'_pending';if(storage.getItem(key)!==expected)throw Error('The local slot changed. Compare the two saves again.');
   try{storage.setItem(pending,payload);if(storage.getItem(pending)!==payload)throw Error('The cloud save did not round-trip locally.');if(storage.getItem(key)!==expected)throw Error('The local slot changed. Compare again.');storage.setItem(key,payload);}finally{try{storage.removeItem(pending);}catch{}}
   return payload;
  },
  // Import into a manual slot only. Applying it to the live game stays the existing explicit Load action.
 };
}

export function cloudContinuityExportRetained(raw){const p=JSON.parse(raw);const text=JSON.stringify({format:'gogo-arabic-save',...p});readBackup(text);return text;}
