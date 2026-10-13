import fs from 'node:fs/promises';
import {createReadStream} from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';

export const ROOT = process.cwd();
export const RESERVE = 1610612736;
export const INPUT_LIMIT = 67108864;
export const OUTPUT_LIMIT = 268435456;
export const PRODUCT = {path: '.local/campaignCompletePlayableProduct/builds/complete384-story-pocket-v8-20261013T0103Z/final-product.json', sha256: '329bdba484bfcfa6f4e9ff5af49fd060b19d142c8f9a9073e162202d2cc944c0'};
export const RIGHTS = {path: '.local/campaignCompleteAssetRecords/current-story422-pocket-v8-v2/asset-records-descriptor.json', sha256: '57bebe1f915ad57e4fa5c10689d708330c4c09d235b27356da98470bc79c0dbc'};
export const AUTHORITY = Object.freeze({identityVerified: false, qualificationEvidenceVerified: false, reviewerAuthority: false, qualifiedVerified: false, qualifiedAcceptance: false, ownerApproved: false, rightsCleared: false, releaseReady: false});
export const digest = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
export const serialize = value => JSON.stringify(value, null, 2) + '\n';
export function safe(file) {
  assert(typeof file === 'string' && file.length > 0 && file.length < 2048 && !file.startsWith('/') && !file.includes('\\') && !file.split('/').includes('..') && !file.includes('\0'), 'Unsafe local path');
  return path.join(ROOT, file);
}
export async function actual(file) {
  const stat = await fs.stat(safe(file));
  assert(stat.isFile(), 'Not a file: ' + file);
  const hash = crypto.createHash('sha256');
  for await (const chunk of createReadStream(safe(file))) hash.update(chunk);
  return {path: file, sha256: hash.digest('hex'), bytes: stat.size};
}
export async function pin(row, metadata = false) {
  assert(row && /^[a-f0-9]{64}$/.test(row.sha256), 'Missing exact SHA256');
  const got = await actual(row.path);
  assert.equal(got.sha256, row.sha256, 'Changed evidence: ' + row.path);
  if (row.bytes !== undefined) assert.equal(got.bytes, row.bytes, 'Changed evidence length: ' + row.path);
  if (!metadata) return got;
  assert(got.bytes <= INPUT_LIMIT, 'Metadata input bound: ' + row.path);
  return fs.readFile(safe(row.path), 'utf8');
}
export const json = async row => JSON.parse(await pin(row, true));
export async function capacity(bytes = OUTPUT_LIMIT) {
  const stat = await fs.statfs(ROOT), free = Number(stat.bavail) * Number(stat.bsize);
  assert(free - bytes >= RESERVE, 'Preserve the 1.5 GiB disk reserve');
  return free;
}
export function newOutput(file) {
  assert(/^\.local\/campaignCompleteQualifiedReview\/[A-Za-z0-9_-]+$/.test(file), 'Use a new private packet name');
  return file;
}
export async function createOutput(file) {
  newOutput(file);
  await capacity();
  await fs.mkdir(safe('.local/campaignCompleteQualifiedReview'), {recursive: true});
  await fs.mkdir(safe(file), {recursive: false});
}
export function writer(output) {
  let writtenBytes = 0;
  return {get writtenBytes() {return writtenBytes;}, async write(name, value, format = 'json') {
    assert(/^[A-Za-z0-9_-]+\.(json|jsonl|tsv|html|md)$/.test(name));
    const body = format === 'jsonl' ? value.map(row => JSON.stringify(row)).join('\n') + '\n' : format === 'json' ? serialize(value) : value;
    const bytes = Buffer.from(body);
    assert(writtenBytes + bytes.length <= OUTPUT_LIMIT, 'Metadata output budget');
    await capacity(bytes.length);
    await fs.writeFile(safe(output + '/' + name), bytes, {flag: 'wx'});
    writtenBytes += bytes.length;
    return {path: output + '/' + name, sha256: digest(bytes), bytes: bytes.length};
  }};
}
export const pointerToken = key => String(key).replaceAll('~', '~0').replaceAll('/', '~1');
export const claimItem = row => ({...row, contentSHA256: digest(JSON.stringify(row)), qualifiedVerified: false, releaseReady: false});
export const FACETS = ['arabic-text', 'literal-english-meaning', 'teaching-and-acceptable-answers', 'voice-and-pronunciation', 'quran-text-and-reference', 'art-and-placement', 'commercial-rights-evidence'];
export const VERDICTS = ['acceptable-within-declared-scope', 'needs-correction', 'exclude', 'unreviewed'];
