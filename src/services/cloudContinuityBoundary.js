const clients=new Set();
export function cloudContinuityRegister(c){clients.add(c);return()=>clients.delete(c);}
export function cloudContinuityStopAll(){for(const c of clients)c.stop();}
// Account changes never touch the local campaign. Restore/reset disables optional pending network activity.
export const cloudContinuityObserve=()=>next=>action=>{if(['save/load','persist/REHYDRATE','persist/PURGE'].includes(action.type))cloudContinuityStopAll();return next(action);};

// This notification runs only after the existing local slot's atomic promotion succeeds.
export async function cloudContinuityLocalSaved(slot){for(const c of clients){if(!c.snapshot().account)continue;try{await c.queue(slot,{confirmed:true});}catch{/* Optional queue failures never turn a successful local save into a failed local save. */}}}
