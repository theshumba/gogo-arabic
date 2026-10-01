import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const DATA = process.env.GOGO_REFERENCE_DATA || path.join(HERE, 'data');
const REVIEW = path.join(DATA, 'review.json');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.jpg': 'image/jpeg', '.png': 'image/png' };
const qualities = new Set(['Placement', 'Scale', 'Depth', 'Colour', 'Light', 'Detail', 'Nature', 'People', 'Work', 'Atmosphere']);
const verdicts = new Set(['unreviewed', 'yes', 'no', 'favourite']);
const json = (res, status, data) => { res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }); res.end(JSON.stringify(data)); };
const catalog = () => JSON.parse(fs.readFileSync(path.join(HERE, 'catalog.json'), 'utf8'));
const read = () => fs.existsSync(REVIEW) ? JSON.parse(fs.readFileSync(REVIEW, 'utf8')) : { version: 1, updated: null, images: {} };
const empty = () => ({ verdict: 'unreviewed', note: '', qualities: [] });
function save(review, entries) {
  fs.mkdirSync(DATA, { recursive: true });
  fs.writeFileSync(REVIEW + '.tmp', JSON.stringify(review, null, 2) + '\n');
  fs.renameSync(REVIEW + '.tmp', REVIEW);
  const groups = { favourite: [], yes: [], no: [] };
  const counts = {};
  for (const e of entries) {
    const r = review.images[e.id];
    if (!r) continue;
    if (groups[r.verdict]) groups[r.verdict].push(e);
    if (['yes', 'favourite'].includes(r.verdict)) for (const q of r.qualities) counts[q] = (counts[q] || 0) + 1;
  }
  const lines = ['# Go Go Arabic reference taste', '', `Saved: ${review.updated}`, '', `${entries.length} references. ${groups.favourite.length} favourites, ${groups.yes.length} yes, ${groups.no.length} no. Unreviewed pictures are not owner approval.`, '', 'Read the actual reference images alongside these choices. Tags describe visible scenes; study prompts are suggestions. Third-party art remains reference material, not licensed game assets.', '', '## Qualities marked on kept pictures', '', ...Object.entries(counts).sort((a,b) => b[1]-a[1]).map(([q,n]) => `- ${q}: ${n}`)];
  for (const [v, label] of [['favourite', 'Favourites'], ['yes', 'Also keep'], ['no', 'Do not use as direction']]) {
    lines.push('', `## ${label}`, '');
    if (!groups[v].length) lines.push('None marked yet.');
    for (const e of groups[v]) {
      const r = review.images[e.id];
      lines.push(`- ${e.id}: ${e.game} · ${e.tags.join(', ')}`, `  - Image: docs/reference-library/${e.file}`, `  - Source: ${e.source_page}`);
      if (r.qualities.length) lines.push(`  - Owner selected: ${r.qualities.join(', ')}`);
      if (r.note) lines.push(`  - Owner note: ${r.note.replace(/\n/g, ' / ')}`);
    }
  }
  fs.writeFileSync(path.join(DATA, 'taste.md'), lines.join('\n') + '\n');
}
async function body(req) {
  let raw = '';
  for await (const chunk of req) { raw += chunk; if (raw.length > 250000) throw new Error('Request too large'); }
  return JSON.parse(raw);
}
export async function referenceRoutes(req, res) {
  const url = new URL(req.url, 'http://localhost');
  if (!url.pathname.startsWith('/references') && !url.pathname.startsWith('/api/references/')) return false;
  try {
    const p = decodeURIComponent(url.pathname);
    if (p === '/api/references/catalog' && req.method === 'GET') { json(res, 200, catalog()); return true; }
    if (p === '/api/references/review' && req.method === 'GET') { json(res, 200, read()); return true; }
    if (p === '/api/references/review' && req.method === 'POST') {
      if (req.headers.origin && req.headers.origin !== `http://${req.headers.host}`) { json(res, 403, {error:'Open the local reference viewer to save choices.'}); return true; }
      if (!req.headers['content-type']?.startsWith('application/json')) { json(res,415,{error:'Expected JSON'}); return true; }
      const request = await body(req);
      const entries = catalog().images;
      const ids = new Set(entries.map(e => e.id));
      if (!Array.isArray(request.updates) || !request.updates.length || request.updates.length > entries.length) throw new Error('Invalid updates');
      // Validate the entire batch before touching the saved record.
      const updates = request.updates.map(u => {
        if (!ids.has(u.id) || !verdicts.has(u.verdict) || typeof u.note !== 'string' || u.note.length > 2000 || !Array.isArray(u.qualities) || u.qualities.some(q => !qualities.has(q))) throw new Error('Invalid reference choice');
        return { id: u.id, verdict: u.verdict, note: u.note, qualities: [...new Set(u.qualities)] };
      });
      const review = read(); const previous = [];
      for (const u of updates) {
        previous.push({id:u.id, ...(review.images[u.id] || empty())});
        const {id, ...record} = u;
        review.images[id] = record;
      }
      review.updated = new Date().toISOString(); save(review, entries);
      json(res,200,{ok:true,review,previous}); return true;
    }
    if (p === '/api/references/export' && req.method === 'GET') {
      res.writeHead(200, {'Content-Type':'application/json','Content-Disposition':'attachment; filename="gogo-reference-choices.json"','Cache-Control':'no-store'});
      res.end(JSON.stringify(read(),null,2)); return true;
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') { json(res,405,{error:'Method not allowed'});return true; }
    const rel = p === '/references' || p === '/references/' ? 'index.html' : p.replace(/^\/references\//,'');
    if (!['index.html','app.js','style.css'].includes(rel) && !/^media\/[a-zA-Z0-9-]+\.(jpg|png)$/.test(rel)) { json(res,404,{error:'Not found'});return true; }
    const file = path.join(HERE,rel);
    if (!fs.existsSync(file)) { json(res,404,{error:'Reference file missing'});return true; }
    res.writeHead(200,{'Content-Type':TYPES[path.extname(file)] || 'application/octet-stream','Cache-Control':rel.startsWith('media/')?'private, max-age=86400':'no-store'});
    if (req.method === 'HEAD') res.end(); else fs.createReadStream(file).pipe(res);
    return true;
  } catch (e) { json(res,400,{error:e.message});return true; }
}
