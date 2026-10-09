import assert from 'node:assert/strict';
import {exerciseStoriesStory,storiesStoryFixture} from './exercise-bedouin-stories-story.mjs';
import {getOpeningMap,openingBlocked} from '../src/data/opening/placements.js';
import {BEDOUIN_STORIES_DEMO_MOMENTS,bedouinStoriesDemoMoment} from '../src/data/oasis/bedouinStoriesDemo.js';

// These states use source commands and reserved worker walks, with explicit prior
// teaching, completed cloth, model acknowledgements, approaches and clock fixtures.
export function bedouinStoriesStillRecipes(){
 const states={};
 const capture=(id,story,variant,map,player)=>{
  const journey={campWeavers:storiesStoryFixture(variant).oasisJourney.campWeavers,campStories:structuredClone(story)};
  const projected=getOpeningMap(map,{},null,undefined,journey);
  assert(!openingBlocked(projected,player.x,player.y),id+' blocked camera square');
  states['camp-stories-'+id]={map,player,views:[['phone',390,844,2],['laptop',1280,768,4],['monitor',1920,1080,4]],journey,evidence:'Actual source commands, reserved controller walks and runtime projection; earlier completion, teaching, media acknowledgements, approaches and clock minutes are fixtures, not normal browser or human learning.'};
 };
 for(const variant of ['stripes','checks']){
  const result=exerciseStoriesStory(variant,'reader');
  for(const[id,s]of Object.entries(result.snapshots))capture(variant+'-'+id,s.story,variant,s.map,s.player);
  for(const[id,p]of Object.entries(BEDOUIN_STORIES_DEMO_MOMENTS))capture(variant+'-demo-'+id,bedouinStoriesDemoMoment(id,variant,400),variant,p.map,p.position);
 }
 return states;
}
