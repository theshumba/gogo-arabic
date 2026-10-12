// Prepared metadata is not a cohort. Source identities are read from separately frozen references.
import fs from 'node:fs';import path from 'node:path';import assert from 'node:assert/strict';
import {ROOT,NS,sha,INSPECTOR,ROLE_VERSIONS} from './coastalPlayedV14Admission-baseline.mjs';
import {v13ManifestMap,v13EntryMap} from './coastalPlayedV13Admission-policy.mjs';
export const V14_POLICY={file:NS+'/preparation14/policy.json'},V14_DERIVATIVES={file:NS+'/preparation14/derivatives.json'},V14_TRAVEL_CONNECTION={file:NS+'/Travel/source-connection.json'};
export function ownReference(ref){const bytes=fs.readFileSync(path.join(ROOT,ref.file));return {...ref,sha256:sha(bytes)};}
export function v14PreparedSync(){const b=fs.readFileSync(path.join(ROOT,V14_POLICY.file)),p=JSON.parse(b);assert.equal(p.sourceOnly,true);assert.deepEqual(p.requiredRoleVersions,ROLE_VERSIONS);assert.deepEqual(p.inspectorReady,INSPECTOR);assert.equal(p.normalWholeVersion,14);assert.equal(p.actualParents,0);assert.equal(p.actualCohort,false);return p;}
export function v14ManifestMap(){return {...v13ManifestMap(),14:v14PreparedSync().declaration};}
export function v14EntryMap(){return {...v13EntryMap(),14:v14PreparedSync().entry};}
