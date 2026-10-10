import {describe,it,expect,vi,beforeEach} from 'vitest';
const fixture=vi.hoisted(()=>({state:null}));
vi.mock('../../../store/store.js',()=>({store:{getState:()=>fixture.state,dispatch:vi.fn()}}));
vi.mock('../../../utils/eventBus.js',()=>({EventBus:{emit:vi.fn()}}));
vi.mock('phaser',()=>({default:{Scene:class{},Events:{EventEmitter:class{}},Math:{Clamp:(v,min,max)=>Math.min(max,Math.max(min,v))},Input:{Keyboard:{JustDown:()=>false}}}}));
import {OpeningScene} from '../OpeningScene.js';
import {freshOasisJourney} from '../../../data/oasis/journey.js';
import {freshOpeningLearning} from '../../../data/opening/learning.js';
import {mountainHearthDemoMoment} from '../../../data/oasis/mountainHearthDemo.js';
import {getOpeningMap,OPENING_PLACEMENTS,openingBlocked} from '../../../data/opening/placements.js';
import {MOUNTAIN_HEARTH_ART} from '../../../data/oasis/mountainHearthPlaces.js';
import {HEARTH_WORK_GRIPS} from '../../../data/oasis/mountainHearthProjection.js';
const art=()=>({setTexture(key,frame){this.key=key;this.frame=frame;return this;},setPosition(x,y){this.x=x;this.y=y;return this;},setDepth(depth){this.depth=depth;return this;},setVisible(v){this.visible=v;return this;}});
beforeEach(()=>{fixture.state={opening:freshOpeningLearning(),oasisJourney:freshOasisJourney(),settings:{reducedMotion:false}};});
describe('Hearth native scene connection',()=>{
 it('loads every work, stock and teaching picture before dynamic state needs it',()=>{
  const s=new OpeningScene();s.load={on:vi.fn(),image:vi.fn(),spritesheet:vi.fn()};s.preload();
  for(const id of Object.keys(MOUNTAIN_HEARTH_ART))expect(s.load.image).toHaveBeenCalledWith('opening:'+id,expect.stringContaining(id+'.png'));
 });
 it('places carried supplies at the actual moving worker in all directions and frames',()=>{
  const story=mountainHearthDemoMoment('working');story.work.actors.cook.task=1;Object.assign(story.work.actors.cook,{map:'hearthlane',x:37,y:24});fixture.state.oasisJourney.mountainHearth=story;
  const s=new OpeningScene();s.map=getOpeningMap('hearthlane',{},null,undefined,fixture.state.oasisJourney);s.peopleArts=new Map(s.map.people.map(p=>[p.id,art()]));s.hearthCargoArts=new Map([['cook',art()],['baker',art()]]);
  const p=s.map.people.find(p=>p.id==='hearthharuncook'),a=s.peopleArts.get(p.id),cargo=s.hearthCargoArts.get('cook');
  for(const[dir,row]of [['down',0],['left',1],['right',2],['up',3]])for(let frame=0;frame<4;frame++){
   s.hearthWorkers={display:role=>role==='cook'?{x:37.25,y:24.5,dir,frame}:null};s.drawMountainHearthPeople();const g=HEARTH_WORK_GRIPS[dir];
   expect(a.frame).toBe(OPENING_PLACEMENTS.peopleRows.indexOf(p.look)*16+row*4+frame);expect([cargo.key,cargo.x,cargo.y,cargo.depth,cargo.visible]).toEqual(['opening:hearth-held-ingredients',596+g.x,384+g.y,408+(g.layer==='front'?1:-1),true]);expect(s.hearthCargoArts.get('baker').visible).toBe(false);
  }
  fixture.state.settings.reducedMotion=true;s.drawMountainHearthPeople();expect(a.frame).toBe(OPENING_PLACEMENTS.peopleRows.indexOf(p.look)*16+12);
  s.map=getOpeningMap('hearthcourtyard',{},null,undefined,fixture.state.oasisJourney);s.peopleArts=new Map(s.map.people.map(p=>[p.id,art()]));s.drawMountainHearthPeople();expect(cargo.visible).toBe(false);
 });
 it('shows exactly the served portions on their shared table and keeps stock conserved',()=>{
  const story=mountainHearthDemoMoment('meal-ready');fixture.state.oasisJourney.mountainHearth=story;
  const map=getOpeningMap('hearthkitchen',{},null,undefined,fixture.state.oasisJourney),table=map.sprites.find(p=>p.objectId==='hearth-kitchen-meal-table');
  const portions=map.sprites.filter(p=>p.id.startsWith('hearth-served:'));expect(portions).toHaveLength(4);for(const p of portions){expect(p.supportId).toBe(table.objectId);expect(p.x).toBeGreaterThanOrEqual(table.x);expect(p.x+p.width).toBeLessThanOrEqual(table.x+table.width);}
  expect(map.sprites.filter(p=>p.asset==='hearth-pot')).toHaveLength(1);expect(map.people.filter(p=>p.id==='hearthharuncook')).toHaveLength(1);
 });
 it('requires the earlier Court, Ridge, Camp and page before the physical Hearth transition',()=>{
  const gate=OPENING_PLACEMENTS.maps.healercourt.interactions.find(p=>p.id==='healer-court-hearth-path');expect(openingBlocked(OPENING_PLACEMENTS.maps.healercourt,gate.x,gate.y)).toBe(false);
  const s=new OpeningScene();s.map=OPENING_PLACEMENTS.maps.healercourt;s.enter=vi.fn();s.walker={position:{x:75,y:35,dir:'down'}};
  const facts={mountainHealerPassed:true,mountainArrivalPassed:true,campMasterPassed:true};fixture.state.oasisJourney.campaign.pages=['bedouin_camp'];
  for(const missing of Object.keys(facts)){fixture.state.opening.facts={...facts,[missing]:false};s.portal(gate);expect(s.enter).not.toHaveBeenCalled();}
  fixture.state.opening.facts=facts;fixture.state.oasisJourney.campaign.pages=[];s.portal(gate);expect(s.enter).not.toHaveBeenCalled();fixture.state.oasisJourney.campaign.pages=['bedouin_camp'];s.portal(gate);expect(s.enter).toHaveBeenCalledWith('hearthlane',{x:43,y:53,dir:'up'});
 });
 it('discards a stale moving worker target instead of talking to an absent actor',()=>{
  const s=new OpeningScene();s.map=getOpeningMap('hearthlane');s.walker={position:{x:37,y:24},motion:null};s.frozen=false;s.interact({id:'hearthharuncook',kind:'person'});expect(s.frozen).toBe(false);
 });
});
