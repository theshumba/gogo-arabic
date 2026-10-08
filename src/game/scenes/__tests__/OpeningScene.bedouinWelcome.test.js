import {describe,it,expect,vi,beforeEach} from 'vitest';
const fixture=vi.hoisted(()=>({state:null}));
vi.mock('../../../store/store.js',()=>({store:{getState:()=>fixture.state,dispatch:vi.fn()}}));
vi.mock('phaser',()=>({default:{Scene:class{},Events:{EventEmitter:class{}},Math:{Clamp:(v,min,max)=>Math.min(max,Math.max(min,v))},Input:{Keyboard:{JustDown:()=>false}}}}));
// Compile the unregistered construction only for this scene harness. Production remains unchanged.
vi.mock('../../../data/opening/placements.js',async()=>{
 const actual=await vi.importActual('../../../data/opening/placements.js');
 const {BEDOUIN_WELCOME_SPACES:spaces,BEDOUIN_WELCOME_IDS:ids,BEDOUIN_WELCOME_ART:assets,BEDOUIN_WELCOME_CAST:cast}=await import('../../../data/oasis/bedouinWelcomePlaces.js');
 return {...actual,OPENING_PLACEMENTS:actual.buildOpeningPlacements({spaces,ids,assets,cast})};
});
import {OpeningScene} from '../OpeningScene.js';
import {freshOasisJourney} from '../../../data/oasis/journey.js';
import {freshOpeningLearning} from '../../../data/opening/learning.js';
import {applyBedouinWelcomeEvent} from '../../../data/oasis/bedouinWelcome.js';
import {projectBedouinWelcomeMap} from '../../../data/oasis/bedouinWelcomeProjection.js';
import {OPENING_PLACEMENTS} from '../../../data/opening/placements.js';
const art=()=>({texture:{key:''},setTexture(key){this.texture.key=key;return this;},setPosition(x,y){this.x=x;this.y=y;return this;},setDepth(d){this.depth=d;return this;},setFrame(f){this.frame=f;return this;},setVisible(v){this.visible=v;return this;}});
const scene=()=>{
 const s=new OpeningScene();s.map=projectBedouinWelcomeMap(OPENING_PLACEMENTS.maps.meetingshelter,fixture.state.oasisJourney.campWelcome,OPENING_PLACEMENTS.maps);
 s.scale={width:960,height:640};s.cameras={main:{zoom:3,centerOn:vi.fn()}};s.walker={position:{x:26,y:20,dir:'up'},display:{x:26,y:20,frame:0,lift:0},tick:vi.fn(),path:[]};
 for(const id of ['player','bread','water','harvest','honey','farmProduce','orchard','workshop'])s[id+'Art']=art();
 s.peopleArts=new Map(s.map.people.map(p=>[p.id,art()]));s.objectArts=new Map(s.map.sprites.map(p=>[p.id,art()]));
 s.timeSystem={update:vi.fn()};s.animalWorkers={tick:vi.fn(),display:()=>null};s.workshopWorkers={tick:vi.fn(),display:()=>null};s.harvestWorkers={tick:vi.fn(),display:()=>null};s.campWorkers={tick:vi.fn(),display:()=>null};s.refreshLife=vi.fn();
 s.keys=Object.fromEntries(['UP','W','DOWN','S','LEFT','A','RIGHT','D','SHIFT','SPACE'].map(k=>[k,{isDown:false}]));s.nextReviewAt=Infinity;return s;
};
beforeEach(()=>{
 fixture.state={opening:freshOpeningLearning(),oasisJourney:freshOasisJourney(),oasisLife:{town:null},settings:{reducedMotion:true},time:{totalGameMinutes:360,isPaused:false}};
 applyBedouinWelcomeEvent(fixture.state.oasisJourney.campWelcome,{type:'skip',id:'work',variant:'munira',minute:360},true);
});
describe('OpeningScene hooks for the saved Camp welcome',()=>{
 it('draws the actual moving maker and chosen guest in every native direction and frame',()=>{
  const s=scene();expect(s.map.people.filter(p=>p.id.endsWith('guest')).map(p=>p.id)).toEqual(['muniraguest']);
  for(const id of ['qudamamaker','muniraguest'])for(const dir of ['up','down','left','right'])for(let frame=0;frame<4;frame++){
   s.campWorkers.display=person=>person===id?{x:24.25,y:19.5,dir,frame}:null;s.update(1000,50);
   const person=s.peopleArts.get(id);expect(person.x).toBe(Math.round(24.25*16));expect(person.y).toBe(Math.round(19.5*16)-8);expect(person.depth).toBe(person.y+24);
   expect(person.frame).toBe(OPENING_PLACEMENTS.peopleRows.indexOf(id)*16+({down:0,left:4,right:8,up:12}[dir])+frame);
  }
 });
 it('does not advance the Camp controller or world clock while a moment is open',()=>{
  const s=scene();s.frozen=true;s.update(1000,50);expect(s.campWorkers.tick).not.toHaveBeenCalled();expect(s.timeSystem.update).not.toHaveBeenCalled();expect(s.walker.tick).not.toHaveBeenCalled();
 });
 it('holds hidden-page work and resumes it through the ordinary visible update',()=>{
  const s=scene(),hidden=Object.getOwnPropertyDescriptor(document,'hidden');Object.defineProperty(document,'hidden',{configurable:true,value:true});
  try{s.update(1000,50);expect(s.campWorkers.tick).not.toHaveBeenCalled();expect(s.timeSystem.update).not.toHaveBeenCalled();Object.defineProperty(document,'hidden',{configurable:true,value:false});s.update(1050,50);expect(s.campWorkers.tick).toHaveBeenCalledWith(50);expect(s.timeSystem.update).toHaveBeenCalledWith(1050,50);}finally{if(hidden)Object.defineProperty(document,'hidden',hidden);else Reflect.deleteProperty(document,'hidden');}
 });
});
