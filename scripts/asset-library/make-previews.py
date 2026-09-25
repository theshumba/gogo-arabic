# Makes one preview strip per downloaded art pack (and per existing Kenmi sub-pack) for docs/scope.
import os, json
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.normpath(os.path.join(HERE, '..', '..'))
OUT = os.path.join(REPO, 'docs', 'scope', 'previews')
os.makedirs(OUT, exist_ok=True)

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
    index.append({'kind': kind, 'category': cat, 'pack': name, 'images': len(pngs), 'preview': 'previews/' + fn})

with open(os.path.join(REPO, 'docs', 'scope', 'packs.json'), 'w') as f:
    json.dump(index, f, indent=1)
print(len(index), 'packs previewed')
