import http from 'node:http';
import { referenceRoutes } from '../reference-library/routes.mjs';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import crypto from 'node:crypto';
import { execFile } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const DOCS = path.resolve(HERE, '..');
const DATA = path.join(HERE, 'data');
const REVIEW = path.join(DATA, 'review.json');
const BEFORE = path.join(DATA, 'before');
const CROPS = path.join(DATA, 'crops');
for (const d of [DATA, BEFORE, CROPS]) fs.mkdirSync(d, { recursive: true });

const NAMES = {
  stills: 'Approved stills (29 Sep)',
  'stills-astra-max-mega': 'Astra Max · Complete Oasis',
  'stills-sonnet-test': 'Sonnet 5.5 (first test)',
  'stills-opus-test': 'Opus 5.5 (first test)',
  'stills-opus-fresh-test': 'Opus 5.5 (fresh run)',
  'stills-v2-swe2': 'SWE-2 (big districts)',
  'stills-v2-fusion': 'Fusion (big districts)',
  'stills-v2-opus61': 'Opus 6.1 (big districts)',
  'stills-revamp': 'Revamp · the playable places',
  'stills-revamp-kit-interiors': 'Revamp kit · indoor pieces',
  'stills-revamp-kit-exteriors': 'Revamp kit · outdoor pieces',
  'stills-revamp-kit-ui': 'Revamp kit · screens',
};
const MIME = { '.html': 'text/html; charset=utf-8', '.png': 'image/png', '.json': 'application/json', '.js': 'text/javascript', '.md': 'text/markdown; charset=utf-8' };

const hashCache = new Map();
const sha = (file) => {
  const st = fs.statSync(file);
  const c = hashCache.get(file);
  if (c && c.mtime === st.mtimeMs) return c.hash;
  const hash = crypto.createHash('sha1').update(fs.readFileSync(file)).digest('hex').slice(0, 12);
  hashCache.set(file, { mtime: st.mtimeMs, hash });
  return hash;
};

const pngs = (dir) => (fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.toLowerCase().endsWith('.png')).sort() : []);

function scan() {
  const sets = [];
  for (const name of fs.readdirSync(DOCS).filter((n) => /^stills/.test(n)).sort()) {
    const base = path.join(DOCS, name);
    if (!fs.statSync(base).isDirectory()) continue;
    const sub = pngs(path.join(base, 'png')).length ? 'png' : pngs(path.join(base, 'out')).length ? 'out' : '';
    const files = pngs(path.join(base, sub));
    if (!files.length) continue;
    sets.push({ id: name, label: NAMES[name] || name, sub, images: files.map((f) => ({ id: `${name}/${f}`, file: f, hash: sha(path.join(base, sub, f)) })) });
  }
  return sets;
}

const readReview = () => (fs.existsSync(REVIEW) ? JSON.parse(fs.readFileSync(REVIEW, 'utf8')) : { version: 1, images: {}, wins: [] });
const writeReview = (obj) => {
  const tmp = REVIEW + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(obj, null, 1));
  fs.renameSync(tmp, REVIEW);
};

const setDir = (id) => {
  const s = scan().find((x) => x.id === id);
  return s ? path.join(DOCS, s.id, s.sub) : null;
};
const safeJoin = (base, rel) => {
  const p = path.resolve(base, rel);
  return p.startsWith(base + path.sep) ? p : null;
};

function loadOpus61() {
  try {
    const dir = path.join(DOCS, 'stills-v2-opus61');
    const ctx = { window: {} };
    vm.runInNewContext(fs.readFileSync(path.join(dir, 'manifest.js'), 'utf8'), ctx);
    const comp = JSON.parse(fs.readFileSync(path.join(dir, 'composition.json'), 'utf8'));
    return { manifest: ctx.window.STILLS, comp };
  } catch { return null; }
}

