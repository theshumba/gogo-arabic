import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {parse} from '@babel/parser';
import {pin,ref,physical,stable,requireCapacity} from './campaignCompletePreviewCore.mjs';

const DESCRIPTOR={path:'.local/campaignCompleteCourtyard/courtyard-v6/source-descriptor.json',sha256:'808825285f6365cba6aba2086a9561173358f4d1a86ce974c168ed92c391521b'};
const OUT='.local/campaignCompleteCourtyard/server-import-v1';
const browserNames=new Set(['window','document','navigator','localStorage','indexedDB','fetch','Audio']);
const globalNames=new Set(['globalThis','global','self','window']);
const name=n=>n?.type==='Identifier'?n.name:n?.type==='StringLiteral'?n.value:null;
const rootName=n=>n?.type==='MemberExpression'||n?.type==='OptionalMemberExpression'?rootName(n.object):name(n);

export async function sealCourtyardServerSource(){
 await requireCapacity(1048576);await assert.rejects(fs.access(physical(OUT)),{code:'ENOENT'});
 const descriptor=JSON.parse(await pin(DESCRIPTOR)),receipt=descriptor.compilerReceipts.find(r=>r.entry==='src/services/campaignCompleteCourtyardCloudHost.js');assert(receipt);
 const compiled=(await pin(receipt.output)).toString(),inputRows=JSON.parse(await pin(receipt.actualInputs)),ast=parse(compiled,{sourceType:'module'});
 const locals=new Set(ast.program.body.flatMap(n=>n.type==='VariableDeclaration'?n.declarations.filter(d=>d.id.type==='Identifier').map(d=>d.id.name):n.type==='FunctionDeclaration'?[n.id.name]:[])),freeBrowserReferences=[],globalBrowserReferences=[],liveStoreCalls=[];
 function walk(n,p,key){
  if(!n||typeof n!=='object')return;
  if(n.type==='Identifier'&&browserNames.has(n.name)&&!locals.has(n.name)&&!((p?.type==='ObjectProperty'||p?.type==='ObjectMethod')&&key==='key'&&!p.computed)&&!(p?.type==='MemberExpression'&&key==='property'&&!p.computed))freeBrowserReferences.push({name:n.name,line:n.loc.start.line});
  if((n.type==='MemberExpression'||n.type==='OptionalMemberExpression')&&globalNames.has(rootName(n))&&browserNames.has(name(n.property)))globalBrowserReferences.push({name:name(n.property),line:n.loc.start.line});
  if(n.type==='CallExpression'&&['configureStore','createStore','legacy_createStore'].includes(name(n.callee)))liveStoreCalls.push({name:name(n.callee),line:n.loc.start.line});
  for(const[k,v]of Object.entries(n))if(Array.isArray(v))v.forEach(x=>walk(x,n,k));else if(v&&typeof v==='object')walk(v,n,k);
 }
 walk(ast);const liveStoreInputs=inputRows.filter(r=>r.file?.startsWith('src/store/')),modeInputs=inputRows.filter(r=>r.file==='src/services/playMode.js');
 assert.equal(freeBrowserReferences.length,0);assert.equal(globalBrowserReferences.length,0);assert.equal(liveStoreCalls.length,0);assert.equal(liveStoreInputs.length,0);assert.equal(modeInputs.length,1);assert.equal(modeInputs[0].publicNormalBinding,true);
 await pin(modeInputs[0]);const modeText=(await pin(modeInputs[0])).toString();assert(modeText.startsWith("export const PLAY_MODE='normal',IS_DEMO=false;"));
 const externalImports=ast.program.body.filter(n=>n.type==='ImportDeclaration').map(n=>n.source.value);assert(externalImports.every(s=>s.startsWith('node:')||['ts-fsrs','@reduxjs/toolkit'].includes(s)));
 const compiledSource=await ref(receipt.output.path),report={schemaVersion:1,kind:'courtyard-guarded-server-static-import-source-receipt',predecessor:DESCRIPTOR,constructor:await ref('scripts/campaignCompleteCourtyardServerSource.mjs'),compiledServer:compiledSource,actualCompilerInputs:receipt.actualInputs,normalModeBinding:modeInputs[0],externalImports:[...new Set(externalImports)],exactReasonForOldFalseFlags:"campaignCompleteCourtyardPrepare.mjs assigned browserFree and storeFree using label==='public-validator'. The server branch was not classified; false did not record a detected browser or store reference.",sourceImportPath:['campaignCompleteCourtyardCloudHost.js','campaignCompleteCourtyardCloudPolicy.js','courtyardCampaignIntegration.js','src/data/opening/placements.js','src/services/playMode.js, bound to recorded compiler-only normal source'],actualSourceParser:true,freeBrowserReferences,globalBrowserReferences,liveStoreInputs,liveStoreCalls,browserFree:true,liveStoreFree:true,filesystemRepositoryPresent:true,filesystemRepositoryOnlyConstructedInsideExplicitHost:true,guardsRetained:['durableOptions required','retainedBindingMigrationVerified===true','current V6 and retained V5 cohorts explicitly allowed','existing authentication, CSRF and limiter callbacks required'],moduleExecuted:false,runtimeImportPerformed:false,serverStarted:false,listeners:0,testsRun:false,browserRuns:0,actualAccountAccepted:false,actualPlayerAcceptance:false,actualOfflineAcceptance:false,qualifiedAcceptance:false,rightsAcceptance:false,ownerAcceptance:false,published:false,coreLayerReplacementRequired:false,optionalServerEntryReplacementRequired:false};
 await fs.mkdir(physical(OUT),{recursive:true});const file=OUT+'/source-import-receipt.json';await fs.writeFile(physical(file),stable(report),{flag:'wx'});const result=await ref(file);console.log(JSON.stringify({receipt:result,coreLayerReplacementRequired:false,optionalServerEntryReplacementRequired:false,browserFree:true,liveStoreFree:true,moduleExecuted:false}));return result;
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){assert.equal(process.argv.length,2);await sealCourtyardServerSource();}
