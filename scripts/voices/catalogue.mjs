import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { parse } from 'acorn';
import { WORDS, PHRASES, LETTER_SOUNDS } from '../../experiments/five/shared/data.js';
import { NATIVE_WORDS } from '../../src/data/oasis/roadCurriculum.js';

// Casting choices, not native-speaker or pronunciation approval.
const voices = {
  Narrator: 'JBFqnCBsd6RMkjVDRZzb', 'Arabic teacher': 'Xb7hH8MSUJpSbSDYk0k2',
  Mum: 'EXAVITQu4vr4xnSDxMaL', 'Umm Amal': 'EXAVITQu4vr4xnSDxMaL',
  Fatima: 'XrExE9yKIg1WjnnlVkGX', 'Shaykh Tariq': 'pqHfZKP75CvOlQylNhV4',
  Noor: 'cgSgspJ2msm6clMCkdW9', Khadija: 'pFZP5JQG7iQjIQuC4Bku',
  Yasmin: 'FGY2WhTYpPnrIDTdsKH5', Sami: 'bIHbv24MWmeRgasZH58o',
  Omar: 'cjVigY5qzO86Huf0OWal', Maryam: 'hpp4J3VqNfWAUOO0d1Us',
  Ibrahim: 'CwhRBWXzGAHq8TQ4Fs17', Zahra: 'Xb7hH8MSUJpSbSDYk0k2',
  Player: 'SAz9YHcvj6GT2YYXdXww', 'Arabic narrator': 'onwK4e9ZLuTAKqWW03F9',
};
export const lookupKey = (speaker, language, text) => JSON.stringify([speaker || 'Narrator', language, text]);
const jobs = new Map();
function add(text, speaker, language, source, target, priority = 3) {
  if (!text || typeof text !== 'string') return;
  const key = lookupKey(speaker, language, text);
  const id = crypto.createHash('sha256').update(key).digest('hex').slice(0, 24);
  const row = jobs.get(id) || { id, key, text, speaker, language, voiceId: voices[speaker] || voices['Arabic narrator'], sources: [], targets: [], priority };
  row.priority = Math.min(row.priority, priority);
  if (!row.sources.includes(source)) row.sources.push(source);
  if (target && !row.targets.includes(target)) row.targets.push(target);
  jobs.set(id, row);
}
const source = 'src/revamp/story/opening.js';
const ast = parse(fs.readFileSync(source, 'utf8'), { ecmaVersion: 'latest', sourceType: 'module' });
const named = { MUM: 'Mum', FATIMA: 'Fatima', TARIQ: 'Shaykh Tariq', NOOR: 'Noor' };
function walk(node) {
  if (!node || typeof node !== 'object') return;
  if (node.type === 'ObjectExpression') {
    const fields = Object.fromEntries(node.properties.filter(p => p.type === 'Property' && p.value.type === 'Literal').map(p => [p.key.name || p.key.value, p.value.value]));
    const spread = node.properties.find(p => p.type === 'SpreadElement' && named[p.argument.name]);
    const who = fields.who || named[spread?.argument.name] || 'Narrator';
    if (fields.en) add(fields.en, who, 'en', source, null, 0);
    // Stage directions are narrated, even when attached to a character's lesson.
    if (fields.intro) add(fields.intro, 'Narrator', 'en', source, null, 0);
    if (fields.gentle) add(fields.gentle, 'Narrator', 'en', source, null, 0);
  }
  for (const value of Object.values(node)) if (Array.isArray(value)) value.forEach(walk); else if (value && typeof value === 'object') walk(value);
}
walk(ast);
for (const dir of fs.readdirSync('public/revamp/places')) {
  const file = `public/revamp/places/${dir}/place.json`;
  if (!fs.existsSync(file)) continue;
  const place = JSON.parse(fs.readFileSync(file));
  for (const look of place.looks || []) {
    const word = NATIVE_WORDS[look.word];
    if (!word) continue;
    let recorded = false;
    for (const ext of ['m4a', 'wav']) {
      const target = `public/assets/opening/audio/${look.word}.${ext}`;
      if (fs.existsSync(target)) { add(word.ar, 'Arabic teacher', 'ar', file, target, 1); recorded = true; }
    }
    if (!recorded) add(word.ar, 'Arabic teacher', 'ar', file, `public/assets/opening/audio/${look.word}.wav`, 1);
  }
  for (const look of place.looks || []) add(look.text, 'Narrator', 'en', file, null, 0);
  for (const person of place.people || []) for (const line of person.talk || []) {
    if (typeof line === 'string') add(line, person.name, 'en', file, null, 0);
    else { add(line.ar, person.name, 'ar', file, null, 0); if (!line.ar) add(line.en, person.name, 'en', file, null, 0); }
  }
}
// Exact phrase variants for speakers in the playable story, and the player's replies.
for (const [speaker, ids] of Object.entries({ Mum: ['sabah'], Fatima: ['salam','maadha','hadhaKhubz'], 'Shaykh Tariq': ['tariqTrial'], Player: ['sabahReply','salamReply','wantBread','wantWater','shukran','shukranJazilan'] })) {
  for (const id of ids) add(PHRASES[id].ar, speaker, 'ar', `experiments/five/shared/data.js#${id}`, null, 0);
}
for (const [id, row] of Object.entries({ ...WORDS, ...PHRASES, ...LETTER_SOUNDS })) {
  for (const base of ['public/assets/opening/audio', 'experiments/five/shared/audio']) {
    for (const ext of ['m4a','wav']) if (fs.existsSync(`${base}/${id}.${ext}`)) add(row.ar, 'Arabic teacher', 'ar', 'experiments/five/shared/data.js', `${base}/${id}.${ext}`, 1);
  }
}
// Catalogue every registered ordinary speech clip. Quran recordings are separate and excluded.
function entries(value, file) {
  if (!value || typeof value !== 'object') return;
  if (value.ar && value.file) {
    const target = value.destination ? `public/${value.destination}` : `public/assets/opening/audio/${value.file}`;
    if (fs.existsSync(target) && !/quran|recitation/i.test(target)) {
      const existing = [...jobs.values()].find(j => j.targets.includes(target));
      if (!existing) add(value.ar, 'Arabic narrator', 'ar', file, target, value.ar.trim().split(/\s+/).length > 2 ? 2 : 3);
    }
    return;
  }
  for (const v of Object.values(value)) entries(v, file);
}
for (const dir of ['public/assets/opening/audio', 'src/data/opening']) for (const name of fs.readdirSync(dir)) {
  if (!name.endsWith('.json')) continue;
  const file = `${dir}/${name}`;
  entries(JSON.parse(fs.readFileSync(file, 'utf8')), file);
}
const rows = [...jobs.values()].sort((a,b) => a.priority - b.priority || a.sources[0].localeCompare(b.sources[0]) || a.text.length - b.text.length);
const result = { model: 'eleven_v4', nativeReviewed: false, voices, jobs: rows };
fs.mkdirSync('.local/elevenlabs-v4', { recursive: true });
fs.writeFileSync('.local/elevenlabs-v4/queue.json', JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify({ jobs: rows.length, characters: rows.reduce((n,j)=>n+[...j.text].length,0), priorities: [0,1,2,3].map(priority=>({priority,jobs:rows.filter(j=>j.priority===priority).length,characters:rows.filter(j=>j.priority===priority).reduce((n,j)=>n+[...j.text].length,0)})) }));
