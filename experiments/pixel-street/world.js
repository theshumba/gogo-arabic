import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
// Shared semantic colours. World units are metres; Y is up and -Z is north.
export const P={sky:0x83c1ee,horizon:0xc8d7e8,sun:0xffe1ac,ambient:0xc4dbff,bounce:0xc1a083,plaster:0xe5b580,peach:0xd99a70,cream:0xf0cfa1,stone:0xc99564,sand:0xd7b485,paving:0xe4c496,teal:0x226c69,tealLight:0x3e8e83,wood:0x604634,woodLight:0x947046,shadow:0x293b41,leaf:0x507444,leafLight:0x78934c,leafDark:0x355c3c,terracotta:0xb97652,rose:0xac6a70,gold:0xc89545,bread:0xdfa85b,flour:0xf1dbb0,water:0x367e92,foam:0x9ed7d9,skin:0xb17b53,skinLight:0xd1a178,skinDark:0x76503c,cloth:0xe7ddc4,indigo:0x626b91,flower:0xc27895,fire:0xffb34d};
let seed=481;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
const materials=new Map();
function texture(role){
 const c=document.createElement('canvas');c.width=c.height=64;const ctx=c.getContext('2d'),base=new T.Color(P[role]);
 ctx.fillStyle='#'+base.getHexString();ctx.fillRect(0,0,64,64);
 for(let i=0;i<280;i++){const col=base.clone().offsetHSL(0,(rnd()-.5)*.035,(rnd()-.5)*.11);ctx.fillStyle='#'+col.getHexString();const size=1+Math.floor(rnd()*5);ctx.fillRect(Math.floor(rnd()*64),Math.floor(rnd()*64),size,size*.6+1);}
 if(role==='paving'){for(let y=0;y<64;y+=16){for(let x=-16;x<64;x+=24){const xx=x+(y%32?12:0);ctx.fillStyle='#'+new T.Color(P.stone).getHexString();ctx.fillRect(xx,y,23,1);ctx.fillRect(xx,y,1,16);ctx.fillStyle='#'+new T.Color(P.flour).getHexString();ctx.fillRect(xx+1,y+1,21,1);}}}
 if(['teal','wood','woodLight'].includes(role)){ctx.fillStyle='#'+base.clone().multiplyScalar(.7).getHexString();for(let x=0;x<64;x+=8)ctx.fillRect(x,0,1,64);}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.magFilter=T.NearestFilter;t.minFilter=T.NearestMipmapNearestFilter;t.wrapS=t.wrapT=T.RepeatWrapping;return t;
}
export function mat(role){if(!materials.has(role))materials.set(role,new T.MeshStandardMaterial({map:texture(role),roughness:1}));return materials.get(role);}
export function mesh(parent,geo,role,x=0,y=0,z=0){const m=new T.Mesh(geo,typeof role==='string'?mat(role):role);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
export function box(p,w,h,d,role,x=0,y=0,z=0){const geo=new T.BoxGeometry(w,h,d),uv=geo.attributes.uv;for(let i=0;i<uv.count;i++){const face=Math.floor(i/4);const sx=face<2?d:w,sy=face<2?h:face<4?d:h;uv.setXY(i,uv.getX(i)*sx*.8,uv.getY(i)*sy*.8);}return mesh(p,geo,role,x,y,z);}
const cylinder=(p,r1,r2,h,role,x,y,z,n=10)=>mesh(p,new T.CylinderGeometry(r1,r2,h,n),role,x,y,z);
const sphere=(p,r,role,x,y,z)=>mesh(p,new T.SphereGeometry(r,10,7),role,x,y,z);
function arch(p,w,h,thickness,depth,role,x=0,y=0,z=0){
 const r=w/2,outer=r+thickness,s=new T.Shape();s.moveTo(-outer,0);s.lineTo(-outer,h-r);s.absarc(0,h-r,outer,Math.PI,0,true);s.lineTo(outer,0);s.lineTo(r,0);s.lineTo(r,h-r);s.absarc(0,h-r,r,0,Math.PI,false);s.lineTo(-r,0);s.closePath();
 return mesh(p,new T.ExtrudeGeometry(s,{depth,bevelEnabled:false,curveSegments:10}),role,x,y,z);
}
function door(p,x,y,z,role='teal',w=1.35,h=2.65){
 arch(p,w,h,.18,.16,'cream',x,y,z+.04);
 const s=new T.Shape(),r=w/2;s.moveTo(-r,0);s.lineTo(-r,h-r);s.absarc(0,h-r,r,Math.PI,0,true);s.lineTo(r,0);s.closePath();
 mesh(p,new T.ExtrudeGeometry(s,{depth:.08,bevelEnabled:false,curveSegments:10}),role,x,y,z);
 box(p,.035,h-.35,.025,'wood',x,y+(h-.35)/2,z+.12);
 for(const a of [-.17,.17]){const ring=mesh(p,new T.TorusGeometry(.063,.012,5,10),'gold',x+a,y+1.1,z+.14);ring.castShadow=false;}
}
function windowFrame(p,x,y,z,w=1.1){
 arch(p,w,1.5,.14,.13,'cream',x,y,z);
 box(p,w,1.25,.055,'shadow',x,y+.62,z+.01);
 for(let a=-w/2+.08;a<w/2;a+=.18)box(p,.042,1.22,.08,'wood',x+a,y+.65,z+.12);
 for(let b=.12;b<1.2;b+=.2)box(p,w,.035,.075,'wood',x,y+b,z+.14);
 box(p,w+.35,.16,.35,'stone',x,y,z+.08);
}
function lantern(p,x,y,z){
 box(p,.08,.44,.08,'wood',x,y+.3,z-.15);box(p,.1,.08,.55,'wood',x,y+.5,z+.06);
 const chain=box(p,.027,.3,.027,'wood',x,y+.33,z+.28);chain.castShadow=false;
 const glass=new T.MeshStandardMaterial({color:P.gold,emissive:P.fire,emissiveIntensity:.2,roughness:1});
 cylinder(p,.11,.11,.29,glass,x,y,z+.28,6);cylinder(p,.17,.12,.10,'wood',x,y+.19,z+.28,6);cylinder(p,.12,.17,.1,'wood',x,y-.19,z+.28,6);
 for(let a=0;a<6;a++){const angle=a*Math.PI/3;box(p,.024,.32,.024,'wood',x+Math.cos(angle)*.12,y,z+.28+Math.sin(angle)*.12);}
}
function pot(p,x,z,scale=1,plant=true,y=0){
 const g=new T.Group();g.position.set(x,y,z);g.scale.setScalar(scale);p.add(g);g.userData.collider={w:.52,d:.52};
 cylinder(g,.25,.17,.44,'terracotta',0,.22,0,10);cylinder(g,.27,.27,.07,'stone',0,.46,0,10);cylinder(g,.21,.21,.02,'wood',0,.505,0,10);
 if(plant){for(let i=0;i<9;i++){const a=i*2.4,b=sphere(g,.17,i%3?'leaf':'leafLight',Math.cos(a)*.18,.57+rnd()*.33,Math.sin(a)*.18);b.scale.set(1,.75,1.1);}}
 return g;
}
function bread(p,x,y,z,scale=1){const b=sphere(p,.2,'bread',x,y,z);b.scale.set(1.4*scale,.43*scale,.82*scale);for(let i=-1;i<=1;i++){const score=box(p,.035*scale,.008,.16*scale,'flour',x+i*.09*scale,y+.079*scale,z);score.rotation.y=.35;}return b;}
function rug(p,x,y,z,w=1.4,h=2,vertical=false){
 const g=new T.Group();g.position.set(x,y,z);if(!vertical)g.rotation.x=-Math.PI/2;p.add(g);
 box(g,w,h,.018,'rose');for(const s of [-1,1]){box(g,.075,h,.03,'flour',s*(w/2-.12),0,.01);box(g,w,.065,.03,'gold',0,s*(h/2-.12),.01);}
 for(let q=-h/2+.35;q<h/2-.2;q+=.36){const d=box(g,.16,.16,.025,'cloth',0,q,.02);d.rotation.z=Math.PI/4;}
}
function palm(p,x,z,height=6.2){
 const g=new T.Group();g.position.set(x,0,z);p.add(g);
 for(let i=0;i<height/.25;i++){const y=i*.25;const t=cylinder(g,.12+(height-y)*.016,.15+(height-y)*.016,.27,i%3?'woodLight':'wood',Math.sin(y*.22)*.26,y+.13,0,7);t.rotation.z=-.05;}
 const topX=Math.sin(height*.22)*.26;
 for(let i=0;i<10;i++){const a=i*Math.PI/5;for(let j=0;j<8;j++){const t=j/7,r=.15+t*2.3;const leaf=box(g,.34*(1-t)+.07,.055,.44,'leaf',topX+Math.sin(a)*r,height+Math.sin(t*Math.PI)*.6-t*.8,Math.cos(a)*r);leaf.rotation.set(t*.8, a, Math.sin(a)*.1);if(j%2===0){const small=box(g,.45,.045,.17,'leafLight',topX+Math.sin(a)*r+.17,height+Math.sin(t*Math.PI)*.6-t*.8,Math.cos(a)*r);small.rotation.y=a+.5;}}}
 return g;
}
function vine(p,x,y,z,span=2.5){for(let i=0;i<22;i++){const xx=x+Math.sin(i*.5)*span*.35,yy=y-i*.13,leaf=box(p,.18+rnd()*.17,.15,.12,i%4?'leafDark':'leafLight',xx,yy,z+.04+rnd()*.15);leaf.rotation.z=rnd();if(i%7===0)sphere(p,.09,'flower',xx+.13,yy,z+.2);}}
function bakeSign(p,x,y,z){const g=new T.Group();g.position.set(x,y,z);p.add(g);box(g,.09,.55,.09,'wood',0,.38,-.15);box(g,.1,.08,.85,'wood',0,.58,.2);box(g,.05,.3,.05,'wood',0,.38,.55);const sign=box(g,.65,.48,.065,'wood',0,.08,.55);bread(g,0,.08,.62,1.05).rotation.x=Math.PI/2;return sign;}
export function createCharacter({role='teal',skin='skin',cap='cloth',player=false,scarf=false}={}){
 const root=new T.Group(),body=new T.Group();root.add(body);
 const legs=[],arms=[];
 for(const side of [-1,1]){
  const leg=new T.Group();leg.position.set(side*.13,.66,0);root.add(leg);box(leg,.21,.47,.23,'cloth',0,-.23,0);box(leg,.23,.13,.33,'wood',0,-.54,-.055);legs.push(leg);
  const arm=new T.Group();arm.position.set(side*.31,1.15,0);body.add(arm);cylinder(arm,.095,.10,.33,role,0,-.17,0,7);cylinder(arm,.093,.08,.12,'cloth',0,-.39,0,7);sphere(arm,.079,skin,0,-.49,0);arms.push(arm);
 }
 cylinder(body,.25,.32,.6,role,0,.91,0,8);box(body,.51,.035,.36,'wood',0,.72,0);
 sphere(body,.205,skin,0,1.46,0).scale.set(1,1.12,.95);
 cylinder(body,.215,.215,.13,cap,0,1.65,0,10);cylinder(body,.219,.219,.065,role,0,1.58,0,10);
 if(player){const strap=box(body,.065,.66,.035,'woodLight',-.055,1.03,.24);strap.rotation.z=-.53;box(body,.30,.30,.13,'woodLight',.28,.73,.21);box(body,.32,.10,.16,'wood',.28,.84,.21);}
 if(scarf){const hood=sphere(body,.23,cap,0,1.50,.075);hood.scale.set(1,1.23,.85);box(body,.38,.39,.09,cap,0,1.21,.20);cylinder(body,.24,.36,.55,role,0,.58,0,8);}
 const loaf=new T.Group();loaf.position.set(-.31,.80,-.27);body.add(loaf);bread(loaf,0,0,0,.8);loaf.visible=false;
 root.userData={loaf,animate(t,speed){const amount=Math.min(1,speed/2.5),step=Math.sin(t*10);body.position.y=Math.abs(step)*.035*amount;legs[0].rotation.x=step*.6*amount;legs[1].rotation.x=-step*.6*amount;arms[0].rotation.x=loaf.visible?.65:-step*.45*amount;arms[1].rotation.x=step*.45*amount;}};return root;
}
export function buildWorld(scene){
 const staticRoot=new T.Group();scene.add(staticRoot);const solids=[],animations=[],interactions=[];
 const solid=(x,z,w,d)=>solids.push({x,z,w,d});
 function house(x,z,w,d,h,rotation,role='plaster',bakery=false){
  const g=new T.Group();g.position.set(x,0,z);g.rotation.y=rotation;staticRoot.add(g);
  box(g,w,h,d,role,0,h/2,0);box(g,w+.22,.22,d+.22,'cream',0,h-.05,0);box(g,w+.12,.33,d+.12,'stone',0,.16,0);
  for(let a=-w/2;a<w/2;a+=.63)box(g,.32,.39,.34,role,a+.13,h+.22,d/2-.06);
  for(let a=-d/2;a<d/2;a+=.64){box(g,.34,.39,.33,role,-w/2+.06,h+.22,a+.14);box(g,.34,.39,.33,role,w/2-.06,h+.22,a+.14);}
  door(g,0,.02,d/2+.02);lantern(g,-1.2,2.4,d/2+.1);
  if(w>5)door(g,-w*.32,.02,d/2+.02,'wood',1.05,2.15);
  if(h>5){windowFrame(g,-w*.26,3.65,d/2+.05);windowFrame(g,w*.26,3.65,d/2+.05);}
  else windowFrame(g,w*.30,1.1,d/2+.05,.85);
  if(h>6.5){box(g,w*.65,.18,.95,'woodLight',0,3.33,d/2+.4);for(let a=-w*.3;a<=w*.3;a+=.27)box(g,.06,.8,.06,'wood',a,3.8,d/2+.83);box(g,w*.67,.08,.09,'wood',0,4.16,d/2+.83);for(const a of [-w*.24,w*.24]){const brace=box(g,.12,.7,.12,'wood',a,3.05,d/2+.34);brace.rotation.x=-.7;}}
  if(bakery){
   bakeSign(g,1.1,2.5,d/2+.1);
   const awning=new T.Group();g.add(awning);awning.position.set(0,2.8,d/2+.2);
   for(let i=0;i<8;i++){const cloth=box(awning,.56,.055,1.6,i%2?'cloth':'terracotta',-1.96+i*.56,-.16,.75);cloth.rotation.x=.15;box(awning,.56,.27,.06,i%2?'cloth':'terracotta',-1.96+i*.56,-.40,1.53);}
   for(const a of [-2.2,2.2])box(g,.1,2.8,.1,'wood',a,1.4,d/2+1.75);
   box(g,1.25,.12,.65,'woodLight',1.62,.86,d/2+.66).userData.collider={w:1.25,d:.65};for(const a of [1.1,2.13])for(const zz of [d/2+.4,d/2+.9])box(g,.07,.84,.07,'wood',a,.42,zz);
   for(let i=0;i<5;i++)bread(g,1.26+(i%3)*.31,.98,d/2+.45+Math.floor(i/3)*.30,.7);
  }else if(rnd()>.3){rug(g,-w*.33,2.2,d/2+.07,.9,1.65,true);}
  pot(g,-w*.40,d/2+.50,1.3,true);pot(g,w*.41,d/2+.55,.9,true);
  if(rnd()>.3)vine(g,w*.40,h-.35,d/2+.1,2);
  const swapped=Math.abs(Math.sin(rotation))>.7;solid(x,z,swapped?d:w,swapped?w:d);
  return g;
 }
 // Ground and street furniture are authored from their visible placements.
 box(staticRoot,190,.30,200,'sand',0,-.19,-30);
 box(staticRoot,12,.07,63,'paving',0,-.025,-12);
 for(const side of [-1,1])for(let i=0;i<8;i++)box(staticRoot,.26,.11,1.8,'stone',side*5.9,.05,13-i*7.3);
 house(-8.6,11,7,6.6,6.8,Math.PI/2,'plaster');house(-8.6,2.5,7.5,6.6,5.4,Math.PI/2,'cream');house(-8.9,-7,8.3,6.8,7.8,Math.PI/2,'peach');house(-9.3,-17,8,6.8,6.3,Math.PI/2,'plaster');house(-9,-26,7.5,7,8,Math.PI/2,'cream');
 house(9.1,11,7.2,7,7,-Math.PI/2,'peach');house(9.2,.8,8.1,7,5.5,-Math.PI/2,'plaster',true);house(9.1,-9.2,7.5,7,7.4,-Math.PI/2,'cream');house(10.4,-20,9,7,6.1,-Math.PI/2,'peach');house(10,-29,7,7,8.5,-Math.PI/2,'plaster');
 // Street boundary and gateway. Traversable arch shares the central opening.
 box(staticRoot,12,.8,.55,'stone',0,.4,17);solid(0,17,12,.55);
 box(staticRoot,5.6,8,1.25,'cream',-6.4,4,-34);box(staticRoot,5.6,8,1.25,'cream',6.4,4,-34);solid(-6.4,-34,5.6,1.25);solid(6.4,-34,5.6,1.25);
 arch(staticRoot,7.2,7.1,.55,1.25,'plaster',0,0,-34.63);box(staticRoot,19,.28,1.6,'cream',0,8.04,-34);
 for(let x=-9;x<=9;x+=.72)box(staticRoot,.36,.4,1.35,'plaster',x,8.35,-34);
 for(let x=-8;x<9;x+=.48){const tile=box(staticRoot,.28,.28,.04,'teal',x,7.6,-33.34);tile.rotation.z=Math.PI/4;}
 box(staticRoot,12,.07,13,'paving',0,-.025,-40);box(staticRoot,12,1.2,.4,'stone',0,.6,-46);solid(0,-46,12,.4);
 // Fountain, a strong landmark framed by the arch.
 const fountain=new T.Group();fountain.position.set(0,0,-24);staticRoot.add(fountain);solid(0,-24,3.7,3.7);
 cylinder(fountain,1.95,2.05,.16,'stone',0,.08,0,12);cylinder(fountain,1.75,1.83,.36,'cream',0,.31,0,12);
 const basin=mesh(fountain,new T.TorusGeometry(1.7,.16,5,12),'stone',0,.5,0);basin.rotation.x=Math.PI/2;
 cylinder(fountain,.25,.4,1.65,'cream',0,1.01,0,10);cylinder(fountain,.78,.38,.25,'stone',0,1.9,0,12);cylinder(fountain,.09,.18,.7,'cream',0,2.32,0,8);cylinder(fountain,.34,.14,.14,'stone',0,2.7,0,12);
 const waterMat=new T.MeshStandardMaterial({color:P.water,roughness:.32,metalness:.12});
 const surface=mesh(scene,new T.CircleGeometry(1.57,32),waterMat,0,.51,-24);surface.rotation.x=-Math.PI/2;surface.castShadow=false;
 const foamMat=new T.MeshBasicMaterial({color:P.foam,transparent:true,opacity:.57});
 for(let i=0;i<8;i++){const a=i*Math.PI/4,pts=[];for(let j=0;j<=14;j++){const t=j/14;pts.push(new T.Vector3(Math.cos(a)*(.72+.44*t),1.98-1.39*t*t,-24+Math.sin(a)*(.72+.44*t)));}const flow=mesh(scene,new T.TubeGeometry(new T.CatmullRomCurve3(pts),14,.025,4,false),foamMat);flow.castShadow=false;}
 for(let i=0;i<4;i++){const ring=mesh(scene,new T.RingGeometry(.44,.47,32),new T.MeshBasicMaterial({color:P.foam,transparent:true,opacity:.5,side:T.DoubleSide}),0,.52,-24);ring.rotation.x=-Math.PI/2;ring.castShadow=false;animations.push(t=>{const f=(t*.35+i/4)%1;ring.scale.setScalar(.6+f*2.6);ring.material.opacity=(1-f)*.45;});}
 // Water stays inside its curb, with an obvious bridge beside the bakery.
 box(staticRoot,.85,.1,34,'shadow',4.65,-.05,-6);const channel=mesh(scene,new T.PlaneGeometry(.76,34),waterMat,4.65,.016,-6);channel.rotation.x=-Math.PI/2;channel.castShadow=false;
 for(const x of [4.13,5.17]){box(staticRoot,.18,.27,34,'stone',x,.13,-6);solid(x,-6,.18,34);}
 // The bridge crosses x at z=.8; both banks leave its full 3.6m approach open.
 solids.splice(solids.length-2,2);for(const x of [4.13,5.17]){solid(x,7.8,.18,10.4);solid(x,-11.5,.18,21);}
 for(let i=0;i<7;i++)box(staticRoot,.23,.16,2.5,'woodLight',4.0+i*.22,.16,.8);
 // Low curbs are stepped over on this flat walking plane; canal remains impassable elsewhere.
 solid(4.65,7.8,.78,10.4);solid(4.65,-11.5,.78,21);
 for(let i=0;i<28;i++){const ripple=box(scene,.10,.008,.18,foamMat,4.45+rnd()*.4,.026,11-rnd()*34);ripple.castShadow=false;animations.push(t=>{ripple.position.z=11-((t*.8+i*1.23)%34);});}
 for(const [x,z,h] of [[-4.6,7,6.3],[-4.6,-12,7.8],[6.1,-16,7.4],[-5,-29,8.3],[7.5,-32,7.8],[3.9,-41,7],[-4,-41,6]]){palm(staticRoot,x,z,h);solid(x,z,.48,.48);}
 // A neighbour's table by the fountain. All food is supported by its tabletop.
 box(staticRoot,1.7,.12,.95,'woodLight',-3.15,.92,-20.3);for(const x of [-3.85,-2.45])for(const z of [-20.64,-19.96])box(staticRoot,.12,.90,.12,'wood',x,.45,z);solid(-3.15,-20.3,1.7,.95);
 const feast=new T.Group();feast.position.set(-3.15,1.03,-20.3);scene.add(feast);cylinder(feast,.35,.34,.04,'cream',0,0,0,12);bread(feast,0,.08,0,1.1);feast.visible=false;
 for(const [x,z] of [[-4.8,-3],[-5,-4.3],[6.1,-6],[6.3,-7.2],[-5.3,-23.1]])pot(staticRoot,x,z,1.2,true);
 // Small side garden beyond the arch, still part of this explorable street.
 for(const x of [-4.5,4.5]){box(staticRoot,2.1,.5,6,'stone',x,.25,-40);box(staticRoot,1.9,.08,5.8,'leafDark',x,.54,-40);solid(x,-40,2.1,6);for(let i=0;i<15;i++){sphere(staticRoot,.22,i%3?'leaf':'flower',x+(rnd()-.5)*1.4,.73+rnd()*.22,-42.5+rnd()*5);}}
 // Distant hills and hilltop houses create depth, not a flat image background.
 for(let i=0;i<16;i++){const hill=mesh(staticRoot,new T.IcosahedronGeometry(1,1),i%2?'indigo':'rose',-50+i*7,-2,-77-rnd()*16);hill.scale.set(9+rnd()*9,8+rnd()*13,8);}
 for(let i=0;i<16;i++){const x=-34+i*4.3,h=4+rnd()*5;box(staticRoot,3,h,3,i%2?'plaster':'peach',x,h*.5-.04,-69-rnd()*9);}
 // Bakery room at x=70, entered through a door transition.
 const roomX=70;
 box(staticRoot,10,.2,11,'paving',roomX,-.10,0);
 for(const [x,z,w,d] of [[65,0,.3,11],[75,0,.3,11],[70,-5.5,10,.3],[67,5.5,4,.3],[73,5.5,4,.3]]){box(staticRoot,w,4.8,d,'plaster',x,2.4,z);solid(x,z,w,d);}
 // Separate tall walls contain the room without a camera-obstructing roof.
 arch(staticRoot,2,3,.22,.3,'cream',70,0,5.36);door(staticRoot,70,.01,5.45,'teal',1.8,2.8);
 box(staticRoot,5.3,.18,1,'woodLight',70,1.03,-1.6);box(staticRoot,5.2,.91,.86,'wood',70,.46,-1.6);solid(70,-1.6,5.3,1);
 for(let i=0;i<10;i++)bread(staticRoot,68.0+(i%5)*.83,1.2,-1.75+Math.floor(i/5)*.36,.95);
 sphere(staticRoot,.22,'teal',72.18,1.30,-1.55);cylinder(staticRoot,.105,.14,.24,'teal',72.18,1.50,-1.55,10);mesh(staticRoot,new T.TorusGeometry(.145,.035,6,10),'teal',72.42,1.33,-1.55);
 for(const x of [66,74])for(const y of [1,2,3]){box(staticRoot,.7,.12,3.2,'woodLight',x,y,-2.8);for(let i=0;i<4;i++)pot(staticRoot,x,-3.9+i*.7,.65,false,y+.08);}
 const oven=sphere(staticRoot,1.25,'stone',70,1.18,-4.25);oven.scale.set(1,1,.8);box(staticRoot,2.6,.45,1.8,'stone',70,.22,-4.1);box(staticRoot,.90,.64,.08,'shadow',70,.79,-3.23);box(staticRoot,.65,.08,.12,'fire',70,.51,-3.14);cylinder(staticRoot,.24,.27,2,'stone',70,3.30,-4.25,8);
 rug(staticRoot,70,.015,2.0,2.5,3.4);windowFrame(staticRoot,72.8,2.1,-5.31,1.25);lantern(staticRoot,67,2.7,-5.22);lantern(staticRoot,73,2.7,-5.22);
 const roomLight=new T.PointLight(P.fire,24,12,2);roomLight.position.set(70,3.1,-1);scene.add(roomLight);
 const ovenLight=new T.PointLight(P.fire,5,5,2);ovenLight.position.set(70,1,-2.8);scene.add(ovenLight);animations.push(t=>ovenLight.intensity=5+Math.sin(t*5)*.3);
 // Interactive locations always refer to walkable approach positions.
 interactions.push({id:'bakery',x:5.65,z:.8,r:1.65,label:'Enter the bakery',area:'street'},{id:'exit',x:70,z:4.75,r:1.6,label:'Return to the street',area:'bakery'},{id:'baker',x:70,z:-.35,r:2.4,label:'Talk to the baker',area:'bakery'},{id:'neighbour',x:-2.8,z:-18.7,r:1.7,label:'Talk to the neighbour',area:'street'},{id:'fountain',x:0,z:-21.9,r:1.7,label:'Sit by the fountain',area:'street'});
 const baker=createCharacter({role:'cloth',skin:'skinDark',cap:'cloth'});baker.position.set(70,0,-3);baker.rotation.y=Math.PI;scene.add(baker);
 const neighbour=createCharacter({role:'rose',skin:'skinLight',cap:'cloth',scarf:true});neighbour.position.set(-3.3,0,-18.6);neighbour.rotation.y=-Math.PI/2;scene.add(neighbour);
 const walker=createCharacter({role:'indigo',skin:'skinDark',cap:'cloth'});scene.add(walker);
 animations.push(t=>{walker.position.set(-2.5+Math.sin(t*.22)*.65,0,-8+Math.sin(t*.14)*5);walker.rotation.y=Math.cos(t*.14)>0?Math.PI:0;walker.userData.animate(t,.7);baker.userData.animate(t,.10);neighbour.userData.animate(t,.12);});
 // Batch static authored geometry by material for a stable draw-call budget.
 staticRoot.updateMatrixWorld(true);staticRoot.traverse(o=>{if(!o.userData.collider)return;const p=new T.Vector3(),scale=new T.Vector3(),q=new T.Quaternion();o.matrixWorld.decompose(p,q,scale);const size=o.userData.collider,rotated=Math.abs(new T.Euler().setFromQuaternion(q).y)>.7;solid(p.x,p.z,(rotated?size.d:size.w)*scale.x,(rotated?size.w:size.d)*scale.z);});const batches=new Map();staticRoot.traverse(o=>{if(!o.isMesh)return;const g=o.geometry.clone().applyMatrix4(o.matrixWorld);const flat=g.index?g.toNonIndexed():g;if(g!==flat)g.dispose();const key=o.material.uuid;if(!batches.has(key))batches.set(key,{material:o.material,list:[]});batches.get(key).list.push(flat);});
 scene.remove(staticRoot);const staticMeshes=[];
 for(const {material,list} of batches.values()){const geo=mergeGeometries(list,false);if(!geo)throw Error('Could not assemble street geometry');const m=mesh(scene,geo,material);staticMeshes.push(m);for(const g of list)g.dispose();}
 return {solids,interactions,staticMeshes,feast,update(t){for(const fn of animations)fn(t);},baker,neighbour};
}
