import * as T from 'three';
import {P,buildWorld,createCharacter} from './world.js';
import {move,walkable,findPath,nextStage,normaliseSave} from './movement.js';
const $=id=>document.getElementById(id),canvas=$('world'),SAVE='gogo-lantern-lane-v1';
const preview=new URLSearchParams(location.search).has('test');
let state=normaliseSave(null);try{state=normaliseSave(JSON.parse(localStorage.getItem(preview?SAVE+'-test':SAVE)));}catch{}
let started=false,paused=false,dialog=false,transitioning=false,sound=true,yaw=0,distance=5.2,pitch=.10,route=[],near=null,drag=null,time=0,walkTime=0,toastTimer,activeDialog=null;
const keys=new Set(),touch={x:0,y:0},errors=[];
addEventListener('error',e=>errors.push(e.message));addEventListener('unhandledrejection',e=>errors.push(String(e.reason)));
const renderer=new T.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance',preserveDrawingBuffer:true});
renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.17;renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;
renderer.debug.onShaderError=(gl,p)=>errors.push(gl.getProgramInfoLog(p));
const scene=new T.Scene();scene.background=new T.Color(P.sky);scene.fog=new T.Fog(P.horizon,43,115);
const camera=new T.PerspectiveCamera(56,innerWidth/innerHeight,.07,210);
scene.add(new T.HemisphereLight(P.ambient,P.bounce,2.05));
const sun=new T.DirectionalLight(P.sun,3.3);sun.position.set(-22,34,12);sun.target.position.set(0,0,-13);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-30,right:30,top:38,bottom:-32,near:.5,far:100});sun.shadow.bias=-.00025;sun.shadow.normalBias=.035;scene.add(sun,sun.target);
const world=buildWorld(scene),hero=createCharacter({player:true});scene.add(hero);hero.position.set(state.x,0,state.z);
const follow=new T.Vector3(state.x,0,state.z),cameraRay=new T.Raycaster(),clickRay=new T.Raycaster(),pointer=new T.Vector2(),ground=new T.Plane(new T.Vector3(0,1,0),0),clickPoint=new T.Vector3(),desired=new T.Vector3(),target=new T.Vector3(),direction=new T.Vector3();
const ambience=[new Audio('/ambience/birds-daytime.mp3'),new Audio('/ambience/fountain-water.ogg')];ambience.forEach(a=>{a.loop=true;a.preload='none';});
let footContext=null;
function footstep(){if(!sound)return;try{footContext??=new (window.AudioContext||window.webkitAudioContext)();if(footContext.state==='suspended')footContext.resume();const buffer=footContext.createBuffer(1,footContext.sampleRate*.055,footContext.sampleRate),data=buffer.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*Math.exp(-i/(data.length*.17));const source=footContext.createBufferSource(),gain=footContext.createGain(),filter=footContext.createBiquadFilter();source.buffer=buffer;filter.type='lowpass';filter.frequency=600;gain.gain.value=.028;source.connect(filter);filter.connect(gain);gain.connect(footContext.destination);source.start();}catch{}}
function save(){try{localStorage.setItem(preview?SAVE+'-test':SAVE,JSON.stringify({...state,version:1}));}catch{notice('This browser could not save the errand. You can still keep playing.');}}
function notice(text){$('notice').textContent=text;$('notice').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('notice').classList.remove('show'),3500);}
function voice(){return window.speechSynthesis?.getVoices().find(v=>/^ar(?:-|_)/i.test(v.lang));}
function hear(){const v=voice();if(!v){notice('Arabic audio is unavailable here. The word is pronounced “khubz”.');return;}const utterance=new SpeechSynthesisUtterance('خُبْزٌ');utterance.lang=v.lang;utterance.voice=v;utterance.rate=.78;window.speechSynthesis.cancel();window.speechSynthesis.speak(utterance);}
function refresh(){
 const progress={find:['Follow the smell of bread','Find the bakery'],learn:['Ask the baker for a loaf','Return to the baker'],carry:['A loaf for the neighbour','Find the fountain'],complete:['A word shared. A table ready.','Explore the garden']};
 $('place').textContent=state.area==='bakery'?'THE BAKERY':'LANTERN LANE';$('task').textContent=progress[state.stage][0];$('guide').innerHTML=(state.area==='bakery'?(state.stage==='find'||state.stage==='learn'?'Meet the baker':'Return to the street'):progress[state.stage][1])+' <span>↗</span>';if(state.area==='bakery'&&state.stage==='find')$('task').textContent='Meet the baker';
 hero.userData.loaf.visible=state.stage==='carry';world.feast.visible=state.stage==='complete';
}
function closeDialog(){dialog=false;activeDialog=null;$('dialog').hidden=true;keys.clear();canvas.focus();}
function showDialog(speaker,title,copy,choices,word=false){
 dialog=true;route=[];keys.clear();touch.x=touch.y=0;$('speaker').textContent=speaker;$('dialog-title').textContent=title;$('dialog-copy').textContent=copy;$('word').hidden=!word;$('choices').replaceChildren();
 for(const [label,fn,secondary] of choices){const b=document.createElement('button');b.textContent=label;if(secondary)b.className='secondary';b.addEventListener('click',fn);$('choices').append(b);}
 $('dialog').hidden=false;$('interact').hidden=true;$('choices').querySelector('button')?.focus();
}
function meetBaker(){
 activeDialog='baker';
 if(state.stage==='carry'||state.stage==='complete'){showDialog('SAMIR · THE BAKER','Fresh from the oven',state.stage==='carry'?'Your neighbour is waiting by the fountain. Take the warm loaf to her.':'A little word can open a whole conversation. You are always welcome here.',[['Back to the street',()=>travel('street')],['Stay a while',closeDialog,true]]);return;}
 if(state.stage==='find'){state.stage=nextStage(state.stage,'meet');save();refresh();}
 showDialog('SAMIR · THE BAKER','This is bread.', 'A warm loaf, made this morning. In Arabic, bread is khubz. Look at the loaf on the counter and say the word with me.',[['Ask for a loaf',requestBread],['Keep looking around',closeDialog,true]],true);
}
function requestBread(){showDialog('SAMIR · THE BAKER','What would you like?', 'Choose the word you have just learned to ask for bread.',[['خُبْزٌ · khubz',()=>{state.stage=nextStage(state.stage,'request');save();refresh();showDialog('SAMIR · THE BAKER','One warm loaf, just for you.','Take it to our neighbour by the fountain. She is setting the table for the afternoon.',[['Take the bread outside',()=>travel('street')]]);}],['Point to the jug',()=>{showDialog('SAMIR · THE BAKER','Take your time.','That is the jug. The loaf is khubz. Look at the bread on the counter, hear the word, then try again.',[['Try asking again',requestBread]],true);},true]]);}
function meetNeighbour(){
 if(state.stage==='carry')showDialog('AMINA · YOUR NEIGHBOUR','That smells wonderful.', 'You found Samir’s bakery. Will you put the bread on our table?', [['Share the loaf',()=>{state.stage=nextStage(state.stage,'deliver');save();refresh();showDialog('AMINA · YOUR NEIGHBOUR','There is a place for you here.','Khubz: bread. One little word brought you from the bakery to our table. The garden through the arch is open if you would like to explore.',[['Keep exploring',()=>{closeDialog();notice('Bread delivered. The street is yours to explore.');}]],true);}]]);
 else if(state.stage==='complete')showDialog('AMINA · YOUR NEIGHBOUR','Stay as long as you like.', 'The bread is on the table and the fountain is running. You can keep exploring, or start the little journey again from Pause.',[['Keep exploring',closeDialog]]);
 else showDialog('AMINA · YOUR NEIGHBOUR','Something is missing from our table.', 'Samir has just opened his bakery. Look for the striped awning beside the wooden bridge.',[['I will find the bakery',closeDialog]]);
}
function interact(){if(!started||paused||transitioning)return;if(dialog){closeDialog();return;}if(!near)return;route=[];
 if(near.id==='bakery')travel('bakery');else if(near.id==='exit')travel('street');else if(near.id==='baker')meetBaker();else if(near.id==='neighbour')meetNeighbour();else if(near.id==='fountain')showDialog('THE VILLAGE SPRING','A little moment of quiet.','Water threads through the village, past doorways and palms. Somewhere behind you, another batch of bread is coming out of the oven.',[['Keep wandering',closeDialog]]);
}
async function travel(area){
 if(transitioning)return;transitioning=true;closeDialog();route=[];keys.clear();$('fade').classList.add('active');await new Promise(r=>setTimeout(r,180));state.area=area;
 if(area==='bakery'){state.x=70;state.z=2.55;yaw=0;distance=3.9;}else{state.x=3.62;state.z=.8;yaw=0;distance=5.2;}
 follow.set(state.x,0,state.z);hero.position.copy(follow);hero.rotation.y=0;updateCamera(1,true);refresh();save();$('fade').classList.remove('active');transitioning=false;canvas.focus();
}
function guide(){
 if(dialog||paused)return;
 let dest;
 if(state.area==='bakery')dest=state.stage==='find'||state.stage==='learn'?{x:70,z:.15}:{x:70,z:4.6};
 else if(state.stage==='carry')dest={x:-2.7,z:-17.5};else if(state.stage==='complete')dest={x:0,z:-39};else dest={x:5.2,z:.8};
 route=findPath(state,dest,world.solids);if(!route.length)notice('Walk closer using WASD, then try again.');
}
function pause(){if(!started||transitioning)return;paused=!paused;$('pause').hidden=!paused;keys.clear();route=[];touch.x=touch.y=0;if(paused){save();ambience.forEach(a=>a.pause());$('resume').focus();}else {canvas.focus();if(sound)ambience.forEach(a=>a.play().catch(()=>{}));}}
function updateCamera(dt,snap=false){
 const k=snap?1:1-Math.exp(-7*dt);follow.lerp(hero.position,k);
 target.set(follow.x,1.25,follow.z);
 desired.set(follow.x+Math.sin(yaw)*distance,2.3+pitch*distance,follow.z+Math.cos(yaw)*distance);
 direction.subVectors(desired,target);const length=direction.length();direction.normalize();cameraRay.set(target,direction);cameraRay.far=length;
 const hit=cameraRay.intersectObjects(world.staticMeshes,false)[0];if(hit&&hit.distance<length)desired.copy(target).addScaledVector(direction,Math.max(.45,hit.distance-.20));
 camera.position.lerp(desired,snap?1:1-Math.exp(-12*dt));camera.lookAt(target);
}
function resize(){camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();const scale=innerWidth>1500?2.25:2;renderer.setPixelRatio(1);renderer.setSize(Math.round(innerWidth/scale),Math.round(innerHeight/scale),false);}
addEventListener('resize',resize);resize();
$('start').onclick=()=>{started=true;$('intro').hidden=true;$('hud').hidden=false;canvas.focus();ambience.forEach(a=>a.play().catch(()=>{}));notice(state.stage==='complete'?'Welcome back. Your table is ready by the fountain.':state.stage==='carry'?'Your neighbour is waiting by the fountain.':'The bakery is on your right, across the little bridge.');};
$('interact').onclick=interact;$('touch-action').onclick=interact;$('close-dialog').onclick=closeDialog;$('hear').onclick=hear;$('guide').onclick=guide;$('pause-button').onclick=pause;$('resume').onclick=pause;
$('restart').onclick=()=>{if(sound)ambience.forEach(a=>a.play().catch(()=>{}));state=normaliseSave(null);save();paused=false;dialog=false;$('pause').hidden=true;$('dialog').hidden=true;follow.set(state.x,0,state.z);hero.position.copy(follow);yaw=0;distance=5.2;route=[];keys.clear();refresh();updateCamera(1,true);canvas.focus();notice('A new morning on Lantern Lane.');};
$('sound').onclick=()=>{sound=!sound;$('sound').textContent=sound?'Sound on':'Sound off';$('sound').setAttribute('aria-pressed',String(sound));if(!sound){ambience.forEach(a=>a.pause());window.speechSynthesis?.cancel();}else if(started)ambience.forEach(a=>a.play().catch(()=>{}));};
addEventListener('keydown',e=>{
 if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].includes(e.key))e.preventDefault();
 const k=e.key.toLowerCase();if(k==='escape'&&!e.repeat){if(dialog)closeDialog();else pause();return;}
 if(e.target instanceof HTMLButtonElement&&[' ','enter'].includes(k))return;
 if((k==='e'||k===' ')&&!e.repeat){interact();return;}
 if(k==='p'&&!e.repeat&&started){renderer.render(scene,camera);const a=document.createElement('a');a.href=canvas.toDataURL('image/png');a.download='gogo-lantern-lane.png';a.click();return;}
 keys.add(k);if(['w','a','s','d','arrowup','arrowleft','arrowdown','arrowright'].includes(k))route=[];
});addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
addEventListener('blur',()=>{keys.clear();touch.x=touch.y=0;drag=null;});
document.addEventListener('visibilitychange',()=>{if(document.hidden){keys.clear();touch.x=touch.y=0;ambience.forEach(a=>a.pause());if(started&&!paused){paused=true;$('pause').hidden=false;}}else if(started&&sound&&!paused)ambience.forEach(a=>a.play().catch(()=>{}));});
canvas.addEventListener('pointerdown',e=>{if(!started||paused||dialog)return;canvas.focus();drag={id:e.pointerId,x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY,moved:false};canvas.setPointerCapture(e.pointerId);});
canvas.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.hypot(e.clientX-drag.startX,e.clientY-drag.startY)>5)drag.moved=true;if(drag.moved){yaw-=dx*.006;pitch=T.MathUtils.clamp(pitch+dy*.003,-.02,.55);}drag.x=e.clientX;drag.y=e.clientY;});
canvas.addEventListener('pointerup',e=>{if(!drag)return;if(!drag.moved&&!dialog&&!paused){pointer.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2);clickRay.setFromCamera(pointer,camera);if(clickRay.ray.intersectPlane(ground,clickPoint)&&walkable(clickPoint.x,clickPoint.z,world.solids,state.area)){route=findPath(state,{x:clickPoint.x,z:clickPoint.z},world.solids);}}drag=null;});canvas.addEventListener('pointercancel',()=>drag=null);
canvas.addEventListener('wheel',e=>{e.preventDefault();distance=T.MathUtils.clamp(distance+e.deltaY*.006,2.7,7);},{passive:false});
const stick=$('stick');let stickId=null;
function moveStick(e){if(e.pointerId!==stickId)return;const rect=stick.getBoundingClientRect(),dx=e.clientX-rect.x-45,dy=e.clientY-rect.y-45,len=Math.max(30,Math.hypot(dx,dy));touch.x=dx/len;touch.y=-dy/len;stick.firstElementChild.style.transform=`translate(${touch.x*27}px,${-touch.y*27}px)`;route=[];}
stick.addEventListener('pointerdown',e=>{if(paused||dialog)return;stickId=e.pointerId;stick.setPointerCapture(e.pointerId);moveStick(e);});stick.addEventListener('pointermove',moveStick);for(const type of ['pointerup','pointercancel','lostpointercapture'])stick.addEventListener(type,()=>{stickId=null;touch.x=touch.y=0;stick.firstElementChild.style.transform='';});
let last=performance.now(),frames=0,fps=0,reportAt=0,lastStep=0;
function frame(now){requestAnimationFrame(frame);const dt=Math.min((now-last)/1000,.05);last=now;if(!paused&&!dialog)time+=dt;let speed=0;
 if(started&&!paused&&!dialog&&!transitioning){
  if(keys.has('q'))yaw-=dt*1.6;if(keys.has('r'))yaw+=dt*1.6;
  let forward=(keys.has('w')||keys.has('arrowup')?1:0)-(keys.has('s')||keys.has('arrowdown')?1:0)+touch.y;
  let side=(keys.has('d')||keys.has('arrowright')?1:0)-(keys.has('a')||keys.has('arrowleft')?1:0)+touch.x;
  let dx=-Math.sin(yaw)*forward+Math.cos(yaw)*side,dz=-Math.cos(yaw)*forward-Math.sin(yaw)*side;
  if(route.length){const next=route[0],d=Math.hypot(next.x-state.x,next.z-state.z);if(d<.13)route.shift();else{dx=(next.x-state.x)/d;dz=(next.z-state.z)/d;}}
  const len=Math.hypot(dx,dz),px=state.x,pz=state.z;
  if(len>.01){const v=(keys.has('shift')?4.5:2.8)*dt;move(state,dx/Math.max(1,len)*v,dz/Math.max(1,len)*v,world.solids);speed=Math.hypot(state.x-px,state.z-pz)/dt;const goal=Math.atan2(-dx,-dz);hero.rotation.y+=Math.atan2(Math.sin(goal-hero.rotation.y),Math.cos(goal-hero.rotation.y))*Math.min(1,dt*13);if(speed<.02&&route.length)route=[];}
  walkTime+=dt*(speed>3?1.35:1);hero.position.set(state.x,0,state.z);hero.userData.animate(walkTime,speed);
  if(speed>.5&&time-lastStep>(speed>3?.24:.34)){footstep();lastStep=time;}
  near=null;let nd=Infinity;for(const item of world.interactions){if(item.area!==state.area)continue;const d=Math.hypot(item.x-state.x,item.z-state.z);if(d<item.r&&d<nd){near=item;nd=d;}}
  $('interact').hidden=!near;if(near)$('interact').querySelector('span').textContent=near.label;
 }else $('interact').hidden=true;
 world.update(time);updateCamera(dt);renderer.render(scene,camera);
 if(started&&sound&&!paused){ambience[0].volume=state.area==='bakery'?.015:.09;ambience[1].volume=state.area==='bakery'?.008:Math.max(.01,.18-Math.hypot(state.x,state.z+24)*.007);}
 frames++;if(now-reportAt>1500){fps=Math.round(frames*1000/(now-reportAt));frames=0;reportAt=now;
  const diagnostics={title:'Lantern Lane',stage:state.stage,area:state.area,position:{x:state.x,z:state.z},started,paused,dialog,nearest:near?.id??null,route:route.length,fps,drawCalls:renderer.info.render.calls,triangles:renderer.info.render.triangles,canvas:[canvas.width,canvas.height],arabicVoice:voice()?.name??null,errors};
  window.__THREE_GAME_DIAGNOSTICS__=diagnostics;fetch('/__event',{method:'POST',body:JSON.stringify(diagnostics)}).catch(()=>{});
 }
}
refresh();updateCamera(1,true);renderer.render(scene,camera);$('loading').hidden=true;$('intro').hidden=false;requestAnimationFrame(frame);
