// All art and hit regions use the same 16 px grid. A court is 25 by 23 squares.
const W=400,H=368,C=200, {sin,cos,round:R,abs:A,PI}=Math;
const layer=()=>Object.assign(document.createElement('canvas'),{width:W,height:H});
let ctx,seed;
const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
const int=n=>Math.floor(rand()*n), pick=a=>a[int(a.length)];
const dark='#281c38',gold='#efa448',sun='#ffe594',lit='#fff7cc',copper='#ae593a',ink='#162341';
const dayStone=['#60384a','#9c5a4b','#c28262','#e6ac79','#ffd49a','#ffe8bd','#fff7dc'];
const nightStone=['#101738','#23214c','#363467','#565188','#8475a3','#c790a3','#f8bf98'];
const tile=['#122442','#164067','#166388','#198ba0','#2ab9b2','#71e2c7','#d7ffdf'];
const cobalt=['#111436','#18276a','#244997','#3468b2','#3699cd','#68daeb','#b6fdff'];
const jade=['#19333b','#165147','#247452','#47964e','#7db74b','#b9d960','#f9f49d'];
const rose=['#652543','#a02e51','#e94b5d','#ff8271','#ffbf8c'];
const blossom=['#261945','#541e5d','#982956','#d83769','#ff686b','#ffae87'];
const leaves=['#0e1a37','#112c45','#195064','#197170','#47a480','#7ccf92'];
const fill=(x,y,w,h,col)=>{ctx.fillStyle=col;ctx.fillRect(R(x),R(y),R(w),R(h))};
const dot=(x,y,col)=>fill(x,y,1,1,col);
function line(x,y,u,v,col,n=1){
  let m=Math.max(A(u-x),A(v-y),1);
  for(let j=0;j<=m;j++) fill(x+(u-x)*j/m,y+(v-y)*j/m,n,n,col);
}
function oval(x,y,w,h,col) {
  for(let j=-h;j<=h;j++){
    const dx=R(w*Math.sqrt(1-(j/h)**2));
    fill(x-dx,y+j,2*dx+1,1,col);
  }
}
function diamond(x,y,d,col){
  for(let j=-d;j<=d;j++)fill(x-d+A(j),y+j,2*(d-A(j))+1,1,col);
}
function glow(x,y,r,col,opacity=1) {
  const g=ctx.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,col);g.addColorStop(1,col+'00');
  ctx.save();ctx.globalAlpha=opacity;fill(x-r,y-r,2*r,2*r,g);ctx.restore();
}
function wash(x,y,w,h,colors){
  let g=ctx.createLinearGradient(0,y,0,y+h);
  colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c));fill(x,y,w,h,g);
}
function star(x,y,r,col){
  diamond(x,y,R(r*.64),col);fill(x-r,y,r*2+1,1,col);fill(x,y-r,1,2*r+1,col);
  for(let i=1;i<=r*.65;i++)for(const s of [-1,1])for(const j of [-1,1])dot(x+s*i,y+j*i,col);
}
function moon(x,y,r,col){
  for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++)
    if(i*i+j*j<=r*r && (i-r*.39)**2+(j+r*.25)**2>(r*.88)**2)dot(x+i,y+j,col);
}
function rim(x,y,w,h,p){
  fill(x,y,w,h,p[0]);fill(x+1,y+1,w-2,h-2,p[3]);fill(x+1,y+1,w-3,1,p[6]);
  fill(x+1,y+h-2,w-2,1,p[1]);fill(x+1,y+1,1,h-3,p[5]);
}
function strip(x,y,w,p){
  fill(x,y,w,7,p[0]);fill(x,y+1,w,5,p[2]);
  for(let i=x+3;i<x+w-2;i+=6){diamond(i,y+3,2,p[4]);diamond(i,y+3,1,p[6]);dot(i,y+3,p[3])}
}
function arch(x,b,r,h,col){
  for(let i=-r;i<=r;i++){
    let n=h-R((1-Math.sqrt(1-(.5+A(i/r)*.5)**2))*r*1.3);
    fill(x+i,b-n,1,n,col);
  }
}
function windowAt(x,b,r,h,p,night=false){
  arch(x,b,r+2,h+2,p[6]);arch(x,b-1,r+1,h+1,p[1]);arch(x,b-1,r,h,p[0]);
  arch(x,b-2,r-1,h-2,night?gold:p[2]);
  if(night){arch(x,b-2,r-2,h-4,sun);glow(x,b-h/2,r*3,gold,.24)}
  else arch(x,b-2,r-2,h-4,'#402844');
  fill(x,b-h+3,1,h-5,p[0]);fill(x-r,b-7,r*2,1,p[0]);
  fill(x-r-2,b,2*r+5,1,p[5]);fill(x-r-2,b+1,2*r+5,1,p[1]);
}
function finial(x,y,n){
  fill(x-1,y-n+3,3,n-3,copper);fill(x,y-n,1,n,sun);
  diamond(x,y-4,3,copper);diamond(x-1,y-5,2,sun);dot(x,y-7,lit);
  diamond(x,y-n+3,2,gold);dot(x-1,y-n+3,lit);
}
// Draw the dome in horizontal bands. The ribs follow the curve at each height.
function dome(x,b,w,h,p){
  for(let j=0;j<h;j++){
    const t=j/h,dx=R(w*Math.pow(sin(t*2),.83));
    for(let i=-dx;i<=dx;i++){
      const a=i/(dx||1),u=Math.asin(a)*4.5;
      let shade=R(3.5-1.55*a+.52*cos(u*2)+.45*cos(t*4));
      if(A(sin(u))<.13)shade++;
      if(j>h-5 && j<h-2 && (i+dx)%5<2)shade++;
      if(int(30)===0)shade--;
      dot(x+i,b-h+j,A(i)===dx?p[0]:p[Math.max(1,Math.min(6,shade))]);
    }
  }
  const r=R(w*.93);
  rim(x-r-2,b-1,2*r+5,5,dayStone);fill(x-r,b,2*r+1,1,sun);
  finial(x,b-h,w>18?16:10);
}
function shaft(x,b,r,h,p){
  fill(x-r,b-h,2*r+1,h,p[0]);
  for(let i=1-r;i<r;i++){
    const z=i/r;
    fill(x+i,b-h+1,1,h-2,p[z<-.8?4:z<-.32?6:z<.3?5:z<.65?4:z<.86?3:2]);
  }
  fill(x-r+1,b-h+2,r*2-1,4,'#50254544');
}
function tower(x,b,night=false){
  const p=night?nightStone:dayStone,q=night?cobalt:tile;
  shaft(x,b,14,58,p);rim(x-17,b-6,35,6,p);
  rim(x-16,b-59,33,6,p);strip(x-14,b-51,29,q);
  windowAt(x,b-18,4,20,p,night);
  shaft(x,b-58,10,43,p);strip(x-10,b-70,21,q);
  windowAt(x,b-75,3,15,p,night);
  for(let i=-12;i<=12;i+=6)fill(x+i-1,b-99,3,7,p[2]);
  rim(x-16,b-103,33,6,p);strip(x-16,b-110,33,q);
  shaft(x,b-109,8,22,p);windowAt(x,b-113,3,13,p,night);
  rim(x-11,b-134,23,5,p);dome(x,b-136,10,16,q);
  for(let i=-14;i<=14;i+=4)fill(x+i,b-112,2,4,sun);
  if(night)for(const h of [27,82,120])glow(x,b-h,14,gold,.34);
}
function bush(x,y,w,h,p,flowers=false){
  oval(x,y,w,h,p[0]);
  for(let i=0;i<w*h*.42;i++){
    let a=rand()*PI*2, d=Math.sqrt(rand()),u=R(cos(a)*d*w),v=R(sin(a)*d*h);
    let k=Math.max(1,Math.min(p.length-2,R(2.5-v/h-u/w+rand()-.6)));
    fill(x+u-1,y+v-1,3+int(3),2+int(2),p[k]);
    if(int(3))fill(x+u,y+v-2,2,1,p[k+1]);
  }
  if(flowers)for(let i=0;i<w*.68;i++){
    const u=x+int(2*w)-w,v=y+int(h)-h;
    diamond(u,v,2,rose[1]);fill(u-1,v-1,3,2,pick(rose.slice(2)));dot(u-1,v-1,lit);
  }
}
function palm(x,y,s=1){
  oval(x+11,y,21,4,'#67384550');
  for(let j=0;j<53;j++){
    const a=x+R(s*(sin(j/18)*4-j/6));
    fill(a-4,y-j,9,2,dayStone[0]);fill(a-3,y-j,6,1,dayStone[j%5===0?1:2]);
    fill(a-3,y-j,2,1,j%5===0?dayStone[2]:dayStone[4]);
  }
  x-=8*s;y-=53;
  for(let k=0;k<12;k++){
    let side=k%2?1:-1, dx=side*(k<3?13:k<8?26:19),dy=k<4?-16:k<8?-4:10;
    for(let j=0;j<23;j++){
      let t=j/22,u=x+t*dx,v=y+dy*t-10*sin(PI*t),l=R(sin(PI*t)*7);
      line(u,v,u+side*3,v+l+int(4),jade[k>7?0:1],2);
      line(u,v,u+side*2,v+l,jade[k>7?2:3],2);
      fill(u,v,3,1,jade[k>7?4:5]);
    }
  }
  for(let j=0;j<17;j++)fill(x+int(13)-6,y+int(8)+2,2,3,pick([copper,gold,dayStone[1]]));
}
function lantern(x,y,night=false){
  const p=night?nightStone:dayStone;
  oval(x+3,y,7,2,'#33204869');rim(x-4,y-4,9,5,p);
  fill(x-1,y-23,3,20,dark);fill(x,y-22,1,16,copper);
  rim(x-5,y-31,11,12,p);fill(x-3,y-30,7,8,gold);fill(x-2,y-29,5,6,lit);
  fill(x,y-29,1,6,gold);diamond(x,y-32,4,dark);dot(x,y-36,sun);
  if(night)glow(x,y-26,22,gold,.65);
}
function rosette(x,y,r,c1,c2,c3){
  diamond(x,y,r,c1);let d=R(r*.7);
  fill(x-d,y-d,2*d+1,2*d+1,c1);diamond(x,y,r-2,c2);
  fill(x-d+2,y-d+2,2*d-3,2*d-3,c2);
  star(x,y,r-3,c1);diamond(x,y,R(r/3),c3);dot(x,y,c2);
}
function paving(x,y,w,h,p){
  fill(x,y,w,h,p[0]);
  for(let j=0;j<h;j+=8){
    for(let i=(j%16?-8:0);i<w;i+=16){
      const a=Math.max(i,0),b=Math.min(i+16,w);
      fill(x+a,y+j,b-a-1,7,pick(p.slice(1,4)));
      fill(x+a,y+j,b-a-1,1,p[4]);if(b-a>7)fill(x+a+int(5),y+j+int(5)+2,2,1,p[1]);
    }
  }
}
function dayFacade(){
  const p=dayStone;
  // The two wings sit behind the corner towers. Their arches line up with the lower gallery.
  rim(0,102,W,74,p);fill(0,108,W,62,p[4]);
  for(let x=7;x<W;x+=20)windowAt(x,163,6,42,p);
  strip(0,106,W,tile);
  for(let x=1;x<W;x+=10)rim(x,96,7,8,p);
  for(const x of [33,367])dome(x,96,23,26,tile);
  for(const x of [133,267])dome(x,73,24,28,tile);
  rim(95,69,211,107,p);
  fill(96,73,209,95,p[5]);strip(96,72,209,tile);
  for(let j=0;j<500;j++)fill(96+int(207),84+int(83),int(5)+1,1,'#aa524418');
  for(let x of [116,135,154,246,265,284]){
    windowAt(x,106,5,20,p);windowAt(x,165,5,35,p);
    shaft(x-9,172,3,52,p);rim(x-13,122,9,4,p);rim(x-13,167,9,6,p);
  }
  rim(95,109,211,12,p);strip(95,110,211,tile);
  for(let i=99;i<302;i+=6)fill(i,120,3,3,p[2]);
  dome(C,72,42,45,tile);
  rim(161,72,79,30,p);
  for(let i=-3;i<=3;i++)windowAt(C+i*10,93,3,14,p);
  rim(165,87,71,88,p);fill(169,92,63,80,tile[2]);
  for(let x=171;x<232;x+=6)for(let y=95;y<172;y+=6)diamond(x,y,2,tile[int(3)+3]);
  for(const [r,c] of [[28,p[0]],[27,p[5]],[24,copper],[23,gold],[22,p[6]],[19,p[2]],[18,dark],[16,'#462438']])arch(C,175,r,r+49,c);
  for(let x=187;x<=213;x+=3)fill(x,132,2,43,'#8b4140');
  for(const y of [139,165])fill(186,y,29,2,copper);
  fill(C,127,1,48,dark);
  for(const s of [-1,1]){
    diamond(C+s*5,151,2,gold);
    shaft(C+s*24,175,3,43,p);
    rim(C+s*24-5,130,11,5,p);
    rim(C+s*24-5,169,11,6,p);
    rosette(C+s*24,100,5,gold,tile[1],lit);
    tower(C+s*112,176);
  }
  rim(165,86,71,6,p);strip(165,80,71,tile);
  for(let i=-3;i<=3;i++)diamond(C+i*10,80,3,sun);
  rosette(C,105,8,tile[1],gold,tile[3]);
}
function dayCourt(scene){
  const p=dayStone;
  wash(0,0,W,180,['#ecc088','#ffd78d','#ffaa70']);
  for(let i=0;i<175;i++)oval(int(W),int(100),int(18)+3,2,'#ffecac36');
  for(let i=0;i<35;i++){
    const x=int(W),b=int(42)+46;
    fill(x-14,b,30,110,'#cd8465');fill(x-13,b+2,24,90,'#efad75');
    if(i%3===0)oval(x,b,12,10,'#db9164');
  }
  for(let i=0;i<24;i++)bush(int(W),int(36)+72,26,24,jade);
  for(let x of [5,61,339,395])palm(x,99,x<C?1:-1);
  paving(0,168,W,208,['#d49970','#ecc090','#eebf8e','#f4c896','#ffdaa6']);
  for(let y of [204,281,354]){
    fill(0,y,W,5,p[2]);fill(0,y+1,W,3,p[5]);
    for(let x=4;x<W;x+=8)diamond(x,y+2,1,tile[3]);
  }
  paving(160,176,80,192,['#d4a177','#f5d5a6','#fbd7a4','#f9d8ac','#ffe6b6']);
  for(let s of [-1,1]){
    const x=C+s*34;
    fill(x-3,186,7,182,p[2]);fill(x-2,186,5,182,tile[3]);
    for(let j=192;j<375;j+=8)diamond(x,j,2,sun);
  }
  for(let j=216;j<=368;j+=32)rosette(C,j,11,p[3],p[5],tile[3]);
  for(let y=0;y<15;y++)fill(2*y,176+y,W,1,'#79375652');
  for(let j=0;j<4;j++)rim(170-j*3,176+j*5,61+j*6,6,p);
  dayFacade();
  for(const x of [10,390]){
    glow(x,307,118,'#432043',.23);
  }
  for(const s of [-1,1]){
    const u=C+112*s;
    for(let j=0;j<16;j++)fill(u-15+j,176+j,33,1,'#77304433');
    if(s>0)for(let j=0;j<76;j++)fill(C+36,93+j,7,1,'#82343830');
    for(const y of [134,158]){
      rim(C+s*7-5,y,11,7,[dark,copper,copper,'#933e39',copper,gold]);
    }
  }
  scene.mark('Palace entrance','door',166,84,69,92,12,11,'bab');
  for(let s of [-1,1]){
    const x=C+112*s,fx=C+96*s;
    scene.mark('Corner minaret','tower',x-17,12,35,164,(x-8)/16,11,'dayTower');
    for(const j of [0,1]){
      const u=s<0?j*35+11:389-j*35;
      palm(u,177+j*13,-s);
    }
    // Narrow garden channels run from the upper beds to the fountains.
    rim(fx-13,193,27,132,p);fill(fx-10,196,21,125,tile[2]);fill(fx-8,197,17,122,tile[4]);
    for(let i=0;i<70;i++)fill(fx+int(11)-6,int(118)+198,1+int(5),1,pick([tile[5],tile[3]]));
    for(let j of [198,317]){
      rim(fx-38,j-8,77,14,p);
      bush(fx,j-7,36,8,jade,true);
    }
    for(const y of [208,304]){
      const u=C+48*s;
      lantern(u,y-2);
      scene.mark('Path lantern','lamp',u-6,y-38,12,38,12+3*s,y/16,'lamp');
    }
    for(let j=0;j<2;j++){
      let u=C+s*(170+27*j);
      for(let y=184;y<385;y+=20)bush(u,y,20,13,jade,int(4)===0);
    }
    for(let y of [226,315,384])palm(C+164*s,y,-s);
    scene.mark('Palm border','garden',s<0?0:341,105,59,263);
    scene.mark('Channel and roses','garden',fx-37,181,74,144);
    for(let y of [351,373])for(let a of [76,115,146])bush(C+a*s,y,23,12,jade,y===351);
    scene.mark('Garden fountain','fountain',fx-32,219,64,56,12+s*3,15,'maa');
    oval(fx+4,260,33,15,'#7435334a');
    for(let j=0;j<3;j++)oval(fx,256-j*2,33-j,16-j,[p[0],p[2],p[5]][j]);
  }
}
function banner(x,y,t,p){
  const h=35;
  fill(x-7,y-1,15,2,dark);
  for(let j=-5;j<=5;j++){
    let tip=h-A(j),u=R(1.4*sin(t*2+j*.04)*j/6);
    fill(x+j,y+1,1,tip+u,A(j)===5?gold:j>1?rose[1]:rose[2]);
    dot(x+j,y+tip+u,sun);
  }
  diamond(x,y+15,4,gold);diamond(x,y+15,2,p[1]);dot(x,y+15,lit);
}
function animateDay(scene,t){
  for(let s of [-1,1]){
    const x=C+s*96;
    banner(C+s*65,116,t+s,tile);
    const f=assets.place.objects[9],frame=f.frames[Math.floor(t*f.fps)%f.frames.length];
    ctx.drawImage(sheet,...frame,x-32,224,64,48);
    for(let i=0;i<23;i++){
      let a=(i*.618+t*.8)%1;
      if(!lowMotion&&t-scene.burst<2&&!scene.finished){
        const lift=sin(PI*(t-scene.burst)/2);
        fill(x+sin(i*29)*a*18,235-(34+48*lift)*a+(52+48*lift)*a*a,2,2,tile[6]);
      }
      dot(x+sin(i*29)*a*16,236-29*a+46*a*a,lit);
    }
    for(let y of [208,281])for(let i=0;i<3;i++)fill(x-8+i*5,y+((i*137+t*9)%17),4,1,tile[6]);
    for(let i=0;i<13;i++){
      let u=(i*37+t*14)%220;
      fill(C+s*(185-u*.43+6*sin(u/5)),145+u,2,1,pickPetal(i));
    }
  }
}
const pickPetal=i=>i%2?rose[3]:sun;
// The old city sits behind the water. Its skyline and the towers reflect in the channel.
function skyline(){
  wash(0,0,W,177,['#100f3f','#342270','#954188','#ff8972','#ffd184']);
  glow(145,47,85,'#ff986a',.53);
  for(let i=0;i<245;i++){
    const u=int(W),v=int(120);
    if(i%15===0)star(u,v,2,lit);else dot(u,v,pick(['#ffc4a7','#ad90e8','#fcddbc','#fffbde']));
  }
  moon(143,44,26,lit);glow(143,44,38,sun,.21);
  for(let i=0;i<24;i++){
    const x=int(W),y=43+int(78);
    for(let j=0;j<11;j++)fill(x+int(40)-18,y+int(8),10+int(43),1+int(2),'#ff98a12d');
  }
  for(let k=0;k<3;k++){
    let col=['#a44e80','#643675','#32255e'][k],x=-10;
    while(x<W){
      const y=108+k*15-int(22),w=9+int(17);
      fill(x,y,w,175-y,col);
      if(int(2)){oval(x+R(w/2),y,R(w/2),R(w*.47),col);fill(x+R(w/2),y-w*.7,1,w,col)}
      else if(int(3)===0){fill(x,y-28,5,30,col);diamond(x+2,y-28,3,col);fill(x-1,y-20,7,2,col)}
      for(let j=0;j<6;j++)fill(x+int(w-2),y+int(20),1,2,pick([sun,'#ed8e79',col]));
      x+=w-1;
    }
  }
  for(let x=0;x<W;x+=15){
    fill(x,152,15,24,ink);arch(x+7,176,5,18,'#e27277');arch(x+7,176,4,16,'#693673');
    dot(x,153,gold);
  }
}
function gate(){
  const p=nightStone,q=cobalt;
  // A high, open iwan. Each successive arch cuts into the last.
  for(const s of [-1,1]){
    const x=C+s*49;
    shaft(x,173,12,67,p);
    windowAt(x,154,5,31,p,true);strip(x-12,111,25,tile);
    dome(x,107,13,19,q);
    for(let j=0;j<4;j++)rim(x-15+j,164+j*4,31-j*2,5,p);
  }
  for(const [w,color] of [[45,ink],[44,p[2]],[42,gold],[41,p[1]],[38,tile[3]],[36,tile[1]],[30,sun],[29,copper],[27,p[0]],[24,gold],[22,'#8d375e'],[20,'#e95250'],[18,'#ff9454'],[16,'#ffd479'],[13,lit]])
    arch(C,176,w,51+w*1.5,color);
  for(const s of [-1,1]){
    for(let j=0;j<10;j++){
      const t=j/10;
      diamond(C+s*R(33*(1-t*t)),153-R(84*t),2,t%0.2===0?sun:tile[5]);
    }
    shaft(C+s*30,176,5,57,p);rim(C+s*30-7,115,15,6,p);
    rim(C+s*30-7,166,15,10,p);fill(C+s*30-1,123,2,41,gold);
    for(let j=0;j<3;j++)rim(C+s*30-8-j,169+j*3,17+j*2,4,p);

  }
  finial(C,58,19);rosette(C,72,12,gold,ink,tile[4]);star(C,72,5,lit);
  for(let j=0;j<6;j++)rim(176-j*2,164+j*3,49+j*4,4,p);
  glow(C,142,60,'#ff7539',.55);glow(C,156,30,sun,.69);
}
function tree(x,b,s){
  const branch=(x,y,len,a,n)=>{
    let u=x+cos(a)*len,v=y-sin(a)*len;
    line(x,y,u,v,ink,n*2+1);line(x,y,u,v,'#652d50',n+1);
    line(x,y,u,v,'#ac4461',1);
    if(n<=1){bush(R(u),R(v),13+int(10),8+int(7),blossom);return}
    branch(u,v,len*.79,a+rand()*.9,n-1);
    branch(u,v,len*.83,a-rand()*.85,n-1);
  };
  branch(x,b,29,PI/2+s*.42,5);
  for(let i=0;i<90;i++)fill(x+int(80)-40,b-int(44)-44,2,1,pick(blossom.slice(3)));
}
function nightFloor(){
  const p=nightStone;
  // Landing, lower parapet and the two side walks.
  paving(0,256,W,112,['#24234c','#44416c','#484671','#474670','#61588b']);
  for(let y of [256,337]){
    fill(0,y,W,3,p[0]);fill(0,y,W,1,p[5]);
    for(let i=8;i<W;i+=16)diamond(i,y+1,2,gold);
  }
  for(const s of [-1,1]){
    const x=C+s*128;
    rim(x-29,222,59,34,p);fill(x-27,225,55,32,p[2]);
    rosette(x,235,16,p[0],p[3],gold);
    for(let j=0;j<3;j++)rim(x-23-j*2,246+j*4,47+j*4,5,p);
    for(const a of [-1,1])lantern(x+a*22,253,true);
    for(let j=0;j<3;j++)bush(C+s*(165+14*j),330-j*10,21,18,leaves);
    tree(C+s*185,309,-s);
    for(let j=0;j<4;j++)bush(C+s*(178+j*7),215+int(24),18,12,blossom);
    bush(C+s*180,304,15,9,leaves);
    for(let i=0;i<7;i++)fill(C+s*(156+i*4),245+i*2,2,1,rose[3]);
    for(let j=0;j<5;j++)bush(C+s*(184-j*26),357+int(10),22,15,leaves);
    for(let j=0;j<6;j++)bush(C+s*(174-j*24),368,20,10,blossom);
    lantern(C+s*48,334,true);
    lantern(C+s*48,269,true);
  }
  for(const s of [-1,1]){
    let x=C+31*s;
    fill(x-2,259,5,109,ink);fill(x-1,259,3,109,p[4]);
    for(let i=264;i<H;i+=8)diamond(x,i,1,sun);
  }
  for(let i=0;i<56;i++)fill(int(W),262+int(73),2,1,pick([rose[2],rose[3],p[4]]));
  rosette(C,298,27,p[1],p[3],p[4]);rosette(C,298,18,p[5],p[1],p[3]);
  star(C,298,11,gold);diamond(C,298,5,sun);
  for(const s of [-1,1]){
    glow(C+48*s,271,31,gold,.22);
    glow(C+48*s,313,30,gold,.23);
    glow(C+128*s,261,31,gold,.2);
  }
  for(let x of [104,136,264,296])rosette(x,297,7,p[2],p[4],p[1]);
}
function nightCourt(scene){
  skyline();
  wash(0,176,W,27,['#733975','#2d2860','#1a3a6e']);
  for(let i=0;i<350;i++)fill(int(W),176+int(27),1+int(6),1,pick(['#ffc37b55','#ff907522','#3515638a']));
  for(let i=0;i<46;i++){
    const x=7+int(W),y=130+int(21);
    fill(x,y,2,3,i%3?gold:'#e17475');
    if(i%3===0)glow(x,y,6,gold,.34);
  }
  gate();
  for(let s of [-1,1]){
    const x=C+s*128;
    tower(x,184,true);
    rim(x-24,178,49,12,nightStone);
    strip(x-24,181,49,tile);
    for(let i=0;i<3;i++)rim(x-28-i*2,189+i*4,56+i*4,5,nightStone);
    scene.mark(s<0?'Moon tower':'Star tower','tower',x-30,17,61,240,12+s*8,15,s<0?'qamar':'najm');
  }
  scene.mark('Gate of light','door',146,42,109,142,12,11,'gate');
  const reflected=layer();reflected.getContext('2d').drawImage(ctx.canvas,0,0);
  wash(0,201,W,60,['#342863','#255684','#189aa1']);
  for(let j=0;j<55;j++){
    ctx.globalAlpha=.75-j*.01;
    for(let i=0;i<W;i+=8){
      ctx.drawImage(reflected,i,199-j*2,8,1,i+int(6)-3,j+201,8,1);
    }
  }
  ctx.globalAlpha=1;
  for(let i=0;i<680;i++){
    let x=int(W),y=int(54)+201;
    fill(x,y,int(7)+1,1,A(C-x)<20?pick([gold,sun,'#ff8171']):pick(['#58eeee66','#12245977','#76b9ff65']));
  }
  // Cut back the water at the palace steps.
  ctx.drawImage(reflected,0,0,W,182,0,0,W,182);
  for(const s of [-1,1]){
    const x=C+s*128;
    ctx.drawImage(reflected,x-33,181,66,21,x-33,181,66,21);
    for(const j of [36,59,82]){
      const u=C+s*j;
      rim(u-10,171,21,31,nightStone);
      strip(u-10,176,21,tile);
      bush(u,170,13,6,leaves);
    }
  }
  for(let j=0;j<6;j++)rim(174-j*2,180+j*4,53+j*4,5,nightStone);
  glow(C,183,28,gold,.54);
  nightFloor();
  scene.mark('Watercourse','water',0,202,W,54);
  for(const s of [-1,1]){
    scene.mark('Flowering tree','tree',C+s*169-30,185,60,131);
    for(const y of [269,334])scene.mark('Bridge lamp','lamp',C+s*48-5,y-36,11,36);
    for(const j of [42,63])scene.mark('Cascade','water',C+s*j-6,185,13,25);
  }
}
function animateNight(scene,t){
  for(let i=0;i<42;i++){
    let v=sin(t*2+i*25);if(v>.46&&A((i*137)%400-C)>53)star((i*137)%400,5+(i*113)%76,v>.93?2:1,lit);
  }
  for(let j=0;j<4;j++){
    const x=[137,158,242,263][j];
    wash(x-6,185,13,25,[tile[3],tile[5],cobalt[4]]);
    for(let i=0;i<9;i++)fill(x-6+i*1.5,185+((t*33+i*i+j)%18),1,5,i%2?tile[6]:tile[4]);
    for(let i=0;i<28;i++)fill(x-10+(i*13%21),209+sin(i*31+t*6)*3,i%3+1,1,i%2?lit:tile[5]);
    glow(x,210,16,tile[4],.5);
  }
  for(let i=0;i<80;i++){
    const x=7+i*47%381,y=209+i*33%44;
    if(A(x-C)>98||sin(i+t*3)<0)continue;
    fill(x+sin(t*2+i)*5,y,i%5+1,1,i%4?tile[5]:lit);
  }
  for(let s of [-1,1]){
    const x=C+s*128,id=s<0?'qamar':'najm',on=scene.heard.has(id);
    oval(x,148,15,15,ink);oval(x,148,14,14,on?sun:gold);oval(x,148,13,13,ink);
    glow(x,148,28,on?gold:tile[5],.27+.1*sin(t*3));(s<0?moon:star)(x,148,10,on?lit:sun);
    if(on){
      glow(x,58,45,sun,.65);
      for(let i=0;i<16;i++)star(x+sin(i*43+t)*11,146-((i*11+t*39)%135),1,lit);
      for(let j=0;j<11;j++)diamond(x-s*j*10,265,1,sun);
    }
  }
  const n=Math.min(7,Math.floor((now-scene.opened)*6));
  for(let j=0;j<n;j++){
    let y=249-j*8;
    rim(176,y,49,9,nightStone);fill(182,y+1,37,6,cobalt[3]);
    for(let x of [180,220])fill(x,y,1,8,sun);diamond(C,y+3,3,gold);dot(C,y+3,lit);
    if(j===n-1&&n<7)glow(C,y,38,sun,.8);
  }
  for(let i=0;i<47;i++){
    let u=i*57%193, x=i%2?u:400-u, y=42+((i*89+t*8)%302);
    if(A(C-x)<46&&y>119)continue;
    const col=i%3?sun:rose[3];
    if(i%4===0)glow(x,y,6,gold,.65);
    fill(x,y,i%2+1,1,col);
  }
  for(let i=0;i<7;i++){
    let x=82+((i*103+t*5)%234),y=38+(i*53)%81+sin(t+i)*4;
    if(A(C-x)<51||A(x-143)<29&&y<74)continue;
    glow(x,y,13,gold,.45);fill(x-2,y-3,5,7,copper);fill(x-1,y-2,3,5,gold);fill(x-1,y,3,2,lit);
  }
  glow(C,146,43,sun,.23+.11*sin(t*2));
  if(scene.finished&&!lowMotion){
    for(let i=0;i<14;i++){
      const a=(t-scene.burst-i*.26)/5;
      if(a>0&&a<1)skyLantern(C+sin(i*34)*(60+a*137),222-a*235);
    }
  }
}
function skyLantern(x,y){
  glow(x,y,18,gold,.47);
  fill(x-4,y-5,9,10,copper);fill(x-3,y-6,7,12,rose[2]);
  fill(x-2,y-5,5,10,gold);fill(x-1,y-3,3,8,sun);fill(x-3,y+5,7,1,ink);dot(x,y+4,lit);
}
