// Guarded private source candidates. Never writes shared source or builds the game.
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
const dir = '.local/courtyardCampaign/candidate',
  root = process.cwd(),
  sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
await fs.mkdir(dir, { recursive: true });
const replacements = [];
function once(source, from, to) {
  assert.equal(source.split(from).length - 1, 1, from);
  return source.replace(from, to);
}
function imports(source, original) {
  return source.replace(
    /(from\s+['"])(\.[^'"]+)(['"])/g,
    (_, a, p, z) => a + path.resolve(path.dirname(path.join(root, original)), p) + z
  );
}
async function save(original, source) {
  const before = await fs.readFile(original, 'utf8'),
    candidate = dir + '/' + path.basename(original);
  await fs.writeFile(candidate, imports(source, original));
  replacements.push({
    original,
    originalSHA256: sha(before),
    candidate,
    candidateSHA256: sha(await fs.readFile(candidate)),
    applied: false,
  });
}
let source = await fs.readFile('src/store/store.js', 'utf8');
source =
  "import {courtyardCampaignWrap} from '../services/courtyardCampaignIntegration.js';\nimport {createCourtyardCampaignPersistStorage} from '../services/courtyardCampaignPersistStorage.js';\n" +
  source;
source = once(
  source,
  'import { IS_DEMO, scopedStorage }',
  'import { IS_DEMO, PLAY_MODE, scopedStorage }'
);
source = once(
  source,
  'const persistConfig = {',
  'export const courtyardCampaignStorage=createCourtyardCampaignPersistStorage(scopedStorage(storage),PLAY_MODE);\nconst persistConfig = {'
);
source = once(
  source,
  'storage: scopedStorage(storage), // Separate demo namespace; normal key is unchanged',
  'storage: courtyardCampaignStorage, // Same scoped root keys, with unreadable-byte protection'
);
source = once(source, "    'oasisLife',", "    'oasisLife',\n    'courtyardCampaign',");
source = once(
  source,
  "export const createFreshGameState = () => rootReducer(undefined, { type: '@@demo/fresh' });",
  "export const createFreshGameState = () => courtyardCampaignWrap(rootReducer,PLAY_MODE)(undefined, { type: '@@demo/fresh' });"
);
source = once(
  source,
  'persistReducer(persistConfig, withLoadSave(rootReducer))',
  'persistReducer(persistConfig, courtyardCampaignWrap(withLoadSave(rootReducer),PLAY_MODE))'
);
await save('src/store/store.js', source);
source = await fs.readFile('src/services/saveManager.js', 'utf8');
source = "import {courtyardCampaignApplySave} from './courtyardCampaignIntegration.js';\n" + source;
source = once(
  source,
  '  return { ...saveData, data: state, version };',
  '  state=courtyardCampaignApplySave(state,PLAY_MODE);\n  return { ...saveData, data: state, version };'
);
await save('src/services/saveManager.js', source);
source = await fs.readFile('src/components/Opening/OpeningWorld.jsx', 'utf8');
source = "import CourtyardCampaignPlayer from './CourtyardCampaignPlayer.jsx';\n" + source;
source = once(
  source,
  'import { useEffect, useRef, useState }',
  'import { useEffect, useRef, useState, useCallback }'
);
source = once(
  source,
  '  const [courtyardImport, setCourtyardImport] = useState(false);',
  "  const [courtyardImport, setCourtyardImport] = useState(false);\n  const courtyardGameRef=useRef(null);\n  const courtyardGetScene=useCallback(()=>courtyardGameRef.current?.scene.getScene('OpeningScene'),[]);\n  const courtyardBeforeRoute=useCallback(()=>{setTools(false);setCourtyardImport(false);setMoment(null);},[]);"
);
source = once(
  source,
  '    if (import.meta.env.DEV) window.__OPENING_GAME__ = instance;',
  '    courtyardGameRef.current=instance;\n    if (import.meta.env.DEV) window.__OPENING_GAME__ = instance;'
);
const importJSX = /<OasisImport onImported=\{\(\) => \{.*?\}\} \/>/g;
assert.equal([...source.matchAll(importJSX)].length, 2);
source = source.replace(
  importJSX,
  "<CourtyardCampaignPlayer mode={IS_DEMO?'demo':'normal'} getScene={courtyardGetScene} onBeforeRoute={courtyardBeforeRoute}/>"
);
const undoLine = /^.*life\.importBackup && <button.*undoCourtyardImport.*\n/gm;
assert.equal([...source.matchAll(undoLine)].length, 2);
source = source.replace(undoLine, '');
await save('src/components/Opening/OpeningWorld.jsx', source);
source = await fs.readFile('src/components/SaveLoad/SaveLoadMenu.jsx', 'utf8');
source =
  "import CourtyardCampaignRecovery from '../Opening/CourtyardCampaignRecovery.jsx';\nimport {courtyardCampaignStorage} from '../../store/store.js';\nimport {PLAY_MODE} from '../../services/playMode.js';\n" +
  source;
const recoveryJSX =
  "        <CourtyardCampaignRecovery storageGuard={courtyardCampaignStorage} mode={PLAY_MODE} onRestore={onLoad} downloadFile={({filename,text})=>{const url=URL.createObjectURL(new Blob([text],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(url),0);}}/>\n";
source = once(
  source,
  '        {/* Backup file: moves a game to another browser or computer */}',
  recoveryJSX + '        {/* Backup file: moves a game to another browser or computer */}'
);
await save('src/components/SaveLoad/SaveLoadMenu.jsx', source);
const report = {
  sourceOnly: true,
  sharedWrites: 0,
  builds: 0,
  actualBrowser: false,
  automaticallyApplied: false,
  replacements,
  explicitLimits: [
    'Candidates have absolute imports only for source compilation. Apply the semantic deltas, never copy these private files directly.',
    'Root must retain current accepted source/browser cohorts and explicitly rebase after a shared guard changes.',
    'The original courtyard renderer, source key, demo study route, art and owner verdicts remain unchanged. Main campaign practice stays in the existing native workyard.',
  ],
};
await fs.writeFile(
  '.local/courtyardCampaign/candidates.json',
  JSON.stringify(report, null, 2) + '\n'
);
console.log(
  JSON.stringify({ privateCandidates: replacements.length, recoveryEmbed: true, sharedWrites: 0 })
);
