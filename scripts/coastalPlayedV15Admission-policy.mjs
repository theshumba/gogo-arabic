// A prepared source declaration is not a genuine whole or cohort.
import fs from 'node:fs';import path from 'node:path';import assert from 'node:assert/strict';
import {ROOT,NS,sha,KEYBOARD,ROLE_VERSIONS} from './coastalPlayedV15Admission-baseline.mjs';
import {v13ManifestMap,v13EntryMap} from './coastalPlayedV13Admission-policy.mjs';
export const V15_POLICY={file:NS+'/preparation15/policy.json'},V15_DERIVATIVES={file:NS+'/preparation15/derivatives.json'},V15_TRAVEL_CONNECTION={file:NS+'/Travel/source-connection.json'};
export function ownReference(ref){const bytes=fs.readFileSync(path.join(ROOT,ref.file));return {...ref,sha256:sha(bytes)};}
export function v15PreparedSync(){const p=JSON.parse(fs.readFileSync(path.join(ROOT,V15_POLICY.file)));assert.equal(p.sourceOnly,true);assert.deepEqual(p.requiredRoleVersions,ROLE_VERSIONS);assert.deepEqual(p.keyboardReady,KEYBOARD);assert.equal(p.normalWholeVersion,15);assert.equal(p.actualParents,0);assert.equal(p.actualCohort,false);assert(p.correctionReady.file.startsWith('.local/boatyardKeyboardTrialFrameContinuation/'));assert.equal(p.wholePredicate.synchronous,true);return p;}
export function v15ManifestMap(){return {...v13ManifestMap(),15:v15PreparedSync().declaration};}
export function v15EntryMap(){return {...v13EntryMap(),15:v15PreparedSync().entry};}
