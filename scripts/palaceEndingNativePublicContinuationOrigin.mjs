// A Root-owned loopback preview is supplied. This wrapper creates no server and injects no faults.
import assert from 'node:assert/strict';
export async function withNativeEndingOrigin(run,{upstream}){const u=new URL(upstream);assert.equal(u.protocol,'http:');assert(['localhost','127.0.0.1','[::1]'].includes(u.hostname));return run({base:u.href.replace(/\/$/,''),control:null,hits:[]});}
