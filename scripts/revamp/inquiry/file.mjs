// Run a file in a local game that stays on the same code while authors edit.
// Each part uses a new profile. The second sets both possible endings in turn.
import assert from 'node:assert/strict';
import { createServer } from 'vite';
import { matterById } from '../../../src/revamp/inquiry/docket.js';

const ids = process.argv.slice(2);
assert(
  ids.length > 0 && ids.every((id) => Object.hasOwn(matterById, id)),
  'Pass one or more file IDs'
);
const port = 3187;
const server = await createServer({
  configFile: 'scripts/revamp/vite.play.config.mjs',
  cacheDir: '/tmp/gogo-inquiry/vite',
  server: { port, strictPort: true, host: '127.0.0.1', hmr: false, watch: null },
  logLevel: 'error',
});
try {
  await server.listen();
  process.env.GOGO_BASE_URL = 'http://127.0.0.1:' + port;
  await import('./hearing.mjs');
  await import('./returns.mjs');
} finally {
  await server.close();
}
