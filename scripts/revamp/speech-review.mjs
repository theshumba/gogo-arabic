// A local-only desk. Read known tables as text, never load a URL or execute
// anything specified by a writer. Keep the published build out of this report.
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';
import { strict as assert } from 'node:assert';
const [, , dir, output] = process.argv;
assert(dir && output, 'Give the RETURN directory and a local HTML output file.');
const root = resolve('public/assets/voices/v4');
const { clips } = JSON.parse(readFileSync('src/data/opening/elevenV4Audio.json', 'utf8'));
const read = (name) => {
  const [title, ...rows] = readFileSync(join(dir, name + '.tsv'), 'utf8')
    .trimEnd()
    .split(/\r?\n/);
  const keys = title.split('\t');
  return rows.map((line, i) => {
    const fields = line.split('\t');
    assert.equal(fields.length, keys.length, name + ' line ' + (i + 2));
    return Object.fromEntries(keys.map((k, j) => [k, fields[j]]));
  });
};
const volumes = [
  '02-Oasis',
  '03-Library',
  '04-Marketplace',
  '05-Farmland',
  '06-Camp',
  '07-Mountain',
  '08-Coast',
  '09-Palace',
  '10-12-13',
];
const lines = volumes.flatMap((v) => read(v + '-lines'));
const questions = read('14-Sound-and-Arabic-review');
const ids = (r) => [
  ...new Set(
    Object.values(r)
      .join(' ')
      .match(/\b[0-9a-f]{24}\b/gu) || []
  ),
];
const h = (text) =>
  String(text || '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
const refs = (r) =>
  ids(r)
    .map((id) => {
      const clip = clips[id];
      if (!clip) return '<p>Absent from the V4 register · ' + h(id) + '</p>';
      return (
        '<p>' +
        h(clip.speaker) +
        ' · ' +
        h(clip.review) +
        '</p><p lang="' +
        h(clip.language) +
        '" dir="auto">' +
        h(clip.text) +
        '</p><a href="#' +
        id +
        '">Find take</a>'
      );
    })
    .join('');
const known = new Map(lines.map((line) => [line.scene_id, line]));
assert.equal(known.size, lines.length);
const all = [...new Set([...lines, ...questions].flatMap(ids))];
const absent = all.filter((id) => !Object.hasOwn(clips, id));
const takes = Object.entries(clips)
  .map(([id, clip]) => {
    assert(/^[0-9a-f]{24}$/.test(id));
    assert.equal(clip.file, 'assets/voices/v4/' + id + '.mp3');
    assert.equal(clip.modelId, 'eleven_v4');
    const p = join(root, id + '.mp3');
    const bytes = readFileSync(p);
    assert.equal(clip.bytes, bytes.length);
    assert.equal(clip.sha256, createHash('sha256').update(bytes).digest('hex'));
    const wanted = lines.filter((l) => ids(l).includes(id)).map((l) => l.scene_id);
    return (
      '<article id="' +
      id +
      '"><h3>' +
      h(clip.speaker) +
      ' · ' +
      h(clip.review) +
      '</h3><p>' +
      id +
      '</p><p lang="' +
      h(clip.language) +
      '" dir="auto">' +
      h(clip.text) +
      '</p><p>' +
      h(wanted.join(', ')) +
      '</p><a href="' +
      h(pathToFileURL(p).href) +
      '">Open local recording</a></article>'
    );
  })
  .join('');
function card(r) {
  return (
    '<article id="' +
    h(r.scene_id) +
    '"><h3>' +
    h(r.scene_id) +
    ' · ' +
    h(r.speaker_or_sound) +
    '</h3><small>To ' +
    h(r.listener) +
    ' · ' +
    h(r.status) +
    ' in the proposal</small><p>' +
    h(r.intended_meaning) +
    '</p><p>' +
    h(r.review_question) +
    '</p>' +
    refs(r) +
    '</article>'
  );
}
const numbers = (s) => String(s).padStart(2, '0');
function links(r) {
  const sceneIds = new Set();
  for (const m of r.scene_ids.matchAll(/([A-Z0-9]{2,3}-[A-Z]{3}-)(\d\d)(?: to \1(\d\d))?/gu)) {
    for (let n = Number(m[2]); n <= Number(m[3] || m[2]); n++)
      if (known.has(m[1] + numbers(n))) sceneIds.add(m[1] + numbers(n));
  }
  return [...sceneIds].map((id) => '<a href="#' + id + '">' + id + '</a>').join(' · ');
}
const q = questions
  .slice()
  .sort((a, b) => Number(a.priority) - Number(b.priority))
  .map(
    (r) =>
      '<article><h3>' +
      h(r.review_id) +
      ' · ' +
      h(r.needs) +
      ' · Priority ' +
      h(r.priority) +
      '</h3><b>' +
      h(r.wording_or_sound) +
      '</b><p>' +
      h(r.question) +
      '</p><p>' +
      links(r) +
      '</p>' +
      refs(r) +
      '</article>'
  )
  .join('');
const style = `:root{--cloth:#fdf5dd;--ink:#311f20;--teal:#045457;--rule:#c7a777;--card:#fffdf4}body{margin:0 auto;color:var(--ink);background:var(--cloth);padding:1em;max-width:960px;font:17px/1.5 Georgia,serif;overflow-wrap:anywhere}h1,h2,h3{font-weight:500}h2{font-size:30px}h3{margin:0}nav{background:var(--cloth);padding:.5em 0;position:sticky;top:0;border-bottom:1px solid var(--rule);display:flex;flex-wrap:wrap;gap:1em}article,h2{scroll-margin-top:110px}article{background:var(--card);border:1px solid var(--rule);margin:1em 0;padding:1.4em}a{color:var(--teal)}[lang=ar]{font-size:1.6em}input{font:inherit;max-width:14em}`;
const html =
  '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>GoGo Arabic • Reading and listening desk</title><style>' +
  style +
  '</style><nav><a href="#notes">Questions</a><a href="#lines">Scenes</a><a href="#takes">Takes</a><input type="search" aria-label="Find a word, speaker or scene" placeholder="Find a word or person"></nav><h1>Reading and listening desk</h1><p>A local copy of the proposals with links to the available takes. No sound plays until a recording is opened. The credited voice may differ from the speaker in the scene. A matching file cannot confirm a performance or a pronunciation.</p><h2 id="notes">Questions · ' +
  questions.length +
  '</h2>' +
  q +
  '<h2 id="lines">Scene proposals · ' +
  lines.length +
  '</h2>' +
  lines.map(card).join('') +
  '<h2 id="takes">Registered V4 takes · ' +
  Object.keys(clips).length +
  '</h2>' +
  takes +
  `<script>
const field=document.querySelector('input');
const cards=[...document.querySelectorAll('article')];
function key(s){return s.normalize('NFD').replace(/[\\u064b-\\u0652]/g,'').toLowerCase()}
const words=cards.map(c=>key(c.textContent));
function find(){const k=key(field.value);cards.forEach((c,i)=>c.hidden=!words[i].includes(k))}
field.addEventListener('input',find);
document.addEventListener('click',e=>{if(e.target.closest('a[href^="#"]')){field.value='';find()}});
</script></html>`;
writeFileSync(output, html);
console.log({
  questions: questions.length,
  urgent: questions.filter((r) => r.priority === '1').length,
  scenes: lines.length,
  proposedIds: all.length,
  absent: absent.map((id) => lines.filter((l) => ids(l).includes(id)).map((l) => l.scene_id)),
  verifiedBytes: Object.keys(clips).length,
  registeredArabic: Object.values(clips).filter((c) => c.language === 'ar').length,
});
