#!/usr/bin/env python3
"""Private native study only. Reads owned source JSON; never writes production assets."""
import json
import hashlib
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / '.local/complete-game-evidence/baghdad'
DATA = json.loads((OUT / 'source.json').read_text())
ART = ROOT / 'public/assets/opening'
OWN = OUT / 'art'
PNG = OUT / 'png'
OWN.mkdir(parents=True, exist_ok=True)
PNG.mkdir(parents=True, exist_ok=True)
P = DATA['palette']
# All colour roles come from the existing semantic world palette.
ink, paper, edge = P['woodInk'], P['clothWhite'], P['wallEdge']

def save(name, w, h, paint):
    image = Image.new('RGBA', (w, h))
    paint(ImageDraw.Draw(image))
    image.save(OWN / (name + '.png'))

def facade(d, comparison=False):
    d.rectangle((2, 18, 61, 79), fill=P['path'], outline=edge)
    d.rectangle((0, 16, 63, 20), fill=edge)
    for y in range(25, 64, 7):
        for x in range(4 + (3 if y % 2 else 0), 61, 10):
            d.line((x, y, min(x + 6, 60), y), fill=P['pathEdge'])
    # Solid plinths with a clear two-square doorway; no exact historical building is represented.
    d.rectangle((26, 50, 43, 79), fill=ink)
    d.rectangle((24, 48, 45, 50), fill=edge)
    d.rectangle((7, 31, 21, 44), fill=P['orchardLeafDeep'], outline=edge)
    d.rectangle((46, 31, 57, 44), fill=P['orchardLeafDeep'], outline=edge)
    d.line((14, 32, 14, 43), fill=paper)
    d.line((51, 32, 51, 43), fill=paper)
    # An original supported copy-work motif, geometric marks rather than fake Arabic.
    d.rectangle((18, 5, 48, 16), fill=ink, outline=edge)
    if comparison:
        d.rectangle((22, 7, 31, 13), fill=paper)
        d.rectangle((35, 7, 44, 13), fill=paper)
        d.line((32, 10, 34, 10), fill=P['clothGreen'])
    else:
        d.rectangle((22, 7, 40, 13), fill=paper)
        d.line((43, 6, 38, 15), fill=P['clothGreen'])
    d.rectangle((1, 75, 25, 79), fill=edge)
    d.rectangle((44, 75, 62, 79), fill=edge)

save('baghdad-copy-front', 64, 80, lambda d: facade(d))
save('baghdad-comparison-front', 64, 80, lambda d: facade(d, True))

def leaves(d, ordered=False, corrected=False):
    for x, y in ([(1, 8), (10, 5), (19, 2)] if not ordered else [(1, 4), (10, 4), (19, 4)]):
        d.rectangle((x, y, x + 10, y + 16), fill=paper, outline=edge)
        for dy in [5, 8, 11]:
            d.line((x + 2, y + dy, x + 7, y + dy), fill=ink)
        if corrected:
            d.rectangle((x + 8, y + 4, x + 9, y + 13), fill=P['clothGreen'])
    if ordered:
        d.line((1, 22, 29, 22), fill=edge)

save('baghdad-three-leaves', 32, 24, lambda d: leaves(d))
save('baghdad-three-leaves-ordered', 32, 24, lambda d: leaves(d, True))
save('baghdad-corrected-set', 32, 24, lambda d: leaves(d, True, True))

def book(d, loan=False):
    d.rectangle((3, 4, 29, 21), fill=P['orchardLeafDeep'] if loan else edge, outline=ink)
    d.rectangle((5, 6, 27, 18), fill=paper)
    d.line((16, 6, 16, 18), fill=edge)
    for y in [9, 12, 15]:
        d.line((7, y, 13, y), fill=ink)
        d.line((18, y, 24, y), fill=ink)
    if loan:
        d.rectangle((22, 3, 25, 10), fill=P['clothGreen'])

save('baghdad-source-volume', 32, 24, lambda d: book(d))
save('baghdad-loan-copy', 32, 24, lambda d: book(d, True))

def stock(d):
    for x in [1, 23, 44]:
        for y in [10, 7, 4]:
            d.rectangle((x, y, x + 18, y + 12), fill=paper, outline=edge)
        d.line((x + 9, 4, x + 9, 18), fill=P['orchardLeafDeep'])

save('baghdad-paper-stock', 64, 24, stock)

def slip(d):
    d.rectangle((2, 3, 20, 14), fill=paper, outline=edge)
    for y in [6, 9, 12]:
        d.line((5, y, 16, y), fill=ink)
    d.rectangle((19, 2, 21, 5), fill=P['clothGreen'])

def writing(d):
    d.rectangle((1, 3, 16, 14), fill=paper, outline=edge)
    d.line((4, 6, 12, 6), fill=ink)
    d.line((4, 9, 12, 9), fill=ink)
    d.rectangle((18, 9, 23, 14), fill=ink)
    d.line((21, 2, 17, 12), fill=P['woodLight'], width=2)

