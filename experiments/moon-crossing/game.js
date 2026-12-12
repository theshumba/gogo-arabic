import * as T from 'three';
import {world} from './world.js';
import {evening,floating} from './evening.js';
import {traveller} from './traveller.js';
import {places,allowed,path,walk,clamp} from './travel.mjs';
import {V,PI,cos,sin,abs,colors as C,flat} from './art.js';
const $=q=>document.querySelector(q),canvas=$('canvas');
const scene=new T.Scene(),camera=new T.PerspectiveCamera(55,innerWidth/innerHeight,.07,160);
const context=canvas.getContext('webgl2',{antialias:true});
if(!context){
 $('#flash').textContent='Firefox needs WebGL 2 to draw this court. You can still play in 2D.';
 $('#version').onclick=()=>{document.open();document.write(new TextDecoder().decode(Uint8Array.from(atob(media.classic),c=>c.charCodeAt(0))));document.close()};
 throw new Error('WebGL 2 unavailable');
}
const renderer=new T.WebGLRenderer({canvas,context,antialias:true,alpha:false});
renderer.outputColorSpace=T.SRGBColorSpace;
function resize(){
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.65,2200/innerWidth));renderer.setSize(innerWidth,innerHeight,false);
 camera.aspect=innerWidth/innerHeight;camera.fov=57;camera.updateProjectionMatrix();
}
resize();addEventListener('resize',resize);
scene.fog=new T.FogExp2(0x884295,.015);
scene.add(new T.HemisphereLight(0xe7dcff,0xc272a9,.94));
const sun=new T.DirectionalLight(0xadcaff,2);sun.position.set(-7,10,4);scene.add(sun);
const rim=new T.DirectionalLight(0xffca8c,2.6);rim.position.set(4,4,-12);scene.add(rim);
const hero=traveller(scene),set=world(scene),render=evening(scene,renderer,camera),drift=floating(scene);
const lamp=new T.PointLight(0xffb360,5,6);scene.add(lamp);
// The floor and the two tower signs have deliberately generous pick regions.
const ray=new T.Raycaster(), deck=new T.Plane(V(0,1,0),0);
const proxies=[];
function target(id,x,y,z,w,h,d){
 const o=new T.Mesh(new T.BoxGeometry(w,h,d));o.position.set(x,y,z);o.updateMatrixWorld();o.name=id;proxies.push(o);
}
target('qamar',-7.1,4,-1.15,3.31,9.8,3.68);target('najm',7.1,4,-1.15,3.31,9.8,3.68);
target('gate',0,4,-16.6,7.8,9.3,2);
const ids=['qamar','najm'],names=['Moon','Star'],links=[$('#moon'),$('#star')];
const state={x:0,z:7},heard=new Set(),keys=new Set();
let steps=[],dest='',lastWord='',phase=0,weight=0,clock=0,bridge=Infinity,finish=Infinity,voice;
let elapsed=0,drag=null,yaw=0,pitch=0,zoom=1,view=0,mode2=false,sound=true,iframe;
const ambience=[],effects=new Set();
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
const task=$('#task'),hint=$('#hint'),panel=$('.word'),cross=$('#cross');
function play(id,volume=1,loop=false){
 if(!sound||mode2)return;
 const a=new Audio(media.sounds[id]);a.volume=volume;a.loop=loop;
 if(!loop){effects.add(a);a.onended=()=>effects.delete(a)}
 a.play().catch(()=>effects.delete(a));return a;
}
function quiet(){
 for(const a of [...ambience,...effects])a.pause();
 ambience.length=0;effects.clear();
}
function awake(){
 if(sound&&!mode2&&!ambience.length)ambience.push(play('night',.13,true),play('water',.14,true));
}
function send(data){iframe?.contentWindow.postMessage(data,'*')}
function toggleSound(){
 sound=!sound;$('#sound').setAttribute('aria-pressed',sound);
 $('#wave').setAttribute('d',sound?'M16 8q4 4 0 8m3-11q6 7 0 14':'M16 9l6 6m0-6-6 6');
 send({sound});if(sound)awake();else quiet();
}
function speak(id){
 if(!id)return;
 voice?.pause();voice=play(id);
}
const isOpen=()=>clock>=bridge+2.3;
function announce(){
 const complete=Number.isFinite(finish);
 cross.hidden=!isOpen();cross.textContent=complete?'Replay':'Cross';
 if(complete){task.textContent='The Moon Crossing';hint.textContent='Both towers are lit. The palace is open.'}
 else if(heard.size===2){
  task.textContent=isOpen()?'Cross to the palace':'The bridge is rising';
  hint.textContent=isOpen()?'Click the palace or walk across the stones':'Watch the seven stones surface';
 }else if(heard.size){
  const next=heard.has('qamar')?'star':'moon';
  task.textContent='Visit the '+next+' tower';hint.textContent='Click the other tower or walk to its seal';
 }else{
  task.textContent='Visit both towers to raise the bridge';hint.textContent='Click a tower or walk to its seal';
 }
 for(const i of [0,1])links[i].setAttribute('aria-pressed',heard.has(ids[i]));
}
function visit(id){
 steps=[];dest='';hero.actor.rotation.y=0;
 if(id==='gate'){
  if(!Number.isFinite(finish)){finish=clock;play('door-open',.62)}panel.hidden=true
 }else{
  const changed=!heard.has(id);heard.add(id);lastWord=id;
  panel.querySelector('strong').textContent=media.words[id];
  panel.querySelector('em').textContent=id;panel.querySelector('span').textContent=names[ids.indexOf(id)];
  panel.hidden=false;speak(id);
  if(changed&&heard.size===2){bridge=clock;play('stairs',.39)}
 }
 announce();
}
function go(id,point){
 awake();keys.clear();yaw=pitch=0;canvas.focus({preventScroll:true});
 if(id==='gate'&&!isOpen()){announce();return}
 const [x,z]=id?places[id]:point;
 const route=path(state,x,z,isOpen());
 if(!route.length){announce();return}
 dest=id;steps=route;panel.hidden=true;
 if(id)hint.textContent=id==='gate'?'Walking across the bridge…':'Walking to the '+names[ids.indexOf(id)].toLowerCase()+' tower…';
}
function reset(){
 keys.clear();quiet();if(mode2){send('reset');return}
 Object.assign(state,{x:0,z:7});steps=[];dest=lastWord='';phase=weight=0;
 heard.clear();bridge=finish=Infinity;yaw=pitch=view=0;zoom=1;
 panel.hidden=true;hero.actor.rotation.y=0;
 announce();follow(1);canvas.focus({preventScroll:true});
}
links.forEach((b,i)=>b.onclick=()=>go(ids[i]));cross.onclick=()=>Number.isFinite(finish)?reset():go('gate');
$('#reset').onclick=reset;$('#sound').onclick=toggleSound;
$('#again').onclick=()=>{if(!sound)toggleSound();speak(lastWord)};
function changeView(){view=(view+1)%3;yaw=pitch=0;zoom=1;canvas.focus({preventScroll:true})}
$('#view').onclick=changeView;
function compare(){
 mode2=!mode2;keys.clear();drag=null;quiet();
 document.body.classList.toggle('compare',mode2);
 $('#classic').hidden=!mode2;$('#version').textContent=mode2?'Back to 3D':'See 2D';
 if(mode2){
  if(!iframe){
   iframe=document.createElement('iframe');iframe.title='The 2D Moon Crossing';
   iframe.onload=()=>{send({sound});send(mode2?'show':'hide')};
   iframe.srcdoc=new TextDecoder().decode(Uint8Array.from(atob(media.classic),v=>v.charCodeAt(0)));
   $('#classic').append(iframe);
  }else{send('show');iframe.focus()}
 }else{
  send('hide');canvas.focus({preventScroll:true});awake();resize()
 }
}
$('#version').onclick=compare;
addEventListener('message',e=>{if(mode2&&e.source===iframe?.contentWindow&&e.data==='return')compare()});
function pick(e){
 ray.setFromCamera({x:2*e.clientX/innerWidth-1,y:1-2*e.clientY/innerHeight},camera);
 const hit=ray.intersectObjects(proxies,false)[0];
 if(hit)return hit.object.name;
 const loc=ray.ray.intersectPlane(deck,V());if(!loc)return null;
 for(const id of ids)if(Math.hypot(loc.x-places[id][0],loc.z-places[id][1])<1.17)return id;
 if(loc.z<0&&!isOpen())return 'gate';
 return [loc.x,loc.z]
}
canvas.onpointerdown=e=>{
 if(e.button!==0)return;
 awake();canvas.setPointerCapture(e.pointerId);
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,a:yaw,p:pitch,moved:false};
};
canvas.onpointermove=e=>{
 if(!drag){canvas.style.cursor=typeof pick(e)==='string'?'pointer':'crosshair';return}
 if(e.pointerId!==drag.id)return;
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
 if(Math.hypot(dx,dy)>5)drag.moved=true;
 if(drag.moved){yaw=clamp(drag.a-dx*.004,-1.15,1.15);pitch=clamp(drag.p+dy*.002,-.095,.55)}
};
canvas.onpointerup=e=>{
 if(!drag||e.pointerId!==drag.id)return;
 const click=!drag.moved;drag=null;if(!click)return;
 const v=pick(e);if(typeof v==='string')go(v);else if(v)go('',v);
};
canvas.onpointercancel=()=>drag=null;
canvas.onwheel=e=>{e.preventDefault();zoom=clamp(zoom*Math.exp(e.deltaY*.001),.6,1.42)};
addEventListener('keydown',e=>{
 if(mode2||e.ctrlKey||e.altKey||e.metaKey)return;
 const k=e.key.toLowerCase();
 if(!e.repeat){
  if(k==='r')reset();if(k==='m')toggleSound();if(k==='c')changeView();
  if(k==='escape'){steps=[];dest='';view=yaw=pitch=0;zoom=1;announce()}
  if(k==='e')speak(lastWord);
 }
 if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright','shift'].includes(k)){
  e.preventDefault();awake();keys.add(k);if(steps.length){steps=[];dest='';announce()}
 }
});
addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
addEventListener('blur',()=>{keys.clear();drag=null;quiet()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){quiet();send('hide')}else if(mode2)send('show')});
const damp=(a,b,f)=>a+(b-a)*f;
function follow(f){
 // Keep the near traveller in the lower third with room above the domes.
 const widthBias=clamp(1.45/camera.aspect,1,2.2);
 const approach=clamp((7-state.z)/5,0,1);
 const narrow=clamp((1.45-camera.aspect)*1.8,0,1);
 const high=view===1,close=view===2;
 const ending=clamp((clock-finish)/2,0,1);
 const tilt=(high?.69:close?.09:.16)+pitch;
 const dist=(high?11:close?5.2:8.46+2.61*approach+2.8*ending)*zoom*(1+narrow*.24);
 const side=clamp(1-abs(yaw)*2.7-pitch*2,0,1)*(1-narrow);
 const x=state.x*(1-(close?0:.64)*side);
 const y=(Math.tan(tilt)+(close?.31:.349))*dist+.05;
 const shift=clamp(1-abs(state.x)/9,.32,1);
 const desired=yaw*shift;
 // Keep the camera on the courtyard side of the pink trees.
 const angle=state.z> -3 && abs(state.x)>5 && Math.sign(state.x)===Math.sign(desired)
   ?Math.sign(desired)*Math.min(abs(desired),Math.asin(clamp((8.2-abs(x))/dist,0,1))):desired;
 const tx=x+dist*sin(angle),tz=state.z+dist*cos(angle);
 camera.position.lerp(V(tx,y,tz),f);camera.rotation.order='YXZ';
 camera.rotation.x=damp(camera.rotation.x,-tilt,f);camera.rotation.y=damp(camera.rotation.y,angle,f);
 const fov=57+(widthBias-1)*14;
 if(fov!==camera.fov){camera.fov=fov;camera.updateProjectionMatrix()}
}
const down=(a,b)=>Number(keys.has(a)||keys.has(b));
function update(dt){
 const was=isOpen();clock+=dt;if(!was&&isOpen())announce();
 let dx=down('d','arrowright')-down('a','arrowleft'),dz=down('s','arrowdown')-down('w','arrowup');
 const a=camera.rotation.y;
 [dx,dz]=[dx*cos(a)+dz*sin(a),dz*cos(a)-dx*sin(a)];
 if(steps.length){
  dx=steps[0][0]-state.x;dz=steps[0][1]-state.z;
  if(Math.hypot(dx,dz)<.045){
   steps.shift();if(!steps.length&&dest)visit(dest);
   dx=dz=0
  }
 }
 const distance=Math.hypot(dx,dz);
 let travelled=0;
 if(distance>.001){
  const r=Math.min(distance,dt*(steps.length||keys.has('shift')?5.4:3.45))/distance;
  travelled=walk(state,dx*r,dz*r,isOpen());
  if(travelled===0&&steps.length){steps=[];dest='';announce()}
  if(travelled>0){
   const angle=Math.atan2(-dx,-dz)-hero.actor.rotation.y;
   hero.actor.rotation.y+=Math.atan2(sin(angle),cos(angle))*(1-Math.exp(-dt*15));
   const old=Math.floor(phase/PI);phase+=travelled*3.38;
   if(old!==Math.floor(phase/PI))play('step-'+old%2,.17);
   if(!steps.length){
    for(const id of [...ids,'gate']){
     if(heard.has(id)||id==='gate'&&Number.isFinite(finish))continue;
     if(Math.hypot(state.x-places[id][0],state.z-places[id][1])<.92)visit(id);
    }
    if(lastWord&&Math.hypot(state.x-places[lastWord][0],state.z-places[lastWord][1])>2.3)panel.hidden=true;
   }
  }
 }
 weight=damp(weight,travelled>0?1:0,1-Math.exp(-14*dt));
 hero.root.position.set(state.x,.04,state.z);hero.update(clock,phase,weight);
 lamp.position.set(state.x-1,2.55,state.z+.6);
 for(let i=0;i<2;i++){
  const lit=heard.has(ids[i]),o=set.towers[i];
  o.badge.material=flat(lit?C.blue:C.glow);
  o.halo.material.color.setHex(lit?C.blue:C.gold);
  o.halo.material.opacity=(lit?.8:.32)+sin(clock*2.4)*.12;
  o.beacon.position.y=8.79+(reduced?0:.072*sin(clock*1.8));
  o.pad.children[0].material=flat(lit?C.blue:C.gold);
  const r=clamp((clock-finish)*.82,0,1);
  set.doors[i].rotation.y=(i===0?-1:1)*1.54*r*r*(3-2*r);
 }
 for(const [j,o] of set.stones.entries()){
  const r=clamp((clock-bridge-j*.26)/.67,0,1);
  o.position.y=-1.56*(1-r)**3+.085*sin(r*PI);o.visible=r>.05
 }
 set.falls(reduced?0:clock);set.reveal(clock-finish);
 drift(reduced?0:clock,clock-finish);follow(reduced?1:1-Math.exp(-dt*6));
}
function frame(ms){
 let dt=Math.max(.001,Math.min(.095,(ms-elapsed)/1000));elapsed=ms;
 if(!mode2&&!document.hidden){
  const count=Math.ceil(dt*72);for(let step=0;step<count;step++)update(dt/count)
  render(reduced?0:clock);
 }
 requestAnimationFrame(frame)
}
reset();$('#flash').hidden=true;requestAnimationFrame(frame)
