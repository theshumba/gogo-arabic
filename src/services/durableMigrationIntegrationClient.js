import {durableMigrationIntegrationCheckDescriptor,DURABLE_MIGRATION_SCHEMA} from './durableMigrationIntegrationBinding.js';
import {createWorldProgressMigrationClient} from './worldProgressMigrationClient.js';
// Browser-only guard. No disk imports, storage/account read or transfer on construction.
export function durableMigrationIntegrationClient({receipt,...options}){durableMigrationIntegrationCheckDescriptor(receipt?.binding);return createWorldProgressMigrationClient({...options,sourceCohort:DURABLE_MIGRATION_SCHEMA.registrySHA256});}
