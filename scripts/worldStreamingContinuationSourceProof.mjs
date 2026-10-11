import fs from 'node:fs/promises';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import zlib from 'node:zlib';
import {transform} from 'esbuild';
import {worldStreamingContinuationSelection} from '../src/services/worldStreamingContinuationContracts.js';
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
export async function worldStreamingContinuationSourceProof(){
 const graphFile='.local/worldStreamingContinuation/worldStreamingContinuation-graph-v2.json',graph=JSON.parse(await fs.readFile(graphFile));
 const proposalFile='.local/worldStreamingContinuation/worldStreamingContinuation-candidates-v2.json',proposal=JSON.parse(await fs.readFile(proposalFile));
 const oldFile='.local/worldStreaming/worldStreaming-ready-source-hashes.json',oldBytes=await fs.readFile(oldFile),old=JSON.parse(oldBytes);
 assert.equal(sha(oldBytes),'1d65a6268e3c97b2bff67490ccde5f276293c1919a675179630c7e9b3a35f0fd');
 for(const [file,hash]of Object.entries({...old.files,...old.privateArtifactPins}))assert.equal(sha(await fs.readFile(file)),hash,'Old frozen source/proposal drift: '+file);
 for(const [file,hash]of Object.entries(graph.derivedSources))assert.equal(sha(await fs.readFile(file)),hash,'Continuation compiler dependency drift: '+file);
 const unique=new Map();let manifests=0,maxDecoded=0,maxEncoded=0;
 for(const manifest of Object.values(graph.manifests)){
  const selected=await worldStreamingContinuationSelection(manifest,{mapId:manifest.id.slice(13)},graph.sourceCohort);manifests++;
  maxDecoded=Math.max(maxDecoded,selected.decodedBytes);maxEncoded=Math.max(maxEncoded,selected.encodedBytes);
  for(const asset of selected.assets){const prior=unique.get(asset.key);if(prior)assert.deepEqual(asset,prior,'Ambiguous renderer binding');unique.set(asset.key,asset);}
 }
 let inflatedBytes=0;
 for(const asset of unique.values()){
  const b=await fs.readFile('public/'+asset.path);assert.equal(b.length,asset.bytes);assert.equal(sha(b),asset.sha256);assert.equal(b.readUInt32BE(16),asset.width);assert.equal(b.readUInt32BE(20),asset.height);
  let offset=8;const idat=[];while(offset<b.length){const n=b.readUInt32BE(offset);assert.ok(offset+n+12<=b.length,'Truncated PNG chunk');if(b.toString('ascii',offset+4,offset+8)==='IDAT')idat.push(b.subarray(offset+8,offset+8+n));offset+=n+12;}
  const decoded=zlib.inflateSync(Buffer.concat(idat),{maxOutputLength:64*1024*1024});assert.ok(decoded.length>0);inflatedBytes+=decoded.length;
 }
 for(const row of proposal.guards){assert.equal(sha(await fs.readFile(row.sharedSource)),row.beforeSHA256,'Unapplied host guard drift');const bytes=await fs.readFile(row.privateCandidate);assert.equal(sha(bytes),row.afterSHA256);if(row.composedFrom)assert.equal(sha(await fs.readFile(row.composedFrom.path)),row.composedFrom.sha256,'Original private candidate changed');await transform(bytes.toString(),{loader:row.privateCandidate.endsWith('.jsx')?'jsx':'js',target:'es2022',format:'esm'});}
 const baselineFile='.local/worldStreamingContinuation/worldStreamingContinuation-baseline.json',baseline=JSON.parse(await fs.readFile(baselineFile)),concurrentDrifts=[];
 for(const [file,hash]of Object.entries(baseline.files)){const bytes=await fs.readFile(file).catch(()=>null);if(!bytes||sha(bytes)!==hash)concurrentDrifts.push({file,beforeSHA256:hash,currentSHA256:bytes?sha(bytes):null});}
 const proof={schema:1,sourceOnly:true,sourceEvidence:{manifests,actualImages:unique.size,actualPNGIDATInflatedBytes:inflatedBytes,maxDecodedBytes:maxDecoded,maxEncodedBytes:maxEncoded,compatibleInteriorRecords:graph.counts.supportedInteriors,actuallyRegisteredDoorRecords:graph.counts.reachableSupportedInteriors,unconnectedCompatibleRecords:graph.counts.supportedInteriors-graph.counts.reachableSupportedInteriors,exactTracingPaths:graph.counts.letters,unresolvedStaffedInteriors:graph.gaps.length,privateHostCandidates:proposal.guards.length},oldFrozenFiles:Object.keys(old.files).length,oldPrivatePins:Object.keys(old.privateArtifactPins).length,oldReceiptSHA256:sha(oldBytes),graph:{file:graphFile,sha256:sha(await fs.readFile(graphFile))},proposal:{file:proposalFile,sha256:sha(await fs.readFile(proposalFile))},baseline:{file:baselineFile,sha256:sha(await fs.readFile(baselineFile)),pins:Object.keys(baseline.files).length,concurrentDrifts},sharedWrites:0,actualImageBrowserDecode:false,actualGPU:false,actualNativeAcceptance:false,actualPlayerAcceptance:false,actualMemoryAcceptance:false,actualHumanAcceptance:false,automaticallyApplied:false};
 await fs.writeFile('.local/worldStreamingContinuation/worldStreamingContinuation-source-proof-v2.json',JSON.stringify(proof,null,2)+'\n');return proof;
}
if(process.argv[1]===new URL(import.meta.url).pathname){const p=await worldStreamingContinuationSourceProof();console.log(JSON.stringify({...p.sourceEvidence,oldFrozenFiles:p.oldFrozenFiles,oldPrivatePins:p.oldPrivatePins,concurrentDrifts:p.baseline.concurrentDrifts.length,sharedWrites:0,sourceOnly:true}));}
