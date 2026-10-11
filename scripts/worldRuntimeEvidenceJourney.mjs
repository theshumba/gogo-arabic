import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { readBackup } from '../src/services/saveManager.js';
import { silentFirefoxPrefs, silenceFirefoxPage } from './silent-firefox.mjs';
import { coastalArrivalDrainNavigation, coastalArrivalRestoreFile, coastalArrivalNavigate } from './coastalArrival-browser-navigation.mjs';
import { trackFirefoxOpeningRequests, assertFirefoxOpeningRequestsRecovered } from './firefox-art-recovery-requests.mjs';
import { worldRuntimeEvidencePreflight, worldRuntimeEvidenceSHA } from './worldRuntimeEvidencePreflight.mjs';
import { worldRuntimeEvidenceApproach } from './worldRuntimeEvidencePointer.mjs';
import { worldRuntimeEvidenceStorage, worldRuntimeEvidenceNormalStorage } from './worldRuntimeEvidenceStorage.mjs';
import { worldRuntimeEvidenceRequests } from './worldRuntimeEvidenceRequests.mjs';
import { worldRuntimeEvidenceOfflineJourney } from './worldRuntimeEvidenceOffline.mjs';
export async function runWorldRuntimeEvidence(config, launch) {
  const prepared = await worldRuntimeEvidencePreflight(config); // Must precede mkdir/import Playwright/launch/network.
  const { output, parent, cohort, url } = prepared; await fs.mkdir(path.dirname(output), { recursive: true }); await fs.mkdir(output, { recursive: false });
  const result = { schema: 1, browser: 'Firefox', variant: config.variant, profile: config.profile, sourceCohortSHA256: config.cohort.sha256, helperPins: config.helperPins, physicalRoute: config.route, parent: parent.pins, inheritedFixtures: parent.inheritedFixtures, actualParentLocations: parent.actualLocations, harnessClockFixtures: false, actualRuntime: false, humanLearning: 'pending', hardwareAcceptance: 'pending', performanceComparison: 'pending', actualToolExit: 'Root must retain the observed terminal separately', events: [], phases: [], backups: [], failures: [] };
  let server, browser, context, page, requests, artRequests; const pending = new Set(); let phase = 'entry';
  const save = (name, data) => fs.writeFile(path.join(output, name), JSON.stringify(data, null, 2) + '\n');
  const phaseChange = name => { phase = name; result.phases.push({ phase, monotonicMs: performance.now(), observedUTC: new Date().toISOString() }); requests?.phase(name); };
  const emit = row => { if (result.events.length >= 20000) throw Error('Bounded event ledger exhausted'); result.events.push({ ...row, harnessPhase: phase, receiptMonotonicMs: performance.now() }); };
  const ready = async (kind = 'native', map) => {
    await page.waitForFunction(({ kind, map }) => { const r = window.__WORLD_RUNTIME_EVIDENCE__?.snapshot(); const a = r?.active.find(a => a.kind === kind); return a?.lastDraw && a.lastDraw.frame > 1 && a.sceneActive && !a.loading && a.lastDraw.map === a.map && performance.now() - a.lastDraw.monotonicMs < 2500 && (!map || a.lastDraw.map === map); }, { kind, map }, { timeout: 60000 });
    const observation = await page.evaluate(() => window.__WORLD_RUNTIME_EVIDENCE__.snapshot()); assert.equal(observation.dropped, 0); emit({ type: 'actual-drawn-checkpoint', kind, map, observation });
  };
  const urlFor = (route = '', mode = 'normal') => new URL(`${route}?mode=${mode}`, url.href.endsWith('/') ? url : new URL(url.href + '/')).href;
  const menu = async mode => {
    await coastalArrivalNavigate(page, urlFor('game', mode)); await ready('campaign');
    await page.getByRole('button', { name: 'Open menu', exact: true }).click(); await coastalArrivalDrainNavigation(page);
    await page.getByRole('button', { name: 'Save / Load', exact: true }).click(); await page.getByRole('dialog', { name: 'Save / Load', exact: true }).waitFor();
  };
  const backupCycle = async (name, mode = 'normal') => {
    phaseChange(name); await menu(mode);
    const downloadPromise = page.waitForEvent('download'); await page.getByRole('button', { name: 'Back up to a file', exact: true }).click();
    const download = await downloadPromise, file = path.join(output, name + '.json'); await download.saveAs(file);
    const beforeBytes = await fs.readFile(file), encoded = JSON.parse(beforeBytes); assert.equal(encoded.mode || 'normal', mode);
    // Normal decoder reuses actual saveManager. Demo is validated by its real mode-scoped host import.
    const before = mode === 'normal' ? readBackup(beforeBytes.toString()).data : null; const beforeDemo = mode === 'demo' ? JSON.parse(Buffer.from(encoded.data, 'base64').toString('utf8')).demo : null;
    await coastalArrivalRestoreFile(page, file); await ready('campaign');
    const restoredState = await page.evaluate(() => window.__WORLD_RUNTIME_EVIDENCE__?.state());
    if (before) { assert.deepEqual(restoredState.opening, before.opening); assert.deepEqual(restoredState.oasisJourney, before.oasisJourney); } if (beforeDemo) assert.deepEqual(restoredState.demo, beforeDemo);
    const restoreExport = path.join(output, name + '-restored.json'); await menu(mode); const d = page.waitForEvent('download'); await page.getByRole('button', { name: 'Back up to a file', exact: true }).click(); await (await d).saveAs(restoreExport);
    const afterBytes = await fs.readFile(restoreExport), afterEncoded = JSON.parse(afterBytes); assert.equal(afterEncoded.mode || 'normal', mode); const decode = data => JSON.parse(Buffer.from(data, 'base64').toString('utf8')); const afterData = decode(afterEncoded.data), beforeData = decode(encoded.data); assert.deepEqual(afterData.opening, beforeData.opening); assert.deepEqual(afterData.oasisJourney, beforeData.oasisJourney); if (mode === 'demo') assert.deepEqual(afterData.demo, beforeData.demo);
    result.backups.push({ mode, before: name + '.json', beforeSHA256: worldRuntimeEvidenceSHA(beforeBytes), after: name + '-restored.json', afterSHA256: worldRuntimeEvidenceSHA(afterBytes), encodedDataExact: afterEncoded.data === encoded.data, learningAndJourneyExact: true, metadataTimestampAndActiveWorldTimeMayDiffer: true, actualNewDocumentCommit: true });
    await page.getByRole('button', { name: 'Close menu', exact: true }).click();
  };
  try {
    // Dynamic import occurs only after full genuine-parent/cohort gate. Preparation never invokes this.
    const firefox = launch || (await import('playwright')).firefox;
    server = await firefox.launchServer({ headless: true, executablePath: config.firefoxExecutable, firefoxUserPrefs: silentFirefoxPrefs() });
    await save('actual-launch-binding.json', { runId: path.basename(output), pid: server.process().pid, launcherPID: process.pid, publicAPI: 'BrowserServer.process()', launchObservedUTC: new Date().toISOString(), sourceCohortSHA256: config.cohort.sha256, preferenceOptions: silentFirefoxPrefs(), persistedPreferences: 'Not observed by launcher; actual available prefs files must be captured externally', rss: 'pending external PID/start/executable binding' });
    browser = await firefox.connect(server.wsEndpoint()); context = await browser.newContext({ viewport: { width: 390, height: 844 }, acceptDownloads: true, serviceWorkers: 'allow' }); page = await context.newPage();
    await silenceFirefoxPage(page);
    await page.exposeBinding('__worldRuntimeEvidenceReceive', (_, row) => emit(row));
    await page.addInitScript(() => {
      const send = row => { window.__worldRuntimeEvidenceReceive({ ...row, documentURL: location.href, documentMonotonicMs: performance.now() }).catch(() => {}); };
      window.addEventListener('world-runtime-evidence', e => send(e.detail));
      for (const type of ['pagehide', 'pageshow', 'visibilitychange']) window.addEventListener(type, e => send({ type, persisted: e.persisted ?? null, hidden: document.hidden }));
      document.addEventListener('ended', e => { if (e.target instanceof HTMLMediaElement) send({ type: 'actual-media-ended', src: e.target.currentSrc, muted: e.target.muted, volume: e.target.volume, duration: e.target.duration }); }, true);
    });
    page.on('pageerror', e => result.failures.push({ type: 'pageerror', phase, message: String(e) }));
    requests = worldRuntimeEvidenceRequests(page, cohort, url.origin); artRequests = trackFirefoxOpeningRequests(page, { includeCampaignImages: true });
    await page.goto(urlFor('game')); await ready('campaign'); await page.getByRole('button', { name: 'Open menu', exact: true }).click(); await coastalArrivalDrainNavigation(page);
    // Import exact genuine bytes through public title/menu save controls. No synthesized backup.
    await page.getByRole('button', { name: 'Save / Load', exact: true }).click(); await coastalArrivalRestoreFile(page, parent.backup); await ready('campaign');
    const initialState = await page.evaluate(() => window.__WORLD_RUNTIME_EVIDENCE__.state()); assert.deepEqual(initialState.opening, parent.backupState.opening); assert.deepEqual(initialState.oasisJourney, parent.backupState.oasisJourney);
    await backupCycle('normal-cycle-1'); await backupCycle('normal-cycle-2');
    phaseChange('native-entry'); await coastalArrivalNavigate(page, urlFor()); await page.getByRole('button', { name: 'Visit the opening', exact: true }).click(); await ready();
    for (const step of config.route) {
      const activeTrial = await page.evaluate(() => window.__WORLD_RUNTIME_EVIDENCE__.state().opening.trial?.status === 'active'); assert.equal(activeTrial, false, 'Never dismiss an active trial');
      const scheduled = page.getByRole('dialog', { name: 'Opening moment', exact: true }); if (await scheduled.isVisible()) await scheduled.getByRole('button', { name: 'Close', exact: true }).click();
      phaseChange('physical-travel-' + step.id); await worldRuntimeEvidenceApproach(page, step.id);
      const dialog = page.getByRole('dialog', { name: 'Opening moment', exact: true }); if (await dialog.isVisible()) await dialog.getByRole('button', { name: 'Close', exact: true }).click();
      await ready('native', step.to); await page.screenshot({ path: path.join(output, `route-${result.phases.length}.png`) });
    }
    const earlier = await page.evaluate(() => window.__WORLD_RUNTIME_EVIDENCE__.state()); assert.deepEqual(earlier.oasisJourney.campaign.pages, parent.state.oasisJourney.campaign.pages); assert.deepEqual(earlier.opening.words, parent.state.opening.words); assert.deepEqual(earlier.opening.letters, parent.state.opening.letters); assert.deepEqual(earlier.opening.trialHistory, parent.state.opening.trialHistory);
    // The actual public return is a document navigation. Observe shutdown; never infer it from departure.
    phaseChange('native-to-campaign-shutdown'); await page.getByRole('button', { name: 'Word book', exact: true }).click(); await page.getByRole('button', { name: 'Return to the campaign', exact: true }).click(); await ready('campaign');
    result.nativeFiniteShutdownObserved = result.events.some(e => e.type === 'renderer-teardown' && e.kind === 'native' && e.finiteShutdown); if (config.variant === 'streamed') assert(result.nativeFiniteShutdownObserved, 'Require observed finite native renderer shutdown, never just a missing global'); else result.baselineShutdownLimit = result.nativeFiniteShutdownObserved ? null : 'Finite native teardown was not observed before document exit. Baseline observation, not accepted shutdown.';
    phaseChange('actual-pagehide-reentry'); const pagehideBefore = result.events.filter(e => e.type === 'pagehide').length;
    await coastalArrivalNavigate(page, 'about:blank'); await page.goto(urlFor('game')); await ready('campaign'); assert(result.events.filter(e => e.type === 'pagehide').length > pagehideBefore, 'Require a real document pagehide');
    if (config.variant === 'streamed') assert(result.events.some(e => e.type === 'renderer-teardown' && e.harnessPhase === 'actual-pagehide-reentry' && e.kind === 'campaign' && e.finiteShutdown), 'Streamed pagehide must finish finite managed teardown');
    await backupCycle('normal-after-reentry');
    const normalBeforeDemo = worldRuntimeEvidenceNormalStorage(await worldRuntimeEvidenceStorage(page));
    phaseChange('demo-isolation'); await coastalArrivalNavigate(page, urlFor()); await page.getByRole('button', { name: 'Explore everything', exact: true }).click(); await page.getByRole('button', { name: 'Explore everything', exact: true }).click(); await ready('campaign'); await backupCycle('demo-cycle', 'demo');
    assert.deepEqual(worldRuntimeEvidenceNormalStorage(await worldRuntimeEvidenceStorage(page)), normalBeforeDemo, 'Demo leaves actual normal local/IDB records byte exact');
    await coastalArrivalNavigate(page, urlFor()); await page.getByRole('button', { name: 'Visit the opening', exact: true }).click(); await ready();
    // Fault only one pinned real PNG. SW interception must show an actual 404 or this case fails honestly.
    phaseChange('controlled-art-failure'); artRequests.beginArtFault(); const faultURL = url.origin + config.faultPath;
    const fault = route => route.fulfill({ status: 404, contentType: 'text/plain', body: 'Controlled evidence image failure' }); await page.route(faultURL, fault);
    await page.reload(); await page.getByText(/Opening art could not load/).waitFor({ timeout: 60000 });
    assert(requests.rows.some(r => r.type === 'response' && new URL(r.url).pathname === config.faultPath && r.status === 404 && r.startedPhase === 'controlled-art-failure'));
    await page.getByRole('button', { name: 'Return to the campaign', exact: true }).click(); await ready('campaign'); await page.unroute(faultURL, fault); phaseChange('recovered-opening'); artRequests.beginRecoveredOpening(); await coastalArrivalNavigate(page, urlFor('opening')); await ready();
    result.recovery = await assertFirefoxOpeningRequestsRecovered(page, artRequests, config.faultPath);
    if (config.offline) await worldRuntimeEvidenceOfflineJourney(page, context, config.offline, () => ready(), backupCycle, result.phases, { phase: phaseChange, requests });
    await requests.drain(); requests.assert(config.faultPath); assert.deepEqual(result.failures, []); result.actualRuntime = true;
  } catch (error) { result.failures.push({ type: 'terminal-failure', phase, message: String(error), stack: error.stack }); throw error; }
  finally {
    await Promise.allSettled([...pending]); await requests?.drain(); if (requests) await save('actual-requests.json', requests.rows);
    if (page && !page.isClosed()) { try { await save('actual-final-storage.json', await worldRuntimeEvidenceStorage(page)); await page.screenshot({ path: path.join(output, 'terminal.png') }); } catch (error) { result.finalObservationFailure = String(error); } }
    await context?.close().catch(e => { result.closeFailure = String(e); }); await browser?.close().catch(e => { result.closeFailure = String(e); }); await server?.close().catch(e => { result.closeFailure = String(e); });
    result.disposableBrowserClosed = Boolean(server) && !result.closeFailure; if (result.closeFailure) result.actualRuntime = false; await save('result.json', result);
  }
  if (result.closeFailure) throw Error('Disposable Firefox did not close cleanly: ' + result.closeFailure);
  return result;
}
