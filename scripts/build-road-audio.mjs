import { execFileSync } from 'node:child_process';
import { writeFileSync, existsSync, readFileSync, renameSync, mkdtempSync } from 'node:fs';
import { ROAD_WORDS } from '../src/data/oasis/roadCurriculum.js';

// Deliberate offline development command, never a runtime voice dependency or native recording.
const root = new URL('../public/assets/opening/audio/', import.meta.url);
const lines = { tibn: ROAD_WORDS.tibn, l_nun: { ar: 'نُون', source: 'authored Arabic letter name, pending native review; letter identity src/data/alphabet.json#nun', review: 'pending-native-review' } };
function hasSamples(path) {
  if (!existsSync(path)) return false;
  const data = readFileSync(path);
  if (data.toString('ascii', 0, 4) !== 'RIFF') return false;
  for (let at = 12; at + 8 <= data.length;) {
    const size = data.readUInt32LE(at + 4);
    if (data.toString('ascii', at, at + 4) === 'data') return size > 0 && at + 8 + size <= data.length;
    at += 8 + size + (size % 2);
  }
  return false;
}
const manifest = {};
for (const [id, line] of Object.entries(lines)) {
  const file = `${id}.wav`, path = new URL(file, root);
  if (!hasSamples(path)) {
    const scratch = mkdtempSync('/private/tmp/gogo-road-voice-');
    const spoken = `${scratch}/${id}.aiff`, converted = `${scratch}/${id}.wav`;
    execFileSync('/usr/bin/say', ['-v', 'Majed', '-r', '150', '-o', spoken, line.ar]);
    execFileSync('/usr/bin/afconvert', ['-f', 'WAVE', '-d', 'LEI16', spoken, converted]);
    if (!hasSamples(converted)) throw new Error(`${id}: generated voice contains zero audio samples; existing file preserved`);
    renameSync(converted, path);
  }
  manifest[id] = { file, ar: line.ar, source: line.source, voice: 'macOS Majed, generated development placeholder', nativeHumanRecording: false, review: 'pending-native-review' };
}
writeFileSync(new URL('road-manifest.json', root), JSON.stringify(manifest, null, 2) + '\n');
console.log(`${Object.keys(manifest).length} local development clips; native review pending.`);
