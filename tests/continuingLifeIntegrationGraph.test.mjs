import {test} from 'node:test';import assert from 'node:assert/strict';
import {continuingLifeIntegrationGraph} from '../scripts/continuingLifeIntegrationGraph.mjs';
import {continuingLifeRouteAll} from '../src/data/oasis/continuingLifeTargets.js';
import {CONTINUING_LIFE_IDS} from '../src/data/oasis/continuingLifePlaces.js';
for(const [edition,maps,cast]of [['current231',231,217],['futureBoatyard237',237,223]])await test('execute actual candidate placement compiler and preserve earlier rows '+edition,async()=>{
 const old=await continuingLifeIntegrationGraph(edition,'src/data/opening/placements.js',{candidate:false}),next=await continuingLifeIntegrationGraph(edition,'src/data/opening/placements.js');
 const before=old.exports.OPENING_PLACEMENTS,after=next.exports.OPENING_PLACEMENTS;
 assert.equal(old.exports.OPENING_PLACE_IDS.length,maps);assert.equal(next.exports.OPENING_PLACE_IDS.length,maps+4);
 assert.deepEqual(next.exports.OPENING_PLACE_IDS.filter(id=>!CONTINUING_LIFE_IDS[id]),old.exports.OPENING_PLACE_IDS);
 for(const id of old.exports.OPENING_PLACE_IDS)assert.deepEqual(after.maps[id],before.maps[id]);
 assert.equal(before.peopleRows.length,cast);assert.equal(after.peopleRows.length,cast+6);assert.deepEqual(after.peopleRows.slice(0,cast),before.peopleRows);
 const routes=Object.keys(CONTINUING_LIFE_IDS).flatMap(id=>continuingLifeRouteAll(after.maps[id]));assert.equal(routes.length,127);assert.ok(routes.every(m=>m.screen==='ContinuingLifeConnectedMoment'));
 assert.ok(routes.some(m=>m.physicalTargetId.endsWith('-support')));
});
