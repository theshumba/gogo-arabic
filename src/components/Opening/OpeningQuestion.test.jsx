import {describe,it,expect,vi,beforeEach,afterEach} from 'vitest';
import {render,screen,fireEvent,waitFor,cleanup} from '@testing-library/react';
import {Provider} from 'react-redux';
import {configureStore} from '@reduxjs/toolkit';
import {OpeningQuestion} from './OpeningLesson.jsx';
import openingReducer from '../../store/slices/openingSlice.js';
import {freshOpeningLearning,WORDS} from '../../data/opening/learning.js';
const origin=1700000000000,record=(modality='listen')=>({heardAt:origin,taughtAt:origin,primary:modality,modalities:{[modality]:{taughtAt:origin,assisted:0,independent:0}}});
beforeEach(()=>{vi.useRealTimers();vi.spyOn(Date,'now').mockReturnValue(origin+120000);});afterEach(()=>{cleanup();vi.restoreAllMocks();});
function mount(id,modality,words,audio={play:()=>Promise.resolve()}){const store=configureStore({reducer:{opening:openingReducer},preloadedState:{opening:{...freshOpeningLearning(),started:true,profile:modality==='read'?'reader':'beginner',words}}});render(<Provider store={store}><OpeningQuestion id={id} modality={modality} context="explicit-component-test" audio={audio} onDone={()=>{}} /></Provider>);return store;}
const shown=()=>[...document.querySelectorAll('[data-opening-choice]')].map(el=>el.dataset.openingChoice);
describe('Questions use actual teaching evidence',()=>{
 it('makes an only-word comparison supported and grants no independent recall',async()=>{const s=mount('khubz','listen',{khubz:record()});expect(shown()).toEqual(['khubz']);expect(screen.getByText('Learn another word before practising this one from memory.')).toBeTruthy();fireEvent.click(screen.getByRole('button',{name:'Hear the question',exact:true}));await waitFor(()=>expect(screen.getByRole('button',{name:WORDS.khubz.en,exact:true}).disabled).toBe(false));fireEvent.click(screen.getByRole('button',{name:WORDS.khubz.en,exact:true}));expect(s.getState().opening.words.khubz.modalities.listen).toMatchObject({assisted:1,independent:0});expect(s.getState().opening.words.khubz.modalities.listen.delayedRecallAt).toBeUndefined();});
 it('offers two taught listening meanings and excludes a reading-only word',async()=>{const s=mount('khubz','listen',{khubz:record(),maa:record(),tamr:record('read')});expect(shown().sort()).toEqual(['khubz','maa']);fireEvent.click(screen.getByRole('button',{name:'Hear the question',exact:true}));await waitFor(()=>expect(screen.getByRole('button',{name:WORDS.khubz.en,exact:true}).disabled).toBe(false));fireEvent.click(screen.getByRole('button',{name:WORDS.khubz.en,exact:true}));expect(s.getState().opening.words.khubz.modalities.listen).toMatchObject({assisted:0,independent:1,delayedRecallAt:origin+120000});});
 it('compares taught food reading shapes, keeping unknown and listening-only food out',()=>{const s=mount('basal','read',{basal:record('read'),jazar:record('read'),batatis:record(),tamatim:{heardAt:origin}});expect(shown().sort()).toEqual(['basal','jazar']);fireEvent.click(screen.getByRole('button',{name:WORDS.basal.ar,exact:true}));expect(s.getState().opening.words.basal.modalities.read).toMatchObject({independent:1,assisted:0});});
});
