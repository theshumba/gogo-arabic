import fs from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {build} from 'esbuild';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {ROOT,ENV,BASE_PROPOSAL,pin,ref,physical,loadContext,sourcePlugin,requireCapacity,sha,stable} from './campaignCompletePreviewCore.mjs';
import {campaignCompleteStoryConnectionCatalog} from './campaignCompleteStoryConnectionContent.mjs';
import {campaignCompleteStoryConnectionTemplates} from './campaignCompleteStoryConnectionTemplates.mjs';
import {campaignCompleteStoryConnectionContinuityTemplates} from './campaignCompleteStoryConnectionContinuity.mjs';

const run=promisify(execFile);
export async function campaignCompleteStoryConnectionPrepare({request,output}){
 assert(output.startsWith('.local/campaignCompleteStoryConnection/')&&!output.includes('..'));
 const spec=JSON.parse(await pin(request)),manifest=JSON.parse(await pin(spec.sourceManifest));
 assert.equal(spec.kind,'campaign-complete-playable-build-request');for(const layer of spec.layers)await pin(layer);
 const context=await loadContext(manifest.overlays.map(r=>r.path)),loaded=new Map();
 for(const layerPin of spec.layers){const layer=JSON.parse(await pin(layerPin));assert.equal(layer.baseProposalSHA256,BASE_PROPOSAL.sha256);for(const row of layer.files){let older=null;try{older=await context.resolve(row.file);}catch(e){assert(e.message.startsWith('Missing ordinary source dependency:'));}assert.equal(older?.sha256??null,row.beforeSHA256??null,'Pinned source predecessor: '+row.file);const next=await ref(row.candidate);assert.equal(next.sha256,row.afterSHA256);context.source.set(row.file,{...next,file:row.file,registered:true,overlay:layer.label});}for(const row of layer.media||[]){const file=row.destination||row.file;assert(typeof file==='string');const r=await ref(row.path||row.candidate);assert.equal(r.sha256,row.sha256);const older=context.media.get(file);assert(!older||older.sha256===r.sha256);context.media.set(file,{...r,file,from:layerPin.path});}}
 await requireCapacity(32*1024*1024);await fs.mkdir(physical(output),{recursive:true});
 const write=async(file,bytes)=>{const p=output+'/'+file;await fs.mkdir(path.dirname(physical(p)),{recursive:true});await fs.writeFile(physical(p),typeof bytes==='string'?bytes:stable(bytes),{flag:'wx'});return ref(p);};
 const bundled=await build({absWorkingDir:ROOT,stdin:{contents:"export {OPENING_PLACEMENTS,buildOpeningPlacements,openingBlocked} from '/src/data/opening/placements.js';",sourcefile:'actual-story-placement-construction.js',resolveDir:ROOT},bundle:true,write:false,platform:'node',format:'cjs',target:'node22',define:{'import.meta.env':JSON.stringify(ENV)},plugins:[sourcePlugin(context,loaded)],logLevel:'warning'});
 const module={exports:{}};vm.runInNewContext(bundled.outputFiles[0].text,{module,exports:module.exports,console,URLSearchParams,Date,TextEncoder,TextDecoder,structuredClone},{timeout:30000});
 const {OPENING_PLACEMENTS:base,buildOpeningPlacements:compile,openingBlocked:blocked}=module.exports;
 assert.equal(base.peopleRows.length,388);assert.equal(Object.keys(base.maps).length,384);
 const catalog=campaignCompleteStoryConnectionCatalog(),catalogBytes=stable(catalog),catalogSHA256=sha(Buffer.from(catalogBytes));
 const assets={'storyConnection-paper':{w:16,h:12,original:true},'storyConnection-filed':{w:16,h:12,original:true}};
 const identities=Object.values(catalog.characters).sort((a,b)=>a.id.localeCompare(b.id)),rows=identities.map(c=>'storyConnection-'+c.id),extraCast=identities.map(c=>['storyConnection-'+c.id,c.name]);
 const candidates={oasis_village:['caravanserai','soukplaza','scholarscourt','caravanroad','village'],ancient_library:['librarycourt','binderslane','cataloguehall','archiveshall'],desert_marketplace:['marketarrival','exchangehall','councilcourt'],farmland:['farmsquare','orchardentry','canalentry'],bedouin_camp:['welcomecircle','storycircle','packingroute'],mountain_village:['ridgesquare','sheltercourt','passentry'],coastal_port:['harbourarrival','coastalTravelArrival','coastalVoyageOffice'],royal_palace:['palaceArrivalGate','palaceChanceryCourt','palaceGalleryCourt']};
 const maps={},actorPlaces={},characters={},episodePlaces={},artScenes={};
 const arrivals=Object.values(base.maps).flatMap(m=>m.interactions.filter(i=>i.warp).map(i=>i.warp));
 const additions=new Map();
 function reachable(map){const seen=new Set(),pending=[[map.start.x,map.start.y]];for(let i=0;i<pending.length;i++){const[x,y]=pending[i],key=x+','+y;if(seen.has(key)||blocked(map,x,y)||map.people.some(p=>p.x===x&&p.y===y))continue;seen.add(key);pending.push([x-1,y],[x+1,y],[x,y-1],[x,y+1]);}return seen;}
 function reserve(world,actor){
  const ids=[...new Set([...(candidates[world]||[]).filter(id=>base.maps[id]),...Object.keys(base.maps).filter(id=>base.maps[id].districtId?.startsWith(world+':'))])];
  for(const id of ids){const m=base.maps[id],used=additions.get(id)||[],reach=reachable(m);let best=null;
   for(let y=4;y<m.height-4;y++)for(let x=4;x<m.width-7;x++){
    const cells=[];for(let dy=-1;dy<=2;dy++)for(let dx=-1;dx<=5;dx++)cells.push([x+dx,y+dy]);
    if(cells.some(([a,b])=>blocked(m,a,b)||m.people.some(p=>Math.abs(p.x-a)+Math.abs(p.y-b)<2)||m.interactions.some(i=>a>=i.bounds.x-1&&a<i.bounds.x+i.bounds.width+1&&b>=i.bounds.y-1&&b<i.bounds.y+i.bounds.height+1)||used.some(p=>Math.abs(p.x-a)+Math.abs(p.y-b)<3)||arrivals.some(q=>q.to===id&&Math.abs(q.x-a)+Math.abs(q.y-b)<3))||!reach.has(x+','+(y+2))||!reach.has((x+4)+','+(y+1)))continue;
    const score=Math.abs(m.start.x-x)+Math.abs(m.start.y-y);if(!best||score<best.score)best={x,y,score};
   }
   if(best){used.push(best);additions.set(id,used);return{map:id,x:best.x,y:best.y,actor};}
  }throw Error('No measured collision-safe actor and supported record slot for '+world+':'+actor);
 }
 for(const world of catalog.worlds){
  const actorIDs=[...new Set(Object.values(catalog.episodes).filter(d=>d.world===world).flatMap(d=>[d.actor,...d.steps.map(s=>s.actor).filter(Boolean)]))];
  for(const actor of actorIDs){const p=reserve(world,actor),id='storyConnection-'+world+'-'+actor,look='storyConnection-'+actor,aid=id+'-account',table=id+'-table';
   const x=p.x,y=p.y,row=base.peopleRows.length+rows.indexOf(look),person={id,look,storyConnectionActor:actor,storyConnectionWorld:world,activity:'complete-story-connection',x,y:y+1,dir:'down'},object={id:table,kind:'table',x:x+3,y,w:2,look:'The original account and attributed return have a supported place.'},paper={id:aid,kind:'on-surface',asset:'storyConnection-paper',x:x+3,y,on:table,offset:0,activity:'complete-story-connection',storyConnectionActor:actor,storyConnectionWorld:world,look:'The original account stays beside the completed return.'};
   let entry=artScenes[p.map];if(!entry)entry=artScenes[p.map]={name:base.maps[p.map].name,districtId:base.maps[p.map].districtId,w:base.maps[p.map].width,h:base.maps[p.map].height,interior:true,floor:base.maps[p.map].floor,ground:base.maps[p.map].ground,start:base.maps[p.map].start,objects:[],people:[]};
   entry.people.push(person);entry.objects.push(object,paper);
   const target={id,map:p.map,x,y:y+1,w:1,h:1,name:catalog.characters[actor].name,mapName:base.maps[p.map].name},artifact={id:aid,map:p.map,x:x+3,y,w:2,h:1,name:catalog.characters[actor].name+'’s supported account',mapName:base.maps[p.map].name};
   actorPlaces[world+':'+actor]={actor:target,artifact};if(catalog.characters[actor].homeWorld===world)characters[actor]={world,actor:target,artifact};
  }
 }
 const compiled=compile({spaces:Object.fromEntries(Object.entries(artScenes).map(([id,m])=>[id,{...m,people:m.people.map(p=>({...p,id:p.look}))}])),cast:extraCast,assets});
 for(const [id,scene]of Object.entries(artScenes)){
  const c=compiled.maps[id],people=c.people.filter(p=>p.id.startsWith('storyConnection-')).map(p=>({...p,id:scene.people.find(a=>a.look===p.look).id}));
  assert.equal(people.length,scene.people.length);maps[id]={people,sprites:c.sprites,interactions:c.interactions,supports:c.supports,collision:c.collision};
 }
 for(const d of Object.values(catalog.episodes)){const own=actorPlaces[d.world+':'+d.actor],witness=d.steps.find(s=>s.role==='witness')?.actor,source=actorPlaces[d.world+':'+witness]?.actor||own.artifact;episodePlaces[d.id]={actor:own.actor,artifact:own.artifact,witness:source,return:own.actor,stepCount:d.steps.length};}
 const plan={schemaVersion:1,catalogSHA256,parentRequest:request,parentRows:base.peopleRows,rows,assets,maps,characters,episodes:episodePlaces,sourceMapCount:Object.keys(base.maps).length,sourceAddedMapCount:0,ownerAcceptance:false};
 // Every normal step names a reachable physical target. Existing arrivals and footprints are unchanged.
 for(const [id,add]of Object.entries(maps)){const m={...base.maps[id],people:[...base.maps[id].people,...add.people],collision:[...base.maps[id].collision,...add.collision]},reach=reachable(m);for(const target of Object.values(episodePlaces).flatMap(e=>[e.actor,e.artifact,e.witness,e.return]).filter(t=>t.map===id))assert(Array.from({length:target.w},(_,dx)=>[[target.x+dx,target.y-1],[target.x+dx,target.y+target.h],[target.x-1,target.y],[target.x+target.w,target.y]]).flat().some(([x,y])=>reach.has(x+','+y)),'Story target must have an actual walkable neighbouring square: '+target.id);}
 const catalogPin=await write('source/src/data/oasis/campaignCompleteStoryConnectionCatalog.json',catalogBytes),planPin=await write('source/src/data/oasis/campaignCompleteStoryConnectionPlacement.json',plan),files=[{file:'src/data/oasis/campaignCompleteStoryConnectionCatalog.json',candidate:catalogPin.path,beforeSHA256:null,afterSHA256:catalogPin.sha256,bytes:catalogPin.bytes},{file:'src/data/oasis/campaignCompleteStoryConnectionPlacement.json',candidate:planPin.path,beforeSHA256:null,afterSHA256:planPin.sha256,bytes:planPin.bytes}];
 for(const [file,source]of Object.entries({...campaignCompleteStoryConnectionTemplates(),...campaignCompleteStoryConnectionContinuityTemplates()})){const r=await write('source/'+file,source);files.push({file,candidate:r.path,beforeSHA256:null,afterSHA256:r.sha256,bytes:r.bytes});}
 const mediaInputs={schemaVersion:1,parentRows:base.peopleRows,rows,identities,baseMaps:Object.fromEntries(Object.keys(maps).map(id=>[id,base.maps[id]])),additionMaps:maps,assets,actualMedia:[...context.media.values()],catalogSHA256,ownerAcceptance:false};
 await write('art-input.json',mediaInputs);
 const sourceInputs=[...loaded.values()].map(r=>({file:r.file,path:r.path,sha256:r.sha256,bytes:r.bytes}));
 const receipt={schemaVersion:1,kind:'complete-story-additive-source-preparation',parentRequest:request,sourceManifest:spec.sourceManifest,orderedParentLayers:spec.layers,catalog:catalogPin,placement:planPin,files,sourceInputs,episodeCounts:Object.fromEntries(['main','faction','companion','backstory','recruitment','character'].map(kind=>[kind,Object.values(catalog.episodes).filter(d=>d.kind===kind).length])),actors:rows.length,earlierNativeRows:base.peopleRows.length,maps:Object.keys(maps),mapCount:Object.keys(base.maps).length,actualSourceConstruction:true,actualSourceCompilation:false,testsRun:false,browserRuns:0,playThroughs:0,published:false,ownerAcceptance:false,qualifiedAcceptance:false,rightsAcceptance:false,freeBytes:await requireCapacity()};
 const receiptPin=await write('preparation.json',receipt);console.log(JSON.stringify({receipt:receiptPin,counts:receipt.episodeCounts,actors:rows.length,places:Object.keys(maps).length}));return{receipt,receiptPin,context,output,write};
}
if(process.argv[1]?.endsWith('campaignCompleteStoryConnectionPrepare.mjs')){assert.equal(process.argv.length,5);await campaignCompleteStoryConnectionPrepare({request:{path:process.argv[2],sha256:process.argv[3]},output:process.argv[4]});}
