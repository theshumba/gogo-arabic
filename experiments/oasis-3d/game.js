import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {surface,move,findPath,walkable} from './movement.js';
import {decorate,character,palette,mesh} from './world.js';
const $=id=>document.getElementById(id),canvas=$('world'),SAVE='gogo-spring-souk-3d-v1';
const words={bread:{ar:'خُبْزٌ',en:'bread',trans:'khubz'},dates:{ar:'تَمْرٌ',en:'dates',trans:'tamr'},water:{ar:'مَاءٌ',en:'water',trans:"maa’"}};
const fresh=()=>({version:1,items:[],complete:false,x:-5,n:-14.15});
let save=fresh();try{const s=JSON.parse(localStorage.getItem(SAVE));if(s?.version===1)save={...fresh(),...s,items:(s.items||[]).filter(k=>words[k])};}catch{}
let worldTime=0;
let started=false,modal=false,nearest=null,activeWord=null,route=[],overview=false,sound=true,toastTimer,simTime=0,walkTime=0,saveTime=0;
const state={x:save.x,n:save.n,h:surface(save.x,save.n)??.04},keys=new Set(),touch={x:0,y:0};
let yaw=.15,zoom=19,drag=null,frameCount=0,fps=0,fpsTime=0,errors=[];
addEventListener('error',e=>report(e.message));addEventListener('unhandledrejection',e=>report(String(e.reason)));
function report(message){errors.push(message);fetch('/__event',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({error:message})}).catch(()=>{});}
function toast(s){$('toast').textContent=s;$('toast').classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('visible'),3300);}
let renderer;
try{renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:true});}catch(e){$('loading-text').textContent='This browser could not start 3D graphics. Enable hardware acceleration in Firefox and reload.';throw e;}
renderer.debug.onShaderError=(gl,program,vs,fs)=>report('Shader: '+gl.getProgramInfoLog(program)+' '+gl.getShaderInfoLog(vs)+' '+gl.getShaderInfoLog(fs));
renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.02;renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
const scene=new T.Scene(),camera=new T.PerspectiveCamera(42,innerWidth/innerHeight,.1,180),decor=decorate(scene),follow=new T.Vector3(state.x,.8,-state.n);
const ray=new T.Raycaster(),pointer=new T.Vector2(),groundPlane=new T.Plane(new T.Vector3(0,1,0),-.1),point=new T.Vector3();
const metadata=await fetch('./assets/world.json').then(r=>r.json());const colliders=metadata.colliders;
for(const [x,n,r] of [[13,-1.5,.6],[15.5,-1.5,.6],[-6,.8,.6],[13.4,1.7,.5]])colliders.push({type:'circle',id:'table',x,n,r,base:0,top:1.2});
if(!walkable(state.x,state.n,colliders,save.complete)){Object.assign(state,{x:-5,n:-14.15,h:.04});}
const loader=new GLTFLoader();let world;
try{const gltf=await loader.loadAsync('./assets/world.glb',e=>{if(e.total)$('loading-bar').style.width=`${20+e.loaded/e.total*75}%`;});world=gltf.scene;
 world.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;if(o.material){o.material.envMapIntensity=.6;}}});scene.add(world);
}catch(e){$('loading-text').textContent='The souk could not load. Please reload this page.';report(String(e));throw e;}
const player=character('teal',true);scene.add(player);
const halo=mesh(scene,new T.OctahedronGeometry(.105),new T.MeshBasicMaterial({color:palette.gold,depthTest:false,transparent:true,opacity:.85}));halo.renderOrder=9;
const marker=mesh(scene,new T.RingGeometry(.26,.32,40),new T.MeshBasicMaterial({color:palette.gold,side:T.DoubleSide,transparent:true,opacity:.8}));marker.rotation.x=-Math.PI/2;marker.visible=false;
const people=[
 {id:'bread',name:'Samir · the baker',x:-10.7,n:-7.8,role:'cream',title:'Warm from the oven',copy:'The travellers will be hungry after their journey. Take a loaf to Layla by the canal teahouse.'},
 {id:'dates',name:'Noura · the date seller',x:3.7,n:-7.25,role:'rose',title:'A little sweetness',copy:'These dates are for the travellers’ table. Find Layla across the eastern bridge when you have everything.'},
 {id:'water',name:'Idris · keeper of the spring',x:-5.25,n:-.5,role:'indigo',title:'Water from the spring',copy:'Every welcome begins with water. Here is a fresh jug for the table.'},
 {id:'host',name:'Layla · the host',x:13,n:.2,role:'teal'},
 {id:'lookout',name:'Yusuf · the mapmaker',x:-4.8,n:10.7,role:'gold'},
 {id:'garden',name:'The herb garden',x:12.8,n:8.3,role:'leaf',prop:true}
];
for(const p of people){if(!p.prop){p.model=character(p.role);p.model.position.set(p.x,surface(p.x,p.n)??0,-p.n);p.model.rotation.y=p.id==='bread'?1.2:0;scene.add(p.model);}const m=mesh(scene,new T.OctahedronGeometry(.10),new T.MeshStandardMaterial({color:palette.gold,emissive:palette.gold,emissiveIntensity:.25}),p.x,(surface(p.x,p.n)??0)+2,-p.n);p.marker=m;}
const walkers=[];
for(const [x,n,tx,tn,role] of [[-8,-8,-9,0,'indigo'],[.4,-3,6,-1,'rose'],[-10,6.6,-4.7,7,'woodLight'],[4,7.4,.7,10.5,'leaf'],[15.1,.7,16.6,-.6,'cream']]){
 if(!walkable(x,n,colliders,true))continue;const model=character(role);scene.add(model);walkers.push({model,state:{x,n,h:surface(x,n)},a:{x,n},b:{x:tx,n:tn},route:findPath({x,n},{x:tx,n:tn},colliders,true),wait:Math.random()*2,returning:false});
}
// Sound begins only after the explicit start gesture. No music.
const waterAudio=new Audio('./assets/fountain-water.ogg'),birdsAudio=new Audio('./assets/birds-daytime.mp3');for(const a of [waterAudio,birdsAudio]){a.loop=true;a.preload='none';}birdsAudio.volume=.13;waterAudio.volume=.07;
function setSound(){for(const a of [waterAudio,birdsAudio]){if(sound&&started&&!modal)a.play().catch(()=>{});else a.pause();}$('sound-btn').textContent=sound?'Sound on':'Sound off';}
function persist(){save.x=state.x;save.n=state.n;try{localStorage.setItem(SAVE,JSON.stringify(save));}catch{toast('Browser storage is unavailable. Keep this tab open to keep your errand.');}}
function updateHUD(){
 const count=save.items.length;for(const el of document.querySelectorAll('[data-item]'))el.classList.toggle('collected',save.items.includes(el.dataset.item));
 $('objective-title').textContent=save.complete?'The table is ready':'A table for the travellers';
 $('objective-copy').textContent=save.complete?'Cross the upper wooden bridge to explore the herb garden.':count===3?'Bring everything to Layla, across the eastern bridge.':!save.items.includes('bread')?'Find Samir at the bakery, across the first bridge.':!save.items.includes('dates')?'Find Noura at the date stall on the far side of the market.':'Find Idris beside the blue fountain for a jug of water.';
 $('guide').textContent=save.complete?'Walk to the garden':count===3?'Walk to Layla':`Walk to ${!save.items.includes('bread')?'Samir':!save.items.includes('dates')?'Noura':'Idris'}`;
 for(const p of people)p.marker.visible=words[p.id]?!save.items.includes(p.id):p.id==='host'?!save.complete:p.id==='garden'?save.complete:false;
}
function targetPerson(){return people.find(p=>p.id===(save.complete?'garden':save.items.length===3?'host':!save.items.includes('bread')?'bread':!save.items.includes('dates')?'dates':'water'));}
function navigate(to){const next=findPath(state,to,colliders,save.complete);if(next.length){route=next;const last=route.at(-1);marker.position.set(last.x,(surface(last.x,last.n)??0)+.045,-last.n);marker.visible=true;}else toast('Choose an open path nearby.');}
function lock(value){modal=value;route=[];marker.visible=false;keys.clear();touch.x=touch.y=0;setSound();}
function closeDialog(){$('dialog').hidden=true;activeWord=null;lock(false);canvas.focus();}
function showDialog(name,title,copy,choices=[],word=null){lock(true);$('speaker').textContent=name;$('dialog-title').textContent=title;$('dialog-copy').textContent=copy;$('word').hidden=!word;activeWord=word;
 if(word){$('arabic').textContent=words[word].ar;$('transliteration').textContent=words[word].trans;$('translation').textContent=words[word].en;}
 $('choices').replaceChildren();for(const c of choices){const b=document.createElement('button');b.textContent=c.label;if(c.primary)b.className='primary';if(c.ar){b.lang='ar';b.dir='rtl';b.style.fontSize='26px';}b.onclick=c.run;$('choices').append(b);}
 $('dialog').hidden=false;$('choices').querySelector('button')?.focus();}
