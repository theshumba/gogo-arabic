import { describe,it,expect,vi,beforeEach,afterEach } from 'vitest';
import { render,screen,fireEvent,waitFor,cleanup } from '@testing-library/react';
import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import SoukPrices from './SoukPrices.jsx';
import opening from '../../store/slices/openingSlice.js';
import oasisJourney from '../../store/slices/oasisJourneySlice.js';
import demo from '../../store/slices/demoSlice.js';
import { freshOasisJourney } from '../../data/oasis/journey.js';
import { freshOpeningLearning } from '../../data/opening/learning.js';
import { MARKET_WORDS } from '../../data/oasis/soukMarket.js';
beforeEach(()=>vi.useRealTimers());afterEach(cleanup);
function mount(audio,heard=false){const j=freshOasisJourney();Object.assign(j.souk,{complete:true});Object.assign(j.souk.market,{stage:'checking',heard:heard?['asal']:[]});const s=configureStore({reducer:{opening,oasisJourney,demo},preloadedState:{oasisJourney:j,opening:{...freshOpeningLearning(),map:'spiceshop',profile:'reader',facts:{grovesPassed:true,springPassed:true},words:Object.fromEntries(MARKET_WORDS.map((id)=>[id,{taughtAt:10}]))}}});render(<Provider store={s}><SoukPrices moment={{activity:'souk-prices',map:'spiceshop'}} audio={audio} onClose={()=>{}} /></Provider>);return s;}
describe('Price quote audio and hidden-answer support',()=>{
  it('keeps the quote hidden for a reader and cannot mark a failed quote heard',async()=>{const play=vi.fn().mockResolvedValueOnce().mockRejectedValueOnce(new Error('Quote unavailable'));const s=mount({stop:()=>{},play});expect(screen.queryByText('The honey costs 4 dirhams.')).toBeNull();fireEvent.click(screen.getByRole('button',{name:'Ask Yasir the price',exact:true}));await screen.findByText('Quote unavailable');expect(s.getState().oasisJourney.souk.market.heard).toEqual([]);expect(screen.getByRole('button',{name:'4 dirhams',exact:true})).toBeDisabled();});
  it('only counts a requested repeat after both request and actual quote end',async()=>{let resolve;const play=vi.fn().mockResolvedValueOnce().mockImplementationOnce(()=>new Promise((r)=>{resolve=r;}));const s=mount({stop:()=>{},play},true);fireEvent.click(screen.getByRole('button',{name:'Ask Yasir to repeat',exact:true}));await waitFor(()=>expect(play).toHaveBeenCalledTimes(2));expect(s.getState().oasisJourney.souk.market.repetitions.asal).toBe(0);resolve();await waitFor(()=>expect(s.getState().oasisJourney.souk.market.repetitions.asal).toBe(1));expect(s.getState().oasisJourney.souk.market.confirmed).toEqual([]);});
  it('records an unhelped written price and restores help for a recognised wrong one',()=>{const s=mount({stop:()=>{},play:()=>Promise.resolve()},true);fireEvent.change(screen.getByLabelText('Write the practised dirham reply.'),{target:{value:'خمسة دراهم'}});fireEvent.click(screen.getByRole('button',{name:'Use my written price',exact:true}));expect(s.getState().oasisJourney.souk.market.attempts[0]).toMatchObject({correct:false,supported:false});expect(screen.getByText('The honey costs 4 dirhams.')).toBeVisible();});
});
