// A dev server for the long play-throughs that never reloads the page while files change on disk,
// so work can carry on while a play-through runs:  npx vite --config scripts/revamp/vite.play.config.mjs
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { mergeConfig } from 'vite';
import base from '../../vite.config.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export default mergeConfig(base, { root, server: { port: 3141, strictPort: true, host: '127.0.0.1', hmr: false, watch: { ignored: ['**/*'] } } });