function interact(){if(!started||modal||!nearest)return;const p=nearest;
 if(p.model)p.model.rotation.y=Math.atan2(state.x-p.x,-(state.n-p.n));player.rotation.y=Math.atan2(p.x-state.x,-(p.n-state.n));
 if(words[p.id]){const had=save.items.includes(p.id);showDialog(p.name,p.title,had?'You already have this for the travellers. You can read the word again, or continue your walk.':p.copy,[{label:had?'Continue exploring':`Take the ${p.id}`,primary:true,run:()=>{if(!save.items.includes(p.id)){save.items.push(p.id);persist();updateHUD();toast(`${words[p.id].ar} · ${p.id} added to your basket`);}closeDialog();}}],p.id);}
 else if(p.id==='host'){
  if(save.complete)showDialog(p.name,'A place at the table','The bread, dates and water are ready. The upper garden gate is open now. Follow the steps behind the fountain and cross the wooden bridge.',[{label:'Keep exploring',primary:true,run:closeDialog}]);
  else if(save.items.length<3)showDialog(p.name,'Welcome, traveller','Will you help me prepare the table? Samir has bread, Noura has dates, and Idris has water by the fountain. Bring all three when you are ready.',[{label:'I’ll find them',primary:true,run:closeDialog}]);
  else challenge();
 }else if(p.id==='lookout')showDialog(p.name,'Follow the water','Every lane meets the spring. The bakery is in the west, the teahouse across the eastern bridge, and the herb garden beyond the wooden bridge up here.',[{label:'Back to the lanes',primary:true,run:closeDialog}]);
 else showDialog('THE HERB GARDEN','A welcome well earned','The table is laid, and the garden is open. Take your time among the herbs. Your three new words are waiting in your journal.',[{label:'Stay a little longer',primary:true,run:closeDialog}]);
}
function challenge(hint=false){showDialog('Layla · the host',hint?'Try the word from Samir’s oven':'Which word means bread?',hint?'Bread is khubz. Look for خُبْزٌ, the word you learned at the bakery.':'Before we lay the table, can you find the word Samir taught you?',[
 ...['water','bread','dates'].map(k=>({label:words[k].ar,ar:true,run:()=>{if(k!=='bread'){challenge(true);return;}save.complete=true;persist();updateHUD();showDialog('Layla · the host','The travellers’ table is ready','You remembered: khubz, bread. The upper garden gate is open. Follow the stairs behind the fountain to the wooden bridge.',[{label:'Explore the garden',primary:true,run:()=>{closeDialog();toast('The upper garden gate is open.');}}]);}}))
 ]);}
