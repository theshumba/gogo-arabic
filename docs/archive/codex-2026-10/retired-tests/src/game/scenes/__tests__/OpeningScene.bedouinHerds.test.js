import {describe,it,expect,vi,beforeEach} from 'vitest';
const fixture=vi.hoisted(()=>({state:null}));
vi.mock('../../../store/store.js',()=>({store:{getState:()=>fixture.state,dispatch:vi.fn()}}));
vi.mock('phaser',()=>({default:{Scene:class{},Events:{EventEmitter:class{}},Math:{Clamp:(v,min,max)=>Math.min(max,Math.max(min,v))},Input:{Keyboard:{JustDown:()=>false}}}}));
import {OpeningScene} from '../OpeningScene.js';
import {freshOasisJourney} from '../../../data/oasis/journey.js';
import {freshOpeningLearning} from '../../../data/opening/learning.js';
import {bedouinHerdsDemoMoment} from '../../../data/oasis/bedouinHerdsDemo.js';
import {getOpeningMap,OPENING_PLACEMENTS,openingBlocked} from '../../../data/opening/placements.js';
const art=()=>({scene:true,texture:{key:''},setTexture(key,frame){this.texture.key=key;this.frame=frame;return this;},setPosition(x,y){this.x=x;this.y=y;return this;},setDepth(d){this.depth=d;return this;},setFrame(f){this.frame=f;return this;},setVisible(v){this.visible=v;return this;},destroy:vi.fn()});
function scene(map='grazingroute'){
 const s=new OpeningScene();s.map=getOpeningMap(map,{},null,undefined,fixture.state.oasisJourney);s.peopleArts=new Map(s.map.people.map(p=>[p.id,art()]));s.objectArts=new Map(s.map.sprites.map(p=>[p.id,art()]));s.herdsFeedArt=art();s.herdsWorkers={tick:vi.fn(),displayWorker:()=>null,displayAnimal:()=>null};
 s.scale={width:960,height:640};s.cameras={main:{zoom:3,centerOn:vi.fn()}};s.walker={position:{x:38,y:16,dir:'up'},display:{x:38,y:16,frame:0,lift:0},tick:vi.fn(),path:[]};
 for(const id of ['player','bread','water','harvest','honey','farmProduce','orchard','workshop'])s[id+'Art']=art();s.groundArt=art();s.displays=[];s.add={image:()=>art()};s.timeSystem={update:vi.fn()};s.animalWorkers={tick:vi.fn(),display:()=>null};s.workshopWorkers={tick:vi.fn(),display:()=>null};s.harvestWorkers={tick:vi.fn(),display:()=>null};s.campWorkers={tick:vi.fn(),display:()=>null};s.keys=Object.fromEntries(['UP','W','DOWN','S','LEFT','A','RIGHT','D','SHIFT','SPACE'].map(k=>[k,{isDown:false}]));s.nextReviewAt=Infinity;return s;
}
beforeEach(()=>{fixture.state={opening:freshOpeningLearning(),oasisJourney:freshOasisJourney(),oasisLife:{town:null},settings:{reducedMotion:false},time:{totalGameMinutes:360,isPaused:false}};});
describe('OpeningScene uses actual saved Herds positions and native frames',()=>{
 it('loads each camel sheet at its existing 48 by 32 cells and the dedicated carried feed',()=>{
  const s=new OpeningScene();s.load={on:vi.fn(),image:vi.fn(),spritesheet:vi.fn()};s.preload();
  for(const id of ['camp-herds-camel-walk-left','camp-herds-camel-walk-right'])expect(s.load.spritesheet).toHaveBeenCalledWith('opening:'+id,expect.stringContaining(id+'.png'),{frameWidth:48,frameHeight:32});
  expect(s.load.image).toHaveBeenCalledWith('opening:camp-herds-held-feed',expect.stringContaining('camp-herds-held-feed.png'));
 });
 it('draws the herder and feed at rounded native pixels with measured grips in every direction and frame',()=>{
  const s=scene(),p=s.map.people.find(p=>p.id==='sahlaherder'),a=s.peopleArts.get(p.id);
  for(const [dir,row]of [['down',0],['left',1],['right',2],['up',3]])for(let frame=0;frame<4;frame++){
   const grip={x:3+frame,y:15,layer:dir==='up'?'behind':'front'};s.herdsWorkers.displayWorker=()=>({x:35.25,y:14.5,dir,frame,carryAsset:'camp-herds-held-feed',carryGrip:grip});s.drawHerdsWork();
   expect(a.frame).toBe(OPENING_PLACEMENTS.peopleRows.indexOf(p.look)*16+row*4+frame);expect([a.x,a.y,a.depth]).toEqual([564,224,248]);expect(s.herdsFeedArt.visible).toBe(true);expect([s.herdsFeedArt.x,s.herdsFeedArt.y,s.herdsFeedArt.depth]).toEqual([564+grip.x,239,248+(dir==='up'?-1:1)]);
  }
  fixture.state.settings.reducedMotion=true;s.drawHerdsWork();expect(a.frame).toBe(OPENING_PLACEMENTS.peopleRows.indexOf(p.look)*16+12);
  s.herdsWorkers.displayWorker=()=>null;s.drawHerdsWork();expect(s.herdsFeedArt.visible).toBe(false);
 });
 it('draws all six unchanged camel walk cells and anchors their 3-square feet',()=>{
  const s=scene(),p=s.map.sprites.find(p=>p.herdMember),a=s.objectArts.get(p.id);
  for(const dir of ['left','right'])for(let frame=0;frame<6;frame++){
   s.herdsWorkers.displayAnimal=id=>id===p.objectId?{x:26.25,y:20,asset:'camp-herds-camel-walk-'+dir,nativeFrame:frame}:null;s.drawHerdsWork();expect([a.x,a.y,a.depth,a.frame]).toEqual([420,304,336,frame]);expect(a.texture.key).toBe('opening:camp-herds-camel-walk-'+dir);
  }
  fixture.state.settings.reducedMotion=true;s.drawHerdsWork();expect(a.frame).toBe(0);
 });
 it('refreshes the current 3-square animal collision and cross-place visibility from the saved leaf',()=>{
  const s=scene();expect(openingBlocked(s.map,26,20)).toBe(true);fixture.state.oasisJourney.campHerds=bedouinHerdsDemoMoment('arrival','tree',360);s.refreshLife();
  expect(openingBlocked(s.map,26,20)).toBe(false);expect(s.map.sprites.filter(p=>p.herdMember)).toHaveLength(2);expect(s.map.sprites.filter(p=>p.herdMember).every(p=>p.group==='rock')).toBe(true);
  const water=scene('waterstop');expect(openingBlocked(water.map,30,20)).toBe(true);expect(openingBlocked(water.map,31,20)).toBe(true);expect(openingBlocked(water.map,32,20)).toBe(true);
 });
 it('holds the controller and world clock behind an open moment and on a hidden page',()=>{
  const s=scene();s.refreshLife=vi.fn();s.frozen=true;s.update(1000,50);expect(s.herdsWorkers.tick).not.toHaveBeenCalled();expect(s.timeSystem.update).not.toHaveBeenCalled();s.frozen=false;
  const old=Object.getOwnPropertyDescriptor(document,'hidden');Object.defineProperty(document,'hidden',{configurable:true,value:true});
  try{s.update(1050,50);expect(s.herdsWorkers.tick).not.toHaveBeenCalled();expect(s.timeSystem.update).not.toHaveBeenCalled();Object.defineProperty(document,'hidden',{configurable:true,value:false});s.update(1100,50);expect(s.herdsWorkers.tick).toHaveBeenCalledWith(50);}finally{if(old)Object.defineProperty(document,'hidden',old);else Reflect.deleteProperty(document,'hidden');}
 });
});
