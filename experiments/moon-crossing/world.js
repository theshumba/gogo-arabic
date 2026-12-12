import * as T from 'three';
import {V,sin,cos,PI,TAU,abs,rnd,choose,sides,group,mesh,box,oval,cyl,ring,lathe,shape,tube,plane,poolLight,glow,flat,bake,seal,symbol,lantern,paving,inlay,colors as C} from './art.js';
const {ink,night,shade,stone,lapis,jade,bronze,brass,gold,sand,ivory,blue,fire,light,glow:white}=C;
const glaze=new T.MeshPhongMaterial({color:0x0f9fae,emissive:0x032239,specular:0x89fafd,shininess:17});
const metal=new T.MeshPhongMaterial({color:gold,emissive:0x532508,specular:0xfdd777,shininess:25});
function arch(p,c,x,y,z,w,h,depth=.09){
 const s=new T.Shape(),r=w/2,b=h-w*.68;
 s.moveTo(-r,0);s.lineTo(-r,b);s.bezierCurveTo(-r,b+w*.38,-r*.28,h-w*.18,0,h);
 s.bezierCurveTo(r*.28,h-w*.18,r,b+w*.38,r,b);s.lineTo(r,0);s.closePath();
 return shape(p,c,s,depth,x,y,z);
}
function windowLight(p,x,y,z,s=1){
 const a=group(p,x,y,z);a.scale.setScalar(s);
 arch(a,brass,0,0,0,.78,1.74);
 arch(a,ink,0,.04,.03,.7,1.63);arch(a,flat(light),0,.13,.06,.53,1.44);
 box(a,bronze,0,.82,.17,.044,1.42,.035);
 for(const v of [.55,1.06])box(a,bronze,0,v,.17,.55,.045,.04);
 box(a,metal,0,0,.12,.94,.096,.24);
}
function dome(p,x,y,z,r){
 const g=group(p,x,y,z);g.scale.setScalar(r);
 const pts=[[.76,0],[.86,.11],[.96,.32],[.985,.49],[.94,.68],[.825,.86],[.6,1.02],[.31,1.17],[.12,1.29],[.01,1.4]];
 lathe(g,glaze,pts,48);
 for(let j=0;j<16;j++){
  const a=TAU*j/16;
  tube(g,j%2?0x64cfbf:metal,pts.map(([r,h])=>[r*cos(a),h,r*sin(a)]),.013,17);
 }
 cyl(g,brass,0,.04,0,.865,.11,48);ring(g,metal,0,.14,0,.876,.027);
 cyl(g,metal,0,1.48,0,.035,.52,10,.2);oval(g,metal,0,1.36,0,.105,.095,.105);
 oval(g,flat(light),0,1.61,0,.045,.05,.045);
}
function tower(base,scene,x,id){
 const p=group(base,x,-.02,-1.15);
 cyl(p,shade,0,-.45,0,2.2,1,12);cyl(p,brass,0,.055,0,2.15,.09,12);
 for(const [y,r,h,m] of [[.15,1.85,.2,stone],[.33,1.68,.18,lapis],[.5,1.54,.19,brass],[2.32,1.34,3.52,stone],[.7,1.39,.18,lapis],[.84,1.4,.05,metal],[3.75,1.45,.14,brass],[4,1.55,.4,lapis],[4.25,1.62,.1,metal],[4.36,1.56,.13,night],[5.31,1.02,1.85,sand],[6.15,1.18,.12,brass],[6.27,1.25,.12,lapis],[6.4,1.2,.11,metal]])cyl(p,m,0,y,0,r,h,12);
 for(let j=0;j<24;j++){
  const a=j*PI/12;
  const g=group(p);g.rotation.y=a;
  box(g,brass,0,4,1.56,.194,.194,.048).rotation.z=PI/4;
  box(g,flat(blue),0,4,1.595,.079,.079,.021).rotation.z=PI/4;
 }
 for(let j=0;j<8;j++){
  const g=group(p);g.rotation.y=j*PI/4;
  windowLight(g,0,4.67,1,.72);
  if(j!==0)windowLight(g,0,1.35,1.32,.94);
  cyl(g,metal,.515,2.24,1.22,.044,3.25,8);
  cyl(g,lapis,.5,5.3,1.2,.072,1.84,8);
  cyl(g,metal,.5,4.54,1.2,.12,.19,8);
 }
 dome(p,0,6.47,0,1.23);
 for(const [r,m,z] of [[1.14,ink,1.38],[1.06,brass,1.5],[.99,night,1.57]]){
  cyl(p,m,0,2.29,z,r,.16,48).rotation.x=PI/2;
 }
 const face=group(scene,x,2.27,.56);
 ring(face,flat(gold),0,0,.005,.935,.022,true);
 for(let i=0;i<24;i++)box(face,flat(light),.85*cos(i*PI/12),.85*sin(i*PI/12),.025,.044,.044,.04).rotation.z=PI/4;
 const badge=symbol(face,id,flat(white),0,0,.04,.646);
 const halo=glow(face,0,0,.19,2.7,gold,.32);
 const beacon=group(scene,x,8.77,-1.15);symbol(beacon,id,flat(light),0,0,0,.44);
 glow(beacon,0,0,0,2.65,fire,.6);
 const pad=group(scene,x,.046,1.68);
 ring(pad,flat(gold),0,0,0,1.05,.035);ring(pad,flat(gold),0,0,0,.92,.013);
 poolLight(base,x,.03,1.1,5.3,5,fire,.5);
 return {badge,halo,beacon,pad};
}
function palace(base,scene){
 const p=group(base,0,.06,-17.6);
 for(const s of sides){
  const wing=group(p,s*6.6,0,-1.5);
  box(wing,stone,0,2.56,0,6.7,5.12,6);
  box(wing,brass,0,5.07,0,6.85,.22,6.25);
  box(wing,lapis,0,4.68,0,6.84,.48,6.1);
  for(let i=-2;i<=2;i++){
   windowLight(wing,i*1.24,1.85,3.01,1.32);
   box(wing,sand,i*1.24,5.39,2.9,.7,.55,.46);
  }
  dome(wing,s*1.03,5.12,0,2.4);
  for(let j=0;j<5;j++){
   const x=s*(3.2+j*1.6);cyl(p,ivory,x,1.8,1.99,.17,3.6,12);
   for(const y of [.2,3.5])cyl(p,metal,x,y,1.99,.28,.3,12);
  }
  box(p,lapis,s*6.5,3.9,2,6.9,.57,.65);
  for(let j=0;j<15;j++)box(p,metal,s*(3.56+j*.42),3.9,2.34,.184,.184,.05).rotation.z=.785;box(p,metal,s*6.5,4.25,2,7.1,.16,.82);
 }
 box(p,lapis,0,4,-1.8,7.3,8,4);
 dome(p,0,7.35,-1.45,2.56);
 for(const s of sides){
  cyl(p,sand,s*3.61,4.17,.54,.43,8.34,10);
  for(const y of [.44,3.8,7.9,8.28])cyl(p,metal,s*3.61,y,.54,.53,.2,10);
  dome(p,s*3.61,8.4,.54,.68);
 }
 for(const [w,h,m,z] of [[7.55,9.4,brass,.25],[7.32,9.22,inlay,.37],[6.98,8.93,metal,.51],[6.75,8.76,lapis,.64],[5.68,7.88,metal,.74],[5.46,7.65,ink,.86],[5.17,7.46,flat(gold),.95],[5,7.31,bronze,1.01],[4.73,7.06,flat(fire),1.14],[4.36,6.72,flat(light),1.25],[3.95,6.4,flat(white),1.34]])arch(p,m,0,0,z,w,h);
 for(const s of sides)for(let i=0;i<10;i++){
  const y=.68+i*.78,r=Math.max(0,y-4.25)/3.7;
  box(p,metal,s*(3.12-2.9*r*r),y,.76,.28,.28,.12).rotation.z=.785;
 }
 glow(p,0,3,1.82,9,fire,.18);glow(p,0,1,1.85,6,gold,.26);
 const doors=[];
 for(const s of sides){
  const leaf=group(scene,s*1.74,0,-15.91);
  const a=group(leaf,-s*.87,0,0);
  box(a,ink,0,2,0,1.73,4,.17);box(a,0x902f45,0,2,.09,1.56,3.83,.06);
  for(const y of [.25,1,3,3.75])box(a,metal,0,y,.15,1.6,.073,.055);
  for(const y of [.61,3.4,2])box(a,inlay,0,y,.151,1.37,y===2?1.78:.48,.025);
  ring(a,metal,-s*.5,1.82,.22,.136,.035,true);
  bake(leaf);doors.push(leaf);
 }
 return doors;
}
function city(p){
 const shades=[0x6c4688,0x684680,0x694874,0x4b417c,0x4a3160,0x353762];
 for(let i=0;i<164;i++){
  const a=i*2.4,r=33+rnd()*31,x=sin(a)*r,z=4-cos(a)*r;
  const h=3+rnd()*8+(r-34)*.19-(x<0&&z<0&&x/z<.39?3.4:0),w=2+rnd()*4,c=choose(shades);
  box(p,c,x,h/2-1,z,w,h,w);
  if(i%3===0){
   oval(p,c,x,h-1,z,w*.41,w*.41,w*.41);
   cyl(p,c,x,h+w*.37,z,.082,w*.62,6,.1);
  }
  if(i%6===0){
   cyl(p,c,x+w*.5,h-1,z,.58,9,8);cyl(p,c,x+w*.5,h+3.48,z,.88,.47,8);
   cyl(p,c,x+w*.5,h+4.28,z,.49,1.2,8,.07);
  }
  for(let j=0;j<5;j++)box(p,flat(choose([fire,gold,light])),x+(rnd()-.5)*w,h-rnd()*4-1.7,z+w*.5,.15,.39,.062);
 }
 for(let i=0;i<34;i++){
  const a=TAU*i/34,x=27*sin(a),z=-27*cos(a);
  const g=group(p,x,0,z);g.rotation.y=-a;
  box(g,shade,0,1.77,0,5.12,5,.5);
  for(const j of [-1,1]){
   arch(g,night,1.24*j,-.65,.26,2.06,4.14);
   lantern(g,1.23*j,1.55,.86,.76,false);
  }
  box(g,brass,0,4.14,0,5.3,.18,.74);box(g,lapis,0,4.5,0,5.3,.5,.94);
  if(i%3===0){cyl(g,shade,0,4.6,0,.9,3.6,10);dome(g,0,6.1,0,1.05)}
 }
}
function tree(p,x,z,s){
 const g=group(p,x,0,z);g.scale.setScalar(s);
 cyl(g,shade,0,.37,0,.93,.76,10,1.06);cyl(g,metal,0,.75,0,1,.09,10);
 tube(g,ink,[[0,.5,0],[-.14,1,0],[.21,2,0],[.15,3.2,0]],.23);
 cyl(g,0x153145,0,.803,0,.91,.06,10);
 for(let i=0;i<14;i++){
  const a=i*2.4,r=.48+rnd()*1.28,u=cos(a)*r,v=sin(a)*r,y=4.75-r*.74+rnd()*.55;
  tube(g,0x542543,[[.13,1.92,0],[u*.4,2.3+i*.05,v*.45],[u,y,v]],.1,6);
  for(let j=0;j<21;j++){
   const f=.23+rnd()*.45;
   const c=choose([0x841953,0xb42165,0xf33773,0xfa5894,0xca315e]);
   oval(g,c,u+rnd()-.5,y+rnd()*.95-.5,v+rnd()-.5,f,f*.8,f,true);
  }
 }
}
function blossoms(p,x,z,s){
 const g=group(p,x,0,z);g.scale.setScalar(s);
 for(let i=0;i<342;i++){
  const a=i*2.4,d=Math.sqrt(rnd()),u=2.18*d*cos(a),v=2*d*sin(a),y=4.94-.94*d+.65*(rnd()-.45);
  const c=choose([0xff4172,0xfa7883,0xff9979,0xf44871,0xae1857]);
  oval(g,c,u,y,v,.063,.047,.08,true);
 }
 for(let j=0;j<42;j++){
  const a=j*2.4;
  oval(g,choose([C.leaf,C.leafDark]),.66*cos(a),.862,.66*sin(a),.214,.105+rnd()*.16,.226,true);
 }
}
function flowerBed(p,x,z){
 const g=group(p,x,0,z);
 box(g,lapis,0,.29,0,.98,.58,3.4);box(g,brass,0,.57,0,1.05,.093,3.51);
 for(let j=0;j<64;j++){
  const a=(rnd()-.5),b=3.39*(rnd()-.5);
  oval(g,choose([0x134852,0x156957,0x307557]),a,.73,b,.17,.21+rnd()*.32,.17,true).rotation.x=(rnd()-.5)*1.7;
  oval(g,choose([0xfb4764,0xff9975,0xfc5496]),a,.93+rnd()*.26,b,.102,.077,.105,true);
 }
}
function buildDeck(p){
 box(p,shade,0,-.57,6,21,1.12,12);
 plane(p,paving,0,0,6,21,12);
 for(const s of sides){
  for(const x of [1.8,2.07,8.07]){
   box(p,metal,s*x,.004,6,.052,.017,12);
  }
  for(let j=0;j<6;j++)plane(p,inlay,s*1.94,.017,1+2*j,.225,2);
  box(p,brass,s*6,.03,.075,8.4,.06,.15);
  for(const x of [2.35,4.9,8.64]){
   const u=x*s;
   cyl(p,lapis,u,.24,.47,.42,.49,8);
   cyl(p,metal,u,.51,.47,.47,.096,8);lantern(p,u,.55,.47,1.22);
   poolLight(p,u,.024,.5,4,4,fire,.64);
  }
  for(const z of [2.7,6.3,9.7])flowerBed(p,s*9.46,z);
  for(const z of [2,8.42])tree(p,s*10,z,1.28);
  for(let j=0;j<4;j++){
   const x=s*(2.6+j*1.52);
   lantern(p,x,.04,10.3,1,false);
   poolLight(p,x,.027,10.3,4,4,fire,.47);
  }
  for(const z of [1.7,7.4])poolLight(p,s*9,.027,z,4.7,6,0,.69);
  seal(p,s*7.1,.025,1.68,1.14);
 }
 seal(p,0,.025,6.75,2.85);
 for(let j=0;j<185;j++){
  const x=(rnd()-.5)*19,z=rnd()*10;
  if(abs(x)<2.75&&rnd()>.12)continue;
  oval(p,choose([0xfc597b,0xf875a5,0xfe9b7d]),x,.033,z,.04,.012,.073,true).rotation.y=rnd()*PI;
 }
 box(p,shade,0,-.66,-17.5,21,1.28,11);
 plane(p,paving,0,0,-17.5,21,11);
 seal(p,0,.018,-14.1,1.73);
 for(const s of sides){
  tree(p,s*7.88,-14,1.03);
  for(let i=0;i<5;i++){
   let x=s*(2.38+i*1.68);
   lantern(p,x,.025,-12.52,1);
   poolLight(p,x,.031,-12.52,3.15,3.15,gold,.55);
  }
  box(p,metal,s*6,.04,-12.07,8.3,.08,.13);
 }
 poolLight(p,0,.037,-15.1,8,8,fire,.84);
}
export function world(scene){
 const p=group(scene);city(p);buildDeck(p);
 const doors=palace(p,scene);
 const towers=[tower(p,scene,-7.1,'qamar'),tower(p,scene,7.1,'najm')];
 const stones=[];
 for(let j=0;j<7;j++){
  const slab=group(scene,0,-2,-12*(j+.5)/7);
  box(slab,lapis,0,-.32,0,3.55,.6,1.68);
  box(slab,sand,0,-.077,0,3.5,.14,1.66);
  box(slab,metal,0,-.2,0,3.6,.07,1.69);
  for(let i=-1;i<2;i++)plane(slab,inlay,i*1.05,.009,0,1.01,1.6);
  for(let s of sides)box(slab,flat(gold),s*1.65,.034,0,.07,.046,1.64);
  seal(slab,0,.037,0,.59);
  bake(slab);stones.push(slab);
 }
 for(const s of sides){
  const pts=[];
  for(let j=0;j<=18;j++){
   const f=j/18,x=s*(7.2+11*f),y=5.22-2.72*sin(PI*f),z=-1.3-6*f;
   pts.push([x,y,z]);
   if(j%2===1)lantern(p,x,y-.55,z,.59,j<10);
  }
  tube(p,bronze,pts,.022,28);
 }
 for(const s of sides){
  for(const z of [2,8.42])blossoms(p,s*10,z,1.28);
  blossoms(p,s*7.88,-14,1.03);
 }
 const falls=spillways(p),reveal=constellation(group(p,0,.06,-17.6),scene);
 bake(p);
 return {stones,towers,doors,falls,reveal};
}

