// New exact outer entry, separately declared from every frozen native whole entry.
import fs from 'node:fs/promises';
import fsSync from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {registerHooks} from 'node:module';
import {pathToFileURL} from 'node:url';
import {ROOT,OUT,pin,manifest,sha,outputPath,writeNew} from './continuingLifeNativePublicJourneyCore.mjs';
import {continuingLifeNativePublicJourneyPreflight} from './continuingLifeNativePublicJourneyPreflight.mjs';
const preflightOnly=process.argv.slice(2).includes('--preflight');assert.deepEqual(process.argv.slice(2),preflightOnly?['--preflight']:[]);assert.equal(process.env.CONTINUING_LIFE_NATIVE_PUBLIC_ROOT_LAUNCH,'1');
const plan=process.env.GOGO_CONTINUING_LIFE_NATIVE_PLAN;assert(plan?.startsWith(OUT+'/root-plans/')&&!plan.split('/').includes('..'));const planRef={path:plan,sha256:process.env.GOGO_CONTINUING_LIFE_NATIVE_PLAN_SHA256},config=JSON.parse(await pin(planRef)),{m}=await manifest();assert.deepEqual(config.manifest,{path:OUT+'/manifest.json',sha256:sha(await fs.readFile(path.resolve(ROOT,OUT+'/manifest.json')))});await continuingLifeNativePublicJourneyPreflight(config);
if(preflightOnly){console.log(JSON.stringify({actualReadOnlyPreflight:true,plan:planRef,compilePolicy:config.compilePolicy,appliedCohort:config.appliedCohort,rendererInputs:33,physicalMediaFiles:4126,maps:241,atlasRows:229,loadedOverrides:[],actualBrowser:false,actualWhole:false,published:false}));}
else{
 const rows=new Map(m.overrides.map(r=>[pathToFileURL(path.resolve(ROOT,r.file)).href,r])),loaded=[];
 const hook=registerHooks({load(url,context,next){const u=new URL(url);u.search='';u.hash='';const r=rows.get(u.href);if(!r)return next(url,context);assert.equal(sha(fsSync.readFileSync(path.resolve(ROOT,r.canonical.path))),r.canonical.sha256);assert.equal(sha(fsSync.readFileSync(path.resolve(ROOT,r.before.path))),r.before.sha256);const bytes=fsSync.readFileSync(path.resolve(ROOT,r.loaded.path));assert.equal(sha(bytes),r.loaded.sha256);loaded.push(r);return {format:'module',source:bytes.toString(),shortCircuit:true};}});
 let returned=false;
 try{const driver=await import(pathToFileURL(path.resolve(ROOT,'scripts/nativeStreamingApplicationJourney.mjs')).href);await driver.runNativeStreamingApplication(config);assert.equal(loaded.length,3);assert.deepEqual(loaded.slice().sort((a,b)=>a.file.localeCompare(b.file)),m.overrides.slice().sort((a,b)=>a.file.localeCompare(b.file)));assert.equal(new Set(loaded.map(r=>r.file)).size,3);returned=true;}
 finally{hook.deregister();const provenance={schemaVersion:1,plan:planRef,manifest:config.manifest,sourcePackage:config.sourcePackage,appliedCohort:config.appliedCohort,compilePolicy:config.compilePolicy,compileChild:config.compileChild,compileTool:config.compileTool,compileDirectoryManifest:config.compileDirectoryManifest,compileVirtualManifest:config.compileVirtualManifest,declaredOverrides:m.overrides,actualLoadedOverrides:loaded,actualEntryReturned:returned,originalNative16EntryNotLoaded:true,normalLifeParent:null,normalCampaignEvidenceGranted:false,qualifiedNativeHumanRightsOwnerAcceptance:'pending',published:false};const output=outputPath(config.output);if(await fs.stat(output).catch(()=>null))await writeNew(config.output+'/actual-loaded-provenance.json',provenance);console.log(JSON.stringify(provenance));}
}
