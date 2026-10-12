import fs from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
export const ROOT=path.resolve(path.dirname(new URL(import.meta.url).pathname),'..');
export const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
export const ACCESS='src/services/nativeRuntimeEditionAccess.js';
export const ACCESS_SHA='e75e9836d1882e0e979a5e239158ef94480a4eb4cdbca1e7538e5494b5153c07';
export const BASE_COHORT={path:'.local/nativeRestoreIntegration/root-preparations/root-native-restore-v2-20261012T031932Z/nativeStreamingApplication-cohort.json',sha256:'f8b4ef585ae6c167b87190b24eeb2528b621ffd3fd91d1e8c23478cebb480369'};
export const BASELINE={path:'.local/nativeRestoreIntegration/baseline.json',sha256:'4a754ae59fbb657d510f7e58c1502be850409d95b8165e6015593f068ef417d1'};
export async function pin(row){const bytes=await fs.readFile(path.resolve(ROOT,row.path));assert.equal(sha(bytes),row.sha256,row.path);return bytes;}
export function nativeSavedRouteContinuationCandidate(original){
 assert.equal(sha(Buffer.from(original)),ACCESS_SHA,'Use the exact retained native access implementation');
 const before="  const visited = new Set(['bedroom']), pending = ['bedroom'];";
 const after="  // A valid restored place also anchors physical travel; every original portal guard still applies.\n  const roots = ['bedroom'];\n  if (edition.maps[state.opening?.map] && state.opening.map !== 'bedroom') roots.push(state.opening.map);\n  const visited = new Set(roots), pending = [...roots];";
 assert.equal(original.split(before).length,2);
 return {candidate:original.replace(before,after),edits:[{before,after,label:'Traverse from the valid restored map as well as the original bedroom, retaining all portal guards'}]};
}

