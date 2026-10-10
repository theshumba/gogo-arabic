import assert from 'node:assert/strict';
import {buildOpeningPlacements,OPENING_PLACEMENTS,openingBlocked} from '../src/data/opening/placements.js';
import {MOUNTAIN_SCHOLAR_ART,MOUNTAIN_SCHOLAR_IDS,MOUNTAIN_SCHOLAR_SPACES,MOUNTAIN_SCHOLAR_CAST,MOUNTAIN_SCHOLAR_POSE,MOUNTAIN_SCHOLAR_MAP,MOUNTAIN_SCHOLAR_FOLIO,MOUNTAIN_SCHOLAR_ENTRY} from '../src/data/oasis/mountainScholarPlaces.js';
import {MOUNTAIN_PASS_SPACES} from '../src/data/oasis/mountainPassPlaces.js';
import {mountainPassDemoMoment,mountainPassDemoPose} from '../src/data/oasis/mountainPassDemo.js';
import {projectMountainPassMap} from '../src/data/oasis/mountainPassProjection.js';
import {mountainScholarGeometry} from './mountainScholar-geometry.mjs';
import {MOUNTAIN_SCHOLAR_RECAPS} from '../src/data/oasis/mountainScholar.js';
import {MOUNTAIN_SCHOLAR_WORDS,MOUNTAIN_SCHOLAR_CORE_WORDS,MOUNTAIN_SCHOLAR_INTRODUCED_WORDS,MOUNTAIN_SCHOLAR_WORD_ALLOCATION} from '../src/data/oasis/mountainScholarCurriculum.js';
import {projectMountainScholarMap} from '../src/data/oasis/mountainScholarProjection.js';
const data=buildOpeningPlacements({spaces:MOUNTAIN_SCHOLAR_SPACES,ids:MOUNTAIN_SCHOLAR_IDS,assets:MOUNTAIN_SCHOLAR_ART,cast:MOUNTAIN_SCHOLAR_CAST}),states={};
for(const [id,map]of Object.entries(OPENING_PLACEMENTS.maps))assert.deepEqual(data.maps[id],map,'Existing source place changed: '+id);
assert.deepEqual(data.peopleRows.slice(0,OPENING_PLACEMENTS.peopleRows.length),OPENING_PLACEMENTS.peopleRows);
const room=data.maps[MOUNTAIN_SCHOLAR_MAP],folio=room.sprites.find(p=>p.objectId===MOUNTAIN_SCHOLAR_FOLIO);assert.equal(folio.supportId,'mountain-scholar-folio-table');
for(const stage of ['closed','open','collected'])states['mountainScholar-'+stage]={map:projectMountainScholarMap(room,{mountainMasterPassed:stage!=='closed'},{pages:stage==='collected'?['mountain_village']:[]}),player:MOUNTAIN_SCHOLAR_POSE.position,constructionOnly:true};
for(const r of MOUNTAIN_SCHOLAR_RECAPS){const support=room.interactions.find(p=>p.id===r.object.replace('-card','-table'));states['mountainScholar-'+r.id]={map:room,player:{x:support.x-1,y:support.y,dir:'right'},constructionOnly:true};}
for(const s of Object.values(states)){assert.equal(openingBlocked(room,s.player.x,s.player.y),false);assert.equal(room.people.some(p=>p.x===s.player.x&&p.y===s.player.y),false);}
const landing=buildOpeningPlacements({spaces:{passlanding:{...MOUNTAIN_PASS_SPACES.passlanding,objects:[...MOUNTAIN_PASS_SPACES.passlanding.objects,MOUNTAIN_SCHOLAR_ENTRY]}},assets:MOUNTAIN_SCHOLAR_ART}).maps.passlanding;
const geometry=mountainScholarGeometry(landing);
for(const [id,player]of Object.entries({'door-approach':{x:62,y:32,dir:'up'},'existing-cards':{x:44,y:31,dir:'right'},'existing-guide':{x:36,y:30,dir:'right'}}))states['mountainScholar-'+id]={map:landing,player,constructionOnly:true};
const existingPass=mountainPassDemoMoment('condition'),passPose=mountainPassDemoPose('condition');
states['mountainScholar-existing-guide']={map:projectMountainPassMap(landing,existingPass.work,data.maps),player:passPose.position,constructionOnly:true};
console.log(JSON.stringify({data:{...data,maps:{[MOUNTAIN_SCHOLAR_MAP]:room,passlanding:landing}},states,geometry,registeredMaps:Object.keys(OPENING_PLACEMENTS.maps).length,registeredCastRows:OPENING_PLACEMENTS.peopleRows.length,wordAllocation:{introduced:MOUNTAIN_SCHOLAR_INTRODUCED_WORDS.length,coreSlots:120,coreUnique:MOUNTAIN_SCHOLAR_CORE_WORDS.length,masterUnique:MOUNTAIN_SCHOLAR_WORDS.length,reusedFromEarlierWorlds:MOUNTAIN_SCHOLAR_WORDS.length-MOUNTAIN_SCHOLAR_INTRODUCED_WORDS.length,words:MOUNTAIN_SCHOLAR_WORD_ALLOCATION}}));
