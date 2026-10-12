// External real child can retain this bounded source-only Node test run.
import {spawnSync} from 'node:child_process';
const child=spawnSync(process.execPath,['--test','scripts/coastalPlayedV10Admission-tests.mjs'],{stdio:'inherit',env:process.env});
process.exitCode=child.status===0&&!child.signal?0:1;
