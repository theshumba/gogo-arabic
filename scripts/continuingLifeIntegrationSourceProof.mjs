import fs from 'node:fs/promises';import {createHash} from 'node:crypto';import {continuingLifeIntegrationGraph} from './continuingLifeIntegrationGraph.mjs';import {cloudDurableRepositoryCapacity} from './cloudDurableRepositoryCapacity.mjs';
await cloudDurableRepositoryCapacity();const sha=b=>createHash('sha256').update(b).digest('hex'),graphs=[];
for(const edition of ['current231','futureBoatyard237'])for(const entry of ['src/components/Opening/OpeningWorld.jsx','src/store/store.js']){
 const result=await continuingLifeIntegrationGraph(edition,entry,{execute:false}),inputs={};for(const file of result.inputs)inputs[file]=sha(await fs.readFile(file));graphs.push({edition,entry:result.entry,outputSHA256:result.sha256,inputSHA256:sha(JSON.stringify(inputs)),inputs,write:false,executed:false,appBuild:false});
}
await fs.writeFile('.local/continuingLifeIntegration/source-graph-proof.json',JSON.stringify({sourceOnly:true,graphs,actualPlayerAcceptance:false,storageTouched:false},null,2));console.log(JSON.stringify({memoryGraphs:graphs.length,executed:false,write:false,sourceOnly:true}));
