import * as T from 'three';
export const palette={sky:0xcce0db,sand:0xd9b984,cliff:0xb98968,cream:0xf6dfaa,ink:0x23423d,teal:0x317e79,gold:0xe6ae43,wood:0x674837,woodLight:0xa77a4c,water:0x328f91,leaf:0x497650,rose:0xbd557a,skin:0xb68460,indigo:0x485781,skyLight:0xe5f2ff,groundLight:0xb79470,sunlight:0xffeccd,waterDeep:0x267d80,waterLight:0x70b7a6,waterStream:0xa1d3c4,waterFoam:0xcbe5d0};
const materials=new Map();
export const mat=(role)=>{if(!materials.has(role))materials.set(role,new T.MeshStandardMaterial({color:palette[role]??role,roughness:.83}));return materials.get(role)};
export function mesh(parent,geo,material,x=0,y=0,z=0){const m=new T.Mesh(geo,typeof material==='string'?mat(material):material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
export const box=(p,w,h,d,role,x,y,z)=>mesh(p,new T.BoxGeometry(w,h,d),role,x,y,z);
export function character(role='teal',player=false){
 const root=new T.Group(),body=new T.Group();root.add(body);
 mesh(body,new T.CylinderGeometry(.20,.31,.76,12),'cream',0,.64,0);
 mesh(body,new T.CylinderGeometry(.24,.20,.42,12),role,0,1.06,0);
 mesh(body,new T.SphereGeometry(.175,14,10),'skin',0,1.48,0);
 mesh(body,new T.SphereGeometry(.205,14,10),'cream',0,1.61,-.015).scale.set(1,.55,1);
 mesh(body,new T.TorusGeometry(.166,.056,7,16),'cream',0,1.57,0).rotation.x=Math.PI/2;
 box(body,.11,.52,.08,role,.15,1.12,-.20);
 const limbs=[];
 for(const side of [-1,1]){
  const arm=new T.Group();arm.position.set(side*.29,1.2,0);body.add(arm);mesh(arm,new T.CapsuleGeometry(.073,.34,3,8),role,0,-.19,0);mesh(arm,new T.SphereGeometry(.071,8,6),'skin',0,-.42,0);limbs.push(arm);
  const foot=new T.Group();foot.position.set(side*.13,.29,0);root.add(foot);mesh(foot,new T.CapsuleGeometry(.085,.18,3,8),'wood',0,-.14,.06);limbs.push(foot);
 }
 if(player){box(body,.32,.37,.17,'woodLight',0,1.04,-.22);box(body,.07,.55,.05,'gold',-.15,1.05,.19);const ring=mesh(root,new T.RingGeometry(.35,.40,40),new T.MeshBasicMaterial({color:palette.gold,transparent:true,opacity:.8,side:T.DoubleSide}),0,.025,0);ring.rotation.x=-Math.PI/2;}
 root.userData.animate=(time,speed)=>{const a=Math.min(1,speed/2.4),s=Math.sin(time*9);body.position.y=Math.abs(s)*.045*a;limbs[0].rotation.x=s*.48*a;limbs[2].rotation.x=-s*.48*a;limbs[1].rotation.x=-s*.6*a;limbs[3].rotation.x=s*.6*a;};
 return root;
}
export function decorate(scene){
 const anim=[],waterUniform={value:0};
 scene.background=new T.Color(palette.sky);scene.fog=new T.Fog(palette.sky,62,135);
 const hemi=new T.HemisphereLight(palette.skyLight,palette.groundLight,2.25);scene.add(hemi);
 const sun=new T.DirectionalLight(palette.sunlight,3.1);sun.position.set(-18,32,20);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-32,right:32,top:35,bottom:-30,near:.5,far:100});sun.shadow.bias=-.00035;sun.shadow.normalBias=.045;sun.shadow.radius=2;scene.add(sun);
 const ground=mesh(scene,new T.PlaneGeometry(500,500),'sand',0,-1.62,0);ground.rotation.x=-Math.PI/2;ground.castShadow=false;
 // Distant low-poly ridges surround the authored settlement.
 let seed=47;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
 for(let i=0;i<45;i++){const a=i/45*Math.PI*2,r=48+rand()*28;const rock=mesh(scene,new T.IcosahedronGeometry(1,1),'cliff',Math.cos(a)*r,-1,Math.sin(a)*r-8);rock.scale.set(5+rand()*11,3+rand()*13,5+rand()*10);rock.rotation.y=rand()*6.28;}
 const waterMat=new T.ShaderMaterial({uniforms:{time:waterUniform,deep:{value:new T.Color(palette.waterDeep)},light:{value:new T.Color(palette.waterLight)}},vertexShader:`varying vec3 vP;void main(){vP=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform float time;uniform vec3 deep;uniform vec3 light;varying vec3 vP;void main(){float w=sin(vP.x*4.+vP.z*2.8+time*1.2)*sin(vP.z*7.-time*.8);float glint=pow(max(0.,w),12.);float broad=sin(vP.x*.7+time*.23)*.07;gl_FragColor=vec4(mix(deep,light,.24+w*.09+broad)+glint*.22,1.);}`});
 const water=(w,d,x,n,h)=>{const m=mesh(scene,new T.PlaneGeometry(w,d),waterMat,x,h,-n);m.rotation.x=-Math.PI/2;m.castShadow=false;return m;};
 water(38,3.3,0,-11.2,-.055);water(3,23,9.5,2,-.055);
 for(const [r,h] of [[1.94,.68],[.8,2.025]]){const m=mesh(scene,new T.CircleGeometry(r,48),waterMat,-2,h,.5);m.rotation.x=-Math.PI/2;m.castShadow=false;}
 for(let i=0;i<10;i++){
  const a=i/10*Math.PI*2,pts=[];for(let j=0;j<=12;j++){const t=j/12;pts.push(new T.Vector3(-2+(.74+.45*t)*Math.cos(a),2.01-.95*t*t,.5+(.74+.45*t)*Math.sin(a)));}
  const stream=mesh(scene,new T.TubeGeometry(new T.CatmullRomCurve3(pts),15,.022,5,false),new T.MeshBasicMaterial({color:palette.waterStream,transparent:true,opacity:.72}));stream.castShadow=false;
 }
 for(let i=0;i<5;i++){const r=mesh(scene,new T.RingGeometry(.94,1,50),new T.MeshBasicMaterial({color:palette.waterFoam,side:T.DoubleSide,transparent:true,opacity:.25}),-2,.704,.5);r.rotation.x=-Math.PI/2;r.castShadow=false;anim.push(t=>{const k=(t*.28+i/5)%1;r.scale.setScalar(.3+k*1.55);r.material.opacity=(1-k)*.19;});}
 // Garden bridge at terrace level. Geometry shares its exact surface with movement.js.
 for(let i=0;i<22;i++){const x=7.2+i*.21,y=1.40+.25*Math.sin((x-7.2)/4.6*Math.PI);box(scene,.22,.17,1.95,'woodLight',x,y-.085,-8.5);}
 for(const n of [7.51,9.49]){for(let i=0;i<=6;i++){const x=7.2+i*4.6/6,h=1.4+.25*Math.sin(i/6*Math.PI);box(scene,.09,.85,.09,'wood',x,h+.4,-n);}box(scene,4.65,.07,.08,'wood',9.5,2.45,-n);}
 const gate=new T.Group();gate.position.set(7.35,1.43,-7.52);scene.add(gate);for(let j=0;j<8;j++)box(gate,.085,1.1,.055,'woodLight',0,.55,-j*.26);box(gate,.10,.08,1.95,'gold',0,.85,-.94);box(gate,.10,.08,1.95,'wood',0,.25,-.94);
 let gateAngle=0;anim.push((t,dt,complete)=>{gateAngle=T.MathUtils.damp(gateAngle,complete?-Math.PI/2:0,4,dt);gate.rotation.y=gateAngle;});
 // A working waterwheel, placed clear of the footbridge.
 const wheel=new T.Group();wheel.position.set(9.65,1.68,-5.5);scene.add(wheel);
 for(const z of [-.38,.38])mesh(wheel,new T.TorusGeometry(1.6,.09,7,40),'wood',0,0,z);
 for(let j=0;j<12;j++){const a=j/12*Math.PI*2;const spoke=box(wheel,3.2,.07,.07,'wood',0,0,0);spoke.rotation.z=a;const p=box(wheel,.26,.12,.86,'woodLight',Math.cos(a)*1.58,Math.sin(a)*1.58,0);p.rotation.z=a;}
 anim.push(t=>wheel.rotation.z=-t*.16);
 // Plates, dates, bread and a jug materialise on the travellers' table after the errand.
 const feast=new T.Group();scene.add(feast);feast.position.set(13,.91,1.5);
 mesh(feast,new T.CylinderGeometry(.42,.38,.04,24),'cream',0,0,0);
 for(let i=0;i<5;i++){const bread=mesh(feast,new T.SphereGeometry(.12,10,7),'gold',-.22+i*.10,.08,-.08);bread.scale.set(.7,.48,1.25);}
 mesh(feast,new T.SphereGeometry(.17,14,10),'teal',.25,.20,.26);mesh(feast,new T.CylinderGeometry(.07,.09,.17,12),'teal',.25,.36,.26);
 for(let i=0;i<7;i++){const d=mesh(feast,new T.SphereGeometry(.046,8,6),'wood',Math.cos(i)*.10-.22,.075,Math.sin(i)*.10+.21);d.scale.z=1.4;}
 for(let i=0;i<10;i++){const bird=new T.Group();scene.add(bird);const l=box(bird,.32,.025,.12,'cream',-.14,0,0),r=box(bird,.32,.025,.12,'cream',.14,0,0);anim.push(t=>{const a=t*.07+i*.628;bird.position.set(Math.cos(a)*(16+i*.45),9+Math.sin(a*3+i)*.6,-5+Math.sin(a)*14);bird.rotation.y=-a;l.rotation.z=Math.sin(t*6+i)*.55;r.rotation.z=-l.rotation.z;});}
 return {sun,gate,feast,update(t,dt,complete){waterUniform.value=t;feast.visible=complete;for(const f of anim)f(t,dt,complete);}};
}
