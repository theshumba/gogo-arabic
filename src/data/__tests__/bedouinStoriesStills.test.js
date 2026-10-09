import {describe,it,expect} from 'vitest';
import {bedouinStoriesStillRecipes} from '../../../scripts/bedouin-stories-still-recipes.mjs';
import {getOpeningMap} from '../opening/placements.js';
import {BEDOUIN_STORIES_IDS} from '../oasis/bedouinStoriesPlaces.js';
import {validateBedouinStories} from '../oasis/bedouinStories.js';

describe('registered Stories scene recipes',()=>{
 it('projects each moving witness once and preserves the saved cloth through every state',()=>{
  const states=bedouinStoriesStillRecipes();expect(Object.keys(states)).toHaveLength(40);
  for(const[id,state]of Object.entries(states)){
   const story=state.journey.campStories;
   expect(validateBedouinStories(story,{demo:id.includes('-demo-')})).toEqual(story);
   expect(state.journey.campWeavers.work.design).toBe(story.variant);
   const people=Object.keys(BEDOUIN_STORIES_IDS).flatMap(map=>getOpeningMap(map,{},null,undefined,state.journey).people);
   for(const person of ['yusrastoryteller','arwawitness','burhanrecorder'])expect(people.filter(p=>p.id===person)).toHaveLength(1);
  }
 });
 it('uses the checked shared card and changed personal card from the runtime projection',()=>{
  const states=bedouinStoriesStillRecipes();
  for(const variant of ['stripes','checks']){
   const checked=states['camp-stories-'+variant+'-checked'];
   const personal=states['camp-stories-'+variant+'-personal'];
   const card=getOpeningMap(checked.map,{},null,undefined,checked.journey).sprites.find(s=>s.objectId==='stories-shared-account-card');
   const note=getOpeningMap(personal.map,{},null,undefined,personal.journey).sprites.find(s=>s.objectId==='stories-personal-account-card');
   expect(card.supportId).toBeTruthy();expect(card.asset).toContain('checked');
   expect(personal.journey.campStories.personal).toBe('material');
   expect(note.supportId).toBeTruthy();expect(note.asset).toBe('camp-stories-personal-second');
  }
 });
});
