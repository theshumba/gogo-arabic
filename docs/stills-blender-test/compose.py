"""Finish the Blender sample and make a self-contained Desktop viewer.

Run after build.py: python3 docs/stills-blender-test/compose.py
"""
import base64
import json
import math
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageEnhance, ImageOps, ImageChops

HERE = Path(__file__).resolve().parent
RAW = Path('/tmp/gogo-blender')
OUT = HERE / 'png'
OUT.mkdir(exist_ok=True)
sys.path.insert(0, str(HERE.parent / 'stills'))
from sprites import cast_sprite

scene = json.loads((RAW / 'scene.json').read_text())
W, H = scene['size']
ZOOM = 4
CAST = [
    ('amal', 4.2, 6.0, 'up', 'Amal, approaching the bread stall'),
    ('fatima', 8.5, 6.0, 'down', 'Fatima, beside her bread stall'),
    ('hassan', 14.1, 6.3, 'side', 'Hassan, on the lane beside the pool'),
    ('rashid', 10.0, 12.3, 'down', 'Rashid, watching the north road'),
]


def project(x, y):
    # Interpolate Blender's own projected grid, not a separately tuned camera.
    x0, y0 = math.floor(x - 0.5), math.floor(y - 0.5)
    base = scene['grid'][f'{x0},{y0}']
    right = scene['grid'][f'{x0+1},{y0}']
    north = scene['grid'][f'{x0},{y0+1}']
    return tuple(round(base[i] + (x-x0-0.5)*(right[i]-base[i]) +
                       (y-y0-0.5)*(north[i]-base[i])) for i in [0, 1])


def outline(im, ids):
    """One native pixel on visible object boundaries, never on cast shadows."""
    src, labels = im.load(), ids.load()
    result = im.copy()
    dst = result.load()
    for y in range(1, H-1):
        for x in range(1, W-1):
            label = labels[x, y]
            if label[0] < 5:  # Ground has object ID zero.
                continue
            if any(max(abs(labels[x+dx,y+dy][i]-label[i]) for i in range(3)) > 6
                   for dx,dy in [(1,0),(-1,0),(0,1),(0,-1)]):
                dst[x, y] = tuple(round(c * 0.60) for c in src[x, y])
    return result


frames = []
for f in range(scene['frames']):
    im = Image.open(RAW / f'frame{f}.png').convert('RGB')
    im = ImageEnhance.Color(im).enhance(1.12)
    im = ImageEnhance.Brightness(im).enhance(1.12)
    im = outline(im, Image.open(RAW / f'ids{f}.png').convert('RGB'))
    im = ImageOps.posterize(im, 5).convert('RGBA')
    for key, x, y, direction, _ in sorted(CAST, key=lambda c: -c[2]):
        px, py = project(x, y)
        shadow = Image.new('RGBA', (W,H))
        ImageDraw.Draw(shadow).ellipse((px-6,py-2,px+6,py+1), fill=(46,29,23,75))
        im.alpha_composite(shadow)
        im.alpha_composite(cast_sprite(key, direction), (px-8, py-23))
    frames.append(im.convert('RGB'))

assert any(ImageChops.difference(frames[0], frame).getbbox() for frame in frames[1:]), 'Render sequence is static'
frames[0].resize((W*ZOOM,H*ZOOM), Image.Resampling.NEAREST).save(OUT/'01-blender-village.png')
frames[0].save(HERE/'village-native.png')
frames[0].save(HERE/'village.webp', save_all=True, append_images=frames[1:], duration=120, loop=0, lossless=True)
sheet = Image.new('RGB', (W*4,H*4))
for i, frame in enumerate(frames):
    sheet.paste(frame, ((i%4)*W,(i//4)*H))
sheet.save(HERE/'village-frames.png')
Image.open(RAW/'model.png').save(HERE/'model.png')

things = []
for t in scene['things']:
    x0,y0,x1,y1 = t['screen']
    things.append(dict(name=t['name'],kind=t['kind'],x=x0/16,y=y0/16,
                       w=(x1-x0)/16,h=(y1-y0)/16,note=t['note']))
for key,x,y,direction,label in CAST:
    px,py = project(x,y)
    things.append(dict(name=label,kind='person',x=(px-8)/16,y=(py-23)/16,w=1,h=1.5))
(HERE/'things.json').write_text(json.dumps({'screens':{
    '01-blender-village.png': dict(label='Blender village example',squarePx=16,zoom=ZOOM,
        camera=[0,0],things=things)}}, indent=2)+'\n')

def data(path, mime):
    return f'data:{mime};base64,' + base64.b64encode(path.read_bytes()).decode()

html = (HERE/'viewer.html').read_text()
for token,path,mime in [
    ('ANIMATION',HERE/'village.webp','image/webp'),
    ('STILL',HERE/'village-native.png','image/png'),
    ('MODEL',HERE/'model.png','image/png'),
    ('BEFORE',HERE.parent/'stills/out/06-village-palm-g.png','image/png'),
]:
    html = html.replace('{{'+token+'}}',data(path,mime))
(HERE/'index.html').write_text(html)
desktop = Path.home()/'Desktop'/'Go-Go Arabic - Blender Example.html'
desktop.write_text(html)
print(f'Saved {len(frames)} frames, {len(things)} reviewable things, and {desktop}')
