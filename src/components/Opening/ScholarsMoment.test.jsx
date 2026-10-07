import { describe,it,expect,vi,beforeEach,afterEach } from 'vitest';
import { render,screen,fireEvent,cleanup } from '@testing-library/react';
import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import ScholarsMoment from './ScholarsMoment.jsx';
import opening from '../../store/slices/openingSlice.js';
import oasisJourney from '../../store/slices/oasisJourneySlice.js';
import demo from '../../store/slices/demoSlice.js';
import { freshOasisJourney } from '../../data/oasis/journey.js';
import { freshOpeningLearning } from '../../data/opening/learning.js';
import { CATALOGUE_WORDS } from '../../data/oasis/scholars.js';
beforeEach(()=>vi.useRealTimers());afterEach(cleanup);
const mount=(activity,play=vi.fn().mockResolvedValue()) => {const j=freshOasisJourney();Object.assign(j.scholars,{introduced:true,stage:'checking'});const s=configureStore({reducer:{opening,oasisJourney,demo},preloadedState:{oasisJourney:j,opening:{...freshOpeningLearning(),map:'ibrahimlibrary',profile:'reader',letters:{'غ':{recognized:false}},facts:{soukPassed:true},words:Object.fromEntries(CATALOGUE_WORDS.map((id) => [id,{taughtAt:10}]))}}});render(<Provider store={s}><ScholarsMoment moment={{activity,map:'ibrahimlibrary'}} audio={{play,stop:()=>{}}} onClose={()=>{}} /></Provider>);return s;};
describe('Library reading support',()=>{
  it('keeps a failed model from marking support and records familiar writing before help',async()=>{
    const s=mount('scholars-catalogue',vi.fn().mockRejectedValue(new Error('Label unavailable')));expect(screen.queryByRole('button',{name:'كِتَابٌ',exact:true})).toBeNull();fireEvent.click(screen.getByRole('button',{name:'Hear the label model',exact:true}));await screen.findByText('Label unavailable');expect(s.getState().oasisJourney.scholars.supported).toEqual([]);
    fireEvent.change(screen.getByLabelText('Write the practised catalogue word.'),{target:{value:'كتاب'}});fireEvent.click(screen.getByRole('button',{name:'Use my written label',exact:true}));expect(s.getState().oasisJourney.scholars.attempts[0]).toMatchObject({correct:true,mode:'written',supported:false});
  });
  it('does not turn a reading profile into practised alphabet evidence',()=>{mount('scholars-board');expect(screen.getByText('0 of 28 letters found through letter practice. Hamza and ta marbuta are separate discoveries.')).toBeVisible();expect(screen.getByText('You chose reading support. That choice does not mark letters as practised.')).toBeVisible();});
});
