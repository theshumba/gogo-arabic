// Ephemeral presentation/input state only. No save, learning or clock is changed.
export const REVIEW_WORLD_INPUT_QUIET_MS=1000;
export const REVIEW_ANSWER_READY_MS=500;
const worldKeys=new Set(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyW','KeyA','KeyS','KeyD','Space','ShiftLeft','ShiftRight']);
export class ReviewInputProtection {
 constructor(canvas){
  if(!canvas?.ownerDocument?.defaultView)throw Error('Automatic review input protection requires the actual world canvas');
  this.canvas=canvas;this.document=canvas.ownerDocument;this.window=this.document.defaultView;this.pointers=new Set();this.keys=new Set();this.listeners=[];this.destroyed=false;this.noteInput();
  const on=(target,name,handler)=>{target.addEventListener(name,handler,true);this.listeners.push([target,name,handler]);};
  const pointerId=event=>event.pointerId??'mouse';
  const start=event=>{this.pointers.add(pointerId(event));this.noteInput();};
  const release=event=>{if(this.pointers.delete(pointerId(event)))this.noteInput();};
  on(canvas,'pointermove',()=>this.noteInput());on(canvas,'mousemove',()=>this.noteInput());on(canvas,'pointerdown',start);on(canvas,'mousedown',start);
  for(const name of ['pointerup','pointercancel','lostpointercapture','mouseup'])on(this.document,name,release);
  on(canvas,'touchstart',()=>{this.pointers.add('touch');this.noteInput();});on(canvas,'touchmove',()=>this.noteInput());for(const name of ['touchend','touchcancel'])on(this.document,name,event=>{if(!event.touches?.length&&this.pointers.delete('touch'))this.noteInput();});
  on(this.document,'keydown',event=>{if(!worldKeys.has(event.code)||event.target?.closest?.('input,textarea,select,[contenteditable="true"],[role="dialog"]'))return;this.keys.add(event.code);this.noteInput();});
  on(this.document,'keyup',event=>{if(this.keys.delete(event.code))this.noteInput();});
  const reset=()=>{this.pointers.clear();this.keys.clear();this.noteInput();};on(this.window,'blur',reset);on(this.document,'visibilitychange',reset);
 }
 noteInput(){this.lastInputAt=this.window.performance.now();}
 canOpen(sceneKeys={}){return !this.destroyed&&!this.document.hidden&&!this.pointers.size&&!this.keys.size&&!Object.values(sceneKeys).some(key=>key?.isDown)&&this.window.performance.now()-this.lastInputAt>=REVIEW_WORLD_INPUT_QUIET_MS;}
 destroy(){if(this.destroyed)return;this.destroyed=true;for(const [target,name,handler] of this.listeners)target.removeEventListener(name,handler,true);this.listeners=[];this.pointers.clear();this.keys.clear();}
}
