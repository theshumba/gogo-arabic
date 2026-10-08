// Shared native-scale supports and safe routes; the caller owns district identity and art.
export const nativeArt=(id,asset,x,y,w=1,h=1,extra={})=>({id,kind:'native-art',asset,x,y,w,h,...extra});
export const nativeTable=(id,x,y,look='The papers and samples have a supported place.')=>({id,kind:'table',x,y,w:2,look});
export const surfaceItem=(id,asset,x,y,on,activity,extra={})=>({id,kind:'on-surface',asset,x,y,on,offset:0,activity,...extra});
export const nativeExit=(id,x,y,to,ax,ay,dir,extra={})=>({id,kind:'exit',x,y,solid:false,warp:{to,x:ax,y:ay,dir},...extra});
export const nativeDoor=(id,x,y,to,ax,ay)=>({id,kind:'doormat',x,y,solid:false,warp:{to,x:ax,y:ay,dir:'down'}});
export const nativeObjectSolid=object=>object.kind==='ledge'||object.kind.startsWith('fence-')||object.solid!==false&&!object.on&&!object.ground&&!object.wall&&object.kind!=='channel';
// The same object footprints used by compiled placement collision, without a save/module cycle.
export function nativeSpaceBlocked(space,x,y){
 if(!space||!Number.isInteger(x)||!Number.isInteger(y)||x<0||y<0||x>=space.w||y>=space.h||['#','B','~'].includes(space.ground[y][x]))return true;
 if(space.objects.some(o=>o.doors?.some(d=>d.to&&d.x===x&&d.y===y)))return false;
 return space.objects.some(o=>nativeObjectSolid(o)&&x>=o.x&&y>=o.y&&x<o.x+(o.w||1)&&y<o.y+(o.h||1));
}
export function nativePaths(w,h,paths){const a=Array.from({length:h},(_,y)=>Array.from({length:w},(_,x)=>x<2||y<2||x>=w-2||y>=h-2?'B':'.'));for(const[x,y,ww,hh]of paths)for(let dy=0;dy<hh;dy++)for(let dx=0;dx<ww;dx++)a[y+dy][x+dx]='p';return a.map(r=>r.join(''));}