function thingsHere(setId, file, circle, w, h) {
  try {
    const d = JSON.parse(fs.readFileSync(path.join(DOCS, setId, 'things.json'), 'utf8'));
    const e = d.screens?.[file];
    if (!e) return null;
    const zoom = e.zoom || 1, sq = e.squarePx || 16, [cx, cy] = e.camera || [0, 0];
    const t = (px, py) => [(cx + px / zoom) / sq, (cy + py / zoom) / sq];
    const [tx0, ty0] = t(circle.x0 * w, circle.y0 * h), [tx1, ty1] = t(circle.x1 * w, circle.y1 * h);
    const inside = (e.things || []).filter((k) => k.x < tx1 && k.x + (k.w || 1) > tx0 && k.y < ty1 && k.y + (k.h || 1) > ty0).map((k) => `${k.name}${k.kind ? ` (${k.kind})` : ''}${k.note ? ` [${k.note}]` : ''} at square ${k.x},${k.y}`);
    return { district: e.label || '', squares: `${tx0.toFixed(1)},${ty0.toFixed(1)} to ${tx1.toFixed(1)},${ty1.toFixed(1)}`, people: inside, things: true };
  } catch { return null; }
}

function whatIsHere(setId, file, circle, w, h) {
  const g = thingsHere(setId, file, circle, w, h);
  if (g) return g;
  if (setId !== 'stills-v2-opus61') return null;
  const o = loadOpus61();
  const e = o?.manifest.find((m) => m.file === file);
  if (!e) return null;
  const dist = o.comp.find((c) => c.title === e.group);
  if (!dist || e.kind === 'overview' || e.kind === 'cast') return null;
  const hasCam = !!e.camera;
  if (!hasCam && e.kind !== 'map') return null;
  const zoom = e.zoom || 1, cx = hasCam ? e.camera.x : 0, cy = hasCam ? e.camera.y : 0;
  const toTile = (px, py) => [(cx + px / zoom) / 16, (cy + py / zoom) / 16];
  const [tx0, ty0] = toTile(circle.x0 * w, circle.y0 * h), [tx1, ty1] = toTile(circle.x1 * w, circle.y1 * h);
  const pad = 1;
  const people = dist.people.filter((p) => p.x + 0.5 >= tx0 - pad && p.x + 0.5 <= tx1 + pad && p.y + 0.5 >= ty0 - pad && p.y + 0.5 <= ty1 + pad).map((p) => `${p.key} (${p.role}) at square ${p.x},${p.y}`);
  return { district: dist.title, squares: `${tx0.toFixed(1)},${ty0.toFixed(1)} to ${tx1.toFixed(1)},${ty1.toFixed(1)}`, people };
}

const pyCrop = (all) => new Promise((resolve) => {
  const jobs = all.filter((j) => !fs.existsSync(j.out));
  if (!jobs.length) return resolve();
  const jf = path.join(DATA, 'crop-jobs.json');
  fs.writeFileSync(jf, JSON.stringify(jobs));
  execFile('python3', [path.join(HERE, 'crop.py'), jf], (err) => { if (err) console.error('crop failed', err.message); resolve(); });
});

const cropName = (id, c, imgHash) => `${id.replace(/[\\/]/g, '__').replace(/\.png$/i, '')}__${c.id}__${crypto.createHash('sha1').update([c.x0, c.y0, c.x1, c.y1, imgHash].join()).digest('hex').slice(0, 6)}.png`;

