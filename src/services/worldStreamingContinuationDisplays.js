// Actual source dimensions include scene-owned Text canvas allocations; menu/loader idle alone proves nothing.
export function worldStreamingContinuationDisplays(scene,receipt,{generatedBytes=8*1024*1024,generatedEntries=128}={}){
 const allowed=new Set(receipt.keys),generated=new Map();
 for(const object of scene.children.list){
  if(!object.texture)continue;
  const texture=object.texture,key=texture.key,source=texture.source?.[0];
  if(object.visible===false&&key==='__DEFAULT')continue;
  if(allowed.has(key)){
   if(!object.frame||!texture.frames[object.frame.name])throw Error('Actual activity frame is absent');continue;
  }
  const text=object.type==='Text'&&object.canvas&&source?.image===object.canvas&&object.scene===scene;
  const panelSize=key==='panel-tooltip'?32:48;
  const panel=/^panel-(dark|parchment|red|tooltip)$/.test(key)&&source?.width===panelSize&&source?.height===panelSize;
  const dust=key==='particle-dust'&&source?.width===8&&source?.height===8;
  if(!text&&!panel&&!dust)throw Error('Actual activity display escaped its finite closure: '+key);
  if(!Number.isSafeInteger(source?.width)||!Number.isSafeInteger(source?.height)||source.width<1||source.height<1)throw Error('Generated activity canvas dimensions are invalid');
  generated.set(key,source.width*source.height*4);
 }
 const bytes=[...generated.values()].reduce((n,b)=>n+b,0);
 if(bytes>generatedBytes||generated.size>generatedEntries)throw Error('Generated activity display budget exceeded');
 return {generatedBytes:bytes,generatedEntries:generated.size};
}
