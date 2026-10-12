// Fresh source-only full run after the exact frame-version binding contract.
import {spawnSync} from 'node:child_process';
const child=spawnSync(process.execPath,['--test','scripts/coastalPlayedV10Admission-tests.mjs','scripts/coastalPlayedV10Admission-version-contract.mjs'],{stdio:'inherit',env:process.env});
process.exitCode=child.status===0&&!child.signal?0:1;
