// Canonical horizontal coordinates are x (east), n (north), in metres.
export const PLAYER_RADIUS=.25;
const inRect=(x,n,a,b,c,d)=>x>=a&&x<=c&&n>=b&&n<=d;
export function surface(x,n){
  if(inRect(x,n,-6.02,-13.4,-3.98,-9))return .33+.55*Math.cos((n+11.2)/4.4*Math.PI);
  if(inRect(x,n,7.25,.04,11.75,2.16))return .33+.55*Math.cos((x-9.5)/4.5*Math.PI);
  if(inRect(x,n,7.2,7.51,11.8,9.49))return 1.4+.25*Math.sin((x-7.2)/4.6*Math.PI);
  if(inRect(x,n,-2.84,3.96,.84,6.4))return Math.min(1.44,Math.max(.03,(Math.floor((n-3.96)/.28)+1)*.16));
  if(inRect(x,n,-18.8,-15.3,18.8,-12.96))return .04;
  if(inRect(x,n,-18.65,-9.3,7.55,5.55))return .10;
  if(inRect(x,n,11.4,-9.3,17.6,5.55))return .04;
  if(inRect(x,n,-17.75,5.7,7.5,21.2)||inRect(x,n,11.45,5.7,17.6,20.8))return 1.4;
  return null;
}
export function collides(x,n,h,colliders,gateOpen=true,r=PLAYER_RADIUS){
  if(!gateOpen&&inRect(x,n,7.15-r,7.3-r,7.55+r,9.7+r))return true;
  for(const c of colliders){
    if(h+1.5<c.base||h>=c.top+.08)continue;
    if(c.type==='circle'){if(Math.hypot(x-c.x,n-c.n)<c.r+r)return true;}
    else {const qx=Math.max(c.x-c.w/2,Math.min(x,c.x+c.w/2)),qn=Math.max(c.n-c.d/2,Math.min(n,c.n+c.d/2));if(Math.hypot(x-qx,n-qn)<r)return true;}
  }
  return false;
}
export function walkable(x,n,colliders,gateOpen=true,r=PLAYER_RADIUS){
  const h=surface(x,n);if(h===null||collides(x,n,h,colliders,gateOpen,r))return false;
  // Footprint clearance at bank edges; bridge rails are part of the surface contract.
  for(const [dx,dn] of [[r,0],[-r,0],[0,r],[0,-r]])if(surface(x+dx,n+dn)===null)return false;
  return true;
}
export function move(state,dx,dn,colliders,gateOpen){
  const sub=Math.max(1,Math.ceil(Math.hypot(dx,dn)/.09));let blocked=false;
  for(let i=0;i<sub;i++){
    for(const axis of ['x','n']){
      const next={x:state.x,n:state.n};next[axis]+=(axis==='x'?dx:dn)/sub;
      const h=surface(next.x,next.n);
      if(h!==null&&Math.abs(h-state.h)<.37&&walkable(next.x,next.n,colliders,gateOpen)){state[axis]=next[axis];state.h=h;}
      else blocked=true;
    }
  }
  return blocked;
}
class Heap{
  constructor(){this.a=[]}push(p){let i=this.a.push(p)-1;while(i){const j=(i-1)>>1;if(this.a[j].f<=p.f)break;this.a[i]=this.a[j];i=j;}this.a[i]=p;}
  pop(){const out=this.a[0],last=this.a.pop();if(this.a.length){let i=0;while(i*2+1<this.a.length){let j=i*2+1;if(j+1<this.a.length&&this.a[j+1].f<this.a[j].f)j++;if(this.a[j].f>=last.f)break;this.a[i]=this.a[j];i=j;}this.a[i]=last;}return out;}
}
export function findPath(from,to,colliders,gateOpen=true){
  const step=.4,minX=-19,minN=-16,w=95,height=95;
  const grid=(x,n)=>[Math.round((x-minX)/step),Math.round((n-minN)/step)];
  const pos=(i,j)=>({x:minX+i*step,n:minN+j*step});
  const near=(q)=>{const [a,b]=grid(q.x,q.n);for(let r=0;r<=5;r++)for(let i=a-r;i<=a+r;i++)for(let j=b-r;j<=b+r;j++){if(r&&Math.max(Math.abs(i-a),Math.abs(j-b))!==r)continue;const p=pos(i,j);if(i>=0&&j>=0&&i<w&&j<height&&walkable(p.x,p.n,colliders,gateOpen))return [i,j];}return null;};
  const start=near(from),end=near(to);if(!start||!end)return [];
  const index=(i,j)=>j*w+i,goal=index(...end),s=index(...start),open=new Heap(),cost=new Map([[s,0]]),parent=new Map(),closed=new Set();
  open.push({i:start[0],j:start[1],f:0});let rounds=0;
  while(open.a.length&&rounds++<10000){
    const cur=open.pop(),id=index(cur.i,cur.j);if(closed.has(id))continue;
    if(id===goal){const out=[];let k=id;while(k!==s){out.push(pos(k%w,Math.floor(k/w)));k=parent.get(k);if(k===undefined)return [];}out.reverse();return out;}
    closed.add(id);const cp=pos(cur.i,cur.j),ch=surface(cp.x,cp.n);
    for(const [di,dj] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){
      const i=cur.i+di,j=cur.j+dj;if(i<0||j<0||i>=w||j>=height)continue;
      const ni=index(i,j);if(closed.has(ni))continue;const p=pos(i,j),h=surface(p.x,p.n);
      if(h===null||Math.abs(h-ch)>.50||!walkable(p.x,p.n,colliders,gateOpen))continue;
      if(di&&dj&&(!walkable(cp.x+di*step,cp.n,colliders,gateOpen)||!walkable(cp.x,cp.n+dj*step,colliders,gateOpen)))continue;
      const score=cost.get(id)+Math.hypot(di,dj);if(score>=(cost.get(ni)??Infinity))continue;
      cost.set(ni,score);parent.set(ni,id);open.push({i,j,f:score+Math.hypot(i-end[0],j-end[1])});
    }
  }
  return [];
}
