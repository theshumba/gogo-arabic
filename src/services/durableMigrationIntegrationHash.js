import {createHash} from 'node:crypto';
export const durableMigrationIntegrationSHA=b=>createHash('sha256').update(b).digest('hex');
