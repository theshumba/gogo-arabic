// Final source bindings are populated only from genuinely frozen dependency receipts.
import fsSync from'node:fs';import path from'node:path';import assert from'node:assert/strict';
import{ROOT,NS,sha}from'./coastalPlayedV12Admission-baseline.mjs';import{v12PendingDependencies}from'./coastalPlayedV12Admission-versions.mjs';
import{V10_NORMAL_MANIFEST,V10_NORMAL_ENTRY,V10_NORMAL_V9_MANIFEST,V10_NORMAL_V9_ENTRY,V10_NORMAL_V8_MANIFEST,V10_NORMAL_V8_ENTRY,V10_PUBLIC_MANIFEST,V10_PUBLIC_ENTRY}from'./coastalPlayedV10Admission-policy.mjs';
export const V12_ADMISSION_POLICY={file:NS+'/admission-v1/policy.json',sha256:'7ebf09447f725511a6b33546c85c2ec4980ae3160f7a1000ddb0ace536b710c6'};
export const V12_DERIVATIVES={file:NS+'/candidates-v1/derivatives.json',sha256:'54c654b15b0c68af3a674f124f321a2171550cb7b52e9892c99708f8dd87becb'};
export const V12_DRIVER_BINDINGS={file:NS+'/driver-bindings.json',sha256:'d8e5e8e5b3c7ec9f840955a70e0bf1a5b20d0f4b4004b0e920f0b238d89ccb08'};
export function v12BindingsSync(){if(!/^[a-f0-9]{64}$/.test(V12_DRIVER_BINDINGS.sha256))return{sourceOnly:true,dependencies:v12PendingDependencies,newVersionsEligible:false};const b=fsSync.readFileSync(path.join(ROOT,V12_DRIVER_BINDINGS.file));assert.equal(sha(b),V12_DRIVER_BINDINGS.sha256);const p=JSON.parse(b);assert.equal(p.sourceOnly,true);assert.equal(p.newVersionsEligible,true);for(const v of[11,12]){assert.equal(p.dependencies[v].status,'frozen');assert.equal(p.dependencies[v].version,v);}return p;}
export function v12ManifestMap(){const b=v12BindingsSync(),m={10:V10_NORMAL_MANIFEST,9:V10_NORMAL_V9_MANIFEST,8:V10_NORMAL_V8_MANIFEST,6:V10_PUBLIC_MANIFEST};for(const v of[11,12])if(b.dependencies[v].status==='frozen')m[v]=b.dependencies[v].manifest;return m;}
export function v12EntryMap(){const b=v12BindingsSync(),m={10:V10_NORMAL_ENTRY,9:V10_NORMAL_V9_ENTRY,8:V10_NORMAL_V8_ENTRY,6:V10_PUBLIC_ENTRY};for(const v of[11,12])if(b.dependencies[v].status==='frozen')m[v]=b.dependencies[v].entry;return m;}
