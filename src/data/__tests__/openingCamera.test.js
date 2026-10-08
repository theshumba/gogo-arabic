import {describe,it,expect} from 'vitest';
import {OPENING_PLACEMENTS} from '../opening/placements.js';
import {openingCameraFocus} from '../opening/camera.js';
describe('Camp camera above guidance',()=>{
 it('keeps every tent exit and its last walking squares above a tall phone card',()=>{
  for(const id of ['hosttent','guesttent','supplytent']){
   const m=OPENING_PLACEMENTS.maps[id],exit=m.interactions.find(i=>i.warp),height=844,inset=220,zoom=2;
   for(const y of [exit.y-3,exit.y-2,exit.y-1]){
    const focus=openingCameraFocus(m,{x:exit.x,y},390,height,zoom,inset);
    const screenY=height/2+(exit.y*16+8-focus.y)*zoom;
    expect(screenY,id+' visible exit').toBeLessThan(height-inset-8);
    expect(height/2+(y*16+8-focus.y)*zoom,id+' visible walker').toBeLessThan(height-inset-8);
   }
  }
 });
 it('retains the earlier camera centres when no guidance inset is requested',()=>{
  for(const m of Object.values(OPENING_PLACEMENTS.maps))for(const [width,height,zoom]of [[390,844,2],[1440,900,4],[1920,1080,4]]){
   const p=m.start,w=width/zoom,h=height/zoom,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
   expect(openingCameraFocus(m,p,width,height,zoom)).toEqual({x:m.width*16<w?m.width*8:clamp(p.x*16+8,w/2,m.width*16-w/2),y:m.height*16<h?m.height*8:clamp(p.y*16+8,h/2,m.height*16-h/2)});
  }
 });
});
