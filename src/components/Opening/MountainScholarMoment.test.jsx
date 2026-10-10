import {afterEach,beforeEach,describe,it,expect,vi} from 'vitest';
import {render,screen,fireEvent,cleanup,act} from '@testing-library/react';
import {configureStore} from '@reduxjs/toolkit';
import {Provider} from 'react-redux';
import {createEmptyCard,State} from 'ts-fsrs';
import MountainScholarMoment from './MountainScholarMoment.jsx';
import opening,{answerOpeningTrial} from '../../store/slices/openingSlice.js';
import demo from '../../store/slices/demoSlice.js';
import {freshOpeningLearning} from '../../data/opening/learning.js';
import {NATIVE_TRIALS} from '../../data/oasis/districtTrials.js';
import {MOUNTAIN_SCHOLAR_WORDS,MOUNTAIN_SCHOLAR_FACTS,MOUNTAIN_SCHOLAR_PREVIOUS_PAGES,MOUNTAIN_SCHOLAR_TRIAL} from '../../data/oasis/mountainScholarCurriculum.js';
import {freshMountainScholar,applyMountainScholarEvent,MOUNTAIN_SCHOLAR_RECAPS} from '../../data/oasis/mountainScholar.js';
import {MOUNTAIN_SCHOLAR_POSE,MOUNTAIN_SCHOLAR_PERSON,MOUNTAIN_SCHOLAR_SPACES,MOUNTAIN_SCHOLAR_MAP} from '../../data/oasis/mountainScholarPlaces.js';
import {mountainScholarCommand,startMountainScholarTrial} from '../../data/oasis/mountainScholarActions.js';

