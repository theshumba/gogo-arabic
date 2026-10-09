import {describe,it,expect,vi,beforeEach} from 'vitest';
const fixture=vi.hoisted(()=>({state:null}));
vi.mock('../../../store/store.js',()=>({store:{getState:()=>fixture.state,dispatch:vi.fn()}}));
vi.mock('phaser',()=>({default:{Scene:class{},Events:{EventEmitter:class{}},Math:{Clamp:(v,min,max)=>Math.min(max,Math.max(min,v))},Input:{Keyboard:{JustDown:()=>false}}}}));
import {OpeningScene} from '../OpeningScene.js';
import {freshOasisJourney} from '../../../data/oasis/journey.js';
import {freshOpeningLearning} from '../../../data/opening/learning.js';
import {bedouinStarsDemoMoment} from '../../../data/oasis/bedouinStarsDemo.js';
import {getOpeningMap,OPENING_PLACEMENTS} from '../../../data/opening/placements.js';
const art=()=>({scene:true,texture:{key:''},setOrigin(){return this;},setTexture(key,frame){this.texture.key=key;this.frame=frame;return this;},setPosition(x,y){this.x=x;this.y=y;return this;},setDepth(d){this.depth=d;return this;},destroy:vi.fn()});
beforeEach(()=>{fixture.state={opening:freshOpeningLearning(),oasisJourney:freshOasisJourney(),oasisLife:{town:null},settings:{reducedMotion:false}};});
describe('OpeningScene registered Stars guide and revised cards',()=>{
 it('preloads every Stars revision even when absent from the idle map',()=>{
  const s=new OpeningScene();s.load={on:vi.fn(),image:vi.fn(),spritesheet:vi.fn()};s.preload();
  for(const[id,a]of Object.entries(OPENING_PLACEMENTS.assets).filter(([id])=>id.startsWith('camp-stars-')))expect(s.load.image).toHaveBeenCalledWith('opening:'+id,expect.stringContaining(id+'.png'));
 });
 it('draws measured guide movement with all native direction frames and reduced motion',()=>{
  fixture.state.oasisJourney.campStars=bedouinStarsDemoMoment('brief','outward',400);
  const s=new OpeningScene();s.map=getOpeningMap('watchground',{},null,undefined,fixture.state.oasisJourney);s.peopleArts=new Map(s.map.people.map(p=>[p.id,art()]));
  const p=s.map.people.find(p=>p.id==='mahdiguide'),a=s.peopleArts.get(p.id);
  for(const[dir,row]of [['down',0],['left',1],['right',2],['up',3]])for(let frame=0;frame<4;frame++){
   s.starsGuide={displayGuide:()=>({x:35.25,y:25.5,dir,frame})};s.drawStarsPeople();expect(a.frame).toBe(OPENING_PLACEMENTS.peopleRows.indexOf(p.look)*16+row*4+frame);expect([a.x,a.y,a.depth]).toEqual([564,400,424]);
  }
  fixture.state.settings.reducedMotion=true;s.drawStarsPeople();expect(a.frame).toBe(OPENING_PLACEMENTS.peopleRows.indexOf(p.look)*16+12);
 });
 it('projects one guide in its saved place and personal cards through registered maps',()=>{
  for(const route of ['outward','return'])for(const chapter of ['guide','meeting','hill','slope','valley','return','report','personal']){
   fixture.state.oasisJourney.campStars=bedouinStarsDemoMoment(chapter,route,400);
   const maps=['watchground','ridgeroute','observationshelter','charttent','travellerstop','guidetent'].map(id=>getOpeningMap(id,{},null,undefined,fixture.state.oasisJourney));
   expect(maps.flatMap(m=>m.people).filter(p=>p.id==='mahdiguide')).toHaveLength(1);
  }
 });
});
