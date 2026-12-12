import * as T from 'three';
export const V=(...args)=>new T.Vector3(...args);
export const {sin,cos,PI,abs,pow}=Math,TAU=2*PI;
export const sides=[-1,1];
let seed=6331;
export const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
export const choose=a=>a[Math.floor(a.length*rnd())];
export const colors={
  night:0x16163c,ink:0x251934,shade:0x3b3264,
  stone:0x9286ac,sand:0xe6bd9f,ivory:0xffe1b0,
  tile:0x215585,lapis:0x12446c,jade:0x1ec3bc,
  bronze:0xb65e3d,brass:0xe69642,gold:0xffd078,fire:0xff9435,light:0xffe69a,
  glow:0xfff9d4,blue:0x99ffff,leaf:0x136361,leafDark:0x182943,rose:0xd92568
};
const basic=new Map(),lit=new Map(),pool=new Map();
export function flat(c){
 if(!basic.has(c))basic.set(c,new T.MeshBasicMaterial({color:c}));
 return basic.get(c);
}
export function mat(c){
 if(c.isMaterial)return c;
 if(!lit.has(c))lit.set(c,new T.MeshLambertMaterial({color:c}));
 return lit.get(c);
}
export function group(parent,x=0,y=0,z=0){
 const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g;
}
export function mesh(parent,geo,m,x=0,y=0,z=0){
 const item=new T.Mesh(geo,mat(m));item.position.set(x,y,z);parent.add(item);return item;
}
const geo=(id,maker)=>{if(!pool.has(id))pool.set(id,maker());return pool.get(id)};
export function box(p,c,x,y,z,w,h,d){
 const o=mesh(p,geo('box',()=>new T.BoxGeometry()),c,x,y,z);o.scale.set(w,h,d);return o;
}
export function cyl(p,c,x,y,z,r,h,segments=24,ratio=1){
 const o=mesh(p,geo('cy'+segments+':'+ratio,()=>new T.CylinderGeometry(ratio,1,1,segments)),c,x,y,z);
 o.scale.set(r,h,r);return o;
}
export function oval(p,c,x,y,z,w,h,d,rough=false){
 const o=mesh(p,geo('ball'+rough,()=>rough?new T.IcosahedronGeometry(1,0):new T.SphereGeometry(1,18,13)),c,x,y,z);
 o.scale.set(w,h,d);return o;
}
export function shape(p,c,path,depth,x=0,y=0,z=0){
 return mesh(p,new T.ExtrudeGeometry(path,{depth,bevelEnabled:false,curveSegments:16}),c,x,y,z);
}
export function ring(p,c,x,y,z,r,t,vertical=false){
 const o=mesh(p,geo('ring'+t/r,()=>new T.TorusGeometry(1,t/r,6,48)),c,x,y,z);o.scale.setScalar(r);
 if(!vertical)o.rotation.x=PI/2;return o;
}
export function lathe(p,c,points,n=32){
 return mesh(p,new T.LatheGeometry(points.map(([x,y])=>new T.Vector2(x,y)),n),c);
}
export function tube(p,c,points,r,steps=16){
 return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(a=>V(...a))),steps,r,6,false),c);
}
export function texture(size,paint,repeat=1){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=size;
 const a=canvas.getContext('2d');a.scale(size/512,size/512);paint(a);
 const m=new T.CanvasTexture(canvas);m.colorSpace=T.SRGBColorSpace;
 m.wrapS=m.wrapT=T.RepeatWrapping;m.repeat.set(repeat,repeat);m.anisotropy=8;return m;
}
export function plane(p,c,x,y,z,w,h,up=true){
 const o=mesh(p,geo('plane',()=>new T.PlaneGeometry()),c,x,y,z);o.scale.set(w,h,1);if(up)o.rotation.x=-PI/2;return o;
}
const soft=texture(128,a=>{
 const g=a.createRadialGradient(256,256,0,256,256,254);
 for(const [k,v] of [[0,1],[.18,.68],[.42,.31],[.7,.08],[1,0]])g.addColorStop(k,'rgba(255,255,255,'+v+')');
 a.fillStyle=g;a.fillRect(0,0,512,512)
});
const haze=new Map();
function spot(c,strength){
 const k=c+'-'+strength;
 if(!haze.has(k))haze.set(k,new T.MeshBasicMaterial({map:soft,color:c,transparent:true,depthWrite:false,opacity:strength,blending:c===0?T.NormalBlending:T.AdditiveBlending}));
 return haze.get(k)
}
export function poolLight(p,x,y,z,w,h,c=0,strength=.68){return plane(p,spot(c,strength),x,y,z,w,h)}
export function glow(p,x,y,z,r,c=colors.fire,strength=.58){
 const o=new T.Sprite(new T.SpriteMaterial({map:soft,color:c,transparent:true,depthWrite:false,opacity:strength,blending:T.AdditiveBlending}));
 o.scale.set(r,r,1);o.position.set(x,y,z);p.add(o);return o;
}
// Bake repeated static details in material batches. Moving parts are kept in their own groups.
export function bake(p){
 p.updateWorldMatrix(true,true);
 const inverse=p.matrixWorld.clone().invert(), batches=new Map(),original=[];
 p.traverse(o=>{
  if(!o.isMesh||o.isSprite)return;
  const m=o.material,g=o.geometry;
  if(!batches.has(m))batches.set(m,{size:0,idx:0,items:[]});
  const b=batches.get(m);b.size+=g.attributes.position.count;b.idx+=g.index?.count||g.attributes.position.count;
  b.items.push(o);original.push(o)
 });
 for(const [material,b] of batches){
  const pos=new Float32Array(b.size*3),norm=new Float32Array(b.size*3),uv=new Float32Array(b.size*2);
  const idx=new (b.size<65535?Uint16Array:Uint32Array)(b.idx),v=V();
  let off=0,n=0;
  for(const o of b.items){
   const mx=new T.Matrix4().multiplyMatrices(inverse,o.matrixWorld),nm=new T.Matrix3().getNormalMatrix(mx);
   const {position,normal,uv:tex}=o.geometry.attributes;
   for(let i=0;i<position.count;i++){
    v.fromBufferAttribute(position,i).applyMatrix4(mx).toArray(pos,(off+i)*3);
    v.fromBufferAttribute(normal,i).applyMatrix3(nm).normalize().toArray(norm,(off+i)*3);
   }
   if(tex)uv.set(tex.array,off*2);
   const indices=o.geometry.index;
   for(let i=0;i<(indices?.count||position.count);i++)idx[n++]=off+(indices?indices.getX(i):i);
   off+=position.count;
  }
  const g=new T.BufferGeometry();
  for(const [name,data,d] of [['normal',norm,3],['position',pos,3],['uv',uv,2]])g.setAttribute(name,new T.BufferAttribute(data,d));
  g.setIndex(new T.BufferAttribute(idx,1));mesh(p,g,material);
 }
 for(const o of original)o.removeFromParent();
}
const {night,ink,gold,brass,light,fire,glow:white,bronze,jade,lapis,sand}=colors;
const tileInk={bg:'#25264c',outline:'#131632',light:'#9eadc5',warm:'#f7ba72',grout:'#504572',azure:'#145980',teal:'#169eaa',brass:'#b98a66',blue:'#283d72'};
function paintStar(a,r1,r2,n,color,outline,width=2){
 a.beginPath();for(let i=0;i<2*n;i++){const t=i*PI/n,r=i%2?r2:r1;a.lineTo(cos(t)*r,sin(t)*r)}
 a.closePath();a.fillStyle=color;a.fill();a.strokeStyle=outline;a.lineWidth=width;a.stroke();
}
function weave(a,size=1){
 const c=tileInk;a.save();a.scale(size,size);
 for(let i=0;i<8;i++){
  a.rotate(PI/4);a.beginPath();a.moveTo(0,134);a.lineTo(-37,172);a.lineTo(0,206);a.lineTo(37,172);a.closePath();
  a.fillStyle=i%2?c.azure:c.teal;a.fill();a.lineWidth=4;a.strokeStyle=c.warm;a.stroke()
 }
 paintStar(a,174,93,8,c.bg,c.warm,5);paintStar(a,148,79,8,c.azure,c.brass,3);
 paintStar(a,106,67,8,c.teal,c.warm,6);paintStar(a,69,42,8,c.bg,c.warm,4);paintStar(a,42,17,8,c.warm,c.light,2);
 a.restore();
}
export const medallion=new T.MeshLambertMaterial({map:texture(1024,a=>{
 const c=tileInk;a.fillStyle=c.bg;a.fillRect(0,0,512,512);a.translate(256,256);
 for(const r of [248,240,214,209]){
  a.lineWidth=4;a.strokeStyle=c.warm;a.beginPath();a.arc(0,0,r,0,TAU);a.stroke();
 }
 for(let j=0;j<64;j++){a.rotate(PI/32);a.fillStyle=j%2?c.brass:c.teal;a.fillRect(-5,222,10,10)}
 weave(a)
})});
export const inlay=new T.MeshLambertMaterial({map:texture(512,a=>{
 const c=tileInk;a.fillStyle=c.azure;a.fillRect(0,0,512,512);
 for(let i=0;i<2;i++)for(let j=0;j<2;j++){
  a.save();a.translate(i*256+128,j*256+128);weave(a,.63);a.restore()
 }
})});
export const paving=new T.MeshLambertMaterial({map:texture(1024,a=>{
 const c=tileInk;a.fillStyle=c.outline;a.fillRect(0,0,512,512);
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){
  a.save();a.translate(128*i,128*j);
  a.fillStyle=choose(['#746988','#796e90','#726a91','#867894','#776e94']);a.fillRect(1,1,126,126);
  a.strokeStyle='#ffffff27';a.lineWidth=1.5;a.strokeRect(2,2,124,124);
  a.strokeStyle='#2520526a';a.strokeRect(7,7,114,114);
  a.translate(64,64);if((i+j)%2===0)paintStar(a,16,8,8,'#88768a','#b99689',1);a.restore();
 }
 for(let i=0;i<36000;i++){a.fillStyle=i%2?'#1715370d':'#f9e9ec12';a.fillRect(rnd()*512,rnd()*512,1+rnd()*2,1)}
},4)});
export function seal(p,x,y,z,r){
 const disk=mesh(p,geo('disc',()=>new T.CircleGeometry(1,64)),medallion,x,y,z);
 disk.rotation.x=-PI/2;disk.scale.setScalar(r);ring(p,brass,x,y,z,r,.025);
}
export function symbol(p,id,c,x,y,z,r){
 const path=new T.Shape();
 if(id==='qamar'){
  const a=.97;
  path.absarc(0,0,r,a,TAU-a,false);
  const d=.47*r,inner=Math.hypot(r*cos(a)-d,r*sin(a)),b=Math.atan2(r*sin(a),r*cos(a)-d);
  path.absarc(d,0,inner,-b,-TAU+b,true);
 }else{
  for(let i=0;i<16;i++){const t=i*PI/8,q=i%2?.47*r:i%4?.8*r:r;
   path[i?'lineTo':'moveTo'](q*cos(t),q*sin(t))}
 }
 path.closePath();
 const s=shape(p,c,path,.08*r,x,y,z);if(id==='qamar')s.rotation.z=.39;return s;
}
export function lantern(p,x,y,z,s=1,halo=true){
 const g=group(p,x,y,z);g.scale.setScalar(s);
 cyl(g,ink,0,.09,0,.26,.18,8,.78);cyl(g,brass,0,.21,0,.2,.07,8);
 cyl(g,flat(light),0,.47,0,.16,.47,8,.91);
 for(let i=0;i<6;i++)box(g,bronze,.155*cos(i*PI/3),.47,.155*sin(i*PI/3),.02,.5,.02);
 cyl(g,brass,0,.74,0,.22,.07,8);cyl(g,ink,0,.86,0,.24,.21,8,.14);
 oval(g,flat(gold),0,.99,0,.046,.06,.046);
 if(halo)glow(g,0,.49,.07,1.88,fire,.74);
 return g;
}
