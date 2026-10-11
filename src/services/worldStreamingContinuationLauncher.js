// Use GameLayout's actual ref. Missing/unmounted games reject before dynamic scene import or registration.
export function createWorldStreamingContinuationLauncher({getGame,loadScene,canUse,context}){
 if([getGame,loadScene,canUse,context].some(f=>typeof f!=='function'))throw Error('Actual connected activity launcher is missing');
 let revision=0,disposed=false;
 return {
  dispose(){disposed=true;revision++;},
  async launch(data){
   const game=getGame(),world=game?.scene.getScene('WorldScene'),stamp=context(),epoch=++revision;
   if(disposed||!world?.worldStreamingContinuation||!canUse(data,stamp))throw Error('Actual connected tracing activity is unavailable');
   const Scene=await loadScene();
   if(disposed||epoch!==revision||getGame()!==game||context()!==stamp||!canUse(data,stamp))throw Error('Connected tracing launch changed');
   if(world.sceneStackManager.isInBuilding)world.sceneStackManager.popScene();
   if(!game.scene.getScene('CalligraphyScene'))game.scene.add('CalligraphyScene',Scene,false);
   return world.sceneStackManager.pushScene('CalligraphyScene',data);
  }
 };
}
