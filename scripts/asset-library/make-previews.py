# Makes one preview strip per downloaded art pack (and per existing Kenmi sub-pack) for docs/scope.
import os, json, re
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.normpath(os.path.join(HERE, '..', '..'))
OUT = os.path.join(REPO, 'docs', 'scope', 'previews')
os.makedirs(OUT, exist_ok=True)
LIC = json.load(open(os.path.join(HERE, 'licences.json')))

def tile_size(d, pngs):
    for s in [d] + [p[1] for p in pngs]:
        m = re.search(r'(?<!\d)(16|32|48|64)\s*[x*]?\s*\1(?!\d)', os.path.relpath(s, REPO), re.I)
        if m: return int(m.group(1))
    sizes = [p[2] for p in pngs]
    for t in (16, 32):
        if sum(s == (t, t) for s in sizes) > len(sizes) / 2: return t
    big = [s for s in sizes if s[0] >= 64 and s[1] >= 64]
    if big and all(w % 16 == 0 and h % 16 == 0 for w, h in big) and any(w % 32 or h % 32 for w, h in big): return 16

def meta(kind, cat, name, d, pngs):
    key = f'kenmi/{name}' if kind == 'owned' else f'art/{cat}/{name}'
    m = {k: v for k, v in LIC['categories'].get(cat, {}).items()}
    m.update(LIC['packs'].get(key, {}))
    m.setdefault("tile", None); m["tile"] = m["tile"] or tile_size(d, pngs)
    return {k: m.get(k) for k in ('use', 'licence', 'tile', 'worlds', 'note')}

def packs():
    lib = os.path.join(REPO, 'asset-library', 'art')
    for cat in sorted(os.listdir(lib)):
        for p in sorted(os.listdir(os.path.join(lib, cat))):
            d = os.path.join(lib, cat, p)
            if os.path.isdir(d): yield ('new', cat, p, d)
    k = os.path.join(REPO, 'public', 'assets', 'kenmi')
    for p in sorted(os.listdir(k)):
        yield ('owned', 'kenmi', p, os.path.join(k, p))

index = []
for kind, cat, name, d in packs():
    pngs = []
    for r, _, fs in os.walk(d):
        for f in fs:
            if f.lower().endswith('.png') and 'mockup' not in f.lower() and 'preview' not in f.lower():
                try:
                    im = Image.open(os.path.join(r, f)); pngs.append((im.width * im.height, os.path.join(r, f), im.size))
                except Exception: pass
    if not pngs: continue
    pngs.sort(reverse=True)
    pick = [p for p in pngs if p[2][0] <= 1024 and p[2][1] <= 1024][:4] or pngs[:1]
    H = 150; strip = []
    for _, path, (w, h) in pick:
        im = Image.open(path).convert('RGBA')
        s = max(1, min(4, H // max(1, h))) if h < H else None
        im = im.resize((w * s, h * s), Image.NEAREST) if s else im.resize((max(1, int(w * H / h)), H), Image.NEAREST)
        strip.append(im)
    W = sum(i.width for i in strip) + 10 * (len(strip) - 1)
    canvas = Image.new('RGBA', (min(W, 900), max(i.height for i in strip)), (40, 34, 46, 255))
    x = 0
    for im in strip:
        if x >= canvas.width: break
        canvas.alpha_composite(im.crop((0, 0, min(im.width, canvas.width - x), im.height)), (x, 0)); x += im.width + 10
    fn = f'{kind}-{cat}-{name}.png'.replace(' ', '_')
    canvas.convert('RGB').save(os.path.join(OUT, fn), optimize=True)
    index.append({'kind': kind, 'category': cat, 'pack': name, 'images': len(pngs), 'preview': 'previews/' + fn, **meta(kind, cat, name, d, pngs)})

with open(os.path.join(REPO, 'docs', 'scope', 'packs.json'), 'w') as f:
    json.dump(index, f, indent=1)
print(len(index), 'packs previewed')
