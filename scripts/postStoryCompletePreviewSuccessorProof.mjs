import path from 'node:path';
import assert from 'node:assert/strict';
import {build} from 'esbuild';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {ROOT,OUT,BASE,read,json,sha,write} from './postStoryCompletePreviewCompose.mjs';
import {DistinctRefusal,distinctPreflight,validateCastDeclarations,validatePNGHeader,collectMerchantGrips,distinctCarrySource,distinctRuntimeSource,NATIVE_SNAPSHOTS} from './postStoryCompletePreviewDistinctMaterialize.mjs';

export const SUCCESSOR_PROOF=OUT+'/successor-proof';
export const FUNCTIONAL_SHA='c02434d594e67c7f546c20851a8a9c8eebfbe9e77bc3fcfba03271c874fa2a3e';
export const CAST_SHA='feabc6cf335ede01f5606b194a88ca4ba0cbf89e45c97e6576213abd42d46360';
const OPTIONS={baseOverlayPath:OUT+'/functional/overlay.json',baseOverlaySHA256:FUNCTIONAL_SHA,castOverlayPath:'.local/postStoryDistinctCast/cast-overlay.json',castOverlaySHA256:CAST_SHA};

export async function successorProof(){
 const prepared=await distinctPreflight(OPTIONS),cases=[];
 const refusal=async(code,fn)=>{await assert.rejects(async()=>fn(),error=>error instanceof DistinctRefusal&&error.code===code);cases.push(code);};
 const roles=new Set(prepared.cast.rows.map(r=>r.role)),mutate=fn=>{const c=structuredClone(prepared.cast);fn(c);return c;};
 await refusal('BASE_PIN_REQUIRED',()=>distinctPreflight({}));
 await refusal('CAST_PIN_REQUIRED',()=>distinctPreflight({baseOverlayPath:OPTIONS.baseOverlayPath,baseOverlaySHA256:FUNCTIONAL_SHA}));
 await refusal('BASE_PIN',()=>distinctPreflight({...OPTIONS,baseOverlaySHA256:'0'.repeat(64)}));
 await refusal('CAST_PIN',()=>distinctPreflight({...OPTIONS,castOverlaySHA256:'0'.repeat(64)}));
 await refusal('CAST_SCHEMA',()=>validateCastDeclarations(mutate(c=>c.sourceOnly=false),roles));
 await refusal('CAST_ACCEPTANCE',()=>validateCastDeclarations(mutate(c=>c.actualPlayed=true),roles));
 await refusal('CAST_ROLE_SET',()=>validateCastDeclarations(mutate(c=>c.rows[0].role=c.rows[1].role),roles));
 await refusal('CAST_ROLE_SET',()=>validateCastDeclarations(mutate(c=>c.rows[0].role='seaOfInkNadia'),roles));
 await refusal('CAST_PIXEL_ROW_SET',()=>validateCastDeclarations(mutate(c=>c.rows[0].sourceRow=c.rows[1].sourceRow),roles));
 await refusal('CAST_CANDIDATE_SCOPE',()=>validateCastDeclarations(mutate(c=>c.rows[0].candidate='.local/postStoryDistinctCast/../unapproved.png'),roles));
 await refusal('CAST_FILE_PIN',()=>validateCastDeclarations(mutate(c=>c.rows[0].sha256='unpinned'),roles));
 await refusal('NATIVE_FRAME_SCHEMA',()=>validateCastDeclarations(mutate(c=>c.rows[0].frameWidth=32),roles));
 await refusal('GRIP_SCHEMA',()=>validateCastDeclarations(mutate(c=>c.sourceAdapter.exportName='inventedGrip'),roles));
 const originalPNG=await read(prepared.cast.rows[0].candidate);
 await refusal('PNG_NATIVE_SCHEMA',()=>validatePNGHeader(Buffer.from('not a PNG'),prepared.cast.rows[0]));
 const doubled=Buffer.from(originalPNG);doubled.writeUInt32BE(512,16);
 await refusal('PNG_NATIVE_SCHEMA',()=>validatePNGHeader(doubled,prepared.cast.rows[0]));
 await refusal('GRIP_EXPORT',()=>collectMerchantGrips(null));
 await refusal('GRIP_GEOMETRY',()=>collectMerchantGrips(()=>({x:100,y:0,layer:'front'})));
 await refusal('CARRY_SOURCE_ABI',()=>distinctCarrySource('unrelated source'));
 await refusal('RUNTIME_SOURCE_ABI',()=>distinctRuntimeSource('unrelated source'));
 assert.equal(distinctRuntimeSource(prepared.runtimeSource),prepared.runtimeSource);
 assert.equal(prepared.runtimeSource,(await read(prepared.runtime.candidate)).toString());
 for(const key of NATIVE_SNAPSHOTS){const row=prepared.base.files.find(r=>r.file==='src/data/oasis/'+key+'Scene.js');assert.ok(row,key+' pinned actual callback');assert.equal(sha(await read(row.candidate)),row.afterSHA256);}
 const base=await json(BASE),sources=new Map([...base.files,...prepared.base.files].map(r=>[path.resolve(ROOT,r.file),r]));
 const overrides=new Map([[path.resolve(ROOT,prepared.carry.file),prepared.carrySource],[path.resolve(ROOT,prepared.cast.sourceAdapter.file),(await read(prepared.cast.sourceAdapter.candidate)).toString()]]);
 const plugin={name:'exact-successor-source',setup(b){b.onResolve({filter:/^\./},a=>{const f=path.resolve(a.resolveDir,a.path);return sources.has(f)||overrides.has(f)?{path:f}:null;});b.onLoad({filter:/\.(js|jsx|json)$/},async a=>{const row=sources.get(a.path);if(overrides.has(a.path)||row)return {contents:overrides.get(a.path)||(await read(row.candidate)).toString(),loader:a.path.endsWith('.json')?'json':a.path.endsWith('.jsx')?'jsx':'js',resolveDir:path.dirname(a.path)};});}};
 const entry=`import {getOpeningMap} from './src/data/opening/placements.js';
import {postStoryRootReducer,postStoryPhysical,postStoryDrawCarry} from './src/data/oasis/postStoryCompletePreviewRuntime.js';
import {merchantsIslandCarry,merchantsIslandCarryShown} from './src/data/oasis/merchantsIslandCarry.js';
import {merchantsIslandDemoMoment,merchantsIslandDemoPose} from './src/data/oasis/merchantsIslandDemo.js';
import {merchantsIslandRouteModels,merchantsIslandRouteAnswer} from './src/data/oasis/merchantsIslandLines.js';
import {validateMerchantsIsland} from './src/data/oasis/merchantsIsland.js';
import {NATIVE_WORDS} from './src/data/oasis/roadCurriculum.js';
import {freshOasisJourney} from './src/data/oasis/journey.js';
export {getOpeningMap,postStoryRootReducer,postStoryPhysical,postStoryDrawCarry,merchantsIslandCarry,merchantsIslandCarryShown,merchantsIslandDemoMoment,merchantsIslandDemoPose,merchantsIslandRouteModels,merchantsIslandRouteAnswer,validateMerchantsIsland,NATIVE_WORDS,freshOasisJourney};`;
 const built=await build({stdin:{contents:entry,resolveDir:ROOT,sourcefile:'post-story-successor-proof.js'},bundle:true,write:false,format:'esm',platform:'node',packages:'external',plugins:[plugin],define:{'import.meta.env.BASE_URL':'"/"','import.meta.env.DEV':'false'},logLevel:'silent'});
 const file=SUCCESSOR_PROOF+'/runtime.mjs';await write(file,built.outputFiles[0].contents);const r=await import(pathToFileURL(path.resolve(ROOT,file)).href+'?'+sha(built.outputFiles[0].contents));
 const {configureStore}=await import('@reduxjs/toolkit'),carryFrames=[],work=[];
 const pages=['oasis_village','ancient_library','desert_marketplace','farmland','bedouin_camp','mountain_village','coastal_port','royal_palace'];
 function art(row,person=false){return {x:person?row.xPx:row.x,y:person?row.yPx:row.y,depth:row.depth,visible:true,active:true,texture:{key:person?'opening:people':'opening:'+row.asset},frame:{name:person?row.frame:0},setOrigin(){return this;},setVisible(v){this.visible=v;return this;},setTexture(v){this.texture.key=v;return this;},setPosition(x,y){this.x=x;this.y=y;return this;},setDepth(v){this.depth=v;return this;},destroy(){this.active=false;}};}
 function sceneFor(root){const map=r.getOpeningMap(root.opening.map,{},null,undefined,root.oasisJourney);return {sourceFixtureOnly:true,map,walker:{position:{...root.opening.position},display:{...root.opening.position,frame:0,lift:0},path:[]},loadFailed:false,peopleArts:new Map(map.people.map(p=>[p.id,art(p,true)])),objectArts:new Map(map.sprites.map(p=>[p.id,art(p)])),displays:[],add:{image:()=>art({x:0,y:0})}};}
 for(const variant of ['dates-offer','cloth-offer']){
  const leaf=r.merchantsIslandDemoMoment('crossing',variant);leaf.demoSkips=[];leaf.replies=leaf.replies.map(reply=>({...reply,demo:false}));r.validateMerchantsIsland(leaf,{demo:false});
  const root={sourceFixtureOnly:true,actualPlayed:false,opening:{profile:'reader',...r.merchantsIslandDemoPose('crossing',variant),words:Object.fromEntries(Object.keys(r.NATIVE_WORDS).map(id=>[id,{taughtAt:1,primary:'read',context:'explicit-unearned-successor-fixture',modalities:{read:{taughtAt:1}}}])),facts:{}},oasisJourney:{...r.freshOasisJourney(),merchantsIsland:leaf,campaign:{pages:[...pages],ending:{id:'manuscript-ending',version:1,completed:true,pagesObserved:[...pages]}}},time:{isPaused:false},vocabulary:{untouched:true},achievements:{untouched:true}};
  const evidence=JSON.stringify([root.opening.words,root.oasisJourney.campaign,root.vocabulary,root.achievements]),store=configureStore({reducer:r.postStoryRootReducer((state=root)=>state,{demo:false}),middleware:g=>g({serializableCheck:false})});
  const send=event=>{const state=store.getState(),scene=sceneFor(state),physical=r.postStoryPhysical(scene,state,false,false);assert.ok(physical);store.dispatch({type:'postStory/command',payload:{key:'merchantsIsland',event:{...event,revision:state.oasisJourney.merchantsIsland.revision},physical}});assert.ok(store.getState().oasisJourney.merchantsIsland.revision>state.oasisJourney.merchantsIsland.revision,event.type+' actual normal callback');};
  for(const line of r.merchantsIslandRouteModels('water')){
   const state=store.getState(),scene=sceneFor(state),physical=r.postStoryPhysical(scene,state,false,false),missing={...physical,modelAssets:{}},event={type:'route-model',id:'water',line,revision:state.oasisJourney.merchantsIsland.revision};store.dispatch({type:'postStory/command',payload:{key:'merchantsIsland',event,physical:missing}});assert.equal(store.getState(),state,'Absent displayed work object is refused');
   send(event);
  }
  send({type:'checkpoint',id:'water',selected:r.merchantsIslandRouteAnswer(variant,'water')});const staged=store.getState();assert.equal(staged.oasisJourney.merchantsIsland.trade.staged,true);assert.equal(JSON.stringify([staged.opening.words,staged.oasisJourney.campaign,staged.vocabulary,staged.achievements]),evidence);r.validateMerchantsIsland(staged.oasisJourney.merchantsIsland,{demo:false});work.push({variant,sourceFixtureOnly:true,normalRouteModels:r.merchantsIslandRouteModels('water').length,normalCheckpoint:true,finiteStockPreserved:true,actualPlayed:false});
  for(const dir of ['down','left','right','up'])for(let frame=0;frame<4;frame++){
   const scene=sceneFor(staged),person=scene.map.people.find(p=>p.id==='merchantsIslandnada'),actor=scene.peopleArts.get(person.id);person.dir=dir;actor.frame.name=Math.floor(person.frame/16)*16+({down:0,left:4,right:8,up:12}[dir])+frame;
   assert.equal(r.postStoryPhysical(scene,staged,false,false),null,'Staged actual cargo must be shown first');r.postStoryDrawCarry(scene,staged);const carry=r.merchantsIslandCarry(staged.oasisJourney.merchantsIsland.trade,scene.map.id,dir,frame),art=scene.merchantsIslandCarryArt,expected=prepared.grips[carry.goods+':'+dir+':'+frame];assert.deepEqual(carry.grip,expected);assert.equal(art.x,actor.x+expected.x);assert.equal(art.y,actor.y+expected.y);assert.equal(art.depth,person.depth+(expected.layer==='front'?1:-1));assert.equal(r.merchantsIslandCarryShown(scene,staged.oasisJourney.merchantsIsland.trade),true);assert.ok(r.postStoryPhysical(scene,staged,false,false));
   art.x++;assert.equal(r.merchantsIslandCarryShown(scene,staged.oasisJourney.merchantsIsland.trade),false);assert.equal(r.postStoryPhysical(scene,staged,false,false),null);art.x--;actor.frame.name='missing';assert.equal(r.merchantsIslandCarryShown(scene,staged.oasisJourney.merchantsIsland.trade),false);carryFrames.push({goods:carry.goods,dir,frame,...expected,actualDrawCallback:true,incorrectShownRefused:true,sourceFixtureOnly:true});
  }
 }
 assert.equal(carryFrames.length,32);
 const receipt={schemaVersion:1,sourceOnly:true,sourceFixturesExplicitlyUnearned:true,functionalParentSHA256:FUNCTIONAL_SHA,castParentSHA256:CAST_SHA,typedRefusalCases:cases.length,typedRefusals:cases,allElevenNativeCallbacksPinned:true,runtimeDeltaIdentity:true,sourceCarrySHA256:sha(Buffer.from(prepared.carrySource)),gripAdapterSHA256:prepared.cast.sourceAdapter.sha256,normalMerchantsWaterWork:work,actualCargoDrawFrames:carryFrames,sourceOutputSHA256:sha(built.outputFiles[0].contents),mediaMaterializerExecuted:false,actualApplication:false,actualProductBuild:false,actualBrowser:false,actualPlayed:false,distinctFinishedCharacterAcceptance:false,nativeHumanAcceptance:false,qualifiedAcceptance:false,rightsAcceptance:false,ownerAcceptance:false};await write(SUCCESSOR_PROOF+'/proof.json',JSON.stringify(receipt,null,2)+'\n');console.log(JSON.stringify({typedRefusals:cases.length,normalCargoWorkVariants:work.length,actualCarrySourceFrames:carryFrames.length,materializerExecuted:false,sourceOnly:true,actualPlayed:false}));return receipt;
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){try{await successorProof();}catch(error){console.error(String(error.stack||error).slice(0,2400));process.exitCode=1;}}
