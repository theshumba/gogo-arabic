import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {parse} from '@babel/parser';
import {build,transform} from 'esbuild';
import {BASE_PROPOSAL,ROOT,pin,ref,physical,requireCapacity,stable,sha} from './campaignCompletePreviewCore.mjs';
import {courtyardTransferHash,courtyardPublicCodec,courtyardCloudPolicy,courtyardTransferHTML} from './campaignCompleteCourtyardTemplates.mjs';

const PARENT={path:'.local/campaignCompletePlayableProduct/builds/complete384-story-pocket-v8-20261013T0103Z/final-product.json',sha256:'329bdba484bfcfa6f4e9ff5af49fd060b19d142c8f9a9073e162202d2cc944c0'};
const REQUEST={path:'.local/campaignCompletePlayableProduct/requests/complete384-story-pocket-v8.json',sha256:'8edda72a9c127d7c1b54d51d501785bd5cdaac344c79ed7c2e48eb0507be68be'};
const PREFIX='.local/campaignCompleteCourtyard';
const once=(s,a,b)=>{assert.equal(s.split(a).length,2,'Exact courtyard predecessor anchor changed: '+a.slice(0,150));return s.replace(a,b);};

export async function prepareCampaignCompleteCourtyard(id='courtyard-v1'){
 assert(/^[a-z0-9][a-z0-9_-]{0,63}$/.test(id));const directory=PREFIX+'/'+id;
 await assert.rejects(fs.access(physical(directory)),{code:'ENOENT'});await requireCapacity(16*1048576);
 const startedAtUTC=new Date().toISOString(),parent=JSON.parse(await pin(PARENT)),request=JSON.parse(await pin(REQUEST)),manifest=JSON.parse(await pin(parent.sourceManifest));
 assert.equal(parent.request.sha256,REQUEST.sha256);assert.deepEqual(parent.layers,request.layers);
 const selected=new Map([...manifest.sourceClosure.rows,...manifest.registeredSources].map(r=>[r.file,r])),inputs=JSON.parse(await pin(parent.actualCompilerInputs));
 for(const layer of parent.layers)for(const r of JSON.parse(await pin(layer)).files)selected.set(r.file,{file:r.file,path:r.candidate,sha256:r.afterSHA256,bytes:r.bytes});
 for(const r of inputs.inputs)if(r.file){if(selected.has(r.file))assert.equal(selected.get(r.file).sha256,r.sha256);selected.set(r.file,r);}
 const output=new Map(),files=[],publicOwnership=[],frozenReuse=[],parserReceipts=[],compilerReceipts=[];
 async function writeNew(file,value){assert(file.startsWith(directory+'/'));const bytes=Buffer.from(typeof value==='string'?value:stable(value));await requireCapacity(bytes.length);await fs.mkdir(path.dirname(physical(file)),{recursive:true});await fs.writeFile(physical(file),bytes,{flag:'wx',mode:0o600});return ref(file);}
 async function effective(file){const row=selected.get(file)||await ref(file);return{file,...row,text:(await pin(row)).toString()};}
 async function source(file,text){let before=null;try{before=(await effective(file)).sha256;}catch(e){if(e.code!=='ENOENT')throw e;}if(file.endsWith('.json'))JSON.parse(text);else{const loader=file.endsWith('.jsx')?'jsx':file.endsWith('.css')?(file.endsWith('.module.css')?'local-css':'css'):'js';await transform(text,{loader,jsx:'automatic',target:'firefox128'});parserReceipts.push({file,kind:'actual-installed-esbuild-source-parser',sha256:sha(Buffer.from(text)),sourceBytes:Buffer.byteLength(text)});}
 const candidate=await writeNew(directory+'/source/'+file,text),row={file,candidate:candidate.path,beforeSHA256:before,afterSHA256:candidate.sha256,bytes:candidate.bytes};files.push(row);output.set(file,{file,...candidate});return candidate;}
 async function rich(file,change=s=>s){const original=await ref(file);frozenReuse.push({file,...original,reason:'Reuse the existing guarded courtyard adapter'});return source(file,change((await pin(original)).toString()));}
 async function patch(file,change){return source(file,change((await effective(file)).text));}
 async function newClone(oldFile,newFile,change=s=>s){const old=await effective(oldFile);frozenReuse.push({file:oldFile,path:old.path,sha256:old.sha256,bytes:old.bytes,reason:'Exact retained V5 predecessor, separate successor only'});return source(newFile,change(old.text));}

 await source('src/services/campaignCompleteCourtyardTransfer.js',courtyardTransferHash);
 await rich('src/services/courtyardCampaignGeometry.js');
 await rich('src/services/courtyardCampaignBoundary.js',s=>{
  s="import {courtyardTransferRead,courtyardTransferSHA256,courtyardTransferEnvelope} from './campaignCompleteCourtyardTransfer.js';\n"+s;
  const begin=s.indexOf('export function courtyardCampaignReadFile('),end=s.indexOf('export function courtyardCampaignOpening(',begin);assert(begin>=0&&end>begin);
  s=s.slice(0,begin)+`export function courtyardCampaignReadFile(text,mode){courtyardCampaignText(text);courtyardCampaignMode(mode);let value;try{value=JSON.parse(text);}catch{throw Error('This courtyard transfer file cannot be read.');}const transfer=courtyardTransferRead(value,mode);courtyardCampaignReadTown(transfer.sourceText);return transfer.sourceText;}
export function courtyardCampaignExportCopy(text,mode,sourceOrigin){courtyardCampaignReadTown(text);return courtyardCampaignText(JSON.stringify(courtyardTransferEnvelope(text,mode,sourceOrigin)));}
`+s.slice(end);
  s=once(s,'    sourceMinute: source.minute,',`    transfer:origin==='file'?JSON.parse(text):{format:'gogo-courtyard-device',version:1,mode,sourceKey:courtyardCampaignSourceKey(mode),sourceOrigin:'same-origin-device',sourceSHA256:courtyardTransferSHA256(sourceText)},
    targetSummary:(()=>{const town=validateOasisLife(root.oasisLife).town;return town?town.deliveries+' bread deliveries, '+town.batches+' batches, channel '+(town.channelRepaired?'clear':'blocked')+'. Stock: '+town.stock.bread+' loaves, '+town.stock.water+' water and '+town.stock.flour+' flour. Carried: '+town.bag.bread+' loaves and '+town.bag.water+' jug.':'No courtyard work has been copied into this campaign workyard.';})(),
    sourceStock:'Stock: '+source.stock.bread+' loaves, '+source.stock.water+' water and '+source.stock.flour+' flour.',
    sourceMinute: source.minute,`);
  return s;
 });
 await rich('src/services/courtyardCampaignState.js',s=>{
  s="import {courtyardTransferRead,courtyardTransferSHA256} from './campaignCompleteCourtyardTransfer.js';\n"+s;
  s=once(s,"'at,legacyLabelExposure,origin,sourceKey,sourceText'","'at,legacyLabelExposure,origin,sourceKey,sourceText,transfer'");
  s=once(s,'    const source = courtyardCampaignReadTown(c.sourceText);',`    if(c.origin==='file'){const transfer=courtyardTransferRead({...c.transfer,sourceText:c.sourceText},mode);if(transfer.sourceKey!==c.sourceKey)throw Error('The copied courtyard source key changed.');}
    else if(!c.transfer||Object.keys(c.transfer).sort().join()!=='format,mode,sourceKey,sourceOrigin,sourceSHA256,version'||c.transfer.format!=='gogo-courtyard-device'||c.transfer.version!==1||c.transfer.mode!==mode||c.transfer.sourceKey!==c.sourceKey||c.transfer.sourceOrigin!=='same-origin-device'||c.transfer.sourceSHA256!==courtyardTransferSHA256(c.sourceText))throw Error('The local courtyard source binding changed.');
    const source = courtyardCampaignReadTown(c.sourceText);`);
  return s;
 });
 await rich('src/services/courtyardCampaignIntegration.js',s=>{
  s="import {courtyardTransferRead,courtyardTransferSHA256} from './campaignCompleteCourtyardTransfer.js';\n"+s;
  s=once(s,"    if (leaf.copy?.sourceText === p.sourceText)\n      throw Error('This exact courtyard record has already been copied.');", "    if(leaf.copy||root.oasisLife.importBackup)throw Error('Restore the previous workyard before copying another courtyard record.');\n    let transfer;if(command.origin==='file'){const checked=courtyardTransferRead({...command.transfer,sourceText:p.sourceText},mode);const {sourceText,...metadata}=checked;transfer=metadata;}else{transfer={format:'gogo-courtyard-device',version:1,mode,sourceKey:p.sourceKey,sourceOrigin:'same-origin-device',sourceSHA256:courtyardTransferSHA256(p.sourceText)};if(courtyardCampaignCanonical(command.transfer)!==courtyardCampaignCanonical(transfer))throw Error('The local source binding changed.');}");
  s=once(s,'      legacyLabelExposure: p.legacyLabelExposure,','      legacyLabelExposure: p.legacyLabelExposure,\n      transfer,');
  s=once(s,"    if (opening.map !== target)\n      throw Error('The actual scene has not reached this courtyard route.');", "    if(opening.map!==target||leaf.visit.phase==='returning'&&courtyardCampaignCanonical(opening.position)!==courtyardCampaignCanonical(leaf.visit.from.position))throw Error('The actual scene has not reached this exact courtyard return point.');");
  s=once(s,"    const loaded =\n      action.type === 'save/load' ? courtyardCampaignApplySave(action.payload, mode) : null;", "    const loaded=action.type==='save/load'?courtyardCampaignApplySave(action.payload,mode):null;\n    if(action.type==='save/load/applied')root=courtyardCampaignApplySave(root,mode);");
  return s;
 });
 await rich('src/services/courtyardCampaignController.js',s=>{
  s=once(s,'        at: now(),','        transfer:(()=>{const {sourceText,...metadata}=p.transfer;return metadata;})(),\n        at: now(),');
  s=once(s,'    state: () => store.getState().courtyardCampaign,','    state:()=>store.getState().courtyardCampaign,\n    hasUndo:()=>Boolean(store.getState().oasisLife.importBackup),');
  s=once(s,"      return { filename: 'original-courtyard-' + mode + '.json', text };","      return { filename: 'original-courtyard-' + mode + '-exact.json', text };");
  s=once(s,'        text: courtyardCampaignExportCopy(copy.sourceText, mode),',"        text:copy.origin==='file'?courtyardCampaignExportCopy(copy.sourceText,mode,copy.transfer.sourceOrigin):JSON.stringify({format:'gogo-courtyard-device-copy',version:1,mode,sourceKey:copy.sourceKey,sourceSHA256:copy.transfer.sourceSHA256,sourceText:copy.sourceText}),");
  s=once(s,"    async route(type) {","    async route(type) {");
  s=once(s,'    confirmArrival() {\n      return dispatch({ type: \'arrived\' });\n    },',`    async resumeRoute(){const command=courtyardCampaignTravel(store.getState(),mode,canEnter);if(!command)throw Error('There is no pending courtyard route.');await sendTravel(command);return dispatch({type:'arrived'});},
    cancelRoute(){return dispatch({type:'cancel-route'});},`);
  return s;
 });
 await rich('src/services/courtyardCampaignSceneBridge.js',s=>once(s,'              !p ||',`              !p || p.x!==command.position.x || p.y!==command.position.y || p.dir!==command.position.dir ||`));
 await rich('src/services/courtyardCampaignPersistStorage.js',s=>once(s,"  for (const key of ['opening', 'demo', 'oasisLife', 'time'])", "  for(const key of ['opening','demo','oasisLife','time','villageLife','oasisJourney'])"));
 await rich('src/services/courtyardCampaignBackup.js');
 await rich('src/components/Opening/CourtyardCampaignPlayer.jsx',s=>once(once(s,'function downloadFile({ filename, text }) {','export function downloadCourtyardFile({ filename, text }) {'),'      downloadFile={downloadFile}','      downloadFile={downloadCourtyardFile}'));
 await rich('src/components/Opening/CourtyardCampaignConnected.jsx');
 await rich('src/components/Opening/CourtyardCampaignRecovery.jsx');
 await rich('src/components/Opening/CourtyardCampaignImport.jsx',s=>{
  s=once(s,'        The connected bakery uses the original courtyard work. Copying its stock and work history is\n        your choice. The original save stays separate.',"        Your campaign workyard and the original courtyard stay separate. Choose a transfer file to compare their work. You can keep this workyard or deliberately copy the original, then undo the copy.");
  s=once(s,'      <button disabled={busy} onClick={() => show(() => controller.previewDevice())}>',`      <p>To transfer from the original courtyard, open its export tool on the address you used, choose the same play mode and press Download.</p>
      <p><a href={'http://127.0.0.1:3001/tools/campaignCompleteCourtyardTransfer.html?mode='+controller.state()?.mode} target="_blank" rel="noopener">Export from 127.0.0.1:3001</a>{' · '}<a href={'http://localhost:3001/tools/campaignCompleteCourtyardTransfer.html?mode='+controller.state()?.mode} target="_blank" rel="noopener">Export from localhost:3001</a></p>
      <button disabled={busy} onClick={() => show(() => controller.previewDevice())}>`);
  s=once(s,'        Show original courtyard record','        Show courtyard record on this address');
  s=once(s,"        Courtyard save file{' '}","        Choose transfer file{' '}");
  s=once(s,'          <p>{preview.summary}</p>',`          <h3>Original courtyard</h3><p>{preview.summary} {preview.sourceStock}</p><h3>Current campaign workyard</h3><p>{preview.targetSummary}</p><p>Source: {preview.transfer.sourceOrigin}. Mode: {preview.mode}. The exact source checksum has been checked.</p>`);
  s=once(s,'            disabled={busy}\n            onClick={() =>\n              perform(() => {\n                controller.commit();','            disabled={busy||controller.hasUndo()}\n            onClick={() =>\n              perform(() => {\n                controller.commit();');
  s=once(s,'      {!visit && (',`      {controller.hasUndo()&&!controller.state()?.copy&&<><p>This campaign still keeps the workyard from before an earlier copy. Restore it before copying another record.</p><button disabled={busy} onClick={()=>perform(()=>{controller.undoCopy();clear();})}>Restore workyard from before the earlier copy</button></>}
      {!visit && (`);
  s=once(s,'            Cancel this copy','            Keep my current workyard');
  s=once(s,'      {visit && visit.phase !== \'visiting\' && (\n        <p>The route is waiting for a safe arrival. Your return point is retained.</p>\n      )}',`      {visit && visit.phase !== 'visiting' && <><p>The route is waiting for a safe arrival. Your return point is retained.</p><button disabled={busy} onClick={()=>perform(()=>controller.resumeRoute())}>Continue this courtyard route</button><button disabled={busy} onClick={()=>perform(()=>controller.cancelRoute())}>Keep my current place</button></>}`);
  return s;
 });

 await source('src/services/campaignCompleteCourtyardPublicEntry.js',courtyardPublicCodec);
 const v5Registry=await effective('src/services/campaignCompleteStoryConnectionCloudRegistry.json'),oldRegistry=JSON.parse(v5Registry.text);
 const registryBase={format:'gogo-campaign-courtyard-story-pocket-cloud-registry',version:1,id:'complete384-courtyard-story-pocket-public-normal-v6',parentProduct:PARENT,parentRequest:REQUEST,parentRegistry:{id:oldRegistry.id,fingerprint:oldRegistry.fingerprint},parentPolicy:await ref((await effective('src/services/campaignCompleteStoryConnectionCloudPolicy.js')).path),newMeaningfulRoot:'courtyardCampaign',allowedSlices:[...oldRegistry.allowedSlices,'courtyardCampaign'],validatedReceiptRoots:oldRegistry.validatedReceiptRoots,normalModeOnly:true,wholeCampaign:true,historicalRecordsRetainExactFingerprints:true,noLearningOrSpeakingEvidence:true,sourceOnly:false};
 const registry={...registryBase,fingerprint:sha(Buffer.from(stable(registryBase)))};
 await source('src/services/campaignCompleteCourtyardCloudRegistry.json',stable(registry));
 await source('src/services/campaignCompleteCourtyardCloudPolicy.js',courtyardCloudPolicy((await effective('src/services/campaignCompleteStoryConnectionCloudPolicy.js')).text));
 for(const suffix of ['Database','Storage','Controller','Transport','Save','Companion','Backend','Routes','Validate','DurableRepository','Host'])await newClone('src/services/campaignCompleteStoryConnectionCloud'+suffix+'.js','src/services/campaignCompleteCourtyardCloud'+suffix+'.js',s=>{
  s=s.replaceAll('campaignCompleteStoryConnectionCloud','campaignCompleteCourtyardCloud').replaceAll('gogo-campaign-story-pocket-continuation-v5','gogo-campaign-courtyard-story-pocket-continuation-v6').replaceAll('cloudSnapshotContinuation-complete384-pocket-v4-normal','cloudSnapshotContinuation-complete384-courtyard-story-pocket-v6-normal').replaceAll('cloudSnapshotContinuation-complete384-story-pocket-v5-normal','cloudSnapshotContinuation-complete384-courtyard-story-pocket-v6-normal');
  if(suffix==='Controller'){
   s=once(s,'row.manifest.version===5','row.manifest.version===6');
   s=once(s,"if(c.remote.sourceCohort!==sourceCohort)throw Error('This complete snapshot needs the reviewed public cohort migration.');", "if(c.remote.sourceCohort!==sourceCohort&&progressPolicy.registryFingerprints?.[c.remote.manifest?.version]!==c.remote.sourceCohort)throw Error('This complete snapshot needs an explicit source binding successor.');");
   s=once(s,'save.write(n,c.payload,c.expectedLocal);','save.write(n,save.project(c.payload),c.expectedLocal);');
   s=once(s,'cloudSnapshotContinuationManifest(row.manifest);return row;',"cloudSnapshotContinuationManifest(row.manifest);if(row.manifest.version>=4&&row.sourceCohort!==progressPolicy.registryFingerprints?.[row.manifest.version])throw Error('The retained snapshot fingerprint does not match its historical schema.');return row;");
  }
  if(suffix==='Backend'){
   s=once(s,'manifest.version===4&&r.sourceCohort','manifest.version>=4&&r.sourceCohort');
   s=once(s,'if(manifest.version<4){','if(manifest.version<6){');
   s=once(s,"New uploads require explicit whole Pocket V4 schema; only exact retained V1 stages/receipts may resume", "New uploads require the explicit Courtyard V6 schema; only exact retained older stages and receipts may resume");
   s=once(s,'p.manifest.version===4?progressPolicy.validatePublic','p.manifest.version>=6?progressPolicy.validatePublic');
  }
  if(suffix==='Validate'){
   s=once(s,"const registryFingerprint=progressPolicy.scope.id==='complete384-story-pocket-public-normal-v5'?progressPolicy.registryFingerprint:null;", "const registryFingerprint=progressPolicy.scope.id==='complete384-courtyard-story-pocket-public-normal-v6'?progressPolicy.registryFingerprint:null;");
   s=once(s,'r.manifest.version>=4?progressPolicy.validatePublic','r.manifest.version>=6?progressPolicy.validatePublic');
  }
  if(suffix==='Host')s=once(s,'!durableOptions.allowedSourceCohorts?.includes(registry.fingerprint)',"!durableOptions.allowedSourceCohorts?.includes(registry.fingerprint)||!durableOptions.allowedSourceCohorts?.includes(registry.parentRegistry.fingerprint)");
  return s;
 });
 await newClone('src/components/Opening/CampaignCompleteStoryConnectionCloudConnected.jsx','src/components/Opening/CampaignCompleteCourtyardCloudConnected.jsx',s=>s.replaceAll('CampaignCompleteStoryConnectionCloudConnected','CampaignCompleteCourtyardCloudConnected').replaceAll('campaignCompleteStoryConnectionCloud','campaignCompleteCourtyardCloud').replaceAll('cloudSnapshotContinuation-complete384-story-pocket-v5-normal','cloudSnapshotContinuation-complete384-courtyard-story-pocket-v6-normal'));
 await patch('src/components/SaveLoad/CampaignCompleteSaveRecovery.jsx',s=>s.replaceAll('CampaignCompleteStoryConnectionCloudConnected','CampaignCompleteCourtyardCloudConnected'));
 await patch('src/store/store.js',s=>{
  s="import {courtyardCampaignWrap} from '../services/courtyardCampaignIntegration.js';\nimport {createCourtyardCampaignPersistStorage} from '../services/courtyardCampaignPersistStorage.js';\n"+s;
  s=once(s,"const persistConfig = {", "export const courtyardCampaignStorageGuard=createCourtyardCampaignPersistStorage(scopedStorage(storage),IS_DEMO?'demo':'normal');\nconst persistConfig = {");
  s=once(s,'  storage: scopedStorage(storage), // Separate demo namespace; normal key is unchanged','  storage: courtyardCampaignStorageGuard, // Existing scoped mode storage, with preservation on invalid courtyard records');
  s=once(s,"    'storyConnection',","    'storyConnection',\n    'courtyardCampaign',");
  s=once(s,"const rootReducer=storyConnectionRootReducer(withCampaignCompletePocket(pocketParentRootReducer,{demo:IS_DEMO,readBackup:campaignCompleteStoryConnectionReadBackup}),{demo:IS_DEMO});", "const rootReducer=courtyardCampaignWrap(storyConnectionRootReducer(withCampaignCompletePocket(pocketParentRootReducer,{demo:IS_DEMO,readBackup:campaignCompleteCourtyardReadBackup}),{demo:IS_DEMO}),IS_DEMO?'demo':'normal');");
  s=once(s,"import {campaignCompleteStoryConnectionReadBackup} from '../services/campaignCompleteStoryConnectionPublicCodec.js';", "import {campaignCompleteCourtyardReadBackup} from '../services/campaignCompleteCourtyardPublicCodec.js';");
  return s;
 });
 await patch('src/store/loadSave.js',s=>{
  s="import {courtyardCampaignApplySave} from '../services/courtyardCampaignIntegration.js';\nimport {PLAY_MODE} from '../services/playMode.js';\n"+s;
  return once(s,"  const next = { ...state };", "  action={...action,payload:courtyardCampaignApplySave(action.payload,PLAY_MODE)};\n  const next = { ...state };");
 });
 await patch('src/services/saveManager.js',s=>{
  s="import {courtyardCampaignApplySave} from './courtyardCampaignIntegration.js';\n"+s;
  s=once(s,'function buildSaveData(state) {','function buildSaveData(state) {\n  state=courtyardCampaignApplySave(state,PLAY_MODE);');
  s=once(s,'  let state = saveData.data;','  let state = courtyardCampaignApplySave(saveData.data,PLAY_MODE);');
  return once(s,"    data: focusJourneysCompleteValidate(postStoryHomeValidate(decompressState(saveData.data),{demo:PLAY_MODE==='demo'}),{demo:PLAY_MODE==='demo'}),","    data: migrateState({...saveData,data:decompressState(saveData.data)}).data,");
 });
 await patch('src/components/Opening/OpeningWorld.jsx',s=>{
  s=once(s,"import { useEffect, useRef, useState } from 'react';", "import { useEffect, useRef, useState, useCallback } from 'react';");
  s=once(s,"import { store, persistor } from '../../store/store.js';", "import {store,persistor,courtyardCampaignStorageGuard} from '../../store/store.js';\nimport {applySave} from '../../services/applySave.js';");
  s=once(s,"import OasisImport from './OasisImport.jsx';", "import CourtyardCampaignPlayer,{downloadCourtyardFile} from './CourtyardCampaignPlayer.jsx';\nimport CourtyardCampaignRecovery from './CourtyardCampaignRecovery.jsx';");
  s=once(s,'import { undoCourtyardImport, resetDemoOasisWork, supplyDemoOasisWork }', 'import { resetDemoOasisWork, supplyDemoOasisWork }');
  s=once(s,'  const [courtyardImport, setCourtyardImport] = useState(false);',"  const [courtyardImport,setCourtyardImport]=useState(false);\n  const getCourtyardScene=useCallback(()=>game.current?.scene.getScene('OpeningScene'),[]);\n  const beforeCourtyardRoute=useCallback(()=>{setMoment(null);setTools(false);setLetter(null);EventBus.emit(EVENTS.OPENING_COMMAND,{command:'close'});},[]);");
  const old='{courtyardImport && <OasisImport onImported={() => { setCourtyardImport(false); setTools(false); EventBus.emit(EVENTS.OPENING_COMMAND, { command: \'travel\', map: \'backlanes\' }); }} />}';assert.equal(s.split(old).length,3);s=s.replaceAll(old,'{courtyardImport && <CourtyardCampaignPlayer mode={IS_DEMO?\'demo\':\'normal\'} getScene={getCourtyardScene} onBeforeRoute={beforeCourtyardRoute}/> }');
  const undo="      {life.importBackup && <button onClick={() => { dispatch(undoCourtyardImport(store.getState().time.totalGameMinutes)); setTools(false); EventBus.emit(EVENTS.OPENING_COMMAND, { command: 'close' }); }}>Restore workyard from before import</button>}";assert.equal(s.split(undo).length,3);s=s.replaceAll(undo,'');
  s=s.replaceAll('Bring over the original courtyard work','Courtyard: compare, copy or keep');
  return once(s,"    {(!ready || error) &&", "    <CourtyardCampaignRecovery storageGuard={courtyardCampaignStorageGuard} mode={IS_DEMO?'demo':'normal'} onRestore={applySave} downloadFile={downloadCourtyardFile}/>\n    {(!ready || error) &&");
 });

 // The exporter is a new public tool. No old game source, original save or running process changes.
 const exporterPath='public/tools/campaignCompleteCourtyardTransfer.html',html=courtyardTransferHTML();
 await fs.mkdir(path.dirname(physical(exporterPath)),{recursive:true});try{await fs.writeFile(physical(exporterPath),html,{flag:'wx'});}catch(error){if(error.code!=='EEXIST')throw error;assert.equal((await fs.readFile(physical(exporterPath))).toString(),html,'The previously constructed NEW exporter must retain its exact bytes');}const exporter=await ref(exporterPath);publicOwnership.push({...exporter,logicalURL:'/tools/campaignCompleteCourtyardTransfer.html',role:'Explicit owner gesture source export at either retained 3001 origin',sourceModeKeys:{normal:'gogo-living-courtyard-v1',demo:'gogo-demo:gogo-living-courtyard-v1'},autoOpened:false,storageWrites:0});
 const moduleSource=html.match(/<script type="module">([\s\S]*?)<\/script>/)?.[1];assert(moduleSource);await transform(moduleSource,{loader:'js',target:'firefox128'});parserReceipts.push({file:exporter.path,kind:'actual-installed-esbuild-exporter-module-parser',sha256:exporter.sha256,sourceBytes:exporter.bytes});

 // Compile the new public validator and unstarted server entry from the exact sparse sources.
 // Do not execute the compiled modules, initialize storage, listen, or create an account.
 const normalPublicMode="export const PLAY_MODE='normal',IS_DEMO=false;export const gameStorage={getItem(){throw Error('Public validation has no storage')},setItem(){throw Error('Public validation has no storage')},removeItem(){throw Error('Public validation has no storage')}};";
 const modeBinding=await writeNew(directory+'/compiler/normal-public-mode-binding.js',normalPublicMode);
 const plugin=loaded=>({name:'courtyard-exact-sparse-source',setup(b){b.onResolve({filter:/^\/src\//},args=>({path:args.path.slice(1),namespace:'courtyard-source'}));b.onResolve({filter:/.*/,namespace:'courtyard-source'},async args=>{if(!args.path.startsWith('.'))return{path:args.path,external:true};return{path:path.posix.normalize(path.posix.join(path.posix.dirname(args.importer),args.path)),namespace:'courtyard-source'};});b.onLoad({filter:/.*/,namespace:'courtyard-source'},async args=>{const row=args.path==='src/services/playMode.js'?modeBinding:output.get(args.path)||selected.get(args.path)||await ref(args.path),bytes=await pin(row);loaded.set(args.path,{file:args.path,...row,bytes:bytes.length,...(args.path==='src/services/playMode.js'?{publicNormalBinding:true,originalGameModeSourceUnchanged:true}:{})});return{contents:bytes.toString(),loader:args.path.endsWith('.json')?'json':args.path.endsWith('.jsx')?'jsx':'js'};});}});
 for(const [label,entry,platform]of [['public-validator','src/services/campaignCompleteCourtyardPublicEntry.js','neutral'],['guarded-server-candidate','src/services/campaignCompleteCourtyardCloudHost.js','node']]){
  const loaded=new Map(),result=await build({absWorkingDir:ROOT,stdin:{contents:'export * from '+JSON.stringify('/'+entry)+';',sourcefile:label+'.js',resolveDir:ROOT},plugins:[plugin(loaded)],bundle:true,write:false,format:'esm',platform,target:'es2022',metafile:true,logLevel:'silent'});assert.equal(result.outputFiles.length,1);const compiled=result.outputFiles[0].text;
  await writeNew(directory+'/compiler/'+label+'-constructed-source.mjs',compiled);
  await writeNew(directory+'/compiler/'+label+'-constructed-inputs.json',[...loaded.values()]);
  if(label==='public-validator'){const ast=parse(compiled,{sourceType:'module'}),forbidden=new Set(['window','document','navigator','localStorage','indexedDB','fetch','Audio','store']),references=[],localBindings=new Set(ast.program.body.flatMap(n=>n.type==='VariableDeclaration'?n.declarations.filter(d=>d.id.type==='Identifier').map(d=>d.id.name):n.type==='FunctionDeclaration'?[n.id.name]:[]));function visit(n,p,k){if(!n||typeof n!=='object')return;if(n.type==='Identifier'&&forbidden.has(n.name)&&!localBindings.has(n.name)&&!((p?.type==='ObjectProperty'||p?.type==='ObjectMethod')&&k==='key'&&!p.computed)&&!(p?.type==='MemberExpression'&&k==='property'&&!p.computed))references.push(n.name);for(const[key,value]of Object.entries(n))if(Array.isArray(value))value.forEach(x=>visit(x,n,key));else if(value&&typeof value==='object')visit(value,n,key);}visit(ast);assert.equal(references.length,0,'Public validator must remain browser and store free: '+references.join(','));assert([...loaded.values()].every(r=>!r.file.includes('/store/')&&(!r.file.endsWith('/playMode.js')||r.publicNormalBinding)));await source('src/services/campaignCompleteCourtyardPublicCodec.js',compiled);}
  const compiledRef=await writeNew(directory+'/compiler/'+label+'.mjs',compiled),metafile=await writeNew(directory+'/compiler/'+label+'-metafile.json',result.metafile),actualInputs=await writeNew(directory+'/compiler/'+label+'-actual-inputs.json',[...loaded.values()]);compilerReceipts.push({kind:'actual-installed-esbuild-sparse-successor-compilation',entry,output:compiledRef,metafile,actualInputs,actuallyCompiled:true,executed:false,browserFree:label==='public-validator',storeFree:label==='public-validator',serverStarted:false,listener:false});
 }
 const layer=await writeNew(directory+'/layer-overlay.json',{schemaVersion:1,baseProposalSHA256:BASE_PROPOSAL.sha256,label:'Deliberate native courtyard comparison, copy, recovery and saved return with separate V6 public ownership',applyAfter:parent.layers.at(-1),parentProduct:PARENT,parentRequest:REQUEST,files,media:[],sourceOnly:true,normalDemoSeparate:true,originalCourtyardSaveIntact:true,historicalV5FilesUnchanged:true,testsRun:false,browserLaunches:0,published:false});
 const publicABI=await writeNew(directory+'/public-ownership.json',{schemaVersion:1,kind:'sealed-courtyard-public-source-ownership',newRoot:'courtyardCampaign',publicValidator:output.get('src/services/campaignCompleteCourtyardPublicCodec.js'),cloudRegistry:output.get('src/services/campaignCompleteCourtyardCloudRegistry.json'),registryFingerprint:registry.fingerprint,historicalRegistryFingerprint:oldRegistry.fingerprint,historicalVersionFingerprints:{4:oldRegistry.parentRegistry.fingerprint,5:oldRegistry.fingerprint,6:registry.fingerprint},guardedServerEntry:output.get('src/services/campaignCompleteCourtyardCloudHost.js'),exporter:publicOwnership[0],envelope:{format:'gogo-courtyard-transfer',version:2,hashAlgorithm:'SHA-256 of exact UTF-8 sourceText',fields:['format','version','mode','sourceKey','sourceOrigin','sourceSHA256','sourceText'],sourceOrigins:['http://127.0.0.1:3001','http://localhost:3001'],modeEncoded:true,modeFallback:false,automaticImport:false},compilerReceipts,oldPublicAndCloudSourcesRetained:frozenReuse.filter(r=>r.reason.includes('V5')),sourceConstructed:true,actualService:false,actualAccount:false,actualPlayerAcceptance:false,actualOfflineAcceptance:false,qualifiedAcceptance:false,rightsAcceptance:false,ownerAcceptance:false,published:false});
 const descriptor=await writeNew(directory+'/source-descriptor.json',{schemaVersion:1,kind:'campaign-complete-courtyard-source-successor',startedAtUTC,finishedAtUTC:new Date().toISOString(),constructor:await ref('scripts/campaignCompleteCourtyardPrepare.mjs'),templates:await ref('scripts/campaignCompleteCourtyardTemplates.mjs'),parentProduct:PARENT,parentRequest:REQUEST,layer,publicOwnership:publicABI,exporter,sourceRows:files.length,reusedSources:frozenReuse,parserReceipts,compilerReceipts,actualConstructorPID:process.pid,sourceConstructed:true,actualSourceParser:true,actualPublicValidatorCompiled:true,actualGuardedServerCandidateCompiled:true,actualFullProductCompiled:false,actualNativeArtifactsBuilt:false,serverStarted:false,listeners:0,storageReads:0,storageWrites:0,audioPlayed:false,testsRun:false,browserLaunches:0,playThroughs:0,actualPlayerAcceptance:false,actualOfflineAcceptance:false,qualifiedAcceptance:false,rightsAcceptance:false,ownerAcceptance:false,published:false,freeBytes:await requireCapacity()});
 for(const r of [...files.map(r=>({path:r.candidate,sha256:r.afterSHA256})),...frozenReuse,PARENT,REQUEST,exporter])await pin(r);
 console.log(JSON.stringify({descriptor,layer,publicOwnership:publicABI,exporter,registryFingerprint:registry.fingerprint,sourceRows:files.length}));return{descriptor,layer,publicOwnership:publicABI,exporter};
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){assert(process.argv.length<=3);await prepareCampaignCompleteCourtyard(process.argv[2]);}
