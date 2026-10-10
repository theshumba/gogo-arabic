// Installed local Majed only. Private outputs, no production writes or network fallbacks.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import { seaOfInkAudioSources, seaOfInkAudioOverlay } from '../src/data/oasis/seaOfInkAudio.js';
const out = '.local/seaOfInk/audio',
  sha = (b) => createHash('sha256').update(b).digest('hex');
const manifests = fs
    .readdirSync('src/data/opening')
    .filter((f) => f === 'audioModels.json' || f.endsWith('AudioModels.json'))
    .sort()
    .map((f) => 'src/data/opening/' + f),
  earlier = {};
for (const p of manifests)
  for (const [id, row] of Object.entries(JSON.parse(fs.readFileSync(p)))) {
    if (earlier[id]) assert.deepEqual(row, earlier[id], id);
    earlier[id] = row;
  }
const source = seaOfInkAudioSources(),
  SEA_OF_INK_AUDIO_REUSES = {};
assert.equal(
  Object.keys(earlier).length,
  1816,
  'Actual 1816 registered rows, all later frozen source/media banks remain prepared'
);
const frozenLineFiles = fs
    .readdirSync('src/data/oasis')
    .filter((f) => f.endsWith('Lines.js') && !f.startsWith('seaOfInk'))
    .map((f) => 'src/data/oasis/' + f),
  frozenLines = { ...earlier };
for (const file of frozenLineFiles)
  for (const [key, value] of Object.entries(await import(pathToFileURL(path.resolve(file)))))
    if (key.endsWith('_LINES'))
      for (const [id, row] of Object.entries(value)) if (row?.ar && row?.en) frozenLines[id] = row;
for (const [id, line] of Object.entries(source))
  if (!SEA_OF_INK_AUDIO_REUSES[id])
    assert(
      !Object.values(frozenLines).some((prior) => prior.ar === line.ar),
      'Duplicate exact registered or frozen familiar recording ' + id
    );
assert.equal(Object.keys(SEA_OF_INK_AUDIO_REUSES).length, 0);
const tracked = [
  'src/data/oasis/seaOfInkAudio.js',
  'src/data/oasis/seaOfInkCurriculum.js',
  'src/data/oasis/seaOfInkMediaBindings.js',
  'src/data/oasis/seaOfInkLines.js',
  'scripts/seaOfInkAudio.mjs',
  ...manifests,
  'src/data/oasis/coastalTravelLines.js',
];
const sourceHashes = Object.fromEntries(tracked.map((p) => [p, sha(fs.readFileSync(p))]));
// Other agents own new unregistered models. Their dedup snapshot is evidence, not an audio-source dependency.
const dedupSnapshotHashes = Object.fromEntries(
  frozenLineFiles.map((p) => [p, sha(fs.readFileSync(p))])
);
function files(dir) {
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .flatMap((d) => (d.isDirectory() ? files(path.join(dir, d.name)) : [path.join(dir, d.name)]));
}
const protectedBefore = Object.fromEntries(
  [...files('public/assets/opening'), ...manifests, 'src/data/oasis/roadCurriculum.js'].map((p) => [
    p,
    sha(fs.readFileSync(p)),
  ])
);
assert(
  /^Majed\s+ar_001\s/m.test(execFileSync('/usr/bin/say', ['-v', '?'], { encoding: 'utf8' })),
  'Installed Majed required. No network fallback.'
);
fs.mkdirSync(out + '/aiff', { recursive: true });
const previous = fs.existsSync(out + '/manifest.json')
    ? JSON.parse(fs.readFileSync(out + '/manifest.json')).clips || {}
    : {},
  clips = {};
function pcm(bytes) {
  assert.equal(bytes.toString('ascii', 0, 4), 'RIFF');
  assert.equal(bytes.toString('ascii', 8, 12), 'WAVE');
  let fmt, data;
  for (let at = 12; at + 8 <= bytes.length; ) {
    const tag = bytes.toString('ascii', at, at + 4),
      size = bytes.readUInt32LE(at + 4);
    assert(at + 8 + size <= bytes.length);
    if (tag === 'fmt ')
      fmt = {
        encoding: bytes.readUInt16LE(at + 8),
        channels: bytes.readUInt16LE(at + 10),
        sampleRate: bytes.readUInt32LE(at + 12),
        bits: bytes.readUInt16LE(at + 22),
      };
    if (tag === 'data') data = bytes.subarray(at + 8, at + 8 + size);
    at += 8 + size + (size % 2);
  }
  assert(fmt?.encoding === 1 && fmt.bits === 16 && data?.length > 0 && data.length % 2 === 0);
  let peak = 0;
  for (let at = 0; at < data.length; at += 2) peak = Math.max(peak, Math.abs(data.readInt16LE(at)));
  assert(peak > 0, 'Empty or silent PCM');
  return {
    ...fmt,
    sampleBytes: data.length,
    seconds: data.length / (fmt.channels * fmt.sampleRate * 2),
    peak,
  };
}
let generated = 0,
  reused = 0;
