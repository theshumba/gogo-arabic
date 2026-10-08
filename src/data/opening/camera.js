// Keep the walkable view above the current guidance card at native pixel zoom.
export function openingCameraFocus(map,position,width,height,zoom,insetBottom=0){
 const inset=Math.max(0,Math.min(height-zoom*64,insetBottom));
 const visibleWidth=width/zoom,visibleHeight=(height-inset)/zoom;
 const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));
 return {
  x:map.width*16<visibleWidth?map.width*8:clamp(Math.round(position.x*16)+8,visibleWidth/2,map.width*16-visibleWidth/2),
  y:(map.height*16<visibleHeight?map.height*8:clamp(Math.round(position.y*16)+8,visibleHeight/2,map.height*16-visibleHeight/2))+inset/(2*zoom),
 };
}
