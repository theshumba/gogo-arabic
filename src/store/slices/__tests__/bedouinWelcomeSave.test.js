import {describe,it,expect,vi,afterEach} from 'vitest';
import {freshOasisJourney} from '../../../data/oasis/journey.js';
import {freshBedouinWelcome} from '../../../data/oasis/bedouinWelcome.js';
afterEach(()=>{vi.doUnmock('../../../services/playMode.js');vi.resetModules();});
const reducerFor=async demo=>{
 vi.resetModules();
 vi.doMock('../../../services/playMode.js',async()=>({...await vi.importActual('../../../services/playMode.js'),IS_DEMO:demo,PLAY_MODE:demo?'demo':'normal'}));
 return (await import('../oasisJourneySlice.js')).default;
};
const event=payload=>({type:'oasisJourney/bedouinWelcomeEvent',payload});
describe('additive Camp story reducer and scoped demo reset',()=>{
 it('keeps all skips and the demo reset inert in normal mode',async()=>{
  const reducer=await reducerFor(false),prior=freshOasisJourney();delete prior.campWelcome;
  const withDefault=reducer(prior,event({type:'skip',id:'report'}));
  expect(withDefault).toEqual({...prior,campWelcome:freshBedouinWelcome()});
  const started=reducer(withDefault,event({type:'start',map:'hosttent',person:'sahmhost',variant:'munira'}));
  expect(started.campWelcome.phase).toBe('host-talk');
  expect(reducer(started,{type:'oasisJourney/resetDemoBedouinWelcome'})).toEqual(started);
  for(const [key,value]of Object.entries(prior))expect(started[key]).toEqual(value);
 });
 it('resets only Camp in demo while preserving all four pages, Farmland work and previous journeys',async()=>{
  const reducer=await reducerFor(true),prior=freshOasisJourney();
  prior.harvest.personal='prepare';prior.farmWorkshops.personal='joinery';prior.campaign.pages=['oasis_village','ancient_library','desert_marketplace','farmland'];prior.campaign.met=[...prior.campaign.pages];
  const progressed=reducer(prior,event({type:'skip',id:'reading',variant:'munira',minute:25}));
  expect(progressed.campWelcome.reported).toBe(true);expect(progressed.campWelcome.attempts).toEqual([]);expect(progressed.campWelcome.practised).toEqual([]);
  const reset=reducer(progressed,{type:'oasisJourney/resetDemoBedouinWelcome'});
  expect(reset).toEqual(prior);expect(reset.campaign.pages).toHaveLength(4);
 });
});
