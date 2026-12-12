import * as T from 'three';
import {V,PI,TAU,sin,cos,group,box,oval,flat,rnd,glow,colors as C,bake,mesh} from './art.js';
const vertex=`
varying vec3 world;
void main(){
 vec4 pt=modelMatrix*vec4(position,1.);
 world=pt.xyz;
 gl_Position=projectionMatrix*viewMatrix*pt;
}`;
const field=`
float rand(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float noise(vec2 p){
 vec2 i=floor(p),v=fract(p);v=v*v*(3.-2.*v);
 return mix(mix(rand(i),rand(i+vec2(1.,0.)),v.x),mix(rand(i+vec2(0.,1.)),rand(i+vec2(1.)),v.x),v.y);
}
`;
export function evening(scene,renderer,camera){
 const time={value:0};
 const sky=mesh(scene,new T.SphereGeometry(108,40,30),new T.ShaderMaterial({
 side:T.BackSide,depthWrite:false,uniforms:{time},vertexShader:vertex,
 fragmentShader:`varying vec3 world;uniform float time;
 ${field}
 void main(){
  vec3 d=normalize(world-cameraPosition);float h=max(0.,d.y);
  vec3 col=mix(vec3(.99,.246,.14),vec3(.198,.039,.31),smoothstep(-.055,.16,h));
  col=mix(col,vec3(.012,.016,.115),smoothstep(.05,.36,h));
  vec2 uv=vec2(atan(d.x,-d.z),asin(d.y));
  vec2 p=uv*vec2(4.,32.)+vec2(time*.003,0.);
  float cloud=noise(p)*.55+noise(p*2.2)*.25+noise(p*4.35)*.2;
  col+=vec3(.36,.123,.15)*smoothstep(.5,.82,cloud)*(1.-smoothstep(.04,.34,h));
  vec2 q=(uv-vec2(-.202,.227))*vec2(.965,1.);
  float moon=length(q);
  col+=vec3(.53,.3,.19)*exp(-moon*19.)+vec3(.19,.1,.12)*exp(-moon*7.);
  col=mix(col,vec3(1.,.90,.58), (1.-smoothstep(.054,.055,moon))*smoothstep(.049,.05,length(q-vec2(.021,.014))));
  vec2 u=uv*56.;float seed=rand(floor(u));
  vec2 b=fract(u)-vec2(.1+seed*.8,.12+.76*rand(floor(u)+17.));
  float light=1.-smoothstep(0.,.11,length(b));
  if(seed>.972)light+=max(0.,1.-min(abs(b.x),abs(b.y))*34.)*max(0.,1.-length(b)*3.);
  col+=vec3(.84,.75,.69)*light*step(.76,seed)*(.65+.35*sin(time*1.4+seed*603.))*smoothstep(.045,.27,h);
  gl_FragColor=vec4(col,1.);
  #include <colorspace_fragment>
 }`}));
 sky.renderOrder=-10;
 const rt=new T.WebGLRenderTarget(768,432),mirror=camera.clone(),clip=new T.Plane(V(0,1,0),.41);
 const water=mesh(scene,new T.PlaneGeometry(115,115),new T.ShaderMaterial({
  uniforms:{time,mirrorMap:{value:rt.texture}},vertexShader:`
  varying vec3 world;varying vec4 pos;
  void main(){vec4 point=modelMatrix*vec4(position,1.);world=point.xyz;
   pos=projectionMatrix*viewMatrix*point;gl_Position=pos;}`,fragmentShader:`
  uniform float time;uniform sampler2D mirrorMap;
  varying vec3 world; varying vec4 pos;
  ${field}
  void main(){
    vec2 uv=pos.xy/pos.w*.5+.5;
    vec2 p=world.xz*vec2(2.8,14.);
    float a=noise(p+vec2(time*.7,time*1.22)),b=noise(p*.37-vec2(0.,time*.77));
    float h=(a+b-1.);
    vec2 offset=vec2(.011*h,.057*h);
    vec3 refl=texture2D(mirrorMap,vec2(uv.x,1.-uv.y)+offset).rgb;
    vec3 base=mix(vec3(.004,.024,.117),vec3(.01,.28,.38),.5+.45*sin(world.z*.48+3.2)+h*.22);
    vec3 col=mix(base,refl*vec3(.88,.94,1.02),.64);
    col+=vec3(.39,.83,.89)*smoothstep(.56,.82,h);
    gl_FragColor=vec4(col,1.);
    #include <colorspace_fragment>
   }`
 }),0,-.42,0);water.rotation.x=-PI/2;
 const look=V(),cut=[clip],uncut=[];
 function render(t){
  time.value=t;water.visible=false;
  camera.getWorldDirection(look);look.y*=-1;
  mirror.position.copy(camera.position);mirror.position.y=-camera.position.y-.84;
  mirror.projectionMatrix.copy(camera.projectionMatrix);
  mirror.lookAt(look.add(mirror.position));
  sky.position.copy(mirror.position);
  renderer.clippingPlanes=cut;renderer.setRenderTarget(rt);renderer.render(scene,mirror);
  renderer.clippingPlanes=uncut;renderer.setRenderTarget(null);water.visible=true;
  sky.position.copy(camera.position);renderer.render(scene,camera);
 }
 return render;
}
export function floating(scene){
 const sparks=[],lights=[];
 const cloud=new T.BufferGeometry(),points=new Float32Array(270*3);
 for(let i=0;i<points.length;i+=3){
  points[i]=rnd()*34-17;points[i+1]=rnd()*8;points[i+2]=rnd()*26-18;
  sparks.push([points[i],points[i+1]]);
 }
 cloud.setAttribute('position',new T.BufferAttribute(points,3));
 const dust=new T.Points(cloud,new T.PointsMaterial({color:C.light,size:.046,transparent:true,opacity:.87,blending:T.AdditiveBlending,depthWrite:false}));scene.add(dust);
 for(let i=0;i<49;i++){
  const g=group(scene);
  box(g,flat(C.fire),0,0,0,.29,.46,.29);box(g,flat(C.light),0,-.146,0,.31,.1,.31);
  box(g,C.bronze,0,-.23,0,.3,.046,.3);glow(g,0,0,0,1.68,C.fire,.58);
  const x=rnd()*47-23.5;
  g.position.set(x,3+rnd()*13,-16-rnd()*22);
  lights.push({g,y:g.position.y,x});
 }
 return (t,win)=>{
  for(let i=0;i<sparks.length;i++){
   points[3*i]=sparks[i][0]+.56*sin(t*.4+i);
   points[3*i+1]=.12+(sparks[i][1]+t*.18)%8;
  }
  cloud.attributes.position.needsUpdate=true;
  for(const [i,l] of lights.entries()){
   const {g,y,x}=l;
   if(i<16){
    const u=win-i*.21;g.visible=u>0&&u<15;
    g.position.set((i%2?-1:1)*(1.85+1.4*sin(i*34)**2+Math.max(0,u*.39)),u*1.42,-14+3*cos(i*1.7));
   }else{
    g.position.y=y+sin(t*.53+i)*.48;g.position.x=x+cos(t*.23+i);
   }
   g.rotation.y=i+t*.27;
  }
 };
}
