import {webcrypto} from 'node:crypto';
import {cloudDurableRepository} from './cloudDurableRepository.js';
import {cloudContinuityBackend} from '../../server/src/services/cloudContinuityBackend.js';
import {cloudSnapshotContinuationBackend} from './cloudSnapshotContinuationBackend.js';
import {cloudSnapshotContinuationGateway} from './cloudSnapshotContinuationGateway.js';
// Local construction does not configure auth, Router, real accounts, a listener or owner cloud acceptance.
export function cloudDurableRepositoryHost(options){const vault=cloudDurableRepository(options),legacy=cloudContinuityBackend({repository:vault,validateSave:options.validatePublicBackup,crypto:webcrypto,now:options.now}),segmented=cloudSnapshotContinuationBackend({repository:vault,validatePublicBackup:options.validatePublicBackup,crypto:webcrypto,now:options.now}),gateway=cloudSnapshotContinuationGateway({vault,legacyBackend:legacy,continuationBackend:segmented});return{vault,legacy,segmented,gateway,actualServiceConfigured:false,actualAccount:false,actualDevice:false,published:false};}
