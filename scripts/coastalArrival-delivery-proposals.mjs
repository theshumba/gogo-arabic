// Prepare the two missing destination activities without changing the running game.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {build} from 'esbuild';

const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const source='src/data/oasis/coastalArrivalPlaces.js';
export async function prepareCoastalArrivalDeliveries({out='.local/complete-game-evidence/coastal-arrival-delivery-registration'}={}){
 const before=await fs.readFile(source),text=before.toString('utf8');
 let candidate=text;
 for(const id of ['quay-warehouse-delivery','quay-court-delivery']){
  const re=new RegExp("table\\('"+id+"',[^\\n]*?'\\)(?=,)");
  const matches=candidate.match(re);assert(matches?.length===1,'One existing destination table '+id);
  candidate=candidate.replace(re,"{..."+matches[0]+",activity:'coastal-arrival-delivery'}");
 }
 const candidatePath=path.join(out,'candidate',source);await fs.mkdir(path.dirname(candidatePath),{recursive:true});
 await fs.writeFile(candidatePath,candidate);
 // Load the actual map compiler with only this explicit private source override.
 const bundle=await build({stdin:{contents:"export {OPENING_PLACEMENTS} from './src/data/opening/placements.js'; export {COASTAL_ARRIVAL_SPACES} from './src/data/oasis/coastalArrivalPlaces.js';",resolveDir:process.cwd()},bundle:true,write:false,platform:'node',format:'esm',plugins:[{name:'private-arrival-delivery-candidate',setup(b){b.onLoad({filter:/coastalArrivalPlaces\.js$/},async args=>path.resolve(args.path)===path.resolve(source)?{contents:candidate,loader:'js',resolveDir:path.dirname(args.path)}:undefined);}}]});
 const bundlePath=path.resolve(out,'candidate-graph.mjs');await fs.writeFile(bundlePath,bundle.outputFiles[0].contents);
 const next=await import(pathToFileURL(bundlePath).href+'?sha='+sha(bundle.outputFiles[0].contents));
 const current=await import('../src/data/opening/placements.js');
 const prior=await import('../src/data/oasis/coastalArrivalPlaces.js');
 const rows=[];
 for(const [id,map]of Object.entries(current.OPENING_PLACEMENTS.maps)){
  const observed=structuredClone(next.OPENING_PLACEMENTS.maps[id]);
  for(const target of ['quay-warehouse-delivery','quay-court-delivery']){
   const interaction=observed.interactions.find(o=>o.id===target);
   if(interaction){assert.equal(interaction.activity,'coastal-arrival-delivery');assert.equal(map.interactions.find(o=>o.id===target).activity,undefined);delete interaction.activity;rows.push({map:id,id:target,candidateActivity:'coastal-arrival-delivery',existingRoutingPrefix:'coastal-arrival-',actualRuntimePlayed:false});}
  }
  assert.deepEqual(observed,map,'Preserve all earlier compiled geometry/objects '+id);
 }
 assert.equal(rows.length,2);assert.deepEqual(next.OPENING_PLACEMENTS.people,current.OPENING_PLACEMENTS.people);
 for(const[id,space]of Object.entries(prior.COASTAL_ARRIVAL_SPACES)){
  const actual=structuredClone(next.COASTAL_ARRIVAL_SPACES[id]);
  for(const object of actual.objects)if(rows.some(row=>row.id===object.id))delete object.activity;
  assert.deepEqual(actual,space,'Source geometry unchanged '+id);
 }
 const router=await fs.readFile('src/components/Opening/OpeningWorld.jsx');
 assert(router.toString().includes("moment.activity.startsWith('coastal-arrival-') ? <CoastalArrivalConnectedMoment"));
 assert.equal(sha(await fs.readFile(source)),sha(before),'Production source remains unchanged');
 const receipt={version:1,source,beforeSHA256:sha(before),candidate:candidatePath,candidateSHA256:sha(Buffer.from(candidate)),changedActivities:rows,all231MapsPreservedApartFromTwoActivities:Object.keys(current.OPENING_PLACEMENTS.maps).length===231,registeredCastUnchanged:true,sourceGeometryUnchanged:true,routerSHA256:sha(router),privateCandidateOnly:true,applied:false,actualRuntimeJourneys:0,acceptedDistricts:35,acceptedPages:5,releaseReady:false};
 await fs.writeFile(path.join(out,'proposal.json'),JSON.stringify(receipt,null,2)+'\n');return receipt;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){const r=await prepareCoastalArrivalDeliveries();console.log(JSON.stringify({privateProposal:r.candidate,changedDestinationActivities:r.changedActivities.length,mapsPreserved:r.all231MapsPreservedApartFromTwoActivities,actualRuntimeJourneys:0,applied:false}));}
