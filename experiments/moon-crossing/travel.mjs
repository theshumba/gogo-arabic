// Metres. Positive Y is up. The palace is north, along negative Z.
export const places={qamar:[-7.1,1.68],najm:[7.1,1.68],gate:[0,-15.24]};
export const clamp=(x,a,b)=>Math.min(b,Math.max(x,a));
export function allowed(x,z,open){
  if(z>=.32 && z<=10 && Math.abs(x)<=8.8){
    if(Math.abs(x)>8.35&&z>4.6)return false;
    if(z<.9&&Math.abs(x)>5.6)return false;
    for(const a of [2.35,4.9,8.64])if(Math.hypot(Math.abs(x)-a,z-.47)<.62)return false;
    return true;
  }
  if(!open)return false;
  if(z> -13.23)return Math.abs(x)<=1.38;
  return z>=-15.4&&Math.abs(x)<=5.8;
}
export function walk(state,dx,dz,open){
  const {x,z}=state;
  if(allowed(x+dx,z,open))state.x+=dx;
  if(allowed(state.x,z+dz,open))state.z+=dz;
  return Math.hypot(state.x-x,state.z-z);
}
// Keep the route off the coping and take the centre of the crossing in either direction.
export function path({x,z},u,v,open){
  if(!allowed(u,v,open))return [];
  const stops=[];
  if(z>=.32&&v>=.32){
    if(z<1.45)stops.push([x,1.55]);
    if(Math.abs(x)>8.28&&v>4.55)stops.push([Math.sign(x)*8,2.2]);
    if(Math.abs(u)>8.28&&z>4.55)stops.push([Math.sign(u)*8,2.2]);
    if(v<1.45)stops.push([u,1.55]);
  }else if(z>=.32){
    stops.push([x,Math.max(1.6,z)],[0,1.6]);if(v< -13.23)stops.push([0,-13.6]);
  }else if(v>=.32){
    if(z<=-13.23)stops.push([0,-13.6]);
    stops.push([0,1.6],[u,1.6]);
  }else if((z<=-13.23)!==(v<=-13.23))stops.push([0,-13.6]);
  return [...stops,[u,v]];
}
