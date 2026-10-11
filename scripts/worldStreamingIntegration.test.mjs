import test from 'node:test';
import assert from 'node:assert/strict';
import {worldStreamingIntegrationPlan,worldStreamingIntegrationPhysicalRoute} from './worldStreamingIntegrationPlan.mjs';
import {worldStreamingIntegrationCurrentParent} from './worldStreamingIntegrationParents.mjs';
import {worldStreamingIntegrationPreflight} from './worldStreamingIntegrationPreflight.mjs';
import {runWorldStreamingIntegration} from './worldStreamingIntegrationJourney.mjs';
import {worldStreamingIntegrationApplicationPlan} from './worldStreamingIntegrationApplication.mjs';
for(const profile of ['beginner','reader','letters'])test('real retained '+profile+' six-page chain stays exact, candidates reject before any launch',async()=>{
 const config=await worldStreamingIntegrationPlan(profile,'current231'),parent=await worldStreamingIntegrationCurrentParent(config);
 assert.equal(parent.state.oasisJourney.campaign.pages.length,6);assert.equal(parent.state.opening.profile,profile);assert.equal(parent.backupState.opening.profile,profile);
 assert.notDeepEqual(parent.actualLocations.completedPageState,parent.actualLocations.exportedBackup);
 let launched=false;await assert.rejects(runWorldStreamingIntegration(config,{launchServer(){launched=true;throw Error('Must not launch');}}),/Private finite renderer application is required/);assert.equal(launched,false);
 const corrupt=structuredClone(config);corrupt.parent.collector.sha256='0'.repeat(64);await assert.rejects(worldStreamingIntegrationPreflight(corrupt),/Changed retained bytes/);
});
test('first future Boatyard requires actual completed Arrival, never a fake Scholar or whole-Boatyard parent',async()=>{const config=await worldStreamingIntegrationPlan('reader','futureBoatyard237');assert.equal(config.actualArrivalPredecessor,null);assert.deepEqual(config.route,[]);await assert.rejects(worldStreamingIntegrationPreflight(config),/real completed same-profile Arrival/);});
for(const edition of ['current231','futureBoatyard237'])test('exact sparse '+edition+' recipe preserves native media cohort and before bytes',async()=>{const recipe=await worldStreamingIntegrationApplicationPlan(edition);assert.equal(recipe.rows.length,2);assert.equal(recipe.modules.length,6);assert.equal(recipe.actualBrowser,false);assert.match(recipe.rendererSourceCohortSHA256,/^[a-f0-9]{64}$/);});
test('physical route uses exact supported portal IDs and refuses missing destinations',()=>{const index={maps:{start:{portals:[{id:'real-door',warp:{to:'end'}},{id:'uninstalled',requiresIntegration:true,warp:{to:'missing'}}]},end:{portals:[]}}};assert.deepEqual(worldStreamingIntegrationPhysicalRoute(index,'start','end'),[{from:'start',id:'real-door',to:'end'}]);assert.throws(()=>worldStreamingIntegrationPhysicalRoute(index,'start','missing'),/Missing exact authored/);});
