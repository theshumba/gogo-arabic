import {describe,it,expect,vi,beforeEach} from 'vitest';
const fixture=vi.hoisted(()=>({state:null}));
vi.mock('../../../store/store.js',()=>({store:{getState:()=>fixture.state,dispatch:vi.fn()}}));
vi.mock('../../../utils/eventBus.js',()=>({EventBus:{emit:vi.fn()}}));
vi.mock('phaser',()=>({default:{Scene:class{},Events:{EventEmitter:class{}},Math:{Clamp:(v,min,max)=>Math.min(max,Math.max(min,v))},Input:{Keyboard:{JustDown:()=>false}}}}));
import {OpeningScene} from '../OpeningScene.js';
import {freshOasisJourney} from '../../../data/oasis/journey.js';
import {freshOpeningLearning} from '../../../data/opening/learning.js';
import {mountainHealerDemoMoment,mountainHealerDemoPose} from '../../../data/oasis/mountainHealerDemo.js';
import {getOpeningMap,OPENING_PLACEMENTS,openingBlocked} from '../../../data/opening/placements.js';
import {MOUNTAIN_HEALER_ART} from '../../../data/oasis/mountainHealerPlaces.js';
import {HEALER_TOWEL_GRIPS} from '../../../data/oasis/mountainHealerProjection.js';
import {EventBus} from '../../../utils/eventBus.js';
const art=()=>({setTexture(key,frame){this.key=key;this.frame=frame;return this;},setPosition(x,y){this.x=x;this.y=y;return this;},setDepth(depth){this.depth=depth;return this;},setVisible(v){this.visible=v;return this;}});
beforeEach(()=>{fixture.state={opening:freshOpeningLearning(),oasisJourney:freshOasisJourney(),settings:{reducedMotion:false}};});
describe('Court native scene connection',()=>{
 it('loads every Court variant before a prepared place, held towel or seated visitor needs it',()=>{
  const s=new OpeningScene();s.load={on:vi.fn(),image:vi.fn(),spritesheet:vi.fn()};s.preload();
  for(const id of Object.keys(MOUNTAIN_HEALER_ART))expect(s.load.image).toHaveBeenCalledWith('opening:'+id,expect.stringContaining(id+'.png'));
 });
 it('draws the moving towel in each direction using the helper’s actual display and depth',()=>{
  const story=mountainHealerDemoMoment('preparing','inside');story.work.towel={store:0,carried:true,placed:null};Object.assign(story.work.actors.steward,{x:7,y:11,dir:'up',phase:'carrying'});fixture.state.oasisJourney.mountainHealer=story;
  const s=new OpeningScene();s.map=getOpeningMap('healerreception',{},null,undefined,fixture.state.oasisJourney);s.peopleArts=new Map(s.map.people.map(p=>[p.id,art()]));s.healerTowelArt=art();const p=s.map.people.find(p=>p.id==='courtsihamsteward'),a=s.peopleArts.get(p.id);
  for(const[dir,row]of [['down',0],['left',1],['right',2],['up',3]])for(let frame=0;frame<4;frame++){
   s.healerWorkers={display:role=>role==='steward'?{x:7.25,y:11.5,dir,frame}:null};s.drawMountainHealerPeople();const g=HEALER_TOWEL_GRIPS[dir];expect(a.frame).toBe(OPENING_PLACEMENTS.peopleRows.indexOf(p.look)*16+row*4+frame);expect([s.healerTowelArt.x,s.healerTowelArt.y,s.healerTowelArt.depth,s.healerTowelArt.visible]).toEqual([116+g.x,176+g.y,200+(g.layer==='front'?1:-1),true]);
  }
  fixture.state.settings.reducedMotion=true;s.drawMountainHealerPeople();expect(a.frame).toBe(OPENING_PLACEMENTS.peopleRows.indexOf(p.look)*16+12);
 });
 for(const variant of ['inside','shade'])it(variant+' seats Badr after confirmation, keeps the towel on its support and taps the logical visitor',()=>{
  fixture.state.oasisJourney.mountainHealer=mountainHealerDemoMoment('report',variant);const pose=mountainHealerDemoPose('help',variant),s=new OpeningScene();s.map=getOpeningMap(pose.map,{},null,undefined,fixture.state.oasisJourney);s.peopleArts=new Map(s.map.people.map(p=>[p.id,art()]));s.healerTowelArt=art();s.drawMountainHealerPeople();const p=s.map.people.find(p=>p.id==='courtbadrvisitor'),a=s.peopleArts.get(p.id);
  expect(a.key).toBe('opening:healer-seated-badr');expect(a.y).toBe(p.y*16+(variant==='inside'?-26:-24));expect(s.healerTowelArt.visible).toBe(false);expect(s.map.sprites.some(p=>p.asset==='healer-prepared-'+(variant==='inside'?'chair':'bench'))).toBe(true);
  const target=s.targetAt(p.x,Math.floor((p.yPx+8)/16));expect(target.id).toBe(p.id);expect(target.bounds).toEqual({x:p.x,y:p.y,width:1,height:1});expect(openingBlocked(s.map,pose.position.x,pose.position.y)).toBe(false);
 });
 it('ignores an approach to Muna after she crossed to reception',()=>{
  fixture.state.oasisJourney.mountainHealer=mountainHealerDemoMoment('help-ready');const s=new OpeningScene();s.map=getOpeningMap('healerfamilyhouse',{},null,undefined,fixture.state.oasisJourney);s.walker={position:{x:11,y:12,dir:'right'},motion:null};EventBus.emit.mockClear();s.interact({id:'courtmunaaccompanier',kind:'person',x:12,y:12});expect(EventBus.emit).not.toHaveBeenCalled();expect(s.frozen).not.toBe(true);
 });
 it('opens the ridge path only after Arrival, the Camp scholar and fifth page',()=>{
  const gate=OPENING_PLACEMENTS.maps.ridgeentry.interactions.find(p=>p.id==='ridge-healer-court-path'),s=new OpeningScene();s.map=OPENING_PLACEMENTS.maps.ridgeentry;s.enter=vi.fn();s.walker={position:{x:52,y:19,dir:'right'}};
  for(const facts of [{},{mountainArrivalPassed:true},{campMasterPassed:true}]){fixture.state.opening.facts=facts;fixture.state.oasisJourney.campaign.pages=['bedouin_camp'];s.portal(gate);expect(s.enter).not.toHaveBeenCalled();}
  fixture.state.opening.facts={mountainArrivalPassed:true,campMasterPassed:true};fixture.state.oasisJourney.campaign.pages=[];s.portal(gate);expect(s.enter).not.toHaveBeenCalled();fixture.state.oasisJourney.campaign.pages=['bedouin_camp'];s.portal(gate);expect(s.enter).toHaveBeenCalledWith('healercourt',{x:41,y:51,dir:'up'});
 });
});
