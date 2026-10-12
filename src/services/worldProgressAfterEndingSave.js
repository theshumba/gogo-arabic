import {cloudContinuityNormal,cloudContinuitySlot,cloudContinuityBound,cloudContinuityLimits as L} from './cloudContinuityPolicy.js';

export function worldProgressAfterEndingSave({mode='normal',storage,policy,prepared}={}){
  cloudContinuityNormal(mode);
  if(!storage?.getItem||!storage.setItem||!storage.removeItem||!policy?.validatePublicBackup||!prepared?.get)
    throw Error('Exact ending policy, mode-scoped manual slots and preparation cache are required');
  return{
    read(n){cloudContinuitySlot(n);return storage.getItem('gogo_save_'+n);},
    original(raw){cloudContinuityBound(raw,L.localBytes);policy.validatePublicBackup(raw);return raw;},
    compare:raw=>policy.compare(raw),
    project(raw){
      try{return policy.project(raw);}catch(error){const row=prepared.get(raw);if(!row)throw Error('Explicitly retain and prepare this exact ending slot before sending it');
        if(row.original!==raw)throw Error('The retained preparation belongs to a different original');return policy.project(row.payload);}
    },
    write(n,payload,expected){
      cloudContinuitySlot(n);policy.payload(payload);policy.validatePublicBackup(payload);
      const key='gogo_save_'+n,pending='worldProgressAfterEnding_pending_'+n;
      if(storage.getItem(key)!==expected)throw Error('Original manual ending slot changed before explicit choice');
      try{
        storage.setItem(pending,payload);if(storage.getItem(pending)!==payload)throw Error('Complete ending bytes did not round-trip');
        if(storage.getItem(key)!==expected)throw Error('Manual ending slot changed before promotion');storage.setItem(key,payload);
      }finally{storage.removeItem(pending);}return payload;
    },
  };
}