function hear(k){const voice=speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().startsWith('ar'));if(!voice){toast('No Arabic voice is installed in this browser. Read the Arabic and transliteration together.');return;}speechSynthesis.cancel();const utterance=new SpeechSynthesisUtterance(words[k].ar);utterance.voice=voice;utterance.lang=voice.lang;utterance.rate=.78;speechSynthesis.speak(utterance);}
function journal(){lock(true);$('journal-entries').replaceChildren();if(!save.items.length){const p=document.createElement('p');p.textContent='Meet the neighbours to collect your first words.';$('journal-entries').append(p);}for(const k of save.items){const e=document.createElement('div');e.className='entry';const label=document.createElement('div');label.textContent=k;const small=document.createElement('small');small.textContent=words[k].trans;label.append(small);const ar=document.createElement('strong');ar.textContent=words[k].ar;ar.lang='ar';ar.dir='rtl';const b=document.createElement('button');b.textContent='Hear';b.onclick=()=>hear(k);e.append(label,ar,b);$('journal-entries').append(e);}$('journal').hidden=false;$('journal-close').focus();}
function pause(){if(!started)return;closeDialog();$('journal').hidden=true;lock(true);$('pause').hidden=false;$('resume').focus();persist();}
function photo(){renderer.render(scene,camera);canvas.toBlob(blob=>{const a=document.createElement('a');const url=URL.createObjectURL(blob);a.href=url;a.download='GoGo-Arabic-Spring-Souk.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),10000);toast('Photograph saved from the running world.');});}
function start(){started=true;$('intro').hidden=true;$('hud').hidden=false;overview=false;setSound();canvas.focus();updateHUD();}
$('start').onclick=start;$('interact').onclick=interact;$('touch-e').onclick=interact;$('dialog-close').onclick=closeDialog;$('hear').onclick=()=>activeWord&&hear(activeWord);
$('guide').onclick=()=>{const p=targetPerson();const a=Math.atan2(state.n-p.n,state.x-p.x);let target=p;for(let i=0;i<16;i++){const angle=a+(i%2?1:-1)*Math.ceil(i/2)*Math.PI/8,q={x:p.x+Math.cos(angle)*1.05,n:p.n+Math.sin(angle)*1.05};if(walkable(q.x,q.n,colliders,save.complete)&&Math.abs(surface(q.x,q.n)-(surface(p.x,p.n)??0))<.4&&findPath(state,q,colliders,save.complete).length){target=q;break;}}navigate(target);};$('journal-btn').onclick=journal;$('journal-close').onclick=()=>{$('journal').hidden=true;lock(false);canvas.focus();};
$('view-btn').onclick=()=>{overview=!overview;$('view-btn').textContent=overview?'Follow me':'Overview';};$('photo-btn').onclick=photo;$('sound-btn').onclick=()=>{sound=!sound;setSound();};$('pause-btn').onclick=pause;
$('resume').onclick=()=>{$('pause').hidden=true;lock(false);canvas.focus();};$('reset').onclick=()=>{save=fresh();Object.assign(state,{x:save.x,n:save.n,h:.04});persist();updateHUD();$('pause').hidden=true;overview=false;lock(false);canvas.focus();toast('A new morning in the souk.');};
addEventListener('keydown',e=>{if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' ','Tab'].includes(e.key)&&e.target===canvas&&e.key!=='Tab')e.preventDefault();if(e.repeat){keys.add(e.key.toLowerCase());return;}const k=e.key.toLowerCase();if(k==='escape'){if(!$('dialog').hidden)closeDialog();else if(!$('journal').hidden)$('journal-close').click();else if(!$('pause').hidden)$('resume').click();else pause();return;}if(k==='f3'){e.preventDefault();$('diagnostics').hidden=!$('diagnostics').hidden;return;}if(!started||modal)return;keys.add(k);if(k==='e'||k===' ')interact();if(k==='j')journal();if(k==='v')$('view-btn').click();if(k==='p')photo();});
addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));addEventListener('blur',()=>{keys.clear();touch.x=touch.y=0;});document.addEventListener('visibilitychange',()=>{if(document.hidden&&started)pause();});addEventListener('pagehide',persist);
canvas.addEventListener('contextmenu',e=>e.preventDefault());canvas.addEventListener('pointerdown',e=>{if(!started||modal)return;drag={x:e.clientX,y:e.clientY,button:e.button,moved:false};canvas.setPointerCapture(e.pointerId);});
canvas.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x;if(Math.hypot(dx,e.clientY-drag.y)>4)drag.moved=true;if(drag.button===2){yaw-=dx*.006;drag.x=e.clientX;drag.y=e.clientY;}});
canvas.addEventListener('pointerup',e=>{if(!drag)return;const click=drag.button===0&&!drag.moved;drag=null;if(!click)return;pointer.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2);ray.setFromCamera(pointer,camera);
 const hits=ray.intersectObject(world,true);const hit=hits.find(h=>h.face&&h.face.normal.y>.4);
 if(hit){const p={x:hit.point.x,n:-hit.point.z},h=surface(p.x,p.n);if(h!==null&&hit.point.y<h+.65){navigate(p);return;}}
 groundPlane.constant=-(state.h>1?1.4:.1);if(ray.ray.intersectPlane(groundPlane,point))navigate({x:point.x,n:-point.z});});
