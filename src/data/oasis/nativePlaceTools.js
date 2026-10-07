// Shared native-scale supports and safe routes; the caller owns district identity and art.
export const nativeArt=(id,asset,x,y,w=1,h=1,extra={})=>({id,kind:'native-art',asset,x,y,w,h,...extra});
export const nativeTable=(id,x,y,look='The papers and samples have a supported place.')=>({id,kind:'table',x,y,w:2,look});
export const surfaceItem=(id,asset,x,y,on,activity,extra={})=>({id,kind:'on-surface',asset,x,y,on,offset:0,activity,...extra});
export const nativeExit=(id,x,y,to,ax,ay,dir,extra={})=>({id,kind:'exit',x,y,solid:false,warp:{to,x:ax,y:ay,dir},...extra});
export const nativeDoor=(id,x,y,to,ax,ay)=>({id,kind:'doormat',x,y,solid:false,warp:{to,x:ax,y:ay,dir:'down'}});
export function nativePaths(w,h,paths){const a=Array.from({length:h},(_,y)=>Array.from({length:w},(_,x)=>x<2||y<2||x>=w-2||y>=h-2?'B':'.'));for(const[x,y,ww,hh]of paths)for(let dy=0;dy<hh;dy++)for(let dx=0;dx<ww;dx++)a[y+dy][x+dx]='p';return a.map(r=>r.join(''));}
