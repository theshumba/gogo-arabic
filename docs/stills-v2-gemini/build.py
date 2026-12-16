"""Build all 44 Oasis stills for Gemini 3.8 Flash.
Usage: python3 docs/stills-v2-gemini/build.py
"""
import sys
sys.dont_write_bytecode = True
import json
from pathlib import Path
from PIL import Image
from lib import *
import village, groves, spring, souk, scholars, caravan, interiors, overview

HERE = Path(__file__).resolve().parent
PNG = HERE / 'png'
PNG.mkdir(exist_ok=True)

SCREENS = []
THINGS = {'screens': {}}

def save(sc, slug, title, desc, zoom=3, tiles=None, centre=None, group='The Oasis'):
    n = len(SCREENS) + 1
    filename = f'{n:02d}-{slug}.png'
    if tiles:
        w, h = tiles[0] * 16, tiles[1] * 16
        cx, cy = centre[0] * 16, centre[1] * 16
        x = max(0, min(sc.w - w, round(cx - w / 2)))
        y = max(0, min(sc.h - h, round(cy - h / 2)))
    else:
        x = y = 0
        w, h = sc.w, sc.h
        
    im = sc.img.crop((x, y, x + w, y + h))
    im = im.resize((w * zoom, h * zoom), Image.Resampling.NEAREST)
    im.save(PNG / filename)
    
    visible = [
        t for t in sc.things
        if t['x'] * 16 < x + w and (t['x'] + t['w']) * 16 > x and t['y'] * 16 < y + h and (t['y'] + t['h']) * 16 > y
    ]
    THINGS['screens'][filename] = dict(
        label=title,
        squarePx=16,
        zoom=zoom,
        camera=[x, y],
        things=visible
    )
    SCREENS.append(dict(
        file=filename,
        title=title,
        description=desc,
        group=group,
        width=im.width,
        height=im.height,
        zoom=zoom,
        camera=[x, y],
        native=[w, h],
        full=tiles is None
    ))

print("Building Gemini 3.8 Flash Oasis stills...")

# 1. World overview
save(
    overview.build(),
    'oasis-overview',
    'The Oasis',
    'Six large districts joined by roads. A symbolic overview in the approved map style.',
    zoom=2
)

# 2. Six districts: full maps, screen sizes, outdoor moments, and connected interiors
districts = [
    ('village', village),
    ('groves', groves),
    ('spring', spring),
    ('souk', souk),
    ('scholars', scholars),
    ('caravan', caravan)
]

for name, mod in districts:
    sc, centre, moments = mod.build()
    
    # Full district map (1x)
    save(
        sc,
        name + '-full-map',
        sc.label + ' · whole district',
        f'{sc.w // 16} × {sc.h // 16} squares. Small working places linked by readable paths.',
        zoom=1,
        group=sc.label
    )
    
    # Same spot across three screen sizes (Phone, Laptop, Monitor)
    for size, z, ts in [('phone', 2, (22, 12)), ('laptop', 3, (30, 19)), ('monitor', 4, (40, 22))]:
        save(
            sc,
            name + '-' + size,
            sc.label + ' · ' + size,
            f'The same spot, {ts[0]} × {ts[1]} squares visible at {z}×.',
            zoom=z,
            tiles=ts,
            centre=centre,
            group=sc.label
        )
        
    # Two outdoor moments
    for i, (focus, m_title, m_desc) in enumerate(moments, 1):
        save(
            sc,
            f'{name}-moment-{i}',
            m_title,
            m_desc,
            zoom=3,
            tiles=(30, 19),
            centre=focus,
            group=sc.label
        )
        
    # Connected interior
    inside = getattr(interiors, name)()
    save(
        inside,
        name + '-interior',
        inside.label,
        'A connected interior at laptop size, with clear walking space around the work.',
        zoom=3,
        tiles=(30, 19),
        centre=(15, 9.5),
        group=sc.label
    )

# 3. Cast sheet
save(
    overview.cast(),
    'oasis-cast',
    'The Oasis cast',
    'Every person has a different combination of covering, clothing, age and skin tone. Hand-authored native pixel grids.',
    zoom=3
)

# Metadata generation
(HERE / 'things.json').write_text(json.dumps(THINGS, ensure_ascii=False, indent=2))
(HERE / 'screens.js').write_text('const SCREENS = ' + json.dumps(SCREENS, ensure_ascii=False, indent=2) + ';\n')
(HERE / 'manifest.json').write_text(json.dumps(SCREENS, ensure_ascii=False, indent=2))

print(f'Done! Successfully built {len(SCREENS)} numbered PNGs and generated things.json.')
