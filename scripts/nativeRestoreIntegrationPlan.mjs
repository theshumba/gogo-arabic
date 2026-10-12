// Root chooses a fresh local plan after the actual new compiler has returned exit0.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {nativeRestoreIntegrationRoot as ROOT,nativeRestoreIntegrationSHA as sha} from './nativeRestoreIntegrationPrepare.mjs';
import {nativeRestoreIntegrationGuard} from './nativeRestoreIntegrationPreflight.mjs';
export async function nativeRestoreIntegrationRootPlan(name,cohortFile,baseURL='http://127.0.0.1:3200/'){
 assert(/^[A-Za-z0-9_-]+$/.test(name));assert(cohortFile.startsWith('.local/nativeRestoreIntegration/root-preparations/')&&!cohortFile.split('/').includes('..'));
 const url=new URL(baseURL);assert(['127.0.0.1','localhost','[::1]'].includes(url.hostname)&&/^https?:$/.test(url.protocol)&&url.pathname==='/'&&!url.search&&!url.hash);
 const original='.local/nativeStreamingApplication/root-plans/v4-20261012T023312Z/reader-root-v4-authorized-plan.json',originalBytes=await fs.readFile(path.join(ROOT,original));assert.equal(sha(originalBytes),'c6e4bfc5cb2ca903f0dc3dd2f0b0edd6713430096ffb035c7f78eaa3d989d245');
 const config=JSON.parse(originalBytes),proposalFile='.local/nativeRestoreIntegration/proposal.json',proposalBytes=await fs.readFile(path.join(ROOT,proposalFile)),cohortBytes=await fs.readFile(path.join(ROOT,cohortFile));
 config.baseURL=url.href;config.output='.local/nativeStreamingApplication/runs/native-restore-'+name;config.appliedCohort={path:cohortFile,sha256:sha(cohortBytes)};
 assert(config.rootParallelProfileIsolation);config.rootParallelProfileIsolation.nativeOrigin=url.origin+'/';
 config.nativeRestoreIntegration={proposal:{path:proposalFile,sha256:sha(proposalBytes)},actualRootPrivateCompileRequired:true,actualLoadedSourceProvenanceFile:'native-restore-actual-loaded-provenance.json'};
 config.rootSerialLaunchAuthorized=true;config.rootActualSerialAllocation={allocation:'Root explicitly generated this fresh native restore plan after an actual matching compiler',retainedOriginalPlan:{path:original,sha256:sha(originalBytes)},uncontendedPerformanceComparisonAccepted:false};
 const proposal=JSON.parse(proposalBytes);for(const row of [...proposal.driverRows,...proposal.toolRows])config.helperPins.push({path:row.candidate,sha256:row.afterSHA256});
 for(const file of ['scripts/nativeRestoreIntegrationFirefox.mjs','scripts/nativeRestoreIntegrationUpdateFlow.mjs','scripts/nativeRestoreIntegrationPreflight.mjs','scripts/nativeRestoreIntegrationPrepare.mjs'])config.helperPins.push({path:file,sha256:sha(await fs.readFile(path.join(ROOT,file)))});
 await nativeRestoreIntegrationGuard(config);await assert.rejects(fs.access(path.join(ROOT,config.output)));
 const directory=path.join(ROOT,'.local/nativeRestoreIntegration/root-plans',name);await assert.rejects(fs.access(directory));await fs.mkdir(directory,{recursive:true});
 const file=path.join(directory,'reader-authorized-plan.json');await fs.writeFile(file,JSON.stringify(config,null,2)+'\n',{flag:'wx'});return {plan:path.relative(ROOT,file).split(path.sep).join('/'),sha256:sha(await fs.readFile(file)),output:config.output,compiledCohort:config.appliedCohort,actualBrowserLaunch:false,actualInstalled:false,published:false};
}
if(process.argv[1]===fileURLToPath(import.meta.url)){assert(process.env.NATIVE_RESTORE_ROOT_PLAN==='1','Root explicitly allocates the native slot and local origin');console.log(JSON.stringify(await nativeRestoreIntegrationRootPlan(process.argv[2],process.argv[3],process.argv[4])));}