const at=1700000000000;
const registeredTrial=NATIVE_TRIALS.mountainMaster;
// Isolated integration fixture: production registration and shared reducers stay untouched.
// Reuse the actual opening teaching/scheduler/trial reducer, not a replacement trial engine.
const journeyReducer=(state={campaign:{met:[],pages:[],arrivals:[]},mountainScholar:freshMountainScholar()},action)=>{
 const next=structuredClone(state),e=action.payload;
 if(action.type==='oasisJourney/campaignEvent'&&e.world==='mountain_village'){
  if(!next.campaign.met.includes(e.world))next.campaign.met.push(e.world);
  if(e.type==='page'&&!next.campaign.pages.includes(e.world))next.campaign.pages.push(e.world);
 }
 if(action.type==='oasisJourney/mountainScholarEvent')applyMountainScholarEvent(next.mountainScholar,e);
 return next;
};
function mount(edit=()=>{},moment={map:MOUNTAIN_SCHOLAR_MAP,id:MOUNTAIN_SCHOLAR_PERSON,activity:'mountain-scholar'},audio={play:vi.fn(()=>Promise.resolve()),stop:vi.fn()}){
 const record={taughtAt:at-120000,delayedRecallAt:at-30000,lastCorrect:true,card:JSON.parse(JSON.stringify({...createEmptyCard(new Date(at-120000)),reps:1,stability:10,state:State.Review,last_review:new Date(at-30000).toISOString()}))},o={...freshOpeningLearning(),...structuredClone(MOUNTAIN_SCHOLAR_POSE),profile:'reader',facts:{delivered:true,...Object.fromEntries(MOUNTAIN_SCHOLAR_FACTS.map(f=>[f,true]))},words:Object.fromEntries(MOUNTAIN_SCHOLAR_WORDS.map(id=>[id,{taughtAt:at-120000,primary:'read',modalities:{read:structuredClone(record)}}]))};
 const j={campaign:{met:[...MOUNTAIN_SCHOLAR_PREVIOUS_PAGES],pages:[...MOUNTAIN_SCHOLAR_PREVIOUS_PAGES],arrivals:['ancient_library','desert_marketplace','farmland']},mountainScholar:freshMountainScholar(),mountainPass:{retained:'source fixture earlier story'},campDeparture:{retained:'source fixture fifth page story'}};edit(o,j);
 const store=configureStore({reducer:{opening,oasisJourney:journeyReducer,demo},preloadedState:{opening:o,oasisJourney:j}}),close=vi.fn();render(<Provider store={store}><MountainScholarMoment moment={moment} audio={audio} onClose={close} /></Provider>);return {store,close,audio};
}
beforeEach(()=>{vi.spyOn(Date,'now').mockReturnValue(at);NATIVE_TRIALS.mountainMaster=MOUNTAIN_SCHOLAR_TRIAL;});
afterEach(()=>{cleanup();if(registeredTrial===undefined)delete NATIVE_TRIALS.mountainMaster;else NATIVE_TRIALS.mountainMaster=registeredTrial;vi.restoreAllMocks();});
describe('Mountain scholar screens with isolated integration fixtures',()=>{
 it('records an actual guarded meeting without inventing the sixth page, mastery or new word evidence',()=>{
  const {store}=mount();expect(screen.getByText('Adila, Mountain master scholar')).toBeTruthy();expect(store.getState().oasisJourney.mountainScholar.met).toBe(true);expect(store.getState().oasisJourney.campaign.met).toContain('mountain_village');expect(store.getState().oasisJourney.campaign.pages).toEqual(MOUNTAIN_SCHOLAR_PREVIOUS_PAGES);expect(store.getState().opening.facts.mountainMasterPassed).toBeUndefined();expect(store.getState().oasisJourney.mountainPass.retained).toBe('source fixture earlier story');
 });
 it('retains every earlier-page and district gate even when the master fact is supplied',()=>{
  const {store}=mount((o,j)=>{o.facts.mountainMasterPassed=true;j.campaign.pages.shift();});expect(screen.getByRole('button',{name:'Try the Mountain scholar challenge',exact:true}).disabled).toBe(true);expect(screen.queryByRole('button',{name:'Collect the Mountain page',exact:true})).toBeNull();expect(store.getState().oasisJourney.campaign.met).not.toContain('mountain_village');
 });
 it('offers missing modality teaching without awarding learning from a look',()=>{
  const id=MOUNTAIN_SCHOLAR_WORDS[0],{store}=mount(o=>o.words[id].modalities={});fireEvent.click(screen.getByRole('button',{name:'Study the remaining Mountain words',exact:true}));expect(screen.getAllByRole('button',{name:/^Learn /})).toHaveLength(1);fireEvent.click(screen.getByRole('button',{name:/^Learn /}));expect(screen.getByRole('button',{name:'Hear the word',exact:true})).toBeTruthy();expect(store.getState().opening.words[id].modalities).toEqual({});
 });
 it('keeps assisted-only review records outside the real challenge',()=>{
  mount(o=>{for(const w of Object.values(o.words))w.modalities.read={taughtAt:at-120000,assisted:5};});fireEvent.click(screen.getByRole('button',{name:'Try the Mountain scholar challenge',exact:true}));expect(screen.getByText('189 of 189 words taught. 0 strong in independent review.')).toBeTruthy();expect(screen.queryByRole('button',{name:'Start calm Mountain scholar trial',exact:true})).toBeNull();
 });
 it('distinguishes a meeting time from a schedule of several stops in the scholar study controls',()=>{
  mount(o=>{for(const id of ['miad','jadwal'])delete o.words[id];});fireEvent.click(screen.getByRole('button',{name:'Study the remaining Mountain words',exact:true}));
  expect(screen.getByRole('button',{name:'Learn schedule, a time set for the meeting',exact:true}).dataset.mountainScholarStudyWord).toBe('miad');
  expect(screen.getByRole('button',{name:'Learn schedule, several stops and times',exact:true}).dataset.mountainScholarStudyWord).toBe('jadwal');
 });
 it('starts the actual calm regional trial without requiring the six optional recaps',()=>{
  const {store}=mount();fireEvent.click(screen.getByRole('button',{name:'Try the Mountain scholar challenge',exact:true}));fireEvent.click(screen.getByRole('button',{name:'Start calm Mountain scholar trial',exact:true}));expect(store.getState().opening.trial).toMatchObject({district:'mountainMaster',status:'active',deadline:null,index:0});expect(store.getState().opening.trial.words).toHaveLength(189);expect(store.getState().oasisJourney.mountainScholar.readings).toEqual([]);expect(store.getState().oasisJourney.campaign.pages).toHaveLength(5);
 });
 it('only a perfect unassisted trial grants mastery, while collection remains a separate guarded action',()=>{
  const {store}=mount(),words=structuredClone(store.getState().opening.words),earlier=structuredClone(store.getState().oasisJourney);
  act(()=>store.dispatch(startMountainScholarTrial({district:'mountainMaster',words:[...MOUNTAIN_SCHOLAR_WORDS],token:'actual-reducer-perfect',at,calm:true})));
  for(const[id,index]of MOUNTAIN_SCHOLAR_WORDS.map((id,i)=>[id,i]))act(()=>store.dispatch(answerOpeningTrial({id,correct:true,assisted:false,token:'trial-'+index,at:at+index})));
  expect(store.getState().opening.trial.status).toBe('passed');expect(store.getState().opening.facts.mountainMasterPassed).toBe(true);expect(store.getState().oasisJourney.campaign.pages).toHaveLength(5);
  fireEvent.click(screen.getByRole('button',{name:'Collect the Mountain page',exact:true}));expect(store.getState().oasisJourney.campaign.pages).toEqual([...MOUNTAIN_SCHOLAR_PREVIOUS_PAGES,'mountain_village']);expect(screen.getByText('Page 6 of 8: the checked plan.')).toBeTruthy();
  act(()=>store.dispatch(mountainScholarCommand({type:'page'})));expect(store.getState().oasisJourney.campaign.pages).toHaveLength(6);expect(store.getState().oasisJourney.mountainPass).toEqual(earlier.mountainPass);expect(store.getState().oasisJourney.campDeparture).toEqual(earlier.campDeparture);expect(Object.keys(store.getState().opening.words)).toEqual(Object.keys(words));
 });
 for(const failure of ['wrong','assisted','timeout'])it('rejects a '+failure+' regional trial without sixth-page evidence',()=>{
  const {store}=mount();act(()=>store.dispatch(startMountainScholarTrial({district:'mountainMaster',words:[...MOUNTAIN_SCHOLAR_WORDS],token:'actual-reducer-'+failure,at,calm:failure!=='timeout'})));
  if(failure==='timeout')act(()=>store.dispatch(answerOpeningTrial({id:MOUNTAIN_SCHOLAR_WORDS[0],at:at+189*20000+1})));
  else for(const[id,index]of MOUNTAIN_SCHOLAR_WORDS.map((id,i)=>[id,i]))act(()=>store.dispatch(answerOpeningTrial({id,correct:failure!=='wrong'||index!==0,assisted:failure==='assisted'&&index===0,token:failure+'-'+index,at:at+index})));
  expect(store.getState().opening.trial.status).toBe('not-yet');expect(store.getState().opening.facts.mountainMasterPassed).toBeUndefined();expect(store.getState().oasisJourney.campaign.pages).toHaveLength(5);
 });
 it('blocks raw wrapper starts when the fifth page or chosen teaching modality is missing',()=>{
  const {store}=mount((o,j)=>j.campaign.pages.pop());act(()=>store.dispatch(startMountainScholarTrial({district:'mountainMaster',words:[...MOUNTAIN_SCHOLAR_WORDS],token:'refused',at,calm:true})));expect(store.getState().opening.trial).toBeNull();
 });
 it('remembers a physically reached optional model after audio ends and preserves learning bytes',async()=>{
  const r=MOUNTAIN_SCHOLAR_RECAPS[0],support=MOUNTAIN_SCHOLAR_SPACES[MOUNTAIN_SCHOLAR_MAP].objects.find(o=>o.id===r.object.replace('-card','-table')),audio={play:vi.fn(()=>Promise.resolve()),stop:vi.fn()};
  const {store}=mount((o,j)=>{o.position={x:support.x,y:support.y+1,dir:'up'};j.mountainScholar.met=true;},{map:MOUNTAIN_SCHOLAR_MAP,id:r.object,activity:'mountain-scholar-recap'},audio),before=structuredClone(store.getState().opening);
  expect(screen.queryByText(r.model.ar)).toBeNull();await act(async()=>{fireEvent.click(screen.getByRole('button',{name:'Hear the familiar complete model',exact:true}));});expect(audio.play).toHaveBeenCalledWith(r.line);expect(screen.getByText(r.model.ar)).toBeTruthy();fireEvent.click(screen.getByRole('button',{name:'Remember this account',exact:true}));expect(store.getState().oasisJourney.mountainScholar.readings).toEqual(['arrival']);expect(store.getState().opening).toEqual(before);
 });
 it('does not remember a rejected or unfinished model',async()=>{
  const r=MOUNTAIN_SCHOLAR_RECAPS[0],audio={play:vi.fn(()=>Promise.reject(new Error('This recording could not be played.'))),stop:vi.fn()};
  const {store}=mount((o,j)=>{o.position={x:6,y:9,dir:'up'};j.mountainScholar.met=true;},{map:MOUNTAIN_SCHOLAR_MAP,id:r.object,activity:'mountain-scholar-recap'},audio);await act(async()=>{fireEvent.click(screen.getByRole('button',{name:'Hear the familiar complete model',exact:true}));});expect(screen.getByRole('status').textContent).toBe('This recording could not be played.');expect(store.getState().oasisJourney.mountainScholar.models).toEqual([]);expect(screen.queryByRole('button',{name:'Remember this account',exact:true})).toBeNull();
 });
 it('fails closed when the new trial registration has not been applied',()=>{
  delete NATIVE_TRIALS.mountainMaster;mount();fireEvent.click(screen.getByRole('button',{name:'Try the Mountain scholar challenge',exact:true}));expect(screen.getByText('Adila’s challenge is not available here yet.')).toBeTruthy();expect(screen.queryByRole('button',{name:'Start calm Mountain scholar trial',exact:true})).toBeNull();
 });
});
