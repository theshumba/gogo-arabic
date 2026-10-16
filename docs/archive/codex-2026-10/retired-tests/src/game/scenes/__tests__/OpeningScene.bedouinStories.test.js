import {describe,it,expect,vi,beforeEach} from 'vitest';
const fixture=vi.hoisted(()=>({state:null}));
vi.mock('../../../store/store.js',()=>({store:{getState:()=>fixture.state,dispatch:vi.fn()}}));
vi.mock('phaser',()=>({default:{Scene:class{},Events:{EventEmitter:class{}},Math:{Clamp:(v,min,max)=>Math.min(max,Math.max(min,v))},Input:{Keyboard:{JustDown:()=>false}}}}));
import {OpeningScene} from '../OpeningScene.js';
import {freshOasisJourney} from '../../../data/oasis/journey.js';
import {freshOpeningLearning} from '../../../data/opening/learning.js';
import {bedouinStoriesDemoMoment} from '../../../data/oasis/bedouinStoriesDemo.js';
import {getOpeningMap,OPENING_PLACEMENTS,openingBlocked} from '../../../data/opening/placements.js';
const art=()=>({scene:true,texture:{key:''},setOrigin(){return this;},setTexture(key,frame){this.texture.key=key;this.frame=frame;return this;},setPosition(x,y){this.x=x;this.y=y;return this;},setDepth(d){this.depth=d;return this;},destroy:vi.fn()});
const scene=()=>{const s=new OpeningScene();s.map=getOpeningMap('storycircle',{},null,undefined,fixture.state.oasisJourney);s.peopleArts=new Map(s.map.people.map(p=>[p.id,art()]));s.objectArts=new Map(s.map.sprites.map(p=>[p.id,art()]));s.storiesWorkers={displayActor:()=>null};s.displays=[];s.groundArt=art();s.add={image:()=>art()};return s;};
beforeEach(()=>{fixture.state={opening:freshOpeningLearning(),oasisJourney:freshOasisJourney(),oasisLife:{town:null},settings:{reducedMotion:false}};});
describe('OpeningScene draws actual Stories people and revised account',()=>{
 it('loads every revision card even when it is absent from the idle map',()=>{
  const s=new OpeningScene();s.load={on:vi.fn(),image:vi.fn(),spritesheet:vi.fn()};s.preload();for(const id of ['shared-revised-checks','shared-checked-stripes','shared-reported-checks','personal-second'])expect(s.load.image).toHaveBeenCalledWith('opening:camp-stories-'+id,expect.stringContaining(id+'.png'));
 });
 it('draws saved account keepers at native pixels with all walking directions and reduced motion',()=>{
  fixture.state.oasisJourney.campStories=bedouinStoriesDemoMoment('comparison','checks',400);const s=scene(),p=s.map.people.find(p=>p.id==='burhanrecorder'),a=s.peopleArts.get(p.id);
  for(const[dir,row]of [['down',0],['left',1],['right',2],['up',3]])for(let frame=0;frame<4;frame++){
   s.storiesWorkers.displayActor=id=>id===p.id?{x:35.25,y:25.5,dir,frame}:null;s.drawStoriesPeople();expect(a.frame).toBe(OPENING_PLACEMENTS.peopleRows.indexOf(p.look)*16+row*4+frame);expect([a.x,a.y,a.depth]).toEqual([564,400,424]);
  }
  fixture.state.settings.reducedMotion=true;s.drawStoriesPeople();expect(a.frame).toBe(OPENING_PLACEMENTS.peopleRows.indexOf(p.look)*16+12);
 });
 it('moves all three saved people from their homes once and updates the actual supported record',()=>{
  const s=scene();expect(s.map.people).toHaveLength(1);fixture.state.oasisJourney.campStories=bedouinStoriesDemoMoment('inspection','checks',400);s.refreshLife();expect(s.map.people).toHaveLength(4);expect(openingBlocked(s.map,35,25)).toBe(true);expect(s.map.sprites.find(p=>p.objectId==='stories-shared-account-card').asset).toBe('camp-stories-shared-revised-checks');
  for(const map of ['storytellertent','storyguestshelter','recordtent'])expect(getOpeningMap(map,{},null,undefined,fixture.state.oasisJourney).people).toHaveLength(0);
  fixture.state.oasisJourney.campStories=bedouinStoriesDemoMoment('personal','checks',400);s.refreshLife();expect(s.map.sprites.find(p=>p.objectId==='stories-shared-account-card').asset).toBe('camp-stories-shared-reported-checks');expect(getOpeningMap('recordtent',{},null,undefined,fixture.state.oasisJourney).sprites.find(p=>p.objectId==='stories-personal-account-card').asset).toBe('camp-stories-personal-second');
 });
});
