import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { defineConfig } from 'vitest/config';
import base from '../vitest.config.js';

const originalFile = 'src/services/worldStreamingIntegration.test.js';
const originalSHA256 = '5de10f6257cd6e92c93043f379ba73f0cc5dd09a1a82d6d2bcbd5a20ddf5519a';
const original = fs.readFileSync(path.resolve(originalFile));
if (createHash('sha256').update(original).digest('hex') !== originalSHA256) {
  throw Error('Immutable original streaming integration test drifted. Do not refresh its guard.');
}

export default defineConfig({
  ...base,
  test: {
    ...base.test,
    include: [originalFile, 'src/services/worldStreamingIntegrationDeadline.test.js'],
    setupFiles: [...base.test.setupFiles, './scripts/worldStreamingIntegrationDeadlineSetup.mjs'],
    sequence: { ...base.test.sequence, setupFiles: 'list' },
    maxWorkers: 1,
    fileParallelism: false,
  },
});
