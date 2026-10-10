import {describe,it,expect,vi,beforeEach} from 'vitest';
const fixture=vi.hoisted(()=>({state:null}));
vi.mock('../../../store/store.js',()=>({store:{getState:()=>fixture.state,dispatch:vi.fn()}}));
vi.mock('../../../utils/eventBus.js',()=>({EventBus:{emit:vi.fn()}}));
vi.mock('phaser',()=>({default:{Scene:class{},Events:{EventEmitter:class{}},Math:{Clamp:(v,min,max)=>Math.min(max,Math.max(min,v))},Input:{Keyboard:{JustDown:()=>false}}}}));
import {OpeningScene} from '../OpeningScene.js';
import {freshOasisJourney} from '../../../data/oasis/journey.js';
import {freshOpeningLearning} from '../../../data/opening/learning.js';
import {mountainArrivalDemoMoment,mountainArrivalDemoPose} from '../../../data/oasis/mountainArrivalDemo.js';
import {getOpeningMap,OPENING_PLACEMENTS,openingBlocked} from '../../../data/opening/placements.js';
import {EventBus} from '../../../utils/eventBus.js';
const art=()=>({setTexture(key,frame){this.key=key;this.frame=frame;return this;},setPosition(x,y){this.x=x;this.y=y;return this;},setDepth(depth){this.depth=depth;return this;}});
beforeEach(()=>{fixture.state={opening:freshOpeningLearning(),oasisJourney:freshOasisJourney(),settings:{reducedMotion:false}};});
describe('Arrival native scene connection',()=>{
 it('approaches a traveller occupying the lodge doorway instead of ignoring the tap',()=>{
  const story=mountainArrivalDemoMoment('escort','cold');story.work.leg=1;story.work.traveller={map:'ridgesquare',x:42,y:27,dir:'up'};fixture.state.oasisJourney.mountainArrival=story;
  const s=new OpeningScene();s.map=getOpeningMap('ridgesquare',{},null,undefined,fixture.state.oasisJourney);s.walker={position:{x:44,y:32,dir:'right'},motion:null,path:[],blocked:(x,y)=>x===42&&y===27,walkTo:vi.fn(function(){this.path=[{x:42,y:28}];return true;})};
  expect(openingBlocked(s.map,42,27)).toBe(false);s.tap(42,27);
  expect(s.walker.walkTo).toHaveBeenCalledWith({x:42,y:28},s.map.width,s.map.height,expect.any(Function));expect(s.nextInteraction.id).toBe('ridgekamaltraveller');
 });
 it('does not open a conversation with a traveller who crossed while the player approached',()=>{
  fixture.state.oasisJourney.mountainArrival=mountainArrivalDemoMoment('arrived','cold');const s=new OpeningScene();s.map=getOpeningMap('ridgesquare',{},null,undefined,fixture.state.oasisJourney);s.walker={position:{x:42,y:28,dir:'up'},motion:null};EventBus.emit.mockClear();
  s.interact({id:'ridgekamaltraveller',kind:'person',x:42,y:27});expect(EventBus.emit).not.toHaveBeenCalled();expect(s.frozen).not.toBe(true);
 });
 it('loads all weather, remembered-place and seated variants before they become visible',()=>{
  const s=new OpeningScene();s.load={on:vi.fn(),image:vi.fn(),spritesheet:vi.fn()};s.preload();
  for(const id of Object.keys(OPENING_PLACEMENTS.assets).filter(id=>id.startsWith('ridge-arrival-')))expect(s.load.image).toHaveBeenCalledWith('opening:'+id,expect.stringContaining(id+'.png'));
 });
 it('draws measured traveller movement with all walking directions and reduced motion',()=>{
  fixture.state.oasisJourney.mountainArrival=mountainArrivalDemoMoment('escort','heat');const s=new OpeningScene();s.map=getOpeningMap('ridgesquare',{},null,undefined,fixture.state.oasisJourney);s.peopleArts=new Map(s.map.people.map(p=>[p.id,art()]));const p=s.map.people.find(p=>p.id==='ridgekamaltraveller'),a=s.peopleArts.get(p.id);
  for(const[dir,row]of [['down',0],['left',1],['right',2],['up',3]])for(let frame=0;frame<4;frame++){
   s.arrivalTraveller={displayTraveller:()=>({x:35.25,y:29.5,dir,frame})};s.drawMountainArrivalPeople();expect(a.frame).toBe(OPENING_PLACEMENTS.peopleRows.indexOf(p.look)*16+row*4+frame);expect([a.x,a.y,a.depth]).toEqual([564,464,488]);
  }
  fixture.state.settings.reducedMotion=true;s.drawMountainArrivalPeople();expect(a.frame).toBe(OPENING_PLACEMENTS.peopleRows.indexOf(p.look)*16+12);
 });
 for(const situation of ['heat','cold'])it(situation+' taps the seated picture at the logical approach square, then stands for the return',()=>{
  fixture.state.oasisJourney.mountainArrival=mountainArrivalDemoMoment('account',situation);const pose=mountainArrivalDemoPose('account',situation),s=new OpeningScene();s.map=getOpeningMap(pose.map,{},null,undefined,fixture.state.oasisJourney);s.peopleArts=new Map(s.map.people.map(p=>[p.id,art()]));s.drawMountainArrivalPeople();const p=s.map.people.find(p=>p.id==='ridgekamaltraveller'),a=s.peopleArts.get(p.id);
  expect(a.key).toBe('opening:ridge-arrival-seated-kamal');expect(a.y).toBe(p.y*16+(situation==='heat'?-24:-26));
  const target=s.targetAt(p.x,Math.floor((p.yPx+8)/16));expect(target.id).toBe(p.id);expect(target.bounds).toEqual({x:p.x,y:p.y,width:1,height:1});expect(openingBlocked(s.map,pose.position.x,pose.position.y)).toBe(false);
  fixture.state.oasisJourney.mountainArrival=mountainArrivalDemoMoment('returning',situation);s.map=getOpeningMap(pose.map,{},null,undefined,fixture.state.oasisJourney);s.drawMountainArrivalPeople();expect(a.key).toBe('opening:people');expect(a.y).toBe(p.y*16-8);
 });
 it('opens the Camp road only with both the Camp scholar pass and fifth page',()=>{
  const gate=OPENING_PLACEMENTS.maps.mountainroad.interactions.find(p=>p.id==='camp-mountain-arrival-path'),s=new OpeningScene();s.map=OPENING_PLACEMENTS.maps.mountainroad;s.enter=vi.fn();s.walker={position:{x:59,y:27,dir:'right'}};
  expect(openingBlocked(s.map,gate.x,gate.y)).toBe(false);
  s.portal(gate);expect(s.enter).not.toHaveBeenCalled();fixture.state.oasisJourney.campaign.pages=['bedouin_camp'];s.portal(gate);expect(s.enter).not.toHaveBeenCalled();fixture.state.opening.facts.campMasterPassed=true;fixture.state.oasisJourney.campaign.pages=[];s.portal(gate);expect(s.enter).not.toHaveBeenCalled();fixture.state.oasisJourney.campaign.pages=['bedouin_camp'];s.portal(gate);expect(s.enter).toHaveBeenCalledWith('ridgeentry',{x:7,y:29,dir:'right'});
 });
});
