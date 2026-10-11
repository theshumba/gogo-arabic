const activeRenderers=new Set(),pendingDisposals=new Set();
let disposalFailure=null;
// Own Phaser instance only. Never touch an owner's browser or global media/listening settings.
export function createWorldStreamingLifecycle({target=window,createGame,disposeGame,stopMedia,onGame=()=>{},onFailure=()=>{}}) {
  let game=null,removed=false,visible=true,epoch=0,disposing=Promise.resolve();
  const close=()=>{
    epoch++;if(!game)return disposing;
    const previous=game;game=null;activeRenderers.delete(previous);onGame(null);try{stopMedia();}catch(error){onFailure(error);}
    // A fresh renderer is never constructed until the previous Phaser DESTROY event has actually fired.
    try{disposing=Promise.resolve(disposeGame(previous));}catch(error){disposing=Promise.reject(error);}
    pendingDisposals.add(disposing);
    disposing.then(()=>pendingDisposals.delete(disposing),error=>{pendingDisposals.delete(disposing);disposalFailure=error;onFailure(error);});
    disposing.catch(()=>{});return disposing;
  };
  const open=async()=>{
    const generation=epoch;try{await disposing;await Promise.all([...pendingDisposals]);if(disposalFailure)throw disposalFailure;if(removed||!visible||game||generation!==epoch)return;if(activeRenderers.size)throw Error('Another managed renderer must finish disposal before this place opens');game=createGame();activeRenderers.add(game);onGame(game);}catch(e){onFailure(e);}
  };
  const hide=()=>{visible=false;close();},show=()=>{visible=true;open();};
  target.addEventListener('pagehide',hide);target.addEventListener('pageshow',show);open();
  return {game:()=>game,dispose(){if(removed)return disposing;removed=true;visible=false;target.removeEventListener('pagehide',hide);target.removeEventListener('pageshow',show);return close();}};
}
export async function worldStreamingDisposeOpeningGame(instance) {
  const scene=instance.scene.getScene('OpeningScene');
  if(scene)scene.worldStreamingDisposed=true;
  // Gate.destroy aborts loader/File callbacks synchronously before awaiting and removes only managed textures.
  try{await scene?.worldStreaming?.destroy();}finally{
    scene?.shutdown();
    await new Promise(resolve=>{instance.events.once('destroy',resolve);instance.destroy(true,false);});
  }
}
export function worldStreamingGameConfig(config,host) {
  if(!host)throw Error('Actual streaming host is required');
  const before=config.callbacks?.preBoot;
  return {...config,callbacks:{...config.callbacks,preBoot(game){before?.(game);game.registry.set('worldStreamingOpeningHost',host);}}};
}
