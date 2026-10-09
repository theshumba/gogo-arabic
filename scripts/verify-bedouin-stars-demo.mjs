import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {starsConstruction} from './bedouin-stars-construction.mjs';
import {BEDOUIN_STARS_DEMO_MOMENTS as moments,bedouinStarsDemoMoment} from '../src/data/oasis/bedouinStarsDemo.js';
import {validateBedouinStars} from '../src/data/oasis/bedouinStars.js';
import {projectBedouinStarsMap} from '../src/data/oasis/bedouinStarsProjection.js';
import {openingBlocked} from '../src/data/opening/placements.js';
const base=starsConstruction(),states=Object.fromEntries(Object.entries(base.data.maps).map(([id,map])=>[id,{map,player:map.start,sourceOnly:true,evidence:'Static base construction.'}])),chapters=[];
for(const route of ['outward','return'])for(const[id,p]of Object.entries(moments)){
 const s=bedouinStarsDemoMoment(id,route,400),map=projectBedouinStarsMap(base.data.maps[p.map],s.work,base.data.maps,s.personal);assert.deepEqual(validateBedouinStars(JSON.parse(JSON.stringify(s)),{demo:true}),s);assert(!openingBlocked(map,p.position.x,p.position.y));assert(!map.people.some(n=>n.x===p.position.x&&n.y===p.position.y));assert.deepEqual(s.attempts,[]);assert.deepEqual(s.practised,[]);
 states[route+'-'+id]={map,player:p.position,sourceOnly:true,evidence:'Authored demo chapter fixture, not an earned reply, measured walk, actual player travel or learning record.'};chapters.push({route,id,map:p.map,position:p.position,phase:s.phase,workPhase:s.work.phase,guide:s.work.guide,sourceLeafRestoreExact:true,attempts:0,practised:0});
}
const sourceHashes={};for(const p of ['src/data/oasis/bedouinStars.js','src/data/oasis/bedouinStarsCommands.js','src/data/oasis/bedouinStarsDemo.js','src/data/__tests__/bedouinStarsDemo.test.js','scripts/verify-bedouin-stars-demo.mjs'])sourceHashes[p]=createHash('sha256').update(await fs.readFile(p)).digest('hex');
await fs.writeFile('.local/complete-game-evidence/bedouin-stars-demo-result.json',JSON.stringify({...base,states,demoEvidence:{chapters,sourceHashes,normalBrowserJourneys:0,publicBrowserJourneys:0,releaseReady:false}},null,2)+'\n');console.log(JSON.stringify({chapters:chapters.length,states:Object.keys(states).length,registeredPlacesAdded:0}));
