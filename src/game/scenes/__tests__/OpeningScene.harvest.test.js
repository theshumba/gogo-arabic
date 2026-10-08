import {describe,it,expect,vi,beforeEach} from 'vitest';
const fixture=vi.hoisted(()=>({state:null}));
vi.mock('../../../store/store.js',()=>({store:{getState:()=>fixture.state,dispatch:vi.fn()}}));
vi.mock('phaser',()=>({default:{Scene:class{},Events:{EventEmitter:class{}},Math:{Clamp:(v,min,max)=>Math.min(max,Math.max(min,v))},Input:{Keyboard:{JustDown:()=>false}}}}));
import {OpeningScene} from '../OpeningScene.js';
import {freshOasisJourney} from '../../../data/oasis/journey.js';
import {freshOpeningLearning} from '../../../data/opening/learning.js';
import {freshHarvest,applyHarvestEvent} from '../../../data/oasis/harvest.js';
import {OPENING_PLACEMENTS,getOpeningMap} from '../../../data/opening/placements.js';

const art=()=>({texture:{key:''},depth:0,visible:false,setTexture(key){this.texture.key=key;return this;},setPosition(x,y){this.x=x;this.y=y;return this;},setDepth(d){this.depth=d;return this;},setFrame(f){this.frame=f;return this;},setVisible(v){this.visible=v;return this;}});
const scene=()=>{
 const s=new OpeningScene();s.map=getOpeningMap('harvestfieldroute',{},null,undefined,fixture.state.oasisJourney);s.scale={width:960,height:640};s.cameras={main:{zoom:3,centerOn:vi.fn()}};
 s.walker={position:{x:20,y:24,dir:'down'},display:{x:20,y:24,frame:0,lift:0},tick:vi.fn(),path:[]};
 for(const id of ['player','bread','water','harvest','honey','farmProduce','orchard','workshop'])s[id+'Art']=art();
 s.peopleArts=new Map(s.map.people.map(p=>[p.id,art()]));s.objectArts=new Map(s.map.sprites.map(p=>[p.id,art()]));
 s.timeSystem={update:vi.fn()};s.animalWorkers={tick:vi.fn(),display:()=>null};s.workshopWorkers={tick:vi.fn(),display:()=>null};s.harvestWorkers={tick:vi.fn(),display:()=>null};s.refreshLife=vi.fn();
 s.keys=Object.fromEntries(['UP','W','DOWN','S','LEFT','A','RIGHT','D','SHIFT','SPACE'].map(k=>[k,{isDown:false}]));s.nextReviewAt=Infinity;return s;
};
beforeEach(()=>{fixture.state={opening:freshOpeningLearning(),oasisJourney:freshOasisJourney(),oasisLife:{town:null},settings:{reducedMotion:true},time:{totalGameMinutes:360,isPaused:false}};});
describe('OpeningScene Harvest workers and native cargo',()=>{
 it('preloads both dedicated worker bundles and every stock/preparation variant',()=>{
  const s=new OpeningScene();s.load={on:vi.fn(),image:vi.fn(),spritesheet:vi.fn()};s.preload();
  for(const id of ['held-produce-2','held-produce-3','preparation-working','preparation-ready','reserve-1','serving-2'])expect(s.load.image).toHaveBeenCalledWith('opening:farm-harvest-'+id,expect.stringContaining('farm-harvest-'+id+'.png'));
 });
 it('uses the carrier’s moving native coordinates and every directional/frame grip for either quantity',()=>{
  for(const quantity of [2,3]){
   const h=freshHarvest();applyHarvestEvent(h,{type:'skip',id:quantity===3?'gather':'kitchen-plan'},true);
   if(quantity===3){h.carrierAgreed=true;h.phase='barn-collect';}
   applyHarvestEvent(h,{type:quantity===3?'collect-barn':'collect-meal',role:'carrier',map:quantity===3?'harvestfieldroute':'harvestbarn',item:'harvest-produce',quantity});fixture.state.oasisJourney.harvest=h;
   const s=scene();for(const dir of ['up','down','left','right'])for(let frame=0;frame<4;frame++){
    s.harvestWorkers.display=id=>id==='munawarcarrier'?{x:22.25,y:28,dir,frame}:null;s.update(1000,50);
    const grip=OPENING_PLACEMENTS.harvestWorkerGrips[dir][frame],bundle=s.objectArts.get('harvest-worker-cargo'),carrier=s.peopleArts.get('munawarcarrier');
    expect(s.map.sprites.find(p=>p.id==='harvest-worker-cargo')).toMatchObject({asset:'farm-harvest-held-produce-'+quantity,width:16,height:12});
    expect(bundle.x).toBe(22.25*16+grip.x);expect(bundle.y).toBe(28*16-8+grip.y);expect(bundle.depth-carrier.depth).toBe(grip.layer==='front'?1:-1);
    expect(carrier.frame%16).toBe(({down:0,left:4,right:8,up:12}[dir])+frame);expect(s.playerArt.texture.key).not.toContain('farm-harvest');
   }
  }
 });
 it('leaves Amal’s household bread separate from a worker’s conserved bundle',()=>{
  const h=freshHarvest();applyHarvestEvent(h,{type:'skip',id:'gather'},true);h.carrierAgreed=true;h.phase='barn-collect';applyHarvestEvent(h,{type:'collect-barn',role:'carrier',map:'harvestfieldroute',item:'harvest-produce',quantity:3});fixture.state.oasisJourney.harvest=h;fixture.state.opening.facts.bread=true;
  const s=scene();s.drawPlayer();expect(s.breadArt.visible).toBe(true);expect(s.harvestArt.visible).toBe(false);expect(s.map.sprites.find(p=>p.id==='harvest-worker-cargo').carrierId).toBe('munawarcarrier');
 });
 it('holds the shared clock and all Harvest work while a teaching panel is open',()=>{
  const s=scene();s.frozen=true;s.update(1000,50);expect(s.timeSystem.update).not.toHaveBeenCalled();expect(s.harvestWorkers.tick).not.toHaveBeenCalled();expect(s.refreshLife).toHaveBeenCalled();
 });
 it('does not tick Harvest on a hidden page, and resumes through the ordinary visible update',()=>{
  const s=scene(),hidden=Object.getOwnPropertyDescriptor(document,'hidden');Object.defineProperty(document,'hidden',{configurable:true,value:true});
  try{s.update(1000,50);expect(s.timeSystem.update).not.toHaveBeenCalled();expect(s.harvestWorkers.tick).not.toHaveBeenCalled();Object.defineProperty(document,'hidden',{configurable:true,value:false});s.update(1050,50);expect(s.timeSystem.update).toHaveBeenCalledWith(1050,50);expect(s.harvestWorkers.tick).toHaveBeenCalledWith(50);}finally{if(hidden)Object.defineProperty(document,'hidden',hidden);else Reflect.deleteProperty(document,'hidden');}
 });
});
