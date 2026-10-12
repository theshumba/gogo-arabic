// Only the final frozen dependency may populate this packet's source identities.
import fs from 'node:fs';import path from 'node:path';import assert from 'node:assert/strict';
import {ROOT,NS,sha} from './coastalPlayedV13Admission-baseline.mjs';
import {v13PendingDependency} from './coastalPlayedV13Admission-versions.mjs';
import {v12BindingsSync,v12ManifestMap,v12EntryMap} from './coastalPlayedV12Admission-policy.mjs';
export const V13_ADMISSION_POLICY={file:NS+'/admission-v1/policy.json',sha256:'8d470870545abeee9080d1ad26eacb648466eacfae34fefdb05bb25bee84b9cd'};
export const V13_DERIVATIVES={file:NS+'/candidates-v1/derivatives.json',sha256:'0140a57e4f17a9d23402b67e3c98aa6e686dbe733409574ed36f81d57369327c'};
export const V13_DRIVER_BINDINGS={file:NS+'/driver-bindings.json',sha256:'a14692dfbf542df27016f0193cc78fe17736735a4ae89cbe097e0eb4e25c696e'};
export function v13BindingsSync(){const old=v12BindingsSync();if(!/^[a-f0-9]{64}$/.test(V13_DRIVER_BINDINGS.sha256))return {sourceOnly:true,newVersionsEligible:false,dependencies:{...old.dependencies,13:v13PendingDependency}};const b=fs.readFileSync(path.join(ROOT,V13_DRIVER_BINDINGS.file));assert.equal(sha(b),V13_DRIVER_BINDINGS.sha256);const p=JSON.parse(b);assert.equal(p.sourceOnly,true);assert.equal(p.newVersionsEligible,true);for(const v of[11,12])assert.deepEqual(p.dependencies[v],old.dependencies[v]);assert.equal(p.dependencies[13].status,'frozen');assert.equal(p.dependencies[13].version,13);return p;}
export function v13ManifestMap(){const m=v12ManifestMap(),b=v13BindingsSync();if(b.dependencies[13].status==='frozen')m[13]=b.dependencies[13].manifest;return m;}
export function v13EntryMap(){const m=v12EntryMap(),b=v13BindingsSync();if(b.dependencies[13].status==='frozen')m[13]=b.dependencies[13].entry;return m;}
