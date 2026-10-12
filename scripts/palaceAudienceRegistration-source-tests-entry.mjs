// Actual source checks only, never a game journey or a genuine parent.
import {spawnSync} from 'node:child_process';
const result=spawnSync(process.execPath,['--test','scripts/palaceAudienceRegistration.test.mjs'],{stdio:'inherit',env:process.env});
if(result.error)throw result.error;
process.exitCode=result.status===0&&!result.signal?0:1;
