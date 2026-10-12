import {cloudContinuityNormal,cloudContinuitySlot} from './cloudContinuityPolicy.js';
import {cloudContinuityRegister} from './cloudContinuityBoundary.js';
import {cloudSnapshotContinuationController} from './worldProgressMigrationProtocolController.js';
import {cloudSnapshotContinuationStorage} from './worldProgressMigrationProtocolStorage.js';
import {cloudSnapshotContinuationTransport} from './worldProgressMigrationProtocolTransport.js';
import {createWorldProgressAfterEndingPolicy} from './worldProgressAfterEndingPolicy.js';
import {worldProgressAfterEndingSave} from './worldProgressAfterEndingSave.js';

export function worldProgressAfterEndingRequireApplied(policy){
  if(policy.scope.sourceFixture||policy.scope.appliedSource?.actualSourceApplicationObserved!==true)
    throw Error('The exact actual ending source application is required; source fixtures cannot enable a client or service');
  return policy;
}
// Import and construction perform no account, storage, listener or network action.
export async function createWorldProgressAfterEndingClient({schema,mode='normal',transport,transportOptions={},indexedDB,scopedSlots,name='cloudSnapshotContinuation-after-ending-normal',crypto=globalThis.crypto}={}){
  cloudContinuityNormal(mode);
  const policy=worldProgressAfterEndingRequireApplied(await createWorldProgressAfterEndingPolicy({schema,crypto}));
  const storage=cloudSnapshotContinuationStorage({mode,indexedDB,name,progressPolicy:policy,crypto}),prepared=new Map();
  const save=worldProgressAfterEndingSave({mode,storage:scopedSlots,policy,prepared});
  const native=cloudSnapshotContinuationController({mode,transport:transport||cloudSnapshotContinuationTransport({mode,...transportOptions,progressPolicy:policy}),storage,save,sourceCohort:policy.scope.registrySHA256,crypto,progressPolicy:policy});
  let epoch=0,closed=false;
  const stop=()=>{epoch++;prepared.clear();native.stop();};
  const controller={...native,stop,connect:async options=>{stop();return native.connect(options);},dispose(){stop();native.dispose();}};
  const unregister=cloudContinuityRegister(controller);
  return{
    controller,storage,save,policy,connect:options=>controller.connect(options),stop,
    async prepare(n,{confirmed=false,expectedRaw}={}){
      if(closed)throw Error('Ending migration client is closed');cloudContinuitySlot(n);
      if(!confirmed)throw Error('Confirm retaining the original and preparing this exact ending copy');
      const account=controller.snapshot().account,g=epoch,raw=save.read(n);
      if(!account)throw Error('Choose the existing optional account first');
      if(!raw||expectedRaw!==undefined&&expectedRaw!==raw)throw Error('The exact current manual ending slot is required');
      const migration=await policy.prepare(raw,{confirmed:true}),live=()=>!closed&&g===epoch&&controller.snapshot().account===account&&save.read(n)===raw;
      if(!live())throw Error('Ending migration account or manual slot changed');
      const row=await storage.migrationPrepare(account,n,raw,migration.payload,migration.receipt,live);
      if(!live())throw Error('Late ending preparation ignored; original retained');
      if(prepared.size>=3&&!prepared.has(raw))throw Error('The three-slot ending preparation cache is full');
      prepared.set(raw,row);return migration.receipt;
    },
    async restorePreparation(n){
      cloudContinuitySlot(n);if(closed)throw Error('Ending migration client is closed');
      const account=controller.snapshot().account,g=epoch,raw=save.read(n);
      if(!account||!raw)throw Error('Verified account and exact ending slot required');
      const row=await storage.migrationPrepared(account,n,raw);
      if(g!==epoch||controller.snapshot().account!==account||save.read(n)!==raw)throw Error('Late ending preparation restore ignored');
      if(!row)throw Error('No retained exact ending preparation for this slot');policy.project(row.payload);
      if(prepared.size>=3&&!prepared.has(raw))throw Error('The three-slot ending preparation cache is full');
      prepared.set(raw,row);return row.receipt;
    },
    async close(){if(closed)return;closed=true;stop();unregister();controller.dispose();await storage.close();},
    configuredServiceAcceptance:false,
  };
}