for (const [id, line] of Object.entries(source)) {
  assert(/^[A-Za-z][A-Za-z0-9]*$/.test(id));
  let file, reuse, bytes;
  const canonical = SEA_OF_INK_AUDIO_REUSES[id];
  if (canonical) {
    const prior = earlier[canonical];
    assert.equal(prior.ar, line.ar);
    assert.equal(prior.en, line.en);
    assert.equal(prior.review, 'pending-native-review');
    assert.equal(prior.nativeHumanRecording, false);
    const priorFile = path.join('public/assets/opening/audio', prior.file);
    bytes = fs.readFileSync(priorFile);
    assert.equal(sha(bytes), prior.sha256);
    protectedBefore[priorFile] = sha(bytes);
    file = path.relative(out, priorFile);
    reuse = {
      canonicalAudioId: canonical,
      reusedFrom: priorFile,
      reusedSource: prior.source,
      generatedForSeaOfInk: false,
    };
    reused++;
  } else {
    assert(!Object.hasOwn(earlier, id));
    file = id + '.wav';
    const target = out + '/' + file,
      aiff = out + '/aiff/' + id + '.aiff';
    if (
      !fs.existsSync(target) ||
      previous[id]?.ar !== line.ar ||
      previous[id]?.sha256 !== sha(fs.readFileSync(target))
    ) {
      execFileSync('/usr/bin/say', ['-v', 'Majed', '-r', '150', '-o', aiff, line.ar]);
      execFileSync('/usr/bin/afconvert', ['-f', 'WAVE', '-d', 'LEI16', aiff, target]);
    }
    bytes = fs.readFileSync(target);
    reuse = { canonicalAudioId: id, generatedForSeaOfInk: true };
    generated++;
  }
  const decoded = out + '/' + id + '.decoded.wav';
  execFileSync('/usr/bin/afconvert', ['-f', 'WAVE', '-d', 'LEI16', out + '/' + file, decoded]);
  const decodedBytes = fs.readFileSync(decoded),
    original = pcm(bytes);
  assert.deepEqual(pcm(decodedBytes), original);
  clips[id] = {
    file,
    ar: line.ar,
    en: line.en,
    source: line.source,
    sha256: sha(bytes),
    decodedFile: id + '.decoded.wav',
    decodedSha256: sha(decodedBytes),
    decodedWith: '/usr/bin/afconvert and independent RIFF/sample inspection',
    ...original,
    ...reuse,
    voice: 'installed macOS Majed, generated development placeholder',
    nativeHumanRecording: false,
    review: 'pending-native-review',
  };
  fs.writeFileSync(
    out + '/manifest.json',
    JSON.stringify({ sourceOnly: true, clips, releaseReady: false }, null, 2) + '\n'
  );
  if (Object.keys(clips).length % 10 === 0)
    console.log(
      JSON.stringify({
        privateBindings: Object.keys(clips).length,
        total: Object.keys(source).length,
      })
    );
}
assert.equal(generated, Object.keys(source).length);
assert.equal(reused, 0);
const protectedAfter = Object.fromEntries(
    Object.keys(protectedBefore).map((p) => [p, sha(fs.readFileSync(p))])
  ),
  protectedChanged = Object.keys(protectedBefore).filter(
    (p) => protectedBefore[p] !== protectedAfter[p]
  );
assert.deepEqual(protectedChanged, []);
for (const [p, h] of Object.entries(sourceHashes)) assert.equal(sha(fs.readFileSync(p)), h, p);
const manifest = {
  sourceOnly: true,
  words: 3,
  models: Object.keys(source).length - 3,
  newWordClips: 3,
  newModelClips: Object.keys(source).length - 3,
  newDevelopmentClips: generated,
  exactEarlierClipBindings: reused,
  canonicalReuses: SEA_OF_INK_AUDIO_REUSES,
  independentlyDecoded: Object.keys(source).length,
  actualBrowserPlayback: 0,
  productionAudioImports: 0,
  nativeHumanRecording: false,
  review: 'pending-native-review',
  qualifiedReview: 'pending',
  releaseReady: false,
  clips,
  sourceHashes,
  dedupSnapshotHashes,
  protectedBefore,
  protectedAfter,
  protectedChanged,
};
const { overlay, bindings } = seaOfInkAudioOverlay(earlier, manifest);
for (const [id, row] of Object.entries(earlier)) assert.deepEqual(overlay[id], row, id);
for (const id of Object.keys(SEA_OF_INK_AUDIO_REUSES))
  assert.deepEqual(overlay[id], earlier[id], 'Exact canonical familiar row: ' + id);
assert.equal(Object.keys(overlay).length, Object.keys(earlier).length + generated);
fs.writeFileSync(out + '/manifest.json', JSON.stringify(manifest, null, 2) + '\n');
fs.writeFileSync(
  out + '/overlay.json',
  JSON.stringify(
    {
      sourceOnly: true,
      sourceHashes,
      earlierRowsPreserved: Object.keys(earlier).length,
      appendedRows: generated,
      aliasRows: 0,
      productionImports: 0,
      overlay,
      bindings,
    },
    null,
    2
  ) + '\n'
);
console.log(
  JSON.stringify({
    newWords: 3,
    newModels: generated - 3,
    exactEarlierReuses: reused,
    decoded: generated,
    earlierRowsPreserved: Object.keys(earlier).length,
    protectedFiles: Object.keys(protectedBefore).length,
    protectedChanged,
  })
);
