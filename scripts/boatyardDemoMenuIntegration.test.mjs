// Synthetic calls into unchanged public controls and actual map data, never a player profile.
import test from 'node:test';
import assert from 'node:assert/strict';
import {ROOT,WORLD,read,inputs,menuManifest,NATIVE_COHORT,rendererDigest} from './boatyardDemoMenuIntegrationCore.mjs';
import {boatyardDemoMenuIntegrationRecipe,boatyardDemoMenuIntegrationPrecacheSource,boatyardDemoMenuIntegrationRootPrepare,boatyardDemoMenuIntegrationRootCompileOrdinary} from './boatyardDemoMenuIntegrationRecipe.mjs';
import {boatyardDemoMenuIntegrationCompiledShape,boatyardDemoMenuIntegrationPreflight,boatyardDemoMenuIntegrationTerminalShape,boatyardDemoMenuIntegrationJourneyRequirements} from './boatyardDemoMenuIntegrationPreflight.mjs';
import {OPENING_PLACEMENTS,getOpeningMap,openingBlocked} from '../src/data/opening/placements.js';
import {freshCoastalBoatyard} from '../src/data/oasis/coastalBoatyard.js';
import {coastalBoatyardDemoMoment,coastalBoatyardDemoPose} from '../src/data/oasis/coastalBoatyardDemo.js';

function button(source,label,bindings){const end=source.indexOf('>'+label+'</button>');assert(end>=0,label);const start=source.lastIndexOf('<button ',end),fragment=source.slice(start,end),expression=fragment.slice(fragment.indexOf('onClick={')+'onClick={'.length).trim();assert(expression.endsWith('}'));return Function(...Object.keys(bindings),'return ('+expression.slice(0,-1)+');')(...Object.values(bindings));}
function reducer(source,name,bindings){const match=source.match(new RegExp('  '+name+'\\(state\\) \\{([^\\n]*)\\},'));assert(match,name);return Function(...Object.keys(bindings),'state',match[1]).bind(null,...Object.values(bindings));}

