import {afterEach,describe,it,expect,vi} from 'vitest';
import {render,screen,fireEvent,cleanup} from '@testing-library/react';
import {configureStore} from '@reduxjs/toolkit';
import {Provider} from 'react-redux';
import FarmlandScholarMoment from './FarmlandScholarMoment.jsx';
import CampaignMoment from './CampaignMoment.jsx';
import opening from '../../store/slices/openingSlice.js';
import oasisJourney from '../../store/slices/oasisJourneySlice.js';
import demo from '../../store/slices/demoSlice.js';
import {freshOpeningLearning} from '../../data/opening/learning.js';
import {freshOasisJourney} from '../../data/oasis/journey.js';
import {FARMLAND_WORLD_WORDS,FARMLAND_WORLD_FACTS} from '../../data/oasis/farmlandWorldCurriculum.js';
afterEach(cleanup);
const mount=(edit=()=>{},trial=false)=>{
 const o=freshOpeningLearning();Object.assign(o,{map:'seedlibrary',position:{x:26,y:13,dir:'left'},profile:'reader',facts:Object.fromEntries(FARMLAND_WORLD_FACTS.map(f=>[f,true])),words:Object.fromEntries(FARMLAND_WORLD_WORDS.map(id=>[id,{taughtAt:1,primary:'read',modalities:{}}]))});
 const j=freshOasisJourney();j.campaign={met:['oasis_village','ancient_library','desert_marketplace'],pages:['oasis_village','ancient_library','desert_marketplace'],arrivals:['ancient_library','desert_marketplace','farmland']};edit(o,j);
 const store=configureStore({reducer:{opening,oasisJourney,demo},preloadedState:{opening:o,oasisJourney:j}}),close=vi.fn();render(<Provider store={store}><FarmlandScholarMoment moment={{map:'seedlibrary',activity:'farmland-scholar',trial}} audio={{stop:vi.fn(),play:vi.fn(()=>Promise.resolve())}} onClose={close} /></Provider>);return {store,close};
};
describe('Farmland regional scholar screens',()=>{
 it('remembers the actual meeting without granting a page, word strength or changing Harvest work',()=>{
  const {store}=mount();expect(screen.getByText('Akram, Farmland master scholar')).toBeTruthy();expect(store.getState().oasisJourney.campaign.met).toContain('farmland');expect(store.getState().oasisJourney.campaign.pages).not.toContain('farmland');expect(store.getState().opening.facts.farmlandMasterPassed).toBeUndefined();expect(store.getState().oasisJourney.harvest.readings).toEqual([]);
 });
 it('keeps a taught-only 120-word bank and missing district pass out of the challenge',()=>{
  mount(o=>delete o.facts.orchardPassed);fireEvent.click(screen.getByRole('button',{name:'Try the Farmland scholar challenge',exact:true}));expect(screen.getByText('120 of 120 words taught. 0 strong in independent review.')).toBeTruthy();expect(screen.getByText('Pass all six Farmland district trials before meeting this world challenge.')).toBeTruthy();expect(screen.queryByRole('button',{name:'Start calm Farmland scholar trial',exact:true})).toBeNull();
 });
 it('offers only the missing regional word for study without teaching it from a look',()=>{
  const {store}=mount(o=>delete o.words.hasad);fireEvent.click(screen.getByRole('button',{name:'Study the remaining Farmland words',exact:true}));expect(screen.getAllByRole('button',{name:/^Learn /})).toHaveLength(1);fireEvent.click(screen.getByRole('button',{name:'Learn harvest',exact:true}));expect(screen.getByRole('button',{name:'Hear the word',exact:true})).toBeTruthy();expect(screen.getByRole('button',{name:'Learn this word',exact:true})).toBeTruthy();expect(store.getState().opening.words.hasad).toBeUndefined();
 });
 it('collects the fourth page after the guarded pass and preserves all earlier pages and words',()=>{
  const {store}=mount(o=>o.facts.farmlandMasterPassed=true),words=structuredClone(store.getState().opening.words);fireEvent.click(screen.getByRole('button',{name:'Collect the Farmland page',exact:true}));expect(store.getState().oasisJourney.campaign.pages).toEqual(['oasis_village','ancient_library','desert_marketplace','farmland']);expect(screen.getByText('The fourth manuscript page')).toBeTruthy();expect(screen.getByRole('img',{name:'An original Farmland folio rests on the seed-library desk'})).toBeTruthy();expect(screen.queryByRole('button',{name:'Collect the Farmland page',exact:true})).toBeNull();expect(store.getState().opening.words).toEqual(words);
 });
 it('opens a restored regional challenge at Akram rather than the twenty-word district trial',()=>{
  const {close}=mount(()=>{},true);expect(screen.getByText('Akram’s Farmland scholar challenge')).toBeTruthy();expect(screen.getByText('120 of 120 words taught. 0 strong in independent review.')).toBeTruthy();fireEvent.click(screen.getByRole('button',{name:'Continue',exact:true}));expect(screen.getByText('Akram, Farmland master scholar')).toBeTruthy();fireEvent.click(screen.getByRole('button',{name:'Back to Farmland',exact:true}));expect(close).toHaveBeenCalledOnce();
 });
 it('reads the fourth page from the collection without changing progress and returns to the list',()=>{
  const j=freshOasisJourney();j.campaign={met:['oasis_village','ancient_library','desert_marketplace','farmland'],pages:['oasis_village','ancient_library','desert_marketplace','farmland'],arrivals:['ancient_library','desert_marketplace','farmland']};
  const store=configureStore({reducer:{opening,oasisJourney,demo},preloadedState:{opening:freshOpeningLearning(),oasisJourney:j}}),before=structuredClone(store.getState());
  render(<Provider store={store}><CampaignMoment moment={{activity:'campaign-worlds',map:'seedlibrary'}} audio={{}} onClose={()=>{}} /></Provider>);
  expect(screen.getByText('4 of 8 manuscript pages collected.')).toBeTruthy();fireEvent.click(screen.getByRole('button',{name:'Read the Farmland page',exact:true}));expect(screen.getByText('Page 4 of 8: the shared work.')).toBeTruthy();fireEvent.click(screen.getByRole('button',{name:'View the eight-page journey',exact:true}));expect(screen.getByText('4 of 8 manuscript pages collected.')).toBeTruthy();expect(store.getState()).toEqual(before);
 });
});
