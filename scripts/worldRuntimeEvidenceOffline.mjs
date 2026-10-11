import assert from 'node:assert/strict';
import { worldRuntimeEvidenceStorage } from './worldRuntimeEvidenceStorage.mjs';
import { worldRuntimeEvidencePinned } from './worldRuntimeEvidencePreflight.mjs';
export async function worldRuntimeEvidenceOfflineState(page, host) {
  const worker = await page.evaluate(async () => { const controller = navigator.serviceWorker?.controller; const registrations = await navigator.serviceWorker?.getRegistrations() || []; return { controller: controller?.scriptURL || null, registrations: registrations.map(r => ({ scope: r.scope, active: r.active?.scriptURL || null, state: r.active?.state || null })) }; });
  assert(worker.controller && worker.registrations.some(r => r.active === worker.controller && r.state === 'activated'), 'An installed active controller is required, not SW source');
  assert.equal(new URL(worker.controller).pathname, host.workerURLPath);
  const storage = await worldRuntimeEvidenceStorage(page), db = storage.databases['worldContentPacks-v1']; assert(db.exists, 'Actual content-pack database is required');
  const current = db.stores.state.find(r => r.key === 'current')?.value;
  const pack = current?.packs?.[host.activePack.id]?.active; assert(pack, 'Keep the last usable actual edition');
  assert.equal(pack.version, host.activePack.version); assert.equal(pack.sourceCohort, host.activePack.sourceCohort);
  for (const asset of host.activePack.files) assert(pack.assets.some(a => a.path === asset.assetPath && a.sha256 === asset.sha256), 'Actual pack manifest matches retained canonical bytes');
  return { worker, activePack: pack, storage };
}
export async function worldRuntimeEvidenceOfflineJourney(page, context, config, ready, exportRestore, receipt, controls) {
  const host = JSON.parse(await worldRuntimeEvidencePinned(config.hostReceipt));
  const panel = page.getByRole('region', { name: 'Download this place', exact: true }); await panel.waitFor();
  const button = panel.getByRole('button', { name: /^(Download this place|Resume or retry)$/ });
  if (await button.isVisible()) { await button.click(); await panel.getByText('This edition is ready offline.', { exact: true }).waitFor({ timeout: 120000 }); }
  const before = await worldRuntimeEvidenceOfflineState(page, host); receipt.push({ case: 'actual-installed-offline-pack', before });
  // Future update cases require actual applied version-selection controls and a retained earlier edition.
  if (config.update) {
    assert(host.updateUI && config.update.version !== host.activePack.version, 'Require real installed version selection, never synthesize a pack');
    assert(config.update.files?.length && config.update.files.every(p => p.requestPath?.endsWith('.png') || p.requestPath?.endsWith('.wav')), 'Pin the actual offered update files'); controls.requests.controlled('controlled-pack-update', config.update.files.map(p => p.requestPath)); controls.phase('controlled-pack-update');
    await page.getByLabel(host.updateUI.versionSelectLabel, { exact: true }).selectOption(config.update.version);
    await panel.getByRole('button', { name: /^(Download this place|Resume or retry)$/ }).click();
    await panel.getByRole('button', { name: 'Pause download', exact: true }).click();
    const paused = await worldRuntimeEvidenceOfflineState(page, host); assert.deepEqual(paused.activePack, before.activePack); receipt.push({ case: 'actual-paused-update-keeps-earlier', paused });
    await panel.getByRole('button', { name: 'Resume or retry', exact: true }).click();
    await panel.getByRole('button', { name: 'Pause download', exact: true }).click();
    const resumed = await worldRuntimeEvidenceOfflineState(page, host); assert.deepEqual(resumed.activePack, before.activePack); receipt.push({ case: 'actual-resume-then-pause-retains-earlier', resumed });
    await panel.getByRole('button', { name: 'Cancel unfinished update', exact: true }).click();
    const cancelled = await worldRuntimeEvidenceOfflineState(page, host); assert.deepEqual(cancelled.activePack, before.activePack); receipt.push({ case: 'actual-cancelled-update-keeps-earlier', cancelled });
    const faultPath = config.update.files[0].requestPath; const faultURL = new URL(faultPath, page.url()).href, fault = route => route.fulfill({ status: 404, contentType: 'text/plain', body: 'Controlled real update asset interruption' }); await page.route(faultURL, fault);
    try { await panel.getByRole('button', { name: /^(Download this place|Resume or retry)$/ }).click(); await panel.getByRole('alert').waitFor(); const failed = await worldRuntimeEvidenceOfflineState(page, host); assert.deepEqual(failed.activePack, before.activePack); assert(controls.requests.rows.some(r => r.type === 'response' && new URL(r.url).pathname === faultPath && r.status === 404 && r.startedPhase === 'controlled-pack-update')); receipt.push({ case: 'actual-failed-update-keeps-earlier', failed }); } finally { await page.unroute(faultURL, fault); }
    // A new offered version cannot replace the retained unfinished version silently.
    if (config.update.otherVersion) { const pendingBefore = (await worldRuntimeEvidenceOfflineState(page, host)).storage.databases['worldContentPacks-v1'].stores.state.find(r => r.key === 'current').value.packs[host.activePack.id].pending; await page.getByLabel(host.updateUI.versionSelectLabel, { exact: true }).selectOption(config.update.otherVersion); const conflict = await worldRuntimeEvidenceOfflineState(page, host); assert.deepEqual(conflict.activePack, before.activePack); const pendingAfter = conflict.storage.databases['worldContentPacks-v1'].stores.state.find(r => r.key === 'current').value.packs[host.activePack.id].pending; assert.deepEqual(pendingAfter.manifest, pendingBefore.manifest, 'An offered different version does not silently replace an unfinished actual edition'); receipt.push({ case: 'actual-offered-version-change-retains-unfinished-and-earlier', offeredVersion: config.update.otherVersion, conflict }); }
    await panel.getByRole('button', { name: 'Cancel unfinished update', exact: true }).click(); await controls.requests.recoverControlled(); controls.phase('offline-entry');
  }
  try { await context.setOffline(true); await page.reload(); await ready(); await exportRestore('actual-offline-public-backup'); receipt.push({ case: 'actual-offline-reentry-and-public-save', observed: await worldRuntimeEvidenceOfflineState(page, host) }); }
  finally { await context.setOffline(false); }
}
