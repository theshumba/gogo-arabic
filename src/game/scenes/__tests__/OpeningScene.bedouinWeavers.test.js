import {describe,it,expect,vi,beforeEach} from 'vitest';
const fixture=vi.hoisted(()=>({state:null}));
vi.mock('../../../store/store.js',()=>({store:{getState:()=>fixture.state,dispatch:vi.fn()}}));
vi.mock('phaser',()=>({default:{Scene:class{},Events:{EventEmitter:class{}},Math:{Clamp:(v,min,max)=>Math.min(max,Math.max(min,v))},Input:{Keyboard:{JustDown:()=>false}}}}));
import {OpeningScene} from '../OpeningScene.js';
import {freshOasisJourney} from '../../../data/oasis/journey.js';
import {freshOpeningLearning} from '../../../data/opening/learning.js';
import {bedouinWeaversDemoMoment} from '../../../data/oasis/bedouinWeaversDemo.js';
import {getOpeningMap,OPENING_PLACEMENTS,openingBlocked} from '../../../data/opening/placements.js';
const art=()=>({scene:true,texture:{key:''},setOrigin(){return this;},setTexture(key,frame){this.texture.key=key;this.frame=frame;return this;},setPosition(x,y){this.x=x;this.y=y;return this;},setDepth(d){this.depth=d;return this;},setVisible(v){this.visible=v;return this;},destroy:vi.fn()});
const scene=()=>{const s=new OpeningScene();s.map=getOpeningMap('weaverscourt',{},null,undefined,fixture.state.oasisJourney);s.peopleArts=new Map(s.map.people.map(p=>[p.id,art()]));s.objectArts=new Map(s.map.sprites.map(p=>[p.id,art()]));s.weaversCargoArt=art();s.weaversWorkers={displayWorker:()=>null};s.displays=[];s.groundArt=art();s.add={image:()=>art()};return s;};
beforeEach(()=>{fixture.state={opening:freshOpeningLearning(),oasisJourney:freshOasisJourney(),oasisLife:{town:null},settings:{reducedMotion:false}};});
describe('OpeningScene draws actual saved Weavers work',()=>{
 it('loads all native cargo and four 16 by 24 working cells',()=>{
  const s=new OpeningScene();s.load={on:vi.fn(),image:vi.fn(),spritesheet:vi.fn()};s.preload();expect(s.load.spritesheet).toHaveBeenCalledWith('opening:camp-weavers-working-haniya-right',expect.stringContaining('working-haniya-right.png'),{frameWidth:16,frameHeight:24});
  for(const id of ['held-thread-wool','held-thread-cotton','held-dye-red','held-dye-blue','held-cloth-stripes-order','held-cloth-checks-order'])expect(s.load.image).toHaveBeenCalledWith('opening:camp-weavers-'+id,expect.stringContaining(id+'.png'));
 });
 it('uses all directions, walking frames, cargo grips and four working poses at native pixels',()=>{
  const s=scene(),p=s.map.people.find(p=>p.id==='haniyaweaver'),a=s.peopleArts.get(p.id);
  for(const [dir,row]of [['down',0],['left',1],['right',2],['up',3]])for(let frame=0;frame<4;frame++){
   const grip={x:dir==='left'?-8:9,y:5,layer:dir==='up'?'behind':'front'};s.weaversWorkers.displayWorker=()=>({x:38.25,y:23.5,dir,frame,carryAsset:'camp-weavers-held-cloth-stripes-order',carryGrip:grip});s.drawWeaversWork();expect(a.frame).toBe(OPENING_PLACEMENTS.peopleRows.indexOf(p.look)*16+row*4+frame);expect([a.x,a.y,a.depth]).toEqual([612,368,392]);expect([s.weaversCargoArt.x,s.weaversCargoArt.y,s.weaversCargoArt.depth]).toEqual([612+grip.x,373,392+(dir==='up'?-1:1)]);
  }
  for(let poseFrame=0;poseFrame<4;poseFrame++){s.weaversWorkers.displayWorker=()=>({x:27,y:22,dir:'right',frame:0,poseAsset:'camp-weavers-working-haniya-right',poseFrame});s.drawWeaversWork();expect(a.texture.key).toBe('opening:camp-weavers-working-haniya-right');expect(a.frame).toBe(poseFrame);expect(s.weaversCargoArt.visible).toBe(false);}
  fixture.state.settings.reducedMotion=true;s.drawWeaversWork();expect(a.frame).toBe(0);
 });
 it('moves the one saved maker through rooms and refreshes real court collision and loom art',()=>{
  const s=scene();expect(openingBlocked(s.map,38,23)).toBe(true);fixture.state.oasisJourney.campWeavers=bedouinWeaversDemoMoment('loom','checks',360);s.refreshLife();expect(openingBlocked(s.map,38,23)).toBe(false);expect(openingBlocked(s.map,27,22)).toBe(true);expect(s.map.sprites.find(p=>p.objectId==='weavers-court-loom').asset).toBe('camp-weavers-loom-checks-order-1');expect(s.map.sprites.some(p=>p.objectId==='weavers-loom-working-cord')).toBe(true);
  fixture.state.oasisJourney.campWeavers=bedouinWeaversDemoMoment('drying','checks',360);s.refreshLife();expect(s.map.people.some(p=>p.id==='haniyaweaver')).toBe(false);expect(s.map.sprites.some(p=>p.objectId==='weavers-loom-working-cord')).toBe(false);const lane=getOpeningMap('dyerslane',{},null,undefined,fixture.state.oasisJourney);expect(lane.people.filter(p=>p.id==='haniyaweaver')).toHaveLength(1);expect(lane.sprites.find(p=>p.objectId==='weavers-drying-frame').asset).toBe('camp-weavers-cloth-frame-checks-order');
 });
});
