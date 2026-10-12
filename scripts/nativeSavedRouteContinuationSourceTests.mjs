// Actual source children only. Both streams remain raw in the external process recorder.
import{spawnSync}from'node:child_process';
const tests=[['scripts/nativeSavedRouteContinuation.test.mjs',{...process.env,NATIVE_SAVED_ROUTE_PHASE:'after'}],['scripts/nativeSavedRouteContinuationGate.test.mjs',process.env]];for(const[file,env]of tests){const result=spawnSync(process.execPath,['--test',file],{env,stdio:'inherit'});if(result.error)throw result.error;if(result.status!==0||result.signal){process.exitCode=1;break;}}
