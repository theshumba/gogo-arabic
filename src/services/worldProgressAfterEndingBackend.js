import {createWorldProgressAfterEndingPolicy} from './worldProgressAfterEndingPolicy.js';
import {worldProgressAfterEndingRequireApplied} from './worldProgressAfterEndingClient.js';
import {cloudSnapshotContinuationBackend} from './worldProgressMigrationProtocolBackend.js';
import {cloudSnapshotContinuationRoutes} from './worldProgressMigrationProtocolRoutes.js';
import {cloudDurableRepositoryValidate} from './worldProgressMigrationProtocolValidate.js';
import {WORLD_PROGRESS_MIGRATION_REGISTRY as previousRegistry} from './worldProgressMigrationCodec.js';

async function applied(schema,crypto){return worldProgressAfterEndingRequireApplied(await createWorldProgressAfterEndingPolicy({schema,crypto}));}
export async function createWorldProgressAfterEndingBackend({schema,repository,crypto=globalThis.crypto,now}={}){
  const policy=await applied(schema,crypto);
  const backend=cloudSnapshotContinuationBackend({repository,validatePublicBackup:policy.validatePublicBackup,crypto,now,progressPolicy:policy});
  return{...backend,policy,configuredServiceAcceptance:false};
}
// Existing authentication, CSRF and rate-limit middleware remain mandatory. No listener opens.
export async function createWorldProgressAfterEndingRoutes({schema,Router,authenticate,validateCsrfToken,apiLimiter,repository,crypto=globalThis.crypto,now}={}){
  const policy=await applied(schema,crypto);
  return cloudSnapshotContinuationRoutes({Router,authenticate,validateCsrfToken,apiLimiter,repository,validatePublicBackup:policy.validatePublicBackup,crypto,now,progressPolicy:policy});
}
export async function worldProgressAfterEndingValidateDurable(row,{schema,before,crypto=globalThis.crypto}={}){
  const policy=await applied(schema,crypto),allowedSourceCohorts=[policy.scope.registrySHA256,previousRegistry.fingerprint];
  return cloudDurableRepositoryValidate(row,{before,allowedSourceCohorts,validatePublicBackup:policy.validatePublicBackup,progressPolicy:policy});
}