async function exportAll() {
  const review = readReview();
  const sets = scan();
  const setOf = Object.fromEntries(sets.map((s) => [s.id, s]));
  const pad = (n) => String(n).padStart(2, '0');
  const now = new Date();
  const stamp = `${now.getDate()} ${now.toLocaleString('en-GB', { month: 'short' })} ${now.getFullYear()} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
  const jobs = [];
  const fixLines = [`# Fix list (${stamp})`, '', 'Every red circle Melusi has not yet marked fixed. Fix the thing inside the circle, redraw the still, then leave the circle open: only Melusi marks it fixed.', ''];
  const labelCount = {};
  let open = 0;
  const liked = [], binned = [], love = [];
  for (const [id, rec] of Object.entries(review.images)) {
    const [setId, ...rest] = id.split('/');
    const file = rest.join('/');
    const set = setOf[setId];
    if (!set) continue;
    if (rec.verdict === 'like') liked.push(id);
    if (rec.verdict === 'bin') binned.push(id);
    const dir = path.join(DOCS, set.id, set.sub);
    const imgHash = set.images.find((i) => i.file === file)?.hash || '';
    const imgPath = safeJoin(dir, file);
    if (!imgPath || !fs.existsSync(imgPath)) continue;
    const w = rec.w || 0, h = rec.h || 0;
    const problems = (rec.circles || []).filter((c) => c.kind === 'problem' && c.status !== 'fixed');
    for (const c of rec.circles || []) {
      for (const l of c.labels || []) labelCount[l] = (labelCount[l] || 0) + (c.kind === 'problem' ? 1 : 0);
      if (c.kind === 'love') love.push({ id, c });
      jobs.push({ src: imgPath, out: path.join(CROPS, cropName(id, c, imgHash)), box: [c.x0, c.y0, c.x1, c.y1], kind: c.kind });
    }
    if (!problems.length) continue;
    fixLines.push(`## ${set.label} · ${file}`, '', `File: ${['docs', set.id, set.sub, file].filter(Boolean).join('/')}${rec.baseHash && set.images.find((i) => i.file === file)?.hash !== rec.baseHash ? ' (redrawn since circled)' : ''}`, '');
    problems.forEach((c) => {
      open++;
      const here = w && h ? whatIsHere(setId, file, c, w, h) : null;
      fixLines.push(`- **Circle ${c.n}** ${c.status === 'still-wrong' ? '(marked still wrong after a fix) ' : ''}${(c.labels || []).length ? `[${c.labels.join(', ')}] ` : ''}${c.note ? `"${c.note}"` : '(no note)'}`);
      if (w && h) fixLines.push(`  - Pixels ${Math.round(c.x0 * w)},${Math.round(c.y0 * h)} to ${Math.round(c.x1 * w)},${Math.round(c.y1 * h)} of ${w}x${h}`);
      if (here) fixLines.push(`  - ${here.district ? here.district + ', ' : ''}squares ${here.squares}${here.people.length ? `; inside: ${here.people.join('; ')}` : (here.things ? '; nothing from the things list inside, look at the crop' : '; no people inside (props are not in the composition list, look at the crop)')}`);
      fixLines.push(`  - Crop: docs/review-tool/data/crops/${cropName(id, c, imgHash)}`);
    });
    fixLines.push('');
  }
  if (!open) fixLines.push('Nothing open. No red circles waiting.');
  const top = Object.entries(labelCount).sort((a, b) => b[1] - a[1]).filter((x) => x[1]);
  const taste = [
    `# Taste record (${stamp})`, '',
    'What Melusi liked, binned and loved, written by the review tool. Use it with the `gogo-world-look` skill: build toward the liked and loved, away from the binned.', '',
    '## Liked screens', '', ...(liked.length ? liked.map((i) => `- ${setOf[i.split('/')[0]]?.label}: ${i.split('/').slice(1).join('/')}`) : ['- none yet']), '',
    '## Binned screens', '', ...(binned.length ? binned.map((i) => `- ${setOf[i.split('/')[0]]?.label}: ${i.split('/').slice(1).join('/')}`) : ['- none yet']), '',
    '## Green circles (more of this)', '', ...(love.length ? love.map(({ id, c }) => `- ${setOf[id.split('/')[0]]?.label}, ${id.split('/').slice(1).join('/')}: ${c.note || '(no note)'}`) : ['- none yet']), '',
    '## Problems that keep coming back', '', ...(top.length ? top.map(([l, n]) => `- ${l}: ${n}`) : ['- none yet']), '',
    '## Model comparisons', '', ...((review.wins || []).length ? review.wins.map((w) => `- ${w.winner === 'tie' ? 'Neither' : w.winner === 'a' ? w.a : w.b} beat ${w.winner === 'tie' ? `(tie) ${w.a} vs ${w.b}` : w.winner === 'a' ? w.b : w.a}`) : ['- none yet']), '',
  ];
  fs.writeFileSync(path.join(DATA, 'fix-list.md'), fixLines.join('\n'));
  fs.writeFileSync(path.join(DATA, 'taste.md'), taste.join('\n'));
  await pyCrop(jobs);
  return { open, liked: liked.length, binned: binned.length, crops: jobs.length };
}

