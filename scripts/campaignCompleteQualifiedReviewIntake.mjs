// Append-only attributed claim intake. Never grants reviewer or release authority.
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import {PRODUCT, AUTHORITY, INPUT_LIMIT, safe, actual, pin, json, serialize, digest, capacity, FACETS, VERDICTS} from './campaignCompleteQualifiedReviewCore.mjs';

assert.equal(process.argv.length, 6, 'Supply exact descriptor path/SHA256 and local submission path/SHA256');
const descriptorRef = {path: process.argv[2], sha256: process.argv[3]}, submissionRef = {path: process.argv[4], sha256: process.argv[5]};
assert(/^\.local\/campaignCompleteQualifiedReview\/[A-Za-z0-9_-]+\/qualified-review-descriptor\.json$/.test(descriptorRef.path));
const startedAtUTC = new Date().toISOString(), producer = await actual('scripts/campaignCompleteQualifiedReviewIntake.mjs'), core = await actual('scripts/campaignCompleteQualifiedReviewCore.mjs');
const descriptor = await json(descriptorRef);
assert.equal(descriptor.product.sha256, PRODUCT.sha256); assert.equal(descriptor.sourceOnlyReviewerAuthority, false);
assert.equal(descriptor.intakeScript.sha256, producer.sha256, 'Use the exact sealed intake version');
assert(descriptor.producerDependencies.some(row => row.path === core.path && row.sha256 === core.sha256), 'Use the exact sealed core');
const packet = await json(descriptor.packet); assert.equal(packet.product.sha256, PRODUCT.sha256);
await pin(PRODUCT); await pin(packet.actualCompilerInputs); await pin(packet.sourceSet); await pin(packet.audioIndex);
const itemIndex = await json(packet.itemIndex); const byID = new Map(itemIndex.items.map(row => [row.id, row]));
const submissionText = await pin(submissionRef, true); assert(Buffer.byteLength(submissionText) <= 2097152, 'Submission byte bound');
const submission = JSON.parse(submissionText);
function keysOnly(value, allowed, label) {assert(value && typeof value === 'object' && !Array.isArray(value), label); for (const key of Object.keys(value)) assert(allowed.includes(key), 'Unsupported field in ' + label + ': ' + key);}
keysOnly(submission, ['schemaVersion','kind','binding','reviewer','reviewScope','decisions','attestation'], 'submission');
assert.equal(submission.schemaVersion, 1); assert.equal(submission.kind, 'local-review-claim-submission');
assert.deepEqual(submission.binding, descriptor.binding, 'Claims must bind the exact frozen packet/product/source/audio SHA256 tuple');
keysOnly(submission.reviewer, ['name','identityClaim','qualificationClaim','qualificationEvidence'], 'reviewer');
const text = (value, label, required = false, limit = 6000) => {assert(typeof value === 'string' && value.length <= limit && !value.includes('\0'), label); if (required) assert(value.trim().length, label + ' is required'); return value;};
text(submission.reviewer.name, 'Reviewer name', true, 300); text(submission.reviewer.identityClaim, 'Identity claim', true); text(submission.reviewer.qualificationClaim, 'Qualification claim', true);
assert(Array.isArray(submission.reviewer.qualificationEvidence) && submission.reviewer.qualificationEvidence.length <= 32);
const qualificationEvidence = [];
for (const row of submission.reviewer.qualificationEvidence) {
  keysOnly(row, ['path','sha256','bytes','description'], 'qualification evidence'); text(row.description, 'Evidence description', true);
  const ref = await actual(row.path); assert(ref.bytes <= 8388608, 'Qualification evidence size bound'); assert.equal(ref.sha256, row.sha256); if (row.bytes !== undefined) assert.equal(ref.bytes, row.bytes);
  qualificationEvidence.push({...ref, description: row.description, establishesIdentity: false, establishesQualification: false, verificationStatus: 'exact-local-bytes-recorded-claim-unverified'});
}
keysOnly(submission.reviewScope, ['facets','register','exclusions','method'], 'review scope');
text(submission.reviewScope.register, 'Exact reviewed register or subject', true); text(submission.reviewScope.method, 'Review method', true); text(submission.reviewScope.exclusions, 'Review exclusions');
assert(Array.isArray(submission.reviewScope.facets) && submission.reviewScope.facets.length > 0 && submission.reviewScope.facets.length <= FACETS.length);
for (const facet of submission.reviewScope.facets) assert(FACETS.includes(facet), 'Unknown scope facet');
assert(Array.isArray(submission.decisions) && submission.decisions.length > 0 && submission.decisions.length <= 512, 'Import one bounded batch of at most 512 decisions');
const decisionKeys = new Set(), normalized = [];
// Item/audio identities are extracted only from sealed packet JSONL artifacts.
const artifactRows = new Map();
async function detail(id) {
  if (artifactRows.has(id)) return artifactRows.get(id);
  if (!artifactRows.size) for (const ref of Object.values(packet.artifacts)) {
    const body = await pin(ref, true); assert(Buffer.byteLength(body) <= INPUT_LIMIT);
    for (const line of body.trim().split('\n')) {const row = JSON.parse(line); artifactRows.set(row.id, row);}
  }
  return artifactRows.get(id);
}
for (const row of submission.decisions) {
  keysOnly(row, ['itemID','contentSHA256','facets','verdict','corrections','notes','audioSHA256','audioAuditionClaim'], 'decision');
  const item = byID.get(row.itemID); assert(item, 'Unknown exact packet item: ' + row.itemID); assert.equal(item.contentSHA256, row.contentSHA256, 'Changed item content binding');
  assert(Array.isArray(row.facets) && row.facets.length > 0 && row.facets.length <= FACETS.length);
  assert.equal(new Set(row.facets).size, row.facets.length, 'Duplicate facets');
  for (const facet of row.facets) assert(item.facets.includes(facet) && submission.reviewScope.facets.includes(facet), 'Facet outside the exact item and declared scope');
  assert(VERDICTS.includes(row.verdict), 'Unknown scoped verdict'); text(row.notes, 'Decision notes');
  keysOnly(row.corrections, ['arabic','literalEnglishMeaning','acceptableAnswers'], 'corrections');
  for (const key of ['arabic','literalEnglishMeaning']) if (row.corrections[key] !== null) text(row.corrections[key], 'Correction ' + key);
  assert(Buffer.byteLength(JSON.stringify(row.corrections.acceptableAnswers)) <= 32768, 'Acceptable-answer proposal bound');
  const key = row.itemID + '@' + [...row.facets].sort().join('|'); assert(!decisionKeys.has(key), 'Duplicate item and exact facets within a batch'); decisionKeys.add(key);
  assert(typeof row.audioAuditionClaim === 'boolean');
  if (row.facets.includes('voice-and-pronunciation')) {
    const full = await detail(row.itemID), expected = full.audio?.sha256 ?? (/\.(wav|mp3|ogg|m4a)$/.test(full.file ?? '') ? full.sha256 : null);
    assert(expected, 'Voice review requires an explicit bound audio item'); assert.equal(row.audioSHA256, expected, 'Voice claim must bind exact audio SHA256');
    if (row.verdict !== 'unreviewed') assert.equal(row.audioAuditionClaim, true, 'Voice verdict needs a manual audition claim');
  } else assert(row.audioSHA256 === null || row.audioSHA256 === undefined, 'Audio SHA supplied outside voice scope');
  normalized.push({...row, claimStatus: 'recorded-unverified', decisionIsReleaseApproval: false, correctionsApplied: false, ...AUTHORITY});
}
const decisionsDirectory = descriptor.appendOnlyDecisionDirectory;
assert.equal(decisionsDirectory, path.posix.dirname(descriptorRef.path) + '/decisions');
await capacity(4194304); await fs.mkdir(safe(decisionsDirectory), {recursive: true});
const existing = await fs.readdir(safe(decisionsDirectory), {withFileTypes: true}); assert(existing.length <= 20000, 'Decision history bound');
const priorDecisionReceipts = [];
for (const entry of existing.filter(row => row.isDirectory()).sort((a, b) => a.name.localeCompare(b.name))) {
  assert(/^[A-Za-z0-9_-]+$/.test(entry.name), 'Unexpected decision directory');
  try {priorDecisionReceipts.push(await actual(decisionsDirectory + '/' + entry.name + '/decision-receipt.json'));}
  catch (error) {if (error.code !== 'ENOENT') throw error;}
}
// Atomic fresh directory plus wx files. No ledger rewrite, rename or deletion.
const decisionName = new Date().toISOString().replace(/[^0-9]/g, '') + '-' + crypto.randomBytes(12).toString('hex'), output = decisionsDirectory + '/' + decisionName;
await fs.mkdir(safe(output), {recursive: false});
async function write(name, value) {const bytes = Buffer.from(serialize(value)); assert(bytes.length <= 4194304); await fs.writeFile(safe(output + '/' + name), bytes, {flag: 'wx'}); return {path: output + '/' + name, sha256: digest(bytes), bytes: bytes.length};}
const claimRecord = await write('attributed-claims.json', {schemaVersion: 1, kind: 'append-only-exact-product-review-claims', descriptor: descriptorRef, binding: descriptor.binding, originalSubmission: submissionRef,
  reviewer: {...submission.reviewer, qualificationEvidence, ...AUTHORITY}, reviewScope: submission.reviewScope, decisions: normalized, priorDecisionReceipts, preservesEveryEarlierDecision: true, originalSubmissionBytesSHA256: digest(submissionText), ...AUTHORITY});
const receipt = await write('decision-receipt.json', {schemaVersion: 1, kind: 'qualified-review-unverified-claim-intake-receipt', producer, core, descriptor: descriptorRef, binding: descriptor.binding, submission: submissionRef, claimRecord, claimCount: normalized.length, priorDecisionReceipts,
  actualPID: process.pid, startedAtUTC, finishedAtUTC: new Date().toISOString(), sourceOnlyReviewerAuthority: false, existingDecisionsChanged: false, packetChanged: false, sourceChanged: false, productChanged: false, correctionsApplied: false, ownerVerdictsChanged: false, rightsGranted: false, testsRun: false, browserLaunches: 0, audioPlayed: false, listenersStarted: 0, published: false, ...AUTHORITY});
console.log(JSON.stringify({claimRecord, receipt, claimCount: normalized.length, recordedClaimsVerified: false, sourceOnlyReviewerAuthority: false}));
