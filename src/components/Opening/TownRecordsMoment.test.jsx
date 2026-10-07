import { describe,it,expect,vi,beforeEach,afterEach } from 'vitest';
import { render,screen,fireEvent,cleanup } from '@testing-library/react';
import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import TownRecordsMoment from './TownRecordsMoment.jsx';
import opening from '../../store/slices/openingSlice.js';
import oasisJourney from '../../store/slices/oasisJourneySlice.js';
import { freshOpeningLearning } from '../../data/opening/learning.js';
import { freshOasisJourney } from '../../data/oasis/journey.js';
import { RECORD_TALK_WORDS } from '../../data/oasis/townRecords.js';
beforeEach(()=>vi.useRealTimers());afterEach(cleanup);
function mount(play,extra={}){const j=freshOasisJourney();Object.assign(j.scholars.townRecords,{phase:'talking',...extra});const s=configureStore({reducer:{opening,oasisJourney},preloadedState:{oasisJourney:j,opening:{...freshOpeningLearning(),profile:'reader',map:'kuttab',facts:{soukPassed:true},words:Object.fromEntries(RECORD_TALK_WORDS.map((id) => [id,{taughtAt:10}]))}}});render(<Provider store={s}><TownRecordsMoment moment={{activity:'scholars-paper-talk'}} audio={{play,stop:()=>{}}} onClose={()=>{}} onWord={()=>{}} /></Provider>);return s;}
describe('Samira’s dialogue audio boundaries',()=>{
  it('gives fixable feedback for a recognised wrong reply without advancing',()=>{const s=mount(vi.fn().mockResolvedValue(),{heard:true,supported:true,models:['recordsPen','recordsPaper']});fireEvent.click(screen.getByRole('button',{name:'أُرِيدُ قَلَمًا، مِنْ فَضْلِكِ.'}));expect(screen.getByText('That reply does not fit this request. Hear the models or try again.')).toBeVisible();expect(s.getState().oasisJourney.scholars.townRecords.turn).toBe(0);});
  it('counts a displayed current voice reply as help',()=>{const s=mount(vi.fn().mockResolvedValue(),{heard:true});fireEvent.click(screen.getByRole('button',{name:'Practise saying this reply'}));expect(s.getState().oasisJourney.scholars.townRecords.supported).toBe(true);expect(screen.getByText('أُرِيدُ وَرَقَةً، مِنْ فَضْلِكِ.')).toBeVisible();});
  it('does not hear a failed prompt or show answers before their models',async()=>{const s=mount(vi.fn().mockRejectedValue(new Error('Instruction unavailable')));expect(screen.queryByLabelText('Write the familiar reply.')).toBeNull();fireEvent.click(screen.getByRole('button',{name:'Hear Samira'}));await screen.findByText('Instruction unavailable');expect(s.getState().oasisJourney.scholars.townRecords.heard).toBe(false);expect(screen.queryByRole('button',{name:'أُرِيدُ وَرَقَةً، مِنْ فَضْلِكِ.'})).toBeNull();});
  it('leaves clarification fixable after failed replay and writes before answer help',async()=>{const play=vi.fn().mockRejectedValueOnce(new Error('Repeat unavailable')).mockResolvedValue();const s=mount(play,{turn:2,heard:true});fireEvent.change(screen.getByLabelText('Write the familiar reply.'),{target:{value:'أعيدي من فضلك'}});fireEvent.click(screen.getByRole('button',{name:'Use my written reply'}));await screen.findByText('Repeat unavailable');expect(s.getState().oasisJourney.scholars.townRecords.turn).toBe(2);expect(s.getState().oasisJourney.scholars.townRecords.attempts).toEqual([]);fireEvent.click(screen.getByRole('button',{name:'Use my written reply'}));await screen.findByText('Turn 4 of 4.');expect(s.getState().oasisJourney.scholars.townRecords.attempts[0]).toMatchObject({mode:'written',supported:false,correct:true});expect(play).toHaveBeenCalledWith('recordsInstruction');});
});