save('baghdad-request-slip', 24, 16, slip)
save('baghdad-writing-tools', 24, 16, writing)

def image(asset):
    path = OWN / (asset + '.png')
    return Image.open(path if path.exists() else ART / (asset + '.png')).convert('RGBA')

def ground(m):
    result = Image.new('RGBA', (m['width'] * 16, m['height'] * 16), P['sand'])
    draw = ImageDraw.Draw(result)
    floor = image('floor-wood')
    sand = image('sand')
    for y, row in enumerate(m['ground']):
        for x, c in enumerate(row):
            if m['interior']:
                tile = floor.crop(((x % 2) * 16, (y % 2) * 16, (x % 2 + 1) * 16, (y % 2 + 1) * 16)) if floor.width == 32 else floor
                result.alpha_composite(tile, (x * 16, y * 16))
                if c == '#':
                    draw.rectangle((x * 16, y * 16, x * 16 + 15, y * 16 + 15), fill=ink)
            elif c == '=':
                draw.rectangle((x * 16, y * 16, x * 16 + 15, y * 16 + 15), fill=P['path'])
                offset = (y % 2) * 8
                draw.line((x * 16, y * 16 + 15, x * 16 + 15, y * 16 + 15), fill=P['pathEdge'])
                draw.line((x * 16 + offset, y * 16, x * 16 + offset, y * 16 + 14), fill=P['pathEdge'])
            elif c == 'B':
                draw.rectangle((x * 16, y * 16, x * 16 + 15, y * 16 + 15), fill=P['sandDetail'])
            else:
                result.alpha_composite(sand, (x * 16, y * 16))
    return result

things = {'screens': {}}
people = image('people')
for view in DATA['views']:
    for mid, m in view['maps'].items():
        result = ground(m)
        sprites = list(m['sprites'])
        for p in m['people']:
            # Reuse existing art in the private study without rewriting the production cast sheet.
            row = DATA['originalRows'][p['id']]
            direction = (p['frame'] % 16) // 4
            actor = people.crop((direction * 64, row * 24, direction * 64 + 16, row * 24 + 24))
            sprites.append({**p, '_image': actor, 'x': p['xPx'], 'y': p['yPx'], 'objectId': p['id']})
        for s in sorted(sprites, key=lambda p: p['depth']):
            piece = s['_image'] if '_image' in s else image(s['asset'])
            if '_image' not in s and s.get('frames', 1) > 1:
                piece = piece.crop((0, 0, s['width'], s['height']))
            result.alpha_composite(piece, (round(s['x']), round(s['y'])))
        center = {
            'baghdadarrival': (33, 28), 'baghdadpaperlane': (39, 29), 'baghdadcopyroom': (17, 13),
            'baghdadcomparisonroom': (16, 14), 'baghdadreadingcourt': (37, 29),
        }[mid]
        for label, (w, h), zoom in [('phone', (22, 16), 2), ('laptop', (30, 19), 3), ('full', (m['width'], m['height']), 1)]:
            x = min(max(0, center[0] - w // 2), m['width'] - w)
            y = min(max(0, center[1] - h // 2), m['height'] - h)
            if label == 'full': x = y = 0
            crop = result.crop((x * 16, y * 16, (x + w) * 16, (y + h) * 16))
            crop = crop.resize((crop.width * zoom, crop.height * zoom), Image.Resampling.NEAREST)
            name = f"{mid}-{view['phase']}-{label}.png"
            crop.save(PNG / name)
            things['screens'][name] = {'label': m['name'] + ', source fixture ' + view['phase'], 'squarePx': 16, 'zoom': zoom, 'camera': [x * 16, y * 16], 'things': [{'name': o['id'], 'kind': o['kind'], 'x': o['x'], 'y': o['y'], 'w': o.get('w', 1), 'h': o.get('h', 1), 'note': o.get('activity', '')} for o in DATA['spaces'][mid]['objects']] + [{'name': p['id'], 'kind': 'person', 'x': p['x'], 'y': p['y'], 'w': 1, 'h': 1, 'note': 'existing original faceless art stand-in'} for p in m['people']]}

(OUT / 'things.json').write_text(json.dumps(things, indent=2))
evidence = {'sourceOnly': True, 'registered': False, 'releaseReady': False, 'maps': 5, 'states': 3, 'views': len(things['screens']), 'originalArtEntries': len(DATA['art']), 'generatedArt': {p.name: hashlib.sha256(p.read_bytes()).hexdigest() for p in OWN.glob('*.png')}, 'peopleSheetBefore': DATA['hashes']['public/assets/opening/people.png'], 'peopleSheetAfter': hashlib.sha256((ART / 'people.png').read_bytes()).hexdigest(), 'humanReview': 'pending', 'normalBrowserJourneys': 0, 'demoBrowserJourneys': 0, 'nativeAudio': 'not-recorded'}
(OUT / 'construction.json').write_text(json.dumps(evidence, indent=2))
print(json.dumps({'maps': 5, 'views': evidence['views'], 'originalArtEntries': evidence['originalArtEntries'], 'sourceOnly': True}))
