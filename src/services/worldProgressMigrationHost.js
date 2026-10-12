import {cloudContinuityBackend,cloudContinuityHandlers} from '../../server/src/services/cloudContinuityBackend.js';
import {cloudSnapshotContinuationGateway,cloudSnapshotContinuationLegacyRepository} from './cloudSnapshotContinuationGateway.js';
import {cloudSnapshotContinuationBackend} from './worldProgressMigrationProtocolBackend.js';
import {cloudSnapshotContinuationRoutes} from './worldProgressMigrationProtocolRoutes.js';
import {cloudDurableRepositoryValidate,CLOUD_DURABLE_REPOSITORY_LIMITS as D} from './worldProgressMigrationProtocolValidate.js';
import {cloudContinuityBytes,cloudContinuityLimits as L} from './cloudContinuityPolicy.js';
import {worldProgressMigrationPolicy as defaultPolicy} from './worldProgressMigrationPolicy.js';
import {WORLD_PROGRESS_MIGRATION_REGISTRY as registry} from './worldProgressMigrationCodec.js';
// One caller-supplied atomic vault, never a new account service, listener or separate quota.
export function worldProgressMigrationHost({vault,validatePublicBackup,progressPolicy=defaultPolicy,crypto=globalThis.crypto,now,allowedSourceCohorts,sourceFixture=false}={}){
 if(!vault?.transaction||typeof validatePublicBackup!=='function'||!Array.isArray(allowedSourceCohorts)||allowedSourceCohorts.length>D.sourceCohorts||!allowedSourceCohorts.includes(registry.fingerprint)||new Set(allowedSourceCohorts).size!==allowedSourceCohorts.length||allowedSourceCohorts.some(s=>! /^[a-f0-9]{64}$/.test(s)))throw Error('One atomic shared vault with the explicit finite migration source binding is required');
 if(!sourceFixture&&(vault.binding?.allowedSourceCohorts?.slice().sort().join()!==allowedSourceCohorts.slice().sort().join()||vault.progressRegistry!==registry.fingerprint||vault.retainedBindingMigrationVerified!==true||vault.successorValidationInstalled!==true))throw Error('Durable binding and retained immutable row migration must be explicitly installed first');
 // DurableRepository20 must use the successor validator inside its own locked transaction.
 // A post-transaction check cannot replace its existing atomic validation boundary.
 const legacy=cloudContinuityBackend({repository:cloudSnapshotContinuationLegacyRepository(vault),validateSave:validatePublicBackup,crypto,now}),segmented=cloudSnapshotContinuationBackend({repository:vault,validatePublicBackup,progressPolicy,crypto,now}),gateway=cloudSnapshotContinuationGateway({vault,legacyBackend:legacy,continuationBackend:segmented});
 return{vault,legacy,segmented,gateway,progressPolicy,validatePublicBackup,allowedSourceCohorts:[...allowedSourceCohorts],validateRow:(row,before=row)=>cloudDurableRepositoryValidate(row,{before,allowedSourceCohorts,validatePublicBackup,progressPolicy}),actualServiceConfigured:false,sourceFixture,configuredAccountAcceptance:false};
}
export function worldProgressMigrationRoutes({Router,authenticate,validateCsrfToken,apiLimiter,host=null,progressPolicy=host?.progressPolicy||defaultPolicy,validatePublicBackup=host?.validatePublicBackup}={}){
 if(!Router||!authenticate||!validateCsrfToken||!apiLimiter)throw Error('Actual installed Router and existing security callbacks required');
 const legacy=Router();legacy.use(apiLimiter,authenticate,validateCsrfToken);legacy.use((req,res,next)=>{if(req.method==='POST'&&cloudContinuityBytes(JSON.stringify(req.body||{}))>L.payloadBytes+4096)return res.status(413).json({success:false,message:'Unchanged legacy packet bound'});next();});
 if(host){const handlers=cloudContinuityHandlers({push:host.gateway.legacyPush,pull:host.legacy.pull});legacy.post('/push',handlers.push);legacy.get('/pull',handlers.pull);legacy.get('/list',handlers.list);}else legacy.use((_q,r)=>r.status(503).json({success:false,message:'Explicit durable migration and account configuration pending'}));
 const segmented=cloudSnapshotContinuationRoutes({Router,authenticate,validateCsrfToken,apiLimiter,repository:host?.vault,validatePublicBackup,progressPolicy});
 return{legacy,segmented,host,configuredService:false,listener:false};
}
