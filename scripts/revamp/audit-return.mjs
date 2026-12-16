// Only read the named tables. No imports, shell commands or path evaluation from RETURN.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';
const dir = process.argv[2];
assert(dir, 'Supply the folder of writing');
const table = (file) => {
  const [head, ...lines] = readFileSync(join(dir, file + '.tsv'), 'utf8')
    .trimEnd()
    .split(/\r?\n/);
  const keys = head.split('\t');
  return lines.map((line, i) => {
    const fields = line.split('\t');
    assert.equal(fields.length, keys.length, file + ' row ' + (i + 2));
    return Object.fromEntries(keys.map((k, i) => [k, fields[i]]));
  });
};
const lines = [
  '02-Oasis',
  '03-Library',
  '04-Marketplace',
  '05-Farmland',
  '06-Camp',
  '07-Mountain',
  '08-Coast',
  '09-Palace',
  '10-12-13',
].flatMap((f) => table(f + '-lines'));
const review = table('14-Sound-and-Arabic-review');
const promises = table('01-Promises');
const episodes = table('11-List-1-story');
const count = (rows, key) =>
  Object.fromEntries(
    [...new Set(rows.map((r) => r[key]))].map((v) => [v, rows.filter((r) => r[key] === v).length])
  );
const { clips } = JSON.parse(readFileSync('src/data/opening/elevenV4Audio.json'));
const refs = [
  ...new Set(
    [...lines, ...review].flatMap(
      (r) =>
        Object.values(r)
          .join(' ')
          .match(/\b[a-f0-9]{24}\b/g) || []
    )
  ),
];
const unknown = refs.filter((id) => clips[id]?.modelId !== 'eleven_v4');
console.log({
  promises: promises.length,
  episodes: episodes.length,
  lines: lines.length,
  status: count(lines, 'status'),
  review: review.length,
  priority: count(review, 'priority'),
  referencedClipIDs: refs.length,
  outsideRegistry: unknown.length,
});
if (unknown.length) console.log(unknown);
