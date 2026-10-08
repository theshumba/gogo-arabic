import {describe,it,expect,vi,beforeEach} from 'vitest';
const fixture=vi.hoisted(()=>({state:null}));
vi.mock('../../../store/store.js',()=>({store:{getState:()=>fixture.state,dispatch:vi.fn()}}));
vi.mock('phaser',()=>({default:{Scene:class{},Events:{EventEmitter:class{}},Math:{Clamp:(v,min,max)=>Math.min(max,Math.max(min,v))},Input:{Keyboard:{JustDown:()=>false}}}}));
import {OpeningScene} from '../OpeningScene.js';
import {freshOasisJourney} from '../../../data/oasis/journey.js';
import {freshOpeningLearning} from '../../../data/opening/learning.js';
import {freshFarmWorkshops,applyFarmWorkshopsEvent} from '../../../data/oasis/farmWorkshops.js';
import {OPENING_PLACEMENTS} from '../../../data/opening/placements.js';

const art=()=>({texture:{key:''},depth:0,visible:false,setTexture(key){this.texture.key=key;return this;},setPosition(x,y){this.x=x;this.y=y;return this;},setDepth(d){this.depth=d;return this;},setFrame(f){this.frame=f;return this;},setVisible(v){this.visible=v;return this;}});
const scene=()=>{
 const s=new OpeningScene();s.map={id:'farmmill',width:34,height:26,interior:true,people:[],sprites:[]};s.scale={width:960,height:640};s.cameras={main:{zoom:3,centerOn:vi.fn()}};
 s.walker={position:{x:12,y:15,dir:'down'},display:{x:12,y:15,frame:0,lift:0},tick:vi.fn(),path:[]};
 for(const id of ['player','bread','water','harvest','honey','farmProduce','orchard','workshop'])s[id+'Art']=art();return s;
};
beforeEach(()=>{fixture.state={opening:freshOpeningLearning(),oasisJourney:freshOasisJourney(),oasisLife:{town:null},settings:{reducedMotion:true},time:{totalGameMinutes:360,isPaused:false}};});
describe('OpeningScene Workshop art and work connection',()=>{
 it('draws every conserved input/output using its native grid and measured directional frame grip',()=>{
  for(const [item,id,phase]of [['wheat','mill','input-carrying'],['flour','mill','output-carrying'],['planks','joinery','input-carrying'],['tray','joinery','output-carrying']]){
   const work=freshFarmWorkshops();if(id==='joinery')applyFarmWorkshopsEvent(work,{type:'skip',id:'mill'},true);work.phase=phase;fixture.state.oasisJourney.farmWorkshops=work;
   const s=scene();for(const dir of ['up','down','left','right'])for(let frame=0;frame<4;frame++){
    s.walker.position.dir=dir;s.walker.display.frame=frame;s.drawPlayer();const grip=OPENING_PLACEMENTS.farmWorkshopsGrips[item][dir][frame];
    expect(s.workshopArt.texture.key).toBe('opening:farm-workshops-held-'+item);expect(s.workshopArt.visible).toBe(true);expect(s.workshopArt.x).toBe(12*16+grip.x);expect(s.workshopArt.y).toBe(15*16-8+grip.y);expect(s.workshopArt.depth-s.playerArt.depth).toBe(grip.layer==='front'?1:-1);
   }
  }
 });
 it('hides previous household cargo while carrying a Workshop order and restores it after handoff',()=>{
  fixture.state.opening.facts.bread=true;const s=scene();s.drawPlayer();expect(s.breadArt.visible).toBe(true);
  fixture.state.oasisJourney.farmWorkshops.phase='input-carrying';s.drawPlayer();expect(s.workshopArt.visible).toBe(true);expect(['bread','water','harvest','honey','farmProduce','orchard'].every(id=>!s[id+'Art'].visible)).toBe(true);
  fixture.state.oasisJourney.farmWorkshops.phase='producing';s.drawPlayer();expect(s.workshopArt.visible).toBe(false);expect(s.breadArt.visible).toBe(true);
 });
 it('draws older in-memory journeys lacking the additive Workshop leaf without inventing cargo',()=>{
  delete fixture.state.oasisJourney.farmWorkshops;const s=scene();expect(()=>s.drawPlayer()).not.toThrow();expect(s.workshopArt.visible).toBe(false);
 });
 it('holds both the clock and maker movement while a player panel is open',()=>{
  const s=scene();s.frozen=true;s.timeSystem={update:vi.fn()};s.workshopWorkers={tick:vi.fn()};s.refreshLife=vi.fn();s.drawPlayer=vi.fn();s.update(1000,50);
  expect(s.timeSystem.update).not.toHaveBeenCalled();expect(s.workshopWorkers.tick).not.toHaveBeenCalled();expect(s.refreshLife).toHaveBeenCalled();
 });
 it('holds Workshop work on a hidden page and resumes through the normal visible update',()=>{
  const s=scene();s.timeSystem={update:vi.fn()};s.workshopWorkers={tick:vi.fn(),display:()=>null};s.animalWorkers={tick:vi.fn(),display:()=>null};s.refreshLife=vi.fn();s.drawPlayer=vi.fn();s.keys=Object.fromEntries(['UP','W','DOWN','S','LEFT','A','RIGHT','D','SHIFT','SPACE'].map(k=>[k,{isDown:false}]));s.nextReviewAt=Infinity;
  const hidden=Object.getOwnPropertyDescriptor(document,'hidden');Object.defineProperty(document,'hidden',{configurable:true,value:true});
  try{s.update(1000,50);expect(s.timeSystem.update).not.toHaveBeenCalled();expect(s.workshopWorkers.tick).not.toHaveBeenCalled();Object.defineProperty(document,'hidden',{configurable:true,value:false});s.update(1050,50);expect(s.timeSystem.update).toHaveBeenCalledWith(1050,50);expect(s.workshopWorkers.tick).toHaveBeenCalledWith(50);}finally{if(hidden)Object.defineProperty(document,'hidden',hidden);else Reflect.deleteProperty(document,'hidden');}
 });
});
