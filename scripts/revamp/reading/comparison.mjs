import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { homedir } from 'node:os';
import { resolve } from 'node:path';
import { books } from '../../../src/revamp/reading/bindings.js';
import { alterations } from '../../../src/revamp/art/memories/index.js';

const prefix = process.env.GOGO_SHOTS || '/tmp/gogo-world/decisions';
const dest = resolve(homedir(), 'Desktop', 'GoGo-Arabic-Returns.html');
const enc = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
const proof = (id, k) => resolve(prefix, id + '-' + k + '.png');
const groups = books
  .filter((b) => alterations[b.id] && existsSync(proof(b.id, 'before')))
  .map((b) => {
    const views = ['before', 'first', 'second'].map((k, i) => {
      const text = i ? b.options[i - 1][0] : 'Before';
      const src = 'data:image/png;base64,' + readFileSync(proof(b.id, k)).toString('base64');
      return (
        '<figure><img alt="' +
        enc(text) +
        '" src="' +
        src +
        '"><figcaption>' +
        enc(text) +
        '</figcaption></figure>'
      );
    });
    return (
      '<section id="' +
      b.id +
      '"><h2>' +
      enc(b.title) +
      '</h2><p>' +
      enc(b.decision) +
      '</p><div>' +
      views.join('') +
      '</div></section>'
    );
  });
writeFileSync(
  dest,
  '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>When you come back · GoGo Arabic</title><style>:root{--night:#181421;--glow:#ffc45d;--ink:#ffeccc}body{margin:auto;padding:4vw;background-color:var(--night);color:var(--ink);font:18px/1.45 system-ui;max-width:1450px}h1,h2{font:normal 2.6em Georgia;color:var(--glow);margin-bottom:.2em}h2{font-size:1.7em}div{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}figure{margin:0 0 26px}img{width:100%;image-rendering:pixelated}section{padding-top:1rem;border-top:1px solid var(--glow);margin-top:2rem}figcaption{font:normal 1.2em Georgia;margin-top:.5em}@media(max-width:720px){div{grid-template-columns:1fr;gap:0}}</style><h1>When you come back</h1><p>Look across each row to see the same place before you arrive and after either choice. You will see one of those changes on your own journey.</p>' +
    groups.join('') +
    '</html>'
);
console.log(groups.length, dest);
