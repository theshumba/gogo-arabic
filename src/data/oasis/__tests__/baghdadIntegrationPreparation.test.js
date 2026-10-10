import { describe, it, expect } from 'vitest';
import fs from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
// Parse in a native Node process, avoiding jsdom's incompatible TextEncoder realm.
const transform = (text, options) => execFileSync(process.execPath, ['--input-type=module', '-e', "import {readFileSync} from 'node:fs';import {transform} from 'esbuild';await transform(readFileSync(0,'utf8'),{loader:process.env.BAGHDAD_PARSE_LOADER});"], {input:text,env:{...process.env,BAGHDAD_PARSE_LOADER:options.loader}});
import { baghdadCandidate, baghdadSHA } from '../../../../scripts/baghdad-shared-proposal.mjs';
import { baghdadPreflight, validateBaghdadPredecessor, assertBaghdadEarlierPreserved } from '../../../../scripts/baghdad-browser-evidence.mjs';
import { BAGHDAD_CAMPAIGN_PAGES, freshBaghdad } from '../baghdad.js';
import { BAGHDAD_STUDIES } from '../baghdadCurriculum.js';
import { baghdadCommand } from '../baghdadActions.js';
const proposal = JSON.parse(await fs.readFile('docs/complete-game/baghdad-shared-proposal.json', 'utf8'));
// Explicit in-memory source fixture. These are never saved as predecessor evidence.
function predecessorFixture(profile = 'reader') {
  const words = Object.fromEntries([...new Set(Object.values(BAGHDAD_STUDIES).flatMap(s => s.words))].map(id => [id, { taughtAt: 1, primary: profile === 'beginner' ? 'listen' : 'read', modalities: { [profile === 'beginner' ? 'listen' : 'read']: { taughtAt: 1 } } }]));
  const prior = { opening: { profile, words, letters: {}, trial: null, facts: {}, trialHistory: [], exchanges: {}, requests: [] }, oasisJourney: { campaign: { met: BAGHDAD_CAMPAIGN_PAGES, pages: BAGHDAD_CAMPAIGN_PAGES, arrivals: [], ending: { id: 'manuscript-ending', version: 1, completed: true, pagesObserved: BAGHDAD_CAMPAIGN_PAGES } }, baghdad: freshBaghdad(), mountainScholar: { retained: true } } };
  const stateBytes = Buffer.from(JSON.stringify(prior)), backupBytes = Buffer.from(JSON.stringify({ format: 'gogo-arabic-save', mode: 'normal', data: stateBytes.toString('base64') }));
  const result = { browser: 'Firefox', mode: 'normal', profile, errors: [], actualEightPageEnding: true, predecessorFixture: false, pagesObserved: BAGHDAD_CAMPAIGN_PAGES, endingStateSHA256: baghdadSHA(stateBytes), publicBackupSHA256: baghdadSHA(backupBytes) };
  return { prior, result, stateBytes, backupBytes, profile };
}
describe('Baghdad integration preparation, without shared application', () => {
  for (const row of proposal.files) it('pins and parses the private candidate for ' + row.path, async () => {
    const bytes = await fs.readFile(row.path), candidate = baghdadCandidate(bytes, row);
    expect(baghdadSHA(candidate)).toBe(row.afterSHA256);
    await transform(candidate, { loader: row.path.endsWith('.jsx') ? 'jsx' : 'js' });
    expect(() => baghdadCandidate(Buffer.concat([bytes, Buffer.from('\n// unrelated edit')]), row)).toThrow(/drift/);
    expect(await fs.readFile(row.path)).toEqual(bytes);
  });
  it('rejects a tampered after hash or ambiguous anchor', async () => {
    const row = proposal.files[0], bytes = await fs.readFile(row.path);
    expect(() => baghdadCandidate(bytes, { ...row, afterSHA256: '0'.repeat(64) })).toThrow(/hash mismatch/);
    expect(() => baghdadCandidate(bytes, { ...row, edits: [{ before: 'missing exact anchor', after: 'x' }] })).toThrow(/anchor/);
  });
  it('leaves current scholar, ending issuance and earlier audio files guarded', async () => {
    expect(proposal.files.some(r => r.path.endsWith('campaignJourney.js'))).toBe(false);
    for (const row of proposal.readOnlyGuards) expect(baghdadSHA(await fs.readFile(row.path))).toBe(row.sha256);
    const road = proposal.files.find(r => r.path.endsWith('roadCurriculum.js'));
    expect(road.edits[1].after).toBe(road.edits[1].before.slice(0, -3) + ', ...BAGHDAD_WORDS };');
    expect(proposal.files.find(r => r.path.endsWith('openingAudio.js')).edits[1].after).toBe('...shelterManifest,...passManifest,...baghdadManifest};');
  });
  for (const profile of ['reader', 'letters', 'beginner']) it('checks the exact predecessor contract in a labelled fixture for ' + profile, () => {
    const f = predecessorFixture(profile); expect(validateBaghdadPredecessor(f.prior, f.result, f.profile, f.stateBytes, f.backupBytes)).toBe(f.prior);
    for (const world of BAGHDAD_CAMPAIGN_PAGES) {
      const prior = structuredClone(f.prior); prior.oasisJourney.campaign.pages = prior.oasisJourney.campaign.pages.filter(id => id !== world);
      expect(() => validateBaghdadPredecessor(prior, f.result, profile, f.stateBytes, f.backupBytes)).toThrow();
    }
    const prior = structuredClone(f.prior); delete prior.oasisJourney.campaign.ending;
    expect(() => validateBaghdadPredecessor(prior, f.result, profile, f.stateBytes, f.backupBytes)).toThrow();
    expect(() => validateBaghdadPredecessor(f.prior, { ...f.result, predecessorFixture: true }, profile, f.stateBytes, f.backupBytes)).toThrow();
    expect(() => validateBaghdadPredecessor(f.prior, { ...f.result, publicBackupSHA256: '0'.repeat(64) }, profile, f.stateBytes, f.backupBytes)).toThrow();
  });
  it('stops before launch when no real predecessor directory is supplied', async () => {
    await expect(baghdadPreflight('reader', undefined)).rejects.toThrow(/Nothing is fabricated/);
  });
  it('detects changes to earlier words, stories and the ending', () => {
    const { prior } = predecessorFixture(), final = structuredClone(prior); final.oasisJourney.baghdad.report = true;
    expect(() => assertBaghdadEarlierPreserved(final, prior)).not.toThrow();
    final.opening.words.nuskha.taughtAt = 2; expect(() => assertBaghdadEarlierPreserved(final, prior)).toThrow();
  });
  it('returns failure when the shared Baghdad reducer is not registered', () => {
    const f = predecessorFixture(), root = { ...f.prior, opening: { ...f.prior.opening, map: 'baghdadarrival', position: { x: 31, y: 27 } } }, calls = [];
    expect(baghdadCommand({ type: 'start', revision: 0, variant: 'page-number' })(e => calls.push(e), () => root)).toBe(false);
    expect(calls[0].type).toBe('oasisJourney/baghdadEvent'); expect(root.oasisJourney.baghdad).toEqual(freshBaghdad());
  });
  it('parses owned bridges and future drivers without launching them', async () => {
    for (const file of ['src/components/Opening/BaghdadConnectedMoment.jsx', 'src/components/Opening/BaghdadTravelControls.jsx', 'scripts/baghdad-browser-evidence.mjs', 'scripts/baghdad-browser-helpers.mjs', 'scripts/baghdad-firefox-driver.mjs', 'scripts/baghdad-normal-journey.mjs', 'scripts/baghdad-public-firefox.mjs']) {
      const text = await fs.readFile(file, 'utf8'); await transform(text, { loader: file.endsWith('.jsx') ? 'jsx' : 'js' });
      if (file.startsWith('scripts/')) expect(text).not.toMatch(/chromium|channel:\s*['"]chrome|dispatchEvent\(new Event\(['"]ended|Date\.now\s*=/);
    }
  });
});
