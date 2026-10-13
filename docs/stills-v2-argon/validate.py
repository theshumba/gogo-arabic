#!/usr/bin/env python3
"""Validate all 44 PNG exports, camera crop agreement, placement checks, and things.json."""
import json, sys
from pathlib import Path
from PIL import Image

HERE = Path(__file__).resolve().parent
manifest = json.loads((HERE / 'manifest.json').read_text())
things = json.loads((HERE / 'things.json').read_text())['screens']
checks = json.loads((HERE / 'inspection/placement-checks.json').read_text())

assert len(manifest) == 44, f'Expected 44 renders, got {len(manifest)}'
assert len(things) == 44, f'Expected 44 things entries, got {len(things)}'

pngs = sorted(p.name for p in (HERE / 'png').glob('*.png'))
assert len(pngs) == 44, f'Expected 44 PNGs in png/, got {len(pngs)}'

for r in manifest:
    f = r['file']
    im = Image.open(HERE / 'png' / f)
    assert im.size == (r['width'], r['height']), f'{f} size mismatch: {im.size} vs {(r["width"], r["height"])}'
    assert not checks.get(f), f'{f} has placement issues: {checks.get(f)}'
    t_rec = things[f]
    assert t_rec['squarePx'] == 16 and t_rec['zoom'] == r['zoom'], f'{f} metadata mismatch'
    assert len(t_rec['things']) > 0, f'{f} has empty things list'

# Verify camera agreement across Phone (22x12 @ 2x), Laptop (30x19 @ 3x), Monitor (40x22 @ 4x)
for i in range(6):
    base = 1 + i * 7
    phone, laptop, monitor = manifest[base + 1], manifest[base + 2], manifest[base + 3]
    assert (phone['width'], phone['height']) == (704, 384), phone
    assert (laptop['width'], laptop['height']) == (1440, 912), laptop
    assert (monitor['width'], monitor['height']) == (2560, 1408), monitor
    pcx = phone['camera'][0] + phone['nativeWidth'] / 2
    pcy = phone['camera'][1] + phone['nativeHeight'] / 2
    lcx = laptop['camera'][0] + laptop['nativeWidth'] / 2
    lcy = laptop['camera'][1] + laptop['nativeHeight'] / 2
    mcx = monitor['camera'][0] + monitor['nativeWidth'] / 2
    mcy = monitor['camera'][1] + monitor['nativeHeight'] / 2
    assert pcx == lcx == mcx and pcy == lcy == mcy, f'Camera centre mismatch in {phone["group"]}'

summary = {
    'screens': len(manifest),
    'pngFiles': len(pngs),
    'placementIssues': sum(len(v) for v in checks.values()),
    'totalThingsRecorded': sum(len(v['things']) for v in things.values()),
    'cameraCentersAligned': True,
}
(HERE / 'validation.json').write_text(json.dumps(summary, indent=2) + '\n')
print(json.dumps(summary, indent=2))
