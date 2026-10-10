import { describe,it,expect,afterEach,beforeEach,vi } from 'vitest';
import { render,screen,fireEvent,waitFor,cleanup } from '@testing-library/react';
import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import SpringRoute from './SpringRoute.jsx';
import opening from '../../store/slices/openingSlice.js';
import oasisJourney from '../../store/slices/oasisJourneySlice.js';
import demo from '../../store/slices/demoSlice.js';
import { freshOasisJourney } from '../../data/oasis/journey.js';
import { WORDS,freshOpeningLearning } from '../../data/opening/learning.js';
import { SPRING_ROUTE_WORDS,SPRING_ROUTE_TALK,SPRING_ROUTE_LINES } from '../../data/oasis/springRoute.js';
beforeEach(() => vi.useRealTimers()); afterEach(cleanup);
function mount(route,audio,moment={ map:'springpool' }) {
  const j=freshOasisJourney(); Object.assign(j.spring.route,route);
  const s=configureStore({ reducer:{ opening,oasisJourney,demo },preloadedState:{ oasisJourney:j,opening:{ ...freshOpeningLearning(),map:moment.map,profile:'beginner',words:Object.fromEntries(SPRING_ROUTE_WORDS.map((id) => [id,{ taughtAt:10,modalities:{} }])) } } });
  render(<Provider store={s}><SpringRoute moment={moment} audio={audio} onClose={() => {}} /></Provider>); return s;
}
describe('Spring route audio failure protection',() => {
  it('keeps prompt and reply unheard on failure, then permits only fully modelled replies',async () => {
    let fail=true; const s=mount({ phase:'talking' },{ stop:() => {},play:() => fail ? Promise.reject(new Error('Route voice missing')) : Promise.resolve() });
    fireEvent.click(screen.getByRole('button',{ name:'Hear Khadija',exact:true })); await screen.findByText('Route voice missing'); expect(s.getState().oasisJourney.spring.route.heard).toBe(false);
    fail=false; fireEvent.click(screen.getByRole('button',{ name:'Hear Khadija',exact:true })); await waitFor(() => expect(s.getState().oasisJourney.spring.route.heard).toBe(true));
    for (const [i,name] of ['I’ll help you.','No, thank you.'].entries()) { fireEvent.click(screen.getByRole('button',{ name:`Hear reply: ${name}`,exact:true })); await waitFor(() => expect(s.getState().oasisJourney.spring.route.repliesHeard.length).toBe(i+1)); }
    await waitFor(() => expect(screen.getByRole('button',{ name:'Choose reply: I’ll help you.',exact:true }).disabled).toBe(false)); fireEvent.click(screen.getByRole('button',{ name:'Choose reply: I’ll help you.',exact:true })); expect(s.getState().oasisJourney.spring.route.talkIndex).toBe(1);
  });
  it('does not survey after only the place model, and never opens after a failed colour model',async () => {
    const s=mount({ phase:'searching',talkIndex:4 },{ stop:() => {},play:(id) => id === 'color_blue' ? Promise.reject(new Error('Colour voice missing')) : Promise.resolve() },{ map:'cavepool',outlet:'cave' });
    fireEvent.click(screen.getByRole('button',{ name:'Hear this place and colour' })); await screen.findByText('Colour voice missing'); expect(s.getState().oasisJourney.spring.route.surveyed).toEqual([]); expect(screen.getByRole('button',{ name:'Open this route' }).disabled).toBe(true);
  });
  it('requires the actual repeated instruction to finish the clarification turn',async () => {
    const s=mount({ phase:'talking',talkIndex:2,heard:true,repliesHeard:['springRouteRepeat','springRouteThanks'] },{ stop:() => {},play:() => Promise.reject(new Error('Repeat unavailable')) });
    fireEvent.click(screen.getByRole('button',{ name:'Choose reply: Repeat, please.',exact:true })); await screen.findByText('Repeat unavailable'); expect(s.getState().oasisJourney.spring.route.talkIndex).toBe(2); expect(s.getState().oasisJourney.spring.route.repetitions).toBe(0);
  });
});

it('cannot finish Khadija’s four turns by choosing the first displayed reply',async()=>{
 const positions=[];
 for(const [talkIndex,t]of SPRING_ROUTE_TALK.entries()){
  const s=mount({phase:'talking',talkIndex,heard:true,repliesHeard:[...t.choices]},{stop:()=>{},play:()=>Promise.resolve()});
  const choices=screen.getAllByRole('button',{name:/^Choose reply:/});
  const correct=screen.getByRole('button',{name:'Choose reply: '+(SPRING_ROUTE_LINES[t.answer]||WORDS[t.answer]).en,exact:true});
  positions.push(choices.indexOf(correct));fireEvent.click(choices[0]);
  await waitFor(()=>expect(s.getState().oasisJourney.spring.route.talkIndex).toBe(choices[0]===correct?talkIndex+1:talkIndex));
  cleanup();
 }
 expect(new Set(positions).size).toBe(2);
});
