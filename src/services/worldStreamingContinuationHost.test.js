// Installed Phaser LoaderPlugin/SceneManager/Systems with explicit source fixtures. No browser, GPU, image decode or player acceptance.
import {describe,it,expect,vi,afterEach} from 'vitest';
import {createRequire} from 'node:module';
import {webcrypto} from 'node:crypto';
import {createWorldStreamingContinuationHost} from './worldStreamingContinuationHost.js';
import {createWorldStreamingCache} from './worldStreamingCache.js';
import {worldContentPacksSHA,worldContentPacksStableJSON} from './worldContentPacksManifest.js';
import {worldStreamingContinuationLaunch} from './worldStreamingContinuationScene.js';
const require=createRequire(import.meta.url),LoaderPlugin=require('phaser/src/loader/LoaderPlugin.js'),SceneManager=require('phaser/src/scene/SceneManager.js'),EventEmitter=require('eventemitter3');
Object.defineProperty(globalThis,'crypto',{value:webcrypto,configurable:true});
afterEach(()=>vi.useRealTimers());
const cohort='a'.repeat(64);
async function fixture(extra={}){
 const manifestBody={schema:1,id:'continuation:calligraphy:alif',sourceCohort:cohort,activity:{kind:'calligraphy',id:'alif'},assets:[],nativeRows:[]};
 const manifest={...manifestBody,version:await worldContentPacksSHA(new TextEncoder().encode(worldContentPacksStableJSON(manifestBody)))};
 const textures={exists:()=>false,remove:vi.fn()},game={textures,config:{loaderMaxParallelDownloads:32,loaderLocalScheme:['file://'],loaderImageLoadType:'XHR'},scene:{}};
 const world={children:{list:[]},game,textures,frozen:false,worldStreamingBusy:false,sys:{game,settings:{loader:{}},cache:{},textures,events:new EventEmitter()}};world.load=new LoaderPlugin(world);
 const cache=createWorldStreamingCache({textures}),pin=Symbol('old-world');cache.pin(pin,[]);
 let stamp='reader:normal:actual-revision',generation=0;
 const host={cache,sourceCohort:cohort,current:{pin,receipt:{map:'source-fixture-world',keys:[]}},context:()=>stamp,generation:()=>generation,canEnter:()=>true,readBytes:vi.fn(),cancel(){generation++;},transition:vi.fn(async()=>({sourceFixture:true})),async destroy(){cache.unpin(pin);cache.clear();host.current=null;},onFailure:vi.fn()};
 const select=vi.fn(async()=>manifest),activity=createWorldStreamingContinuationHost({host,world,context:()=>stamp,canUse:()=>true,selectActivity:select,...extra});
 return {host,world,activity,select,manifest,setContext:x=>stamp=x};
}
describe('Continuation bounded actual loader/lifecycle contracts',()=>{
 it('requires real loader COMPLETE before activity launch, then retains world authority through return',async()=>{const e=await fixture(),stop=vi.fn();let ticket;
 const result=await e.activity.enter('CalligraphyScene',{letterId:'alif'},t=>{ticket=t;expect(t.receipt.loaderComplete).toBe(true);expect(e.world.load.isLoading()).toBe(false);t.ready({game:e.world.game,textures:e.world.textures});return stop;});
 expect(result).toMatchObject({sceneReady:true,grantsLearning:false});const current=e.activity.current;expect(e.host.current.receipt.map).toBe('source-fixture-world');expect(e.world.frozen).toBe(true);e.activity.leave(current.scene);expect(stop).toHaveBeenCalledTimes(1);expect(e.world.frozen).toBe(false);expect(()=>ticket.assertCurrent()).toThrow('changed');expect(e.host.readBytes).not.toHaveBeenCalled();});
 it('rejects absent authority before any selection, network or launch',async()=>{const e=await fixture({canUse:()=>false}),launch=vi.fn();await expect(e.activity.enter('CalligraphyScene',{},launch)).rejects.toThrow('unavailable');expect(e.select).not.toHaveBeenCalled();expect(e.host.readBytes).not.toHaveBeenCalled();expect(launch).not.toHaveBeenCalled();});
 it('bounds a selector which never resolves and restores the usable world',async()=>{vi.useFakeTimers();const e=await fixture({selectActivity:()=>new Promise(()=>{}),timeoutMs:30}),job=e.activity.enter('CalligraphyScene',{letterId:'alif'},vi.fn()),rejected=expect(job).rejects.toThrow('cancelled');await vi.advanceTimersByTimeAsync(31);await rejected;await e.activity.waitIdle();expect(e.world.frozen).toBe(false);expect(e.world.worldStreamingBusy).toBe(false);expect(e.host.current).not.toBeNull();});
 it('rolls back failed native create and never accepts stale later readiness',async()=>{const e=await fixture(),stop=vi.fn();let ticket;const rejected=expect(e.activity.enter('CalligraphyScene',{letterId:'alif'},t=>{ticket=t;t.fail(Error('Actual drawing failed'));return stop;})).rejects.toThrow('drawing failed');await rejected;expect(stop).toHaveBeenCalledTimes(1);expect(e.activity.current).toBeNull();ticket.ready({game:e.world.game,textures:e.world.textures});expect(e.activity.current).toBeNull();expect(e.world.frozen).toBe(false);});
 it('does not accept a scene belonging to another renderer',async()=>{const e=await fixture(),stop=vi.fn();await expect(e.activity.enter('CalligraphyScene',{letterId:'alif'},t=>{t.ready({game:{},textures:e.world.textures});return stop;})).rejects.toThrow('another renderer');expect(stop).toHaveBeenCalledTimes(1);});
 it('joins pending cancellation before frozen cache destruction and makes repeated disposal harmless',async()=>{const e=await fixture({selectActivity:()=>new Promise(()=>{})}),job=e.activity.enter('CalligraphyScene',{letterId:'alif'},vi.fn()),rejected=expect(job).rejects.toThrow('cancelled');await e.host.destroy();await rejected;expect(e.host.current).toBeNull();expect(e.activity.current).toBeNull();e.activity.dispose();expect(e.world.frozen).toBe(false);});
 it('returns to the real prior world before allowed travel and rejects disallowed travel without stopping',async()=>{const e=await fixture(),stop=vi.fn();await e.activity.enter('CalligraphyScene',{letterId:'alif'},t=>{t.ready({game:e.world.game,textures:e.world.textures});return stop;});e.host.canEnter=()=>false;await expect(e.host.transition(e.world,'blocked',0,0)).rejects.toThrow('access');expect(stop).not.toHaveBeenCalled();e.host.canEnter=()=>true;await e.host.transition(e.world,'allowed',0,0);expect(stop).toHaveBeenCalledTimes(1);expect(e.world.frozen).toBe(false);});
 it('uses installed synchronous SceneManager stop and real shutdown before return, never queue-only texture eviction',()=>{
 const events=new EventEmitter(),scene={sys:{events,isTransitioning:()=>false,settings:{status:5},shutdown(){events.emit('shutdown');this.settings.status=8;}}},manager={getScene:()=>scene};manager.stop=(key)=>SceneManager.prototype.stop.call(manager,key);
 const resume=vi.fn(),world={frozen:false,sys:{isActive:()=>true},sceneStackManager:{depth:0,_stack:[]},scene:{key:'WorldScene',get:()=>scene,manager:{stop:manager.stop,resume},pause:vi.fn(),launch:vi.fn()}};
 const stop=worldStreamingContinuationLaunch(world,'CalligraphyScene',{}, {data:{letterId:'alif'}});stop();stop();expect(scene.sys.settings.status).toBe(8);expect(resume).toHaveBeenCalledTimes(1);expect(world.sceneStackManager._stack).toHaveLength(0);
 });
});
