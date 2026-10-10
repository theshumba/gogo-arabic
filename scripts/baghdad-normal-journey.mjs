import assert from 'node:assert/strict';
import { baghdadConversation, baghdadTurn, BAGHDAD_LINES } from '../src/data/oasis/baghdad.js';
import { baghdadCanWrite } from '../src/data/oasis/baghdadLearning.js';
import { BAGHDAD_CAST, BAGHDAD_SPACES } from '../src/data/oasis/baghdadPlaces.js';
export async function runBaghdadNormalJourney(page, h, { variant = 'page-number', out, exportRestore }) {
  const names = Object.fromEntries(BAGHDAD_CAST.map(([id, name]) => [id, name])), entry = async () => (await h.state()).oasisJourney.baghdad;
  const turns = [], snapshots = [], replyPositions = [], restored = [];
  const location = { sort: ['baghdadpaperlane', 'baghdad-sort'], compare: ['baghdadcopyroom', 'baghdad-source'], collate: ['baghdadcomparisonroom', 'baghdad-corrected-copy'], deliver: ['baghdadreadingcourt', 'baghdad-reader-desk'], report: ['baghdadarrival', 'baghdadmaher'] };
  await page.getByRole('button', { name: 'Visit Baghdad', exact: true }).click(); await h.ready('baghdadarrival'); await h.approach('baghdadmaher', true);
  await h.dialog().getByLabel(/Which detail changed/).selectOption(variant); await h.dialog().locator('[data-baghdad-start]').click();
  for (let step = 0; step < 16; step++) {
    const s = await entry(); if (s.phase === 'remembered') break;
    const c = baghdadConversation(s), phase = s.phase, map = c && Object.keys(BAGHDAD_SPACES).find(map => BAGHDAD_SPACES[map].people.some(p => p.id === c.person));
    if (c) {
      if (!await h.dialog().isVisible()) { await h.walkTo(map); await h.approach(c.person, true); }
      await h.learnNeeded();
      for (let n = 0; n < c.turns.length; n++) {
        const before = await entry(), t = baghdadTurn(before);
        assert.equal(before.turn, n); assert.equal(await h.dialog().locator('[data-baghdad-reply]').count(), 0);
        await h.click('Hear ' + names[c.person]);
        await h.dialog().locator('[data-baghdad-model]').first().waitFor();
        await h.dialog().locator('[data-baghdad-support]').click();
        for (const id of t.choices) {
          await h.dialog().locator('[data-baghdad-model="' + id + '"]').click();
          await page.waitForFunction(({ key, id }) => JSON.parse(JSON.parse(localStorage.getItem(key) || '{}').oasisJourney || '{}').baghdad?.models?.includes(id), { key: 'persist:gogo-arabic', id });
        }
        if (t.clarification) await h.dialog().locator('[data-baghdad-clarify]').click();
        const rendered = await h.dialog().locator('[data-baghdad-reply]').evaluateAll(rows => rows.map(r => r.dataset.baghdadReply));
        assert.deepEqual([...rendered].sort(), [...t.choices].sort()); replyPositions.push({ phase: before.phase, turn: n, displayed: rendered, answerIndex: rendered.indexOf(t.answer) });
        if (phase === 'reader' && n === 0) { await h.dialog().locator('[data-baghdad-reply="' + t.choices.find(id => id !== t.answer) + '"]').click(); assert.equal((await entry()).turn, n); }
        const written = baghdadCanWrite(await h.opening(), await entry());
        if (written) { await h.dialog().getByLabel('Write the reply you have already practised.').fill(BAGHDAD_LINES[t.answer].ar); await h.click('Use my written reply'); }
        else await h.dialog().locator('[data-baghdad-reply="' + t.answer + '"]').click();
        await page.waitForFunction(({ phase, turn }) => { const s = JSON.parse(JSON.parse(localStorage.getItem('persist:gogo-arabic') || '{}').oasisJourney || '{}').baghdad; return s?.phase !== phase || s.turn === turn + 1; }, { phase: before.phase, turn: n });
        turns.push({ phase: before.phase, turn: n, model: t.answer, mode: written ? 'written' : 'selected', actualEndedModels: true, assisted: true, speakingAssessed: false });
        if (phase === 'correction' && n === 0) {
          await h.close(); const held = await entry(); await page.reload(); await h.ready(map); assert.deepEqual(await entry(), held); await h.approach(c.person, true); restored.push({ phase: 'correction', turn: 1, actualReload: true });
        }
      }
      await h.close(); continue;
    }
    const target = location[s.phase]; assert(target, 'Purposeful next work ' + s.phase);
    await h.walkTo(target[0]); await h.approach(target[1], target[1] === 'baghdadmaher');
    if (s.phase === 'sort') { await h.dialog().getByLabel('Page order', { exact: true }).selectOption('1,2,3'); await h.dialog().locator('[data-baghdad-sort]').click(); }
    if (s.phase === 'compare') {
      await h.dialog().locator('[data-baghdad-compare]').click(); await h.close(); await h.approach('baghdad-working-copy'); await h.dialog().locator('[data-baghdad-compare]').click();
    }
    if (s.phase === 'collate') {
      assert((await entry()).work.corrected); assert(!(await entry()).work.collated);
      await h.dialog().getByLabel('The marginal note is included.', { exact: true }).check(); await h.dialog().getByLabel('The earlier copy is retained beside the correction.', { exact: true }).check(); await h.dialog().locator('[data-baghdad-collate]').click();
    }
    if (s.phase === 'deliver') await h.dialog().locator('[data-baghdad-deliver]').click();
    if (s.phase === 'report') await h.dialog().locator('[data-baghdad-report]').click();
    const next = await entry(); snapshots.push({ after: s.phase, work: structuredClone(next.work) }); await page.screenshot({ path: out + '/actual-after-' + s.phase + '.png' }); await h.close();
    if (s.phase === 'collate' && exportRestore) { const held = await entry(); const backup = await exportRestore('actual-Baghdad-collated-backup.json'); assert.deepEqual(await entry(), held); restored.push({ phase: 'collate', actualPublicBackupRestored: true, ...backup }); }
  }
  assert.equal((await entry()).phase, 'remembered');
  await h.walkTo('baghdadreadingcourt'); await h.approach('baghdadyunus', true);
  for (const id of ['main-text', 'margin-note']) {
    await h.dialog().locator('[data-baghdad-commission="' + id + '"] [data-baghdad-selection="' + (id === 'main-text' ? 'matn' : 'hashiya') + '"]').click();
  }
  await h.close();
  for(const [person] of BAGHDAD_CAST){const map=Object.keys(BAGHDAD_SPACES).find(id=>BAGHDAD_SPACES[id].people.some(p=>p.id===person));await h.walkTo(map);await h.approach(person,true);await h.click('Remember this work together');await h.close();}
  await h.walkTo('baghdadreadingcourt'); await h.approach('baghdad-note'); await h.click('Remember why source and note stay together'); await h.close();
  const final = await entry(); assert(final.report && final.reward && final.discovery && final.work.delivered && final.work.olderRetained); assert.equal(final.commissions.length, 2); assert.equal(final.returns.length, 6); assert.equal(turns.length, 20); assert.deepEqual(final.demoSkips, []);
  return { variant, turns, snapshots, restored, replyPositions, humanAcceptance: 'pending', speakingAssessed: false };
}
