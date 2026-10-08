import {describe,it,expect} from 'vitest';
import {bedouinWelcomePose,projectBedouinWelcomeMap,projectBedouinWelcomeSpace} from '../oasis/bedouinWelcomeProjection.js';
import {bedouinWelcomeDemoMoment} from '../oasis/bedouinWelcomeDemo.js';
import {BEDOUIN_WELCOME_STATIONS as stations} from '../oasis/bedouinWelcomePlaces.js';
import {OPENING_PLACEMENTS} from '../opening/placements.js';
import {BedouinWelcomeWorkers} from '../../game/systems/BedouinWelcomeWorkers.js';
import {applyBedouinWelcomeEvent} from '../oasis/bedouinWelcome.js';
import {GRID_FEEL} from '../../game/systems/NativeGridWalker.js';
const working=()=>{
 const s=bedouinWelcomeDemoMoment('work','munira',360);s.workers.maker={...stations.maker.site};
 applyBedouinWelcomeEvent(s,{type:'maker-arrived',minute:360});expect(s.phase).toBe('shade-work');return s;
};
describe('Camp native actions derive from actual saved stations',()=>{
 it('seats either invited guest only at her own square and direction, with the other guest standing at home',()=>{
  for(const variant of ['rania','munira']){
   const s=bedouinWelcomeDemoMoment('seated',variant,360),before=structuredClone(s),other=variant==='rania'?'munira':'rania';
   expect(bedouinWelcomePose(s,variant)).toBe('camp-welcome-seated-'+variant);expect(bedouinWelcomePose(s,other)).toBeNull();
   const map=projectBedouinWelcomeMap(OPENING_PLACEMENTS.maps.meetingshelter,s,OPENING_PLACEMENTS.maps),raw=projectBedouinWelcomeSpace('meetingshelter',s);
   expect(map.people.find(p=>p.id===variant+'guest')).toMatchObject({poseAsset:'camp-welcome-seated-'+variant,x:stations[variant].seat.x,y:stations[variant].seat.y,xPx:stations[variant].seat.x*16,yPx:stations[variant].seat.y*16-8});
   expect(raw.people.find(p=>p.id===variant+'guest').poseAsset).toBe('camp-welcome-seated-'+variant);expect(s).toEqual(before);
   for(const edit of [s=>s.workers[variant].x++,s=>s.workers[variant].dir='left',s=>s.guestSeated=false,s=>s.invited=[]]){const changed=structuredClone(s);edit(changed);expect(bedouinWelcomePose(changed,variant)).toBeNull();}
  }
 });
 it('works only during unfinished shade work at the exact reserved maker station',()=>{
  const s=working();expect(bedouinWelcomePose(s,'maker')).toBe('camp-welcome-working-qudama');
  for(const edit of [s=>s.phase='maker-walking',s=>s.phase='guest-walking',s=>s.shadeSecured=true,s=>s.makerAgreed=false,s=>s.workers.maker.x--,s=>s.workers.maker.dir='right']){const changed=structuredClone(s);edit(changed);expect(bedouinWelcomePose(changed,'maker')).toBeNull();}
  const old=OPENING_PLACEMENTS.maps.camproad;expect(projectBedouinWelcomeMap(old,s,OPENING_PLACEMENTS.maps)).toBe(old);
 });
 it('uses the measured cadence, holds on panel/time pauses, respects reduced motion and returns to the standing sheet after work',()=>{
  const s=working(),state={oasisJourney:{campWelcome:s},time:{totalGameMinutes:360,isPaused:false},settings:{reducedMotion:false}};let halted=false;
  const c=new BedouinWelcomeWorkers(()=>state,()=>null,()=>{},()=>halted,true);
  for(let n=0;n<Math.ceil(GRID_FEEL.stepMs/50);n++)c.tick(50);
  const display=()=>c.display('qudamamaker','meetingshelter');expect(display()).toMatchObject({poseAsset:'camp-welcome-working-qudama',poseFrame:1});
  const elapsed=c.workElapsed;state.time.isPaused=true;for(let n=0;n<50;n++)c.tick(50);expect(c.workElapsed).toBe(elapsed);
  state.time.isPaused=false;halted=true;for(let n=0;n<50;n++)c.tick(50);expect(c.workElapsed).toBe(elapsed);expect(display().poseFrame).toBe(1);
  state.settings.reducedMotion=true;expect(display().poseFrame).toBe(0);state.settings.reducedMotion=false;expect(display().poseFrame).toBe(1);
  halted=false;for(let n=0;n<1000;n++)c.tick(50);expect(c.workElapsed).toBeLessThan(4*GRID_FEEL.stepMs);expect(display().poseFrame).toBeLessThan(4);
  s.phase='guest-walking';s.shadeSecured=true;s.shadeProgress=2;c.tick(50);expect(c.workElapsed).toBe(0);expect(display()).not.toHaveProperty('poseAsset');
 });
});
