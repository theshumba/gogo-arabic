// Run separately declared module derivatives in a fresh Node process; never write shared hosts.
import fs from'node:fs/promises';import fsSync from'node:fs';import path from'node:path';import assert from'node:assert/strict';import{registerHooks}from'node:module';import{pathToFileURL,fileURLToPath}from'node:url';
import{admitCoastalAppliedHosts,appliedHostPolicy,appliedHostSHA as sha,APPLIED_HOST_ROOT as ROOT}from'./coastalAppliedHostGates-core.mjs';
import{COASTAL_APPLIED_HOST_GATES_DERIVATIVES,COASTAL_APPLIED_HOST_GATES_DERIVATIVES_SHA256}from'./coastalAppliedHostGates-policy.mjs';
export async function installCoastalAppliedHostGates({phase='boatyard-current',hostMode='original',denyBrowser=true}={}){
 assert.equal(typeof registerHooks,'function','Installed Node synchronous hooks required');const admission=await admitCoastalAppliedHosts({phase,hostMode}),b=await fs.readFile(path.join(ROOT,COASTAL_APPLIED_HOST_GATES_DERIVATIVES));assert.equal(sha(b),COASTAL_APPLIED_HOST_GATES_DERIVATIVES_SHA256);const d=JSON.parse(b);assert.deepEqual(d.policy,await appliedHostPolicy());assert.equal(d.rows.length,4);const rows=new Map();for(const r of d.rows){assert.equal(sha(await fs.readFile(path.join(ROOT,r.file))),r.beforeSHA256,r.file);const source=await fs.readFile(path.join(ROOT,r.candidate));assert.equal(sha(source),r.afterSHA256);rows.set(pathToFileURL(path.join(ROOT,r.file)).href,{row:r,source});}const loadedOverrides=[],imports=[];
 const hooks=registerHooks({load(url,context,nextLoad){const u=new URL(url);u.search='';u.hash='';const target=rows.get(u.href);if(target){assert.equal(sha(fsSync.readFileSync(path.join(ROOT,target.row.file))),target.row.beforeSHA256,'Late source drift');loadedOverrides.push({file:target.row.file,originalDiskSHA256:target.row.beforeSHA256,derivativeSHA256:target.row.afterSHA256,originalDiskSourceUnchanged:true});return{format:'module',source:target.source.toString(),shortCircuit:true};}imports.push(url);if(denyBrowser)assert(!/\/node_modules\/playwright(?:-core)?\//.test(url),'Browser imports prohibited');return nextLoad(url,context);}});
 return{admission,loadedOverrides,imports,close:()=>hooks.deregister()};
}
export async function runCoastalAppliedHostGates({action='admission',profile='reader',cohortFile,hostMode='original',phase='boatyard-current',driverOptions={},allowBrowser=false}={}){
 assert(['admission','freeze','check-freeze','preflight','plan','apply','runtime','normal','public'].includes(action));assert(['reader','letters','beginner'].includes(profile));
 if(['preflight','plan','apply','runtime','normal','public'].includes(action))assert(cohortFile,'Require genuine whole Voyage before output or browser');
 if(['normal','public'].includes(action))assert.equal(allowBrowser,true,'Explicit future root browser invocation');
 if(action==='admission')return admitCoastalAppliedHosts({phase,hostMode});
 if(action==='preflight')assert(['scholar-before-application','scholar-before-browser'].includes(phase),'Explicit Scholar preflight phase required');
 const expected=['freeze','check-freeze'].includes(action)?'boatyard-current':action==='apply'||action==='plan'?'scholar-before-application':action==='preflight'?phase:'scholar-before-browser';assert.equal(phase,expected,'Explicit actual current/downstream phase required');
 const h=await installCoastalAppliedHostGates({phase,hostMode,denyBrowser:!allowBrowser});try{
  if(['freeze','check-freeze'].includes(action)){assert.equal(process.argv.includes('--check'),action==='check-freeze','Explicit freeze CLI check switch');await import('./coastalScholarRegistration-freeze.mjs?applied-host-successor');return{admission:h.admission,loadedOverrides:h.loadedOverrides,scholarSourceFreezeOnly:true,originalScholarCheckpointUnchanged:true,actualPlayerAcceptance:false};}
  const gate=await import('./coastalScholarRegistration-preflight.mjs');const parent=await gate.coastalScholarRegistrationPreflight({profile,cohortFile,phase:phase==='scholar-before-application'?'before-application':'before-browser'});
  if(action==='preflight')return{parent,admission:h.admission,loadedOverrides:h.loadedOverrides};
  if(action==='runtime'){const m=await import('./coastalScholarRegistration-runtime.mjs');return{hashes:await m.coastalScholarRegistrationRuntimeHashes(),parent,admission:h.admission};}
  if(action==='plan'){const m=await import('./coastalScholarRegistration-plan.mjs');return{plan:await m.coastalScholarRegistrationApplicationPlan(cohortFile),admission:h.admission};}
  if(action==='apply'){const m=await import('./coastalScholarRegistration-apply.mjs');return{application:await m.applyCoastalScholarRegistration({...driverOptions,cohortFile}),admission:h.admission};}
  const m=await import('./coastalScholarRegistration-firefox.mjs');return{result:await m.runCoastalScholarRegistrationFirefox({...driverOptions,mode:action==='public'?'public':'normal',profile,cohortFile}),admission:h.admission,loadedOverrides:h.loadedOverrides};
 }finally{h.close();}
}
if(process.argv[1]===fileURLToPath(import.meta.url))console.log(JSON.stringify(await runCoastalAppliedHostGates({action:process.env.GOGO_APPLIED_HOST_GATES_ACTION||'admission',profile:process.env.GOGO_PROFILE||'reader',cohortFile:process.env.GOGO_SCHOLAR_VOYAGE_COHORT,hostMode:process.env.GOGO_COASTAL_LIVE_GATES_HOST_MODE||'original',phase:process.env.GOGO_APPLIED_HOST_GATES_PHASE||'boatyard-current'})));