test('standalone rows require their exact baselines and combined controls allocate nothing',async()=>{
 for(const edition of ['ordinary237','nativeSource3']){const r=await boatyardDemoMenuIntegrationRecipe(edition);assert.equal(r.applicationRows.length,1);assert(r.baselineSourceRootReadOnly&&r.actualTargetMustBeFreshIsolatedCopy);assert.equal(r.actualApplication,false);assert.equal(r.actualBuild,false);await assert.rejects(boatyardDemoMenuIntegrationRecipe(edition,{sourceRoot:'.local/unrelated-source'}));}
 await assert.rejects(boatyardDemoMenuIntegrationRecipe('243-worlds'));
 const pending=await boatyardDemoMenuIntegrationRecipe('nativeSource3-with-download-controls');assert.equal(pending.status,'pending-frozen-controls');assert.deepEqual(pending.applicationRows,[]);assert.equal(pending.compileAllowed,false);assert.equal(pending.preflightAllowed,false);assert.equal(pending.composition.controlsReadiness,null);
});
test('native menu has a new renderer identity while retaining all ten other finite inputs',async()=>{
 const m=await menuManifest(),{cohort}=await inputs();assert.notEqual(m.native.expectedRendererInputDigest,cohort.rendererSourceCohortSHA256);assert.equal(m.native.expectedRendererInputDigest,rendererDigest(m.native.expectedAdapterInputs));
 assert.deepEqual(m.native.expectedAdapterInputs.filter(r=>r.file!==WORLD),cohort.adapterInputs.filter(r=>r.file!==WORLD).map(({file,sha256})=>({file,sha256})));
 assert.equal(m.native.originalSourceCohort,cohort.sourceCohort);assert.equal(m.native.finiteMediaFiles,4035);assert.deepEqual(m.native.retainedStreamingAndRuntimeStages,cohort.stages);assert.deepEqual(m.native.retainedNativeSavedRouteDeclaration,cohort.nativeSavedRouteContinuation);
});
test('the unchanged public Travel control reaches all six registered safe starts without story actions',async()=>{
 const m=await menuManifest(),{cohort}=await inputs();
 for(const variant of [m.ordinary,m.native]){
  const source=(await read(variant.applicationRow.candidate)).toString(),scene=(await read(variant===m.ordinary?'src/game/scenes/OpeningScene.js':cohort.sourceRoot+'/src/game/scenes/OpeningScene.js')).toString();
  assert(source.includes('tools && IS_DEMO && <section'));const a=scene.indexOf('this.commandHandler = '),b=scene.indexOf('\n    EventBus.on(EVENTS.OPENING_COMMAND',a);assert(a>=0&&b>a);
  const story={coastalArrival:{phase:'passed',unknown:42},coastalBoatyard:{phase:'succeeded',unknown:'retained'},learning:{recall:'retained'}},before=structuredClone(story);
  for(const destination of m.destinations){const entered=[],context={enter:(map,position)=>entered.push({map,position}),walker:{}},handler=Function('OPENING_PLACEMENTS','return '+scene.slice(a+'this.commandHandler = '.length,b).trim().replace(/;$/,'')+';').call(context,OPENING_PLACEMENTS);let closed=0;
   button(source,'Travel',{close:()=>closed++,setTools:v=>assert.equal(v,false),destination:destination.id,EventBus:{emit:(event,payload)=>{assert.equal(event,'synthetic-opening-command');handler(payload);}},EVENTS:{OPENING_COMMAND:'synthetic-opening-command'}})();
   assert.equal(closed,1);assert.deepEqual(entered,[{map:destination.id,position:destination.start}]);const map=getOpeningMap(destination.id,{},null,null,{});assert(!openingBlocked(map,destination.start.x,destination.start.y));assert.deepEqual(story,before);
  }
 }
});
test('unchanged Enter moment and Reset remain separate scoped actions for both patch variants',async()=>{
 const m=await menuManifest();for(const edition of [m.ordinary,m.native])for(const variant of ['two-piece','three-piece']){
  const source=(await read(edition.applicationRow.candidate)).toString(),actions=[],emissions=[],bindings={close:()=>{},setTools:v=>assert.equal(v,false),dispatch:a=>actions.push(a),EventBus:{emit:(_,p)=>emissions.push(p)},EVENTS:{OPENING_COMMAND:'synthetic-opening-command'},coastalBoatyardDemoPose,coastalBoatyardMoment:'patch-cut',coastalBoatyardVariant:variant,setDemoCoastalBoatyardMoment:p=>({type:'demo-moment',payload:p}),resetDemoCoastalBoatyardChecks:()=>({type:'demo-checks-reset'}),resetDemoCoastalBoatyard:()=>({type:'demo-boatyard-reset'})};
  button(source,'Enter boatyard moment',bindings)();assert.deepEqual(actions,[{type:'demo-moment',payload:{id:'patch-cut',variant}},{type:'demo-checks-reset'}]);assert.deepEqual(emissions,[{command:'travel',...coastalBoatyardDemoPose('patch-cut',variant)}]);actions.length=0;emissions.length=0;
  button(source,'Reset boatyard',bindings)();assert.deepEqual(actions,[{type:'demo-boatyard-reset'},{type:'demo-checks-reset'}]);assert.deepEqual(emissions,[{command:'travel',map:'coastalBoatyardGate'}]);assert.equal(coastalBoatyardDemoMoment('patch-cut',variant).variant,variant);
 }
});
test('actual scoped reset reducer bodies preserve earlier leaves and are no-ops outside demo',async()=>{
 const checks=(await read('src/store/slices/demoSlice.js')).toString(),journey=(await read('src/store/slices/oasisJourneySlice.js')).toString();
 for(const demo of [false,true]){const root={opening:{facts:{coastalArrivalPassed:true,coastalBoatyardReady:true,coastalBoatyardPassed:true,unknown:'retained'}},completedChecks:{'coastalArrival:trial':{kept:1},'coastalBoatyard:trial':{old:1},unknown:{kept:2}},coastalArrival:{phase:'passed'},coastalBoatyard:{phase:'succeeded'},learning:{unknown:3}};
  const before=structuredClone(root);reducer(checks,'resetDemoCoastalBoatyardChecks',{IS_DEMO:demo})(root);reducer(journey,'resetDemoCoastalBoatyard',{IS_DEMO:demo,freshCoastalBoatyard})(root);
  if(!demo)assert.deepEqual(root,before);else{assert.deepEqual(root.coastalArrival,before.coastalArrival);assert.deepEqual(root.learning,before.learning);assert.equal(root.opening.facts.coastalArrivalPassed,true);assert.equal(root.opening.facts.unknown,'retained');assert.deepEqual(root.completedChecks,{'coastalArrival:trial':{kept:1},unknown:{kept:2}});assert.deepEqual(root.coastalBoatyard,freshCoastalBoatyard());}
 }
});
test('old4a, incomplete and synthetic compiled cohorts cannot become menu proof',async()=>{
 const r=await boatyardDemoMenuIntegrationRecipe('nativeSource3'),{cohort}=await inputs();assert.throws(()=>boatyardDemoMenuIntegrationCompiledShape(cohort,r));for(const fixture of [{fixture:true},{sourceFixture:true},{sourceFixtureOnly:true}])assert.throws(()=>boatyardDemoMenuIntegrationCompiledShape({...cohort,...fixture},r));
 await assert.rejects(boatyardDemoMenuIntegrationPreflight({edition:'nativeSource3',cohort:NATIVE_COHORT,rootClosedTool:{path:'unused',sha256:'0'.repeat(64)}}));
 await assert.rejects(boatyardDemoMenuIntegrationPreflight({edition:'nativeSource3',cohort:{path:'.local/nativeRestoreIntegration/root-preparations/root-boatyard-demo-menu-x/../old/nativeStreamingApplication-cohort.json',sha256:'0'.repeat(64)}}));
});
test('the real installed direct-terminal shape is retained while failed or unfinished terminals reject',async()=>{
 const {cohort}=await inputs(),terminal=JSON.parse(await read(cohort.compileTerminals[0].path));assert.equal(terminal.actualChildPID,undefined);assert.equal(boatyardDemoMenuIntegrationTerminalShape(terminal).newMenuCompileAcceptance,false);
 for(const change of [{actualExitCode:1},{actualSignal:'SIGTERM'},{finishedAtUTC:null},{error:'unclosed child'}])assert.throws(()=>boatyardDemoMenuIntegrationTerminalShape({...terminal,...change}));
});
test('the future ordinary precache entry changes only its bounded private output path',async()=>{
 const original=(await read('scripts/generate-precache.mjs')).toString(),site='.local/boatyardDemoMenuIntegration/root-preparations/root-boatyard-demo-menu-contract/site',derived=boatyardDemoMenuIntegrationPrecacheSource(original,site);
 assert.equal(derived.actualCompile,false);assert(derived.onlyExactPrivateDistPathChanged);assert(derived.candidate.includes(JSON.stringify(ROOT+'/'+site)));for(const bad of ['dist','.local/boatyardDemoMenuIntegration/root-preparations/sibling/site','.local/boatyardDemoMenuIntegration/root-preparations/root-boatyard-demo-menu-contract/site2'])assert.throws(()=>boatyardDemoMenuIntegrationPrecacheSource(original,bad));
});
test('later menu requirements demand real dropdown selections and preserve normal profiles',()=>{
 const r=boatyardDemoMenuIntegrationJourneyRequirements();assert(r.sixSelectionsMustUseActualOpeningPlaceDropdown&&r.physicalHarbourFallbackIsNotMenuProof);assert(r.travelMustPreserveBoatyardAndEarlierStoryLeaves&&r.normalLocalAndIndexedDbMustRemainExact);assert(r.bothMaterialVariantsAndBoatyardResetRequired&&r.realMutedFirefoxOnly);assert.equal(r.newDistrictOrHumanAcceptanceGranted,false);
});
test('Root source allocation and build exports require their explicit caller gates',async()=>{
 assert.equal(process.env.BOATYARD_DEMO_MENU_ROOT_PREPARE,undefined);assert.equal(process.env.BOATYARD_DEMO_MENU_ROOT_COMPILE,undefined);await assert.rejects(boatyardDemoMenuIntegrationRootPrepare('nativeSource3','root-boatyard-demo-menu-uneared-source-fixture'));await assert.rejects(boatyardDemoMenuIntegrationRootPrepare('ordinary237','root-boatyard-demo-menu-uneared-source-fixture'));await assert.rejects(boatyardDemoMenuIntegrationRootCompileOrdinary('root-boatyard-demo-menu-uneared-source-fixture'));
});
