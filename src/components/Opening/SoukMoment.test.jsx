import { describe,it,expect,afterEach,beforeEach,vi } from 'vitest';
import { render,screen,fireEvent,waitFor,cleanup } from '@testing-library/react';
import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import SoukMoment from './SoukMoment.jsx';
import opening from '../../store/slices/openingSlice.js';
import oasisJourney from '../../store/slices/oasisJourneySlice.js';
import demo from '../../store/slices/demoSlice.js';
import { freshOasisJourney } from '../../data/oasis/journey.js';
import { WORDS,freshOpeningLearning } from '../../data/opening/learning.js';
import { SOUK_SHOP_WORDS,SOUK_TALK,SOUK_LINES } from '../../data/oasis/souk.js';
beforeEach(()=>vi.useRealTimers());afterEach(cleanup);
function mount(index,audio){const j=freshOasisJourney();Object.assign(j.souk,{phase:'shopping',talkIndex:index,heard:true,models:[...SOUK_TALK[index].choices],supported:true});const s=configureStore({reducer:{opening,oasisJourney,demo,time:(s={totalGameMinutes:0})=>s},preloadedState:{oasisJourney:j,opening:{...freshOpeningLearning(),map:'producelane',profile:'beginner',facts:{grovesPassed:true,springPassed:true},words:Object.fromEntries(SOUK_SHOP_WORDS.map((id)=>[id,{taughtAt:10}]))}}});render(<Provider store={s}><SoukMoment moment={{activity:'souk-shop',map:'producelane'}} audio={audio} onClose={()=>{}} /></Provider>);return s;}
describe('Souk audio transaction protection',()=>{
  it('does not advance clarification if the actual repeat fails',async()=>{const s=mount(1,{stop:()=>{},play:()=>Promise.reject(new Error('Quote unavailable'))});fireEvent.click(screen.getByRole('button',{name:'Choose reply: Please repeat.',exact:true}));await screen.findByText('Quote unavailable');expect(s.getState().oasisJourney.souk.talkIndex).toBe(1);expect(s.getState().oasisJourney.souk.repetitions).toBe(0);});
  it('does not accept the new price before the seller confirms it',async()=>{let resolve;const s=mount(2,{stop:()=>{},play:()=>new Promise((r)=>{resolve=r;})});fireEvent.click(screen.getByRole('button',{name:'Choose reply: Four dirhams?',exact:true}));expect(s.getState().oasisJourney.souk.talkIndex).toBe(2);resolve();await waitFor(()=>expect(s.getState().oasisJourney.souk.talkIndex).toBe(3));});
});

it('cannot finish Zahra’s six-turn purchase by choosing the first displayed reply',async()=>{
 const positions=[];
 for(const [index,t]of SOUK_TALK.entries()){
  const s=mount(index,{stop:()=>{},play:()=>Promise.resolve()});
  const choices=screen.getAllByRole('button',{name:/^Choose reply:/});
  const correct=screen.getByRole('button',{name:'Choose reply: '+(SOUK_LINES[t.answer]||WORDS[t.answer]).en,exact:true});
  positions.push(choices.indexOf(correct));fireEvent.click(choices[0]);
  await waitFor(()=>expect(s.getState().oasisJourney.souk.talkIndex).toBe(choices[0]===correct?index+1:index));
  cleanup();
 }
 expect(new Set(positions).size).toBe(2);
});
