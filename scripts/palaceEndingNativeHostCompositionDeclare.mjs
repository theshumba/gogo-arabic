// References and sparse support rows only. No graph, art, host or compiler is executed here.
import fs from 'node:fs/promises';import path from 'node:path';import assert from 'node:assert/strict';
import {ROOT,OUT,BASE,pin,ref,read,writeNew} from './palaceEndingNativeHostCompositionCore.mjs';
const first=JSON.parse(await read(OUT+'/manifest.json')),base=JSON.parse(await pin(BASE));
const rows=new Map(first.nativeRows.map(r=>[r.file,r])),pins=new Map(first.sourcePins.map(r=>[r.path,r]));
const canonical=new Set(JSON.parse(await pin(first.endingProposal)).files.map(r=>r.file));
const extras=new Set(['index.html','src/main.jsx',...base.adapterInputs.map(r=>r.file),...base.stages.filter(r=>r.file?.startsWith('src/')).map(r=>r.file)]);
for(const d of await fs.readdir(path.resolve(ROOT,base.sourceRoot,'src/services')))if(/^(worldStreaming|worldContentPacks|nativeRuntimeEdition|nativeOfflineIntegration|NativeRuntimeEdition).*\.(js|jsx|css)$/.test(d)&&!d.includes('.test.'))extras.add('src/services/'+d);
for(const file of extras){if(rows.has(file)||canonical.has(file))continue;const r=await ref(base.sourceRoot+'/'+file);pins.set(r.path,r);rows.set(file,{file,candidate:r,origin:{retainedFiniteNative:r},edits:[],retainedExact:true});}
for(const input of first.predecessorMedia.concat([first.endingMedia]))for(const r of JSON.parse(await pin(input)).rows){const media=await ref(r.candidate);assert.equal(media.sha256,r.sha256);pins.set(media.path,media);}
for(const r of [await ref(base.config.path),first.endingReady,await ref('.local/palaceEndingRegistration/composition-baseline.json'),await ref('scripts/continuingLifeNativeCompileVirtualCore.mjs'),await ref('node_modules/vite/dist/node/index.d.ts')])pins.set(r.path,r);
const original=(await pin(first.indexGenerator.before)).toString(),footer=original.slice(original.indexOf('\nif(process.argv[1]===new URL(import.meta.url).pathname)'));
const workerEditions=[];for(const file of ['nativeRuntimeEditionCurrent.json','nativeRuntimeEditionFutureBoatyard.json']){const r=await ref(base.sourceRoot+'/src/services/'+file);workerEditions.push(r);pins.set(r.path,r);}
const workerSource=await ref(base.sourceRoot+'/src/services/nativeOfflineIntegrationWorker.js');pins.set(workerSource.path,workerSource);
const m={...first,previousDeclaration:await ref(OUT+'/manifest.json'),nativeRows:[...rows.values()],sourcePins:[...pins.values()],indexGenerator:{...first.indexGenerator,footerRemoved:footer},retainedNativeSupportRows:[...rows.values()].filter(r=>r.retainedExact).length,workerEditions,workerSource,baseConfiguration:base.config,originalMediaPins:base.mediaPins,originalMediaSourceRoot:base.sourceRoot,allCurrentFiniteLifecycleDownloadRestoreReadForAndReviewDeltasExplicit:true,ordinaryEnding82KeptSeparate:true,actualGenuineScholarParents:0,actualPrivateApplied:false,actualCompiled:false};
for(const e of m.indexGenerator.edits){if(e.before==='future?237:231'){e.before='assert.equal(Object.keys(p.maps).length,future?237:231);';e.after='assert.equal(Object.keys(p.maps).length,300);';}if(e.before==='future?223:217'){e.before='assert.equal(p.peopleRows.length,future?223:217);';e.after='assert.equal(p.peopleRows.length,286);';}}
console.log(JSON.stringify({manifest:await writeNew(OUT+'/manifest-v4.json',m),nativeRows:m.nativeRows.length,pins:m.sourcePins.length,actualCompiled:false}));
