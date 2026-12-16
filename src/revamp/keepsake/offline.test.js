import { test, expect, vi } from 'vitest';
import { Blob } from 'node:buffer';
import {createHash,webcrypto} from 'node:crypto';
import { gzipSync } from 'node:zlib';
import { checkPackList, expandPack } from './offline.js';
vi.stubGlobal('crypto',webcrypto);
vi.stubGlobal('Blob',Blob);
const stamp = '7'.repeat(24);
const text = 'A journey home';
const p = gzipSync(text);
const fake = {
  bytes: p.length,
  size: text.length,
  sha: createHash('sha256').update(p).digest('hex'),
  rows: [
    ['index.html', 4, 'text/html'],
    ['play/index.html', 10, 'text/html'],
  ],
};
const edition = (pack) => ({ packs: [pack], stamp, total: pack.bytes, count: 2 });
test('validate all offline file names, lengths and types before unpacking', () => {
  expect(checkPackList(edition(fake), stamp).size).toBe(14);
  for (const path of [
    'https://elsewhere.invalid',
    '../index.html',
    '/play/index.html',
    'assets/../../index.html',
    'play/index.html',
    'private/save.json',
    'assets/title?x',
  ]) {
    const pack = { ...fake, rows: [[path, 4, 'text/html'], fake.rows[1]] };
    expect(() => checkPackList(edition(pack), stamp)).toThrow();
  }
  expect(() => checkPackList(edition(fake), '1'.repeat(24))).toThrow();
  expect(() => checkPackList(edition({ ...fake, size: 3 }), stamp)).toThrow();
});
test('offline bundles are rejected on corruption, truncation and overrun', async () => {
  const bytes = await expandPack(p, fake);
  expect(new TextDecoder().decode(bytes)).toBe(text);
  await expect(expandPack(p.subarray(1), fake)).rejects.toThrow();
  await expect(expandPack(p, { ...fake, size: 2 })).rejects.toThrow();
  await expect(expandPack(p, { ...fake, sha: '1'.repeat(64) })).rejects.toThrow();
});
