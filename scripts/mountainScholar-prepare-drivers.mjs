import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {transform} from 'esbuild';
import {mountainScholarSourceHashes,mountainScholarPreflight,mountainScholarAssetHashes} from './mountainScholar-browser-evidence.mjs';
import {runMountainScholarNormal} from './mountainScholar-normal-firefox.mjs';
import {runMountainScholarPublic} from './mountainScholar-public-firefox.mjs';
// Read-only preparation. Importing the guarded drivers does not launch Firefox.
assert.equal(typeof runMountainScholarNormal,'function');assert.equal(typeof runMountainScholarPublic,'function');
const scripts=['mountainScholar-normal-firefox','mountainScholar-public-firefox','mountainScholar-browser-helpers','mountainScholar-browser-evidence','mountainScholar-art-fault-server','mountainScholar-prepare-drivers'];
for(const name of scripts)await transform(await fs.readFile('scripts/'+name+'.mjs','utf8'),{loader:'js',sourcefile:name+'.mjs'});
const predecessors=[];
for(const profile of ['reader','letters','beginner']){
 try{const p=await mountainScholarPreflight(profile);predecessors.push({profile,available:true,path:p.path,sha256:p.sha256,resultSHA256:p.resultSHA256});}
 catch(e){predecessors.push({profile,available:false,reason:e.message});}
}
let assets;try{const hashes=await mountainScholarAssetHashes();assets={available:true,count:Object.keys(hashes).length,hashes};}catch(e){assets={available:false,reason:e.message};}
const result={preparedScripts:scripts.length,parsedScripts:scripts.length,importedDriversWithoutRunning:true,sourceHashes:await mountainScholarSourceHashes(),predecessors,assets,normalBrowserJourneys:0,publicBrowserJourneys:0,pageAcceptance:false,humanAcceptance:'pending',releaseReady:false,limits:'Preparation only. No Firefox launch, model or learning evidence, predecessor creation, production build or asset write.'};
const out='.local/complete-game-evidence/mountainScholar-driver-preparation';await fs.mkdir(out,{recursive:true});await fs.writeFile(out+'/result.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify({parsedScripts:scripts.length,predecessors:predecessors.map(p=>({profile:p.profile,available:p.available})),assetsAvailable:assets.available,browserJourneys:0,output:out+'/result.json'}));
