// Preserve the earlier earned Pass parents and run this source cohort separately.
import path from 'node:path';
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {readCompletedNormalCheckpoint,normalEvidenceDir} from './normal-evidence-paths.mjs';

const profile=process.env.GOGO_PROFILE||'reader';
const evidenceRoot=path.resolve(process.env.GOGO_EVIDENCE_ROOT||'');
assert(evidenceRoot.includes('/mountain-pass-current-normal-reruns/evidence'));
const prior=JSON.parse(await readCompletedNormalCheckpoint('mountain-shelter',profile));
assert.equal(prior.opening.profile,profile);
assert(prior.opening.facts.mountainShelterPassed&&prior.opening.facts.mountainWeatherPassed&&prior.opening.facts.campMasterPassed);
assert.equal(prior.oasisJourney.campaign.pages.length,5);
const out=normalEvidenceDir('mountain-pass',profile);
assert.equal(await fs.access(out).then(()=>true,()=>false),false,'Use a new actual journey directory');
await import('./record-mountain-pass-normal.mjs');
process.env.GOGO_BASE_URL=process.env.GOGO_PASS_UPSTREAM||'http://127.0.0.1:3178';
await import('./verify-mountain-pass-camp-return.mjs');
console.log(JSON.stringify({profile,actualCurrentPassAndCampReturnCompleted:true,originalEarnedParentsPreserved:true,quiet:true}));
