import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import { baghdadAudioSources } from '../src/data/oasis/baghdadAudio.js';
const out = '.local/complete-game-evidence/baghdad/audio';
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const protectedPaths = ['src/data/oasis/roadCurriculum.js', 'src/data/opening/audioModels.json', 'src/data/opening/mountainHealerAudioModels.json', 'src/data/opening/mountainHearthAudioModels.json', 'src/data/opening/mountainWeatherAudioModels.json', 'src/data/opening/mountainShelterAudioModels.json', 'src/data/opening/mountainPassAudioModels.json', 'public/assets/opening/people.png'];
const protectedBefore = Object.fromEntries(protectedPaths.map(path => [path, sha(readFileSync(path))]));
mkdirSync(join(out, 'aiff'), { recursive: true });
const voices = execFileSync('/usr/bin/say', ['-v', '?'], { encoding: 'utf8' });
assert(/^Majed\s+ar_001\s/m.test(voices), 'The local Arabic Majed voice must already be installed. Do not install or download it.');
const prior = existsSync(join(out, 'manifest.json')) ? JSON.parse(readFileSync(join(out, 'manifest.json'))).clips || {} : {};
const clips = {}, source = baghdadAudioSources();
function pcm(bytes) {
  assert.equal(bytes.toString('ascii', 0, 4), 'RIFF'); assert.equal(bytes.toString('ascii', 8, 12), 'WAVE');
  let format, data;
  for (let at = 12; at + 8 <= bytes.length;) {
    const id = bytes.toString('ascii', at, at + 4), size = bytes.readUInt32LE(at + 4); assert(at + 8 + size <= bytes.length, 'Truncated WAV chunk');
    if (id === 'fmt ') format = { encoding: bytes.readUInt16LE(at + 8), channels: bytes.readUInt16LE(at + 10), sampleRate: bytes.readUInt32LE(at + 12), bits: bytes.readUInt16LE(at + 22) };
    if (id === 'data') data = bytes.subarray(at + 8, at + 8 + size);
    at += 8 + size + size % 2;
  }
  assert(format?.encoding === 1 && format.bits === 16 && data?.length > 0 && data.length % 2 === 0);
  let peak = 0; for (let at = 0; at < data.length; at += 2) peak = Math.max(peak, Math.abs(data.readInt16LE(at))); assert(peak > 0, 'The development clip is silent.');
  return { ...format, sampleBytes: data.length, seconds: data.length / (format.channels * format.sampleRate * 2), peak };
}
const snapshot = () => writeFileSync(join(out, 'manifest.json'), JSON.stringify({ sourceOnly: true, voice: 'installed macOS Majed, generated development placeholder', nativeHumanRecording: false, review: 'pending-native-review', releaseReady: false, clips }, null, 2) + '\n');
for (const [id, line] of Object.entries(source)) {
  assert(/^[A-Za-z][A-Za-z0-9]*$/.test(id));
  const wav = join(out, id + '.wav'), aiff = join(out, 'aiff', id + '.aiff');
  if (!existsSync(wav) || prior[id]?.ar !== line.ar || prior[id]?.sha256 !== sha(readFileSync(wav))) {
    execFileSync('/usr/bin/say', ['-v', 'Majed', '-r', '150', '-o', aiff, line.ar]);
    execFileSync('/usr/bin/afconvert', ['-f', 'WAVE', '-d', 'LEI16', aiff, wav]);
  }
  const bytes = readFileSync(wav);
  // Independently decode the actual WAV into another private PCM file, then inspect its samples.
  const decoded = join(out, id + '.decoded.wav'); execFileSync('/usr/bin/afconvert', ['-f', 'WAVE', '-d', 'LEI16', wav, decoded]);
  const sample = pcm(readFileSync(decoded));
  clips[id] = { file: id + '.wav', ar: line.ar, en: line.en, source: line.source || 'src/data/oasis/baghdadLines.js, original fictional dialogue', sha256: sha(bytes), decodedSha256: sha(readFileSync(decoded)), decodedWith: '/usr/bin/afconvert, PCM sample inspection', ...sample, voice: 'macOS Majed, generated development placeholder', nativeHumanRecording: false, review: 'pending-native-review' };
  snapshot(); if (Object.keys(clips).length % 10 === 0) process.stdout.write(JSON.stringify({ clips: Object.keys(clips).length, total: Object.keys(source).length }) + '\n');
}
const protectedAfter = Object.fromEntries(protectedPaths.map(path => [path, sha(readFileSync(path))]));
const changed = protectedPaths.filter(path => protectedBefore[path] !== protectedAfter[path]);
const manifest = { sourceOnly: true, voice: 'installed macOS Majed, generated development placeholder', nativeHumanRecording: false, review: 'pending-native-review', releaseReady: false, clips, words: 4, models: Object.keys(source).length - 4, independentlyDecoded: Object.keys(clips).length, actualBrowserPlayback: 0, productionAudioImports: 0, protectedBefore, protectedAfter, protectedChanged: changed, sourceHashes: Object.fromEntries(['src/data/oasis/baghdadLines.js', 'src/data/oasis/baghdadCurriculum.js', 'src/data/oasis/baghdadAudio.js'].map(path => [path, sha(readFileSync(path))])) };
writeFileSync(join(out, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
assert.deepEqual(changed, [], 'Protected source/media changed during private audio preparation.');
process.stdout.write(JSON.stringify({ clips: Object.keys(clips).length, decoded: manifest.independentlyDecoded, protectedChanged: changed, productionImports: 0, sourceOnly: true }) + '\n');
