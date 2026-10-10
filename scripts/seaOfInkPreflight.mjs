// Read-only future gate. No browser import, launch, network request or save fabrication.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { seaOfInkSHA } from './seaOfInkWordGuard.mjs';
import { seaOfInkAvailable, freshSeaOfInk, validateSeaOfInk } from '../src/data/oasis/seaOfInk.js';
import { PALACE_ENDING_PAGES } from '../src/data/oasis/palaceEnding.js';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const noFixture = (value) => {
  for (const key of [
    'sourceFixtureOnly',
    'sourceOnly',
    'sourceFixture',
    'fixture',
    'predecessorFixture',
    'actualEndingPlayed',
  ])
    if (key === 'actualEndingPlayed') {
      if (Object.hasOwn(value || {}, key)) assert.equal(value[key], true);
    } else assert(!value?.[key], 'Source fixtures cannot become played predecessors: ' + key);
};
export function validateSeaOfInkPredecessor(prior, result, profile, stateBytes, backupBytes) {
  assert(['beginner', 'reader', 'letters'].includes(profile));
  noFixture(prior);
  noFixture(result);
  assert.equal(result.predecessorFixture, false);
  for (const [key, value] of Object.entries({
    browser: 'Firefox',
    mode: 'normal',
    profile,
    district: 'palaceEnding',
    actualPlayedStory: true,
    actualEndingPlayed: true,
    actualEightPagesRetained: true,
    actualModelsEnded: true,
    actualPublicBackup: true,
  }))
    assert.equal(result[key], value, key);
  assert.deepEqual(result.errors, []);
  assert.deepEqual(result.failed, []);
  assert.equal(result.finalStateSHA256, seaOfInkSHA(stateBytes));
  assert.equal(result.publicBackupSHA256, seaOfInkSHA(backupBytes));
  assert.equal(prior.opening?.profile, profile);
  assert.equal(
    seaOfInkAvailable(prior),
    true,
    'Genuine eight-page completed manuscript source contract'
  );
  assert.deepEqual(prior.oasisJourney.campaign.pages, PALACE_ENDING_PAGES);
  assert.notEqual(prior.opening?.trial?.status, 'active');
  assert.deepEqual(validateSeaOfInk(prior.oasisJourney.seaOfInk), freshSeaOfInk());
  for (const row of prior.oasisJourney.palaceEnding.receipts) assert.equal(row.demo, false);
  const backup = JSON.parse(backupBytes.toString('utf8'));
  assert.equal(backup.format, 'gogo-arabic-save');
  assert.equal(backup.mode, 'normal');
  assert.equal(typeof backup.data, 'string');
  const decoded = JSON.parse(Buffer.from(backup.data, 'base64').toString('utf8'));
  noFixture(decoded);
  assert.deepEqual(decoded.opening, prior.opening);
  assert.deepEqual(decoded.oasisJourney, prior.oasisJourney);
  return prior;
}
async function guardedDir(input, inside) {
  const dir = await fs.realpath(input);
  assert(dir.startsWith(inside + path.sep), 'Actual retained evidence must remain private');
  return dir;
}
async function read(dir, name) {
  assert(!path.isAbsolute(name) && !name.split('/').includes('..'));
  const f = await fs.realpath(path.join(dir, name));
  assert(f.startsWith(dir + path.sep));
  return fs.readFile(f);
}
async function sourceCohort(result, privateRoot) {
  assert(
    result.sourceAndMediaHashes && Object.keys(result.sourceAndMediaHashes).length > 0,
    'Actual played source/media hashes required'
  );
  const cohort = result.sourceCohortRoot
    ? await guardedDir(path.resolve(ROOT, result.sourceCohortRoot), privateRoot)
    : ROOT;
  for (const [p, hash] of Object.entries(result.sourceAndMediaHashes)) {
    assert(/^(src|scripts|dist|public)\//.test(p) && !p.split('/').includes('..'));
    assert(/^[a-f0-9]{64}$/.test(hash));
    assert.equal(
      seaOfInkSHA(await read(cohort, p)),
      hash,
      'Actual retained played cohort changed: ' + p
    );
  }
  return cohort;
}
export async function seaOfInkPreflight(profile, predecessorDir) {
  assert(
    predecessorDir,
    'Set GOGO_SEA_OF_INK_PREDECESSOR to an actual same-profile completed Palace ending checkpoint. No browser opens and no predecessor is manufactured.'
  );
  const privateRoot = await fs.realpath(path.join(ROOT, '.local')),
    dir = await guardedDir(path.resolve(predecessorDir), privateRoot),
    stateBytes = await read(dir, 'final-state.json'),
    backupBytes = await read(dir, 'actual-palace-ending-backup.json'),
    resultBytes = await read(dir, 'result.json');
  assert.equal((await read(dir, 'exit-code.txt')).toString().trim(), '0');
  const result = JSON.parse(resultBytes),
    prior = validateSeaOfInkPredecessor(
      JSON.parse(stateBytes),
      result,
      profile,
      stateBytes,
      backupBytes
    );
  await sourceCohort(result, privateRoot);
  const pages = JSON.parse(await read(dir, 'page-evidence.json'));
  assert(Array.isArray(pages) && pages.length === 8);
  assert.deepEqual(
    pages.map((p) => p.pageId),
    PALACE_ENDING_PAGES
  );
  const proofs = [];
  for (const page of pages) {
    assert.equal(page.profile, profile);
    assert.equal(page.actualPageEarned, true);
    const d = await guardedDir(path.resolve(ROOT, page.evidenceDir), privateRoot);
    assert.equal((await read(d, 'exit-code.txt')).toString().trim(), '0');
    const rb = await read(d, 'result.json'),
      r = JSON.parse(rb),
      sb = await read(d, 'final-state.json'),
      bb = await read(d, page.backupFile);
    noFixture(r);
    for (const [k, v] of Object.entries({
      browser: 'Firefox',
      mode: 'normal',
      profile,
      actualPageEarned: true,
      pageId: page.pageId,
      predecessorFixture: false,
      actualPublicBackup: true,
    }))
      assert.equal(r[k], v, k);
    assert.deepEqual(r.errors, []);
    assert.deepEqual(r.failed, []);
    assert.equal(r.finalStateSHA256, seaOfInkSHA(sb));
    assert.equal(r.publicBackupSHA256, seaOfInkSHA(bb));
    const state = JSON.parse(sb);
    noFixture(state);
    assert.equal(state.opening.profile, profile);
    assert(state.oasisJourney.campaign.pages.includes(page.pageId));
    const back = JSON.parse(bb);
    assert.equal(back.format, 'gogo-arabic-save');
    assert.equal(back.mode, 'normal');
    const decoded = JSON.parse(Buffer.from(back.data, 'base64').toString('utf8'));
    assert.deepEqual(decoded.opening, state.opening);
    assert.deepEqual(decoded.oasisJourney, state.oasisJourney);
    await sourceCohort(r, privateRoot);
    proofs.push({
      pageId: page.pageId,
      resultSHA256: seaOfInkSHA(rb),
      stateSHA256: seaOfInkSHA(sb),
      backupSHA256: seaOfInkSHA(bb),
    });
  }
  return {
    prior,
    dir,
    stateSHA256: seaOfInkSHA(stateBytes),
    backupSHA256: seaOfInkSHA(backupBytes),
    resultSHA256: seaOfInkSHA(resultBytes),
    pageProofs: proofs,
    actualPlayedParentsVerified: true,
  };
}
if (process.argv[1] === fileURLToPath(import.meta.url))
  await seaOfInkPreflight(
    process.env.GOGO_PROFILE || 'reader',
    process.env.GOGO_SEA_OF_INK_PREDECESSOR
  );
