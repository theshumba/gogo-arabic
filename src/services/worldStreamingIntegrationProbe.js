// Read-only actual POST_RENDER/lifetime observer. Declared RGBA totals are never heap/GPU/RSS.
export function installWorldStreamingIntegrationProbe(game,target=globalThis.window){
 if(!game||!target)throw Error('Actual owned native renderer required');let closed=false,dropped=0,lastSample=-Infinity,lastMap=null;const rows=[];
 const record=row=>{if(rows.length===1024){rows.shift();dropped++;}rows.push({...row,monotonicMs:performance.now()});};
 const inspect=()=>{if(closed)return null;const scene=game.scene.getScene('OpeningScene'),stream=scene?.worldStreaming;return stream?.inspect?{map:scene.map?.id,sceneActive:scene.sys.isActive(),stream:stream.inspect(),models:scene.nativeRuntimeEditionHost.modelLifetime(),actualVisibleKeys:[...new Set((scene.displays||[]).filter(d=>d.visible&&d.texture).map(d=>d.texture.key))].sort()}:null;};
 const draw=()=>{const map=game.scene.getScene('OpeningScene')?.map?.id,at=performance.now();if(map===lastMap&&at-lastSample<1000)return;const snapshot=inspect();lastMap=map;lastSample=at;if(snapshot?.sceneActive&&snapshot.stream.current?.map===snapshot.map)record({type:'actual-postrender-native-stream',snapshot});};
 const finish=()=>{if(closed)return;closed=true;game.events.off('postrender',draw);queueMicrotask(()=>record({type:'actual-renderer-destroy',canvasAttached:Boolean(game.canvas?.isConnected),rendererPresent:Boolean(game.renderer),loopRunning:Boolean(game.loop?.running)}));};
 game.events.on('postrender',draw);game.events.once('destroy',finish);
 target.__WORLD_STREAMING_INTEGRATION__={snapshot:()=>({closed,dropped,rows:rows.slice(),current:inspect(),limits:'Declared source texture/URL ledger only; no JS/GPU/RSS/human-duration claim'})};
 return {close:finish};
}
