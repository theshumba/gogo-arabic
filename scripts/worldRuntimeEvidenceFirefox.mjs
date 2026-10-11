import fs from 'node:fs/promises';
import { runWorldRuntimeEvidence } from './worldRuntimeEvidenceJourney.mjs';
import { worldRuntimeEvidencePreflight } from './worldRuntimeEvidencePreflight.mjs';
const [action, file] = process.argv.slice(2);
if (!['preflight', 'run'].includes(action) || !file) throw Error('Use: node scripts/worldRuntimeEvidenceFirefox.mjs preflight|run config.json. Root alone launches serial actual runs.');
const config = JSON.parse(await fs.readFile(file));
if (action === 'preflight') { const result = await worldRuntimeEvidencePreflight(config); console.log(JSON.stringify({ genuineParentSHA256: result.parent.pins.state, variant: config.variant, sourceCohort: config.cohort.sha256, browserOpened: false, outputCreated: false })); }
else await runWorldRuntimeEvidence(config);