const send = (res, code, body, type = 'application/json') => { res.writeHead(code, { 'Content-Type': type, 'Cache-Control': 'no-store' }); res.end(body); };
const body = (req) => new Promise((r) => { const c = []; req.on('data', (d) => c.push(d)); req.on('end', () => r(Buffer.concat(c).toString())); });

const server = http.createServer(async (req, res) => {
  try {
    if (await referenceRoutes(req, res)) return;
    const url = new URL(req.url, 'http://x');
    const p = decodeURIComponent(url.pathname);
    if (p === '/' || p === '/index.html') return send(res, 200, fs.readFileSync(path.join(HERE, 'index.html')), MIME['.html']);
    if (p === '/favicon.ico') return send(res, 204, '', 'image/x-icon');
    if (p === '/api/sets') return send(res, 200, JSON.stringify(scan()));
    if (p === '/api/review' && req.method === 'GET') return send(res, 200, JSON.stringify(readReview()));
    if (p === '/api/review' && req.method === 'POST') { writeReview(JSON.parse(await body(req))); send(res, 200, '{"ok":true}'); exportAll().catch((e) => console.error('auto-export failed', e.message)); return; }
    if (p === '/api/snapshot' && req.method === 'POST') {
      const { id } = JSON.parse(await body(req));
      const [setId, ...rest] = id.split('/');
      const dir = setDir(setId);
      const src = dir && safeJoin(dir, rest.join('/'));
      if (!src || !fs.existsSync(src)) return send(res, 404, '{}');
      const hash = sha(src);
      const name = `${id.replace(/[\\/]/g, '__').replace(/\.png$/i, '')}__${hash}.png`;
      const dest = path.join(BEFORE, name);
      if (!fs.existsSync(dest)) fs.copyFileSync(src, dest);
      return send(res, 200, JSON.stringify({ hash, before: name }));
    }
    if (p === '/api/export' && req.method === 'POST') return send(res, 200, JSON.stringify(await exportAll()));
    if (p.startsWith('/img/')) {
      const [, , setId, ...rest] = p.split('/');
      const dir = setDir(setId);
      const f = dir && safeJoin(dir, rest.join('/'));
      if (!f || !fs.existsSync(f)) return send(res, 404, 'not found', 'text/plain');
      res.writeHead(200, { 'Content-Type': MIME['.png'], 'Cache-Control': 'no-cache' });
      return fs.createReadStream(f).pipe(res);
    }
    if (p.startsWith('/before/')) {
      const f = safeJoin(BEFORE, p.slice(8));
      if (!f || !fs.existsSync(f)) return send(res, 404, 'not found', 'text/plain');
      res.writeHead(200, { 'Content-Type': MIME['.png'] });
      return fs.createReadStream(f).pipe(res);
    }
    send(res, 404, 'not found', 'text/plain');
  } catch (e) { console.error(e); send(res, 500, JSON.stringify({ error: String(e.message) })); }
});

const start = (port) => {
  const onError = (e) => {
    server.removeListener('listening', onListening);
    if (e.code === 'EADDRINUSE' && port < 3190) start(port + 1); else throw e;
  };
  const onListening = () => {
    server.removeListener('error', onError);
    const url = `http://127.0.0.1:${port}/${process.env.OPEN_REFERENCES === '1' ? 'references/' : ''}`;
    console.log(`Review tool running at ${url}  (close this window to stop it)`);
    if (process.env.NO_OPEN !== '1') execFile('open', [url]);
  };
  server.once('error', onError);
  server.once('listening', onListening);
  server.listen(port, '127.0.0.1');
};
start(Number(process.env.PORT) || 3171);
