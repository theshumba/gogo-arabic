import assert from 'node:assert/strict';
import {viteOverlayPlugin} from './continuingLifeNativeHostCompositionGraph.mjs';
// Exact Vite7.3.1 htmlProxyRE from its installed html-inline-proxy plugin. The HTML owner is still resolved physically first.
export const HTML_PROXY=/[?&]html-proxy=?(?:&inline-css)?(?:&style-attr)?&index=(\d+)\.(?:js|css)$/;
export function continuingLifeNativeCompileVirtualWrap(overlay){
 assert.equal(typeof overlay.resolveId,'function');const original=overlay.resolveId;
 return {...overlay,async resolveId(source,importer,options){
  // Vite/CommonJS NUL-owned IDs were already delegated by the old resolver. Preserve that exact path.
  if(source.startsWith('\0'))return original.call(this,source,importer,options);
  const at=source.indexOf('?');if(at<0)return original.call(this,source,importer,options);
  const physical=source.slice(0,at),suffix=source.slice(at),owner=importer?.split('?')[0];
  if(HTML_PROXY.test(source)){
   assert(/\.(?:html|htm)$/.test(physical),'Only a real declared HTML owner can have a Vite HTML proxy');const selected=await original.call(this,physical,owner,options);
   if(selected)assert.equal(typeof selected,'string');return null; // Vite now resolves/loads its own cached inline JS/CSS proxy.
  }
  // Real queried modules still pass through the original exact sparse overlay. Never bypass them just because a query exists.
  const selected=await original.call(this,physical,owner,options);if(selected===null||selected===undefined)return selected;assert.equal(typeof selected,'string');return selected+suffix;
 }};
}
export async function continuingLifeNativeCompileVirtualOverlay(applied,override){return continuingLifeNativeCompileVirtualWrap(await viteOverlayPlugin(applied,override));}
