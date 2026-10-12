import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import path from 'node:path';
import {spawn} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {ROOT, OUT, physical, ref, writeNew, pin} from './campaignCompletePreviewCore.mjs';

export async function closedChild(script, args, directory, name, env = {}) {
  assert(directory.startsWith(OUT + '/'));
  const sourceBefore = await ref(script), startedAtUTC = new Date().toISOString();
  const rawLog = directory + '/' + name + '.log';
  await fs.mkdir(path.dirname(physical(rawLog)), {recursive: true});
  const handle = await fs.open(physical(rawLog), 'wx');
  const actualArgv = [process.execPath, ...(args.nodeOptions || []), physical(script), ...args.scriptArguments];
  let childPID = null, launchError = null, actualExitCode = null, actualSignal = null;
  try {
    const child = spawn(actualArgv[0], actualArgv.slice(1), {cwd: ROOT, env: {...process.env, ...env}, stdio: ['ignore', handle.fd, handle.fd]});
    childPID = child.pid ?? null;
    await new Promise(resolve => {
      child.on('error', error => {launchError = error.message;});
      child.on('close', (code, signal) => {actualExitCode = code; actualSignal = signal; resolve();});
    });
  } finally {await handle.close();}
  const finishedAtUTC = new Date().toISOString(), sourceAfter = await ref(script);
  const processReceipt = {
    schemaVersion: 1, kind: 'ordinary-private-campaign-closed-source-process',
    script, scriptSHA256: sourceBefore.sha256, scriptSHA256After: sourceAfter.sha256,
    startedAtUTC, finishedAtUTC, elapsedWallMilliseconds: Date.parse(finishedAtUTC) - Date.parse(startedAtUTC),
    actualArgv, actualCwd: ROOT, actualChildPID: childPID, actualExitCode, actualSignal, launchError,
    sourceAltered: sourceBefore.sha256 !== sourceAfter.sha256, rawLog, rawLogSHA256: (await ref(rawLog)).sha256,
    browserLaunches: 0, ownerBrowserActions: 0, published: false,
  };
  const receipt = await writeNew(directory + '/' + name + '.process.json', processReceipt);
  const output = (await fs.readFile(physical(rawLog), 'utf8'));
  const objects = output.trim().split('\n').flatMap(line => {try {return [JSON.parse(line)];} catch {return [];}});
  const summary = {receipt, actualExitCode, actualSignal, launchError, sourceAltered: processReceipt.sourceAltered, result: objects.at(-1) || null};
  console.log(JSON.stringify(summary));
  if (actualExitCode !== 0 || launchError || processReceipt.sourceAltered) throw Error('Closed child failed; retained output: ' + rawLog);
  return summary;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (process.argv[2] === '--prepare') {
    const directory = OUT + '/source-processes/' + new Date().toISOString().replace(/[^0-9]/g, '') + '-' + process.pid;
    await closedChild('scripts/campaignCompletePreviewPrepare.mjs', {nodeOptions: ['--max-old-space-size=256'], scriptArguments: ['--prepare', ...process.argv.slice(3)]}, directory, 'prepare-child');
  } else {
  assert(['--source-tests', '--root-build'].includes(process.argv[2]));
  assert.equal(process.argv.length, 5);
  const requestRef = {path: process.argv[3], sha256: process.argv[4]};
  const request = JSON.parse(await pin(requestRef));
  const manifest = JSON.parse(await pin(request.manifest));
  if (process.argv[2] === '--source-tests') {
    await closedChild('scripts/campaignCompletePreviewTests.mjs', {nodeOptions: ['--max-old-space-size=256', '--experimental-vm-modules'], scriptArguments: ['--request', requestRef.path, requestRef.sha256]}, manifest.directory, 'source-test-child');
  } else {
    assert.equal(process.env.CAMPAIGN_COMPLETE_PREVIEW_ROOT_BUILD, '1');
    await closedChild('scripts/campaignCompletePreviewCompile.mjs', {nodeOptions: ['--max-old-space-size=2048'], scriptArguments: ['--compile', requestRef.path, requestRef.sha256]}, request.outputDirectory, 'actual-compiler-child', {CAMPAIGN_COMPLETE_PREVIEW_ROOT_BUILD: '1'});
  }
  }
}