// The opening is a deep blue enamel sky behind the two moving doors.
function constellation(p,scene){
 const sky=new T.ShaderMaterial({
  vertexShader:`varying vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 v;
  void main(){
   float h=length((v-vec2(0.,2.6))*vec2(.49,.29));
   vec3 col=mix(vec3(.006,.015,.111),vec3(.29,.062,.35),h);
   col+=vec3(.95,.4,.10)*pow(max(0.,1.-v.y/1.47),2.);
   col+=vec3(.15,.17,.34)*exp(-h*3.);
   gl_FragColor=vec4(col,1.);
   #include <colorspace_fragment>
  }`
 });
 arch(p,sky,0,0,1.456,3.63,5.97,.029);
 for(let j=0;j<87;j++){
  const x=3.36*(rnd()-.5),y=rnd()*4.5+.36;
  if(y>4.2&&abs(x)>1)continue;
  const r=.009+rnd()*.014;
  oval(p,flat(j%3?gold:white),x,y,1.518,r,r,.015,true);
 }
 const pair=group(scene,0,2.42,-16.035);
 ring(pair,flat(gold),0,0,0,1.29,.013,true);ring(pair,metal,0,0,.008,1.435,.018,true);
 const moon=symbol(pair,'qamar',flat(light),-.09,-.01,.03,1);
 const star=symbol(pair,'najm',flat(white),.42,.19,.1,.35);
 glow(pair,0,0,.2,3,fire,.12);
 for(let j=0;j<16;j++)box(pair,flat(gold),1.364*cos(j*PI/8),1.364*sin(j*PI/8),.04,.068,.068,.032).rotation.z=.785;
 return t=>{
  pair.visible=t>0;
  if(!pair.visible)return;
  const u=Math.max(0,1-t*.7);
  moon.position.x=-.09-u*1.4;star.position.x=.42+u*1.4;
  star.rotation.z=u*PI/2;
  pair.scale.setScalar(1-u*u);
 };
}
function spillways(p){
 const flow=new T.ShaderMaterial({uniforms:{t:{value:0}},side:T.DoubleSide,
  vertexShader:`varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 u;uniform float t;
  void main(){
   float a=sin(u.x*75.+t*.3+sin(u.y*12.+t*8.)*.3);
   float b=sin(u.x*171.+sin(u.y*10.+t*6.));
   vec3 col=mix(vec3(.006,.176,.30),vec3(.18,.84,.82),.52+.21*a+.12*b);
   col+=vec3(.5,.68,.67)*(smoothstep(.84,1.,u.y)+1.-smoothstep(0.,.17,u.y));
   gl_FragColor=vec4(col,1.);
   #include <colorspace_fragment>
  }`
 });
 for(const s of sides)for(const x of [3.22,4.91]){
  const u=x*s;
  box(p,lapis,u,.06,-12.08,1.5,1.03,.82);
  box(p,brass,u,.58,-12.08,1.56,.104,.91);
  box(p,inlay,u,.72,-12.08,1.33,.26,.81);
  box(p,metal,u,.86,-12.02,1.37,.08,1.07);
  for(const a of sides)box(p,bronze,u+.604*a,.936,-11.77,.14,.15,.73);
  plane(p,flow,u,.944,-11.78,1.07,.78);
  plane(p,flow,u,.256,-11.39,1.07,1.375,false);
  glow(p,u,-.28,-11.35,1.94,blue,.34);
  for(let j=0;j<23;j++){
   const w=.038+rnd()*.085;
   oval(p,flat(choose([0x94efe7,0x57bfcc,0xd0fafa])),u+1.21*(rnd()-.5),-.398+rnd()*.089,-11.4+rnd()*.24,w,w*.78,w,true);
  }
 }
 return t=>flow.uniforms.t.value=t;
}
