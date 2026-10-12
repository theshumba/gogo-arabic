import path from 'node:path';
import { beforeEach, vi } from 'vitest';

const originalFile = path.resolve('src/services/worldStreamingIntegration.test.js');
const originalSuite = 'Native streaming private integration with actual PNG bytes and installed Phaser3.90 source APIs';
const originalTest = 'bounds source-owned temporary URLs and canonical model deadlines without successful timer evidence';

// Loaded after the shared setup. The immutable test's original 5 ms timer and assertion run unchanged.
beforeEach(({ task }) => {
  if (task.file.filepath === originalFile && task.suite.name === originalSuite && task.name === originalTest) {
    vi.useRealTimers();
  }
});
