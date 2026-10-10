// Private source/asset evidence only. Never emits an actual browser predecessor.
import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {runPalaceScholarSource} from './palaceScholarSourceExercise.mjs';
const sha=b=>createHash('sha256').update(b).digest('hex');
export async function palaceScholarEvidence(namespace,exercise){
  assert(['palaceScholar','palaceEnding'].includes(namespace));
  const base=`.local/${namespace}`,allowPath=`docs/complete-game/${namespace}OwnedFiles.json`;
  const allow=JSON.parse(await fs.readFile(allowPath,'utf8'));
  const ownedHashes=Object.fromEntries(await Promise.all(allow.files.map(async p=>[p,sha(await fs.readFile(p))])));
  const protectedHashes=JSON.parse(await fs.readFile(`${base}/study/protected-hashes.json`,'utf8'));
  const protectedChanged=[];
  for(const[p,hash]of Object.entries(protectedHashes))if(sha(await fs.readFile(p))!==hash)protectedChanged.push(p);
  assert.deepEqual(protectedChanged,[],'Measured shared/protected interval changed');
  const audio=JSON.parse(await fs.readFile(`${base}/audio/manifest.json`,'utf8'));
  for(const [p,hash]of Object.entries(audio.sourceHashes??{}))assert.equal(sha(await fs.readFile(p)),hash,p);
  for(const clip of Object.values(audio.clips)){assert.equal(sha(await fs.readFile(clip.file)),clip.sha256);assert.equal(sha(await fs.readFile(clip.decodedFile)),clip.decodedSha256);assert(clip.sampleBytes>0);}
  const assets={};for(const p of await fs.readdir(`${base}/study/assets`))if(p.startsWith(namespace)&&p.endsWith('.png'))assets[p]=sha(await fs.readFile(`${base}/study/assets/${p}`));
  const frozenDependencies={};for(const p of await fs.readdir('src/data/oasis'))if(/^palace(Arrival|Chancery|Gallery|Gardens|Council|Audience).*\.js$/.test(p))frozenDependencies[`src/data/oasis/${p}`]=sha(await fs.readFile(`src/data/oasis/${p}`));
  const profiles=['beginner','reader','letters'].map(profile=>{const r=exercise(profile);return{profile,...Object.fromEntries(Object.entries(r).filter(([k])=>!['root','state'].includes(k)))};});
  const evidence={privateOnly:true,sourceFixturesOnly:true,allowlist:allowPath,ownedHashes,frozenDependencies,assets,audioManifestSHA256:sha(await fs.readFile(`${base}/audio/manifest.json`)),models:audio.models,independentlyDecoded:audio.independentlyDecoded,actualBrowserPlayback:0,construction:JSON.parse(await fs.readFile(`${base}/study/evidence.json`)),metadata:JSON.parse(await fs.readFile(`${base}/media-guards/evidence.json`)),profiles,scopedChecksAcrossScholarEnding:100,protectedFiles:Object.keys(protectedHashes).length,protectedChanged,actualNormalJourneys:0,actualPublicJourneys:0,actualMasterAnswers:0,actualPageCollections:0,actualEndingPlayed:false,nativeReview:'pending',ownerReview:'pending',releaseReady:false};
  await fs.writeFile(`${base}/source-evidence.json`,JSON.stringify(evidence,null,2)+'\n');
  console.log(JSON.stringify({namespace,ownedFiles:allow.files.length,sourceEvidenceSHA256:sha(await fs.readFile(`${base}/source-evidence.json`)),models:audio.models,assets:Object.keys(assets).length,protectedFiles:evidence.protectedFiles,protectedChanged,actualNormalJourneys:0,actualPublicJourneys:0}));return evidence;
}
if(process.argv[1]?.endsWith('/palaceScholarEvidence.mjs'))await palaceScholarEvidence('palaceScholar',runPalaceScholarSource);
