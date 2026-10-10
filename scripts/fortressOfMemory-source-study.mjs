import {applyFortressOfMemoryEvent} from '../src/data/oasis/fortressOfMemory.js';
import {fortressOfMemoryAccountModels} from '../src/data/oasis/fortressOfMemoryLines.js';
import {readFileSync,mkdirSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {buildOpeningPlacements} from '../src/data/opening/placements.js';
import {FORTRESS_OF_MEMORY_SPACES,FORTRESS_OF_MEMORY_IDS,FORTRESS_OF_MEMORY_CAST,FORTRESS_OF_MEMORY_ART,FORTRESS_OF_MEMORY_PERIOD} from '../src/data/oasis/fortressOfMemoryPlaces.js';
import {FORTRESS_OF_MEMORY_WORD_ART} from '../src/data/oasis/fortressOfMemoryTeaching.js';
import {fortressOfMemoryDemoMoment} from '../src/data/oasis/fortressOfMemoryDemo.js';
import {projectFortressOfMemoryMap} from '../src/data/oasis/fortressOfMemoryProjection.js';
const out='.local/fortressOfMemory';mkdirSync(out,{recursive:true});
const built=buildOpeningPlacements({spaces:FORTRESS_OF_MEMORY_SPACES,ids:FORTRESS_OF_MEMORY_IDS,cast:FORTRESS_OF_MEMORY_CAST,assets:{...FORTRESS_OF_MEMORY_ART,...FORTRESS_OF_MEMORY_WORD_ART}}),maps=Object.fromEntries(Object.keys(FORTRESS_OF_MEMORY_IDS).map(id=>[id,{...built.maps[id],review:{composition:'original-fictional-private-study-pending-owner-review',language:'pending-native-review',audio:'private-generated-development-placeholder; native-human-recording-pending'}}]));
const originalRows=Object.fromEntries(FORTRESS_OF_MEMORY_CAST.map(([id,,key])=>[id,built.peopleRows.findIndex(other=>built.castKeys[other]===key)]));if(Object.values(originalRows).some(n=>n<0))throw new Error('Unverified faceless stand-in row');
const fixtureStates=['idle','recover','crossing','remembered'].map(phase=>({phase,state:fortressOfMemoryDemoMoment(phase,'yellow-record')}));
for(const variant of ['yellow-record','green-record'])for(const count of [1,3]){const state=fortressOfMemoryDemoMoment('watch',variant);for(const line of fortressOfMemoryAccountModels(variant).slice(0,count))if(!applyFortressOfMemoryEvent(state,{type:'account-model',line,revision:state.revision}))throw new Error('Explicit original/witness composition fixture failed');fixtureStates.push({phase:variant+'-'+(count===1?'original-opened':'witness-compared'),state});}
const views=fixtureStates.map(({phase,state})=>({phase,state,maps:Object.fromEntries(Object.entries(maps).map(([id,m])=>[id,projectFortressOfMemoryMap(m,state)]))}));
const hashes=Object.fromEntries(['src/data/oasis/fortressOfMemory.js','src/data/oasis/fortressOfMemoryPlaces.js','src/data/oasis/fortressOfMemoryLines.js','src/data/oasis/fortressOfMemoryCurriculum.js','public/assets/opening/people.png'].map(p=>[p,createHash('sha256').update(readFileSync(p)).digest('hex')]));
writeFileSync(out+'/source.json',JSON.stringify({sourceOnly:true,registered:false,releaseReady:false,privateCompiledPlaces:Object.keys(built.maps).length,privateCompiledCastRows:built.peopleRows.length,privateCanonicalCastKeys:Object.keys(built.castKeys).length,period:FORTRESS_OF_MEMORY_PERIOD,palette:built.palette,art:{...FORTRESS_OF_MEMORY_ART,...FORTRESS_OF_MEMORY_WORD_ART},assets:built.assets,spaces:FORTRESS_OF_MEMORY_SPACES,originalRows,views,hashes},null,2));console.log(JSON.stringify({maps:5,states:views.length,sourceOnly:true,productionWrites:0}));
