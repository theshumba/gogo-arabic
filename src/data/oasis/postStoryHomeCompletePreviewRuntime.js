import {continuingLifeIntegrationRootReducer,continuingLifeIntegrationValidate} from './continuingLifeIntegrationState.js';
import {continuingLifeAvailable} from './continuingLife.js';
import {continuingLifePlayerRoot} from './continuingLifeCommands.js';
import {CONTINUING_LIFE_IDS} from './continuingLifePlaces.js';
import {continuingLifeSnapshot} from './continuingLifePhysical.js';
import {continuingLifeBindRig,continuingLifeRender,continuingLifeDestroyRig} from './continuingLifeRender.js';
export const postStoryHomeRootReducer=continuingLifeIntegrationRootReducer;
export function postStoryHomeValidate(root,{demo=false}={}){const next=continuingLifeIntegrationValidate(root,{mode:demo?'demo':'normal'}),player=continuingLifePlayerRoot(next,demo);if(!demo&&(CONTINUING_LIFE_IDS[player.opening?.map]||player.continuingLife.revision>0)&&!continuingLifeAvailable(next,false))throw Error('The retained home requires the genuine eight pages, Scholar and played ending');return next;}
export function postStoryHomePhysical(scene,root,demo=false,hidden=false){if(hidden||root.time?.isPaused||scene?.worldStreamingBusy||scene?.worldStreamingDisposed||!CONTINUING_LIFE_IDS[scene?.map?.id])return null;const player=continuingLifePlayerRoot(root,demo);if(!continuingLifeAvailable(root,demo))return null;return continuingLifeSnapshot(scene,player,player.continuingLife);}
export function postStoryHomeBind(scene){scene.continuingLifeBase=scene.map;continuingLifeBindRig(scene);return{destroy(){continuingLifeDestroyRig(scene);}};}
export function postStoryHomeDraw(scene,root,demo=false){const p=continuingLifePlayerRoot(root,demo);return continuingLifeRender(scene,p.continuingLife,demo?root.demo?.professionDepth:root.professionDepth);}