canvas.addEventListener('wheel',e=>{e.preventDefault();zoom=T.MathUtils.clamp(zoom+e.deltaY*.018,11,31);},{passive:false});
const stick=$('stick');let stickID=null;function stickMove(e){const b=stick.getBoundingClientRect(),dx=e.clientX-b.left-b.width/2,dy=e.clientY-b.top-b.height/2,d=Math.max(32,Math.hypot(dx,dy));touch.x=dx/d;touch.y=-dy/d;stick.firstElementChild.style.transform=`translate(${touch.x*26}px,${-touch.y*26}px)`;}
stick.onpointerdown=e=>{stickID=e.pointerId;stick.setPointerCapture(e.pointerId);stickMove(e);};stick.onpointermove=e=>{if(e.pointerId===stickID)stickMove(e);};stick.onpointerup=stick.onpointercancel=()=>{stickID=null;touch.x=touch.y=0;stick.firstElementChild.style.transform='';};
function resize(){camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);}addEventListener('resize',resize);resize();
function step(dt){
 if(!started||modal)return;simTime+=dt;
 if(keys.has('q'))yaw+=dt*1.2;if(keys.has('r'))yaw-=dt*1.2;
 let right=(keys.has('d')||keys.has('arrowright')?1:0)-(keys.has('a')||keys.has('arrowleft')?1:0)+touch.x;
 let forward=(keys.has('w')||keys.has('arrowup')?1:0)-(keys.has('s')||keys.has('arrowdown')?1:0)+touch.y;
 let dx=right*Math.cos(yaw)-forward*Math.sin(yaw),dn=right*Math.sin(yaw)+forward*Math.cos(yaw),len=Math.hypot(dx,dn),speed=keys.has('shift')?4.6:2.65;
 if(len>.05){route=[];marker.visible=false;dx/=Math.max(1,len);dn/=Math.max(1,len);}else if(route.length){const goal=route[0];dx=goal.x-state.x;dn=goal.n-state.n;len=Math.hypot(dx,dn);if(len<.10){route.shift();dx=dn=0;}else{speed=Math.min(speed,len/dt);dx/=len;dn/=len;}}else dx=dn=0;
 const oldX=state.x,oldN=state.n;const blocked=move(state,dx*speed*dt,dn*speed*dt,colliders,save.complete);const actualSpeed=Math.hypot(state.x-oldX,state.n-oldN)/dt;
 if(route.length&&blocked&&actualSpeed<.03){route=[];marker.visible=false;}
 if(actualSpeed>.08){walkTime+=dt;const angle=Math.atan2(state.x-oldX,-(state.n-oldN)),delta=T.MathUtils.euclideanModulo(angle-player.rotation.y+Math.PI,Math.PI*2)-Math.PI;player.rotation.y+=delta*Math.min(1,dt*13);}
 player.userData.animate(walkTime,actualSpeed);if(!route.length)marker.visible=false;
 for(const p of walkers){if(p.wait>0){p.wait-=dt;continue;}if(!p.route.length){p.returning=!p.returning;p.route=findPath(p.state,p.returning?p.a:p.b,colliders,true);p.wait=2;continue;}const g=p.route[0],dx=g.x-p.state.x,dn=g.n-p.state.n,len=Math.hypot(dx,dn);if(len<.08){p.route.shift();continue;}move(p.state,dx/len*.8*dt,dn/len*.8*dt,colliders,true);p.model.position.set(p.state.x,p.state.h,-p.state.n);p.model.rotation.y=Math.atan2(dx,-dn);p.model.userData.animate(simTime,.8);}
 saveTime+=dt;if(saveTime>4){saveTime=0;persist();}
}
function frame(now){requestAnimationFrame(frame);const dt=Math.min((now-last)/1000,.06);last=now;accumulator+=dt;while(accumulator>=1/60){step(1/60);accumulator-=1/60;}
 if(!modal)worldTime+=dt;const t=worldTime;decor.update(t,dt,save.complete);player.position.set(state.x,state.h,-state.n);halo.position.set(state.x,state.h+2.02+Math.sin(t*2)*.05,-state.n);
 for(const p of walkers)if(!p.model.position.lengthSq())p.model.position.set(p.state.x,p.state.h,-p.state.n);
 for(const p of people){p.marker.position.y=(surface(p.x,p.n)??0)+2.08+Math.sin(t*2+p.x)*.08;p.marker.rotation.y=t*.6;}
 let focus=overview||!started?new T.Vector3(0,1,-2):new T.Vector3(state.x,state.h+.9,-state.n-1.4);follow.lerp(focus,1-Math.exp(-dt*4));const dist=overview||!started?47:zoom;const elev=overview||!started?.93:.89;const ideal=new T.Vector3(follow.x+Math.sin(yaw)*dist*Math.cos(elev),follow.y+Math.sin(elev)*dist,follow.z+Math.cos(yaw)*dist*Math.cos(elev));camera.position.lerp(ideal,1-Math.exp(-dt*5));camera.lookAt(follow);
 nearest=null;let best=2.3;for(const p of people){const d=Math.hypot(p.x-state.x,p.n-state.n);if(d<best&&Math.abs((surface(p.x,p.n)??0)-state.h)<.8){best=d;nearest=p;}}
 $('interact').hidden=!nearest||modal;if(nearest){$('interact').querySelector('span').textContent=nearest.prop?'Visit the herb garden':`Talk to ${nearest.name.split(' ·')[0]}`;const pos=new T.Vector3(nearest.x,(surface(nearest.x,nearest.n)??0)+2.4,-nearest.n).project(camera);$('near-name').style.left=`${(pos.x*.5+.5)*innerWidth}px`;$('near-name').style.top=`${(-pos.y*.5+.5)*innerHeight}px`;$('near-name').textContent=nearest.name;}$('near-name').hidden=!nearest||modal;
 $('district').textContent=state.n<-9?'THE CANAL WALK':state.n>5.7?(state.x>10?'THE HERB GARDENS':'THE UPPER TERRACE'):state.x>10?'THE CANAL TEAHOUSE':'THE SPRING SOUK';
 waterAudio.volume=Math.max(.035,.25-Math.hypot(state.x+2,state.n+.5)*.012);
 renderer.render(scene,camera);frameCount++;fpsTime+=dt;if(fpsTime>=1){fps=Math.round(frameCount/fpsTime);frameCount=0;fpsTime=0;const data={x:+state.x.toFixed(2),n:+state.n.toFixed(2),height:+state.h.toFixed(2),fps,drawCalls:renderer.info.render.calls,triangles:renderer.info.render.triangles,items:save.items,complete:save.complete,near:nearest?.id??null,route:route.length,errors};$('diagnostics').textContent=JSON.stringify(data,null,2);window.__soukState=data;fetch('/__event',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}).catch(()=>{});}
}
updateHUD();$('loading').hidden=true;$('intro').hidden=false;let last=performance.now(),accumulator=0;camera.position.set(9,34,32);requestAnimationFrame(frame);
