"""Materialise exact private native assets from the frozen life study and Source4 atlas."""
import argparse, hashlib, json, shutil, struct, wave
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
INPUT = ROOT / '.local/continuingLifeFiniteMedia/preparation3/inputs.json'
INPUT_SHA = '0f5423d645bc7c50b50db2acdfc887f7acc313be5623f4774aaed3d085f2002b'
sha = lambda b: hashlib.sha256(b).hexdigest()
assert sha(INPUT.read_bytes()) == INPUT_SHA
D = json.loads(INPUT.read_text())
for file, expected in D['pins'].items():
    p = ROOT / file
    assert p.is_file() and not p.is_symlink() and sha(p.read_bytes()) == expected, file
OUT = INPUT.parent / 'materialized'
assert not OUT.exists()
source = json.loads((ROOT / '.local/continuingLife/source.json').read_text())
maps = source['views'][0]['maps']
props = {}
art = {a['id']: a for a in D['artwork']}
for mid, m in maps.items():
    for p in m['sprites']:
        key = p['asset']
        if key in art:
            f = ROOT / art[key]['path']
        else:
            f = ROOT / ('public/assets/opening/' + key + '.png')
        assert f.is_file() and not f.is_symlink(), key
        props[key] = {'path': str(f.relative_to(ROOT)), 'sha256': sha(f.read_bytes())}
base = Image.open(ROOT / D['atlasImage']['path']).convert('RGBA')
assert base.size == (256, D['baseAtlas']['rowCount'] * 24)
floor = Image.open(ROOT / D['floor']['path']).convert('RGBA')
assert floor.size == (16, 16)
OUT.mkdir()
assets = []
def record(file, planned, **fields):
    assets.append({'file': str(file.relative_to(ROOT)), 'path': planned,
                   'sha256': sha(file.read_bytes()), 'bytes': file.stat().st_size, **fields})
def target(planned):
    f = OUT / planned
    f.parent.mkdir(parents=True, exist_ok=True)
    assert not f.exists()
    return f

atlas = Image.new('RGBA', (256, (D['baseAtlas']['rowCount'] + 6) * 24))
atlas.alpha_composite(base, (0, 0))
for i, row in enumerate(D['appendedRows']):
    y = row['sourceRow'] * 24
    atlas.alpha_composite(base.crop((0, y, 256, y + 24)),
                          (0, (D['baseAtlas']['rowCount'] + i) * 24))
assert atlas.crop((0, 0, base.width, base.height)).tobytes() == base.tobytes()
atlas_file = target('assets/opening/' + D['plannedAtlasFilename'])
atlas.save(atlas_file)
record(atlas_file, 'assets/opening/' + D['plannedAtlasFilename'], kind='image',
       key='opening:people', width=256, height=atlas.height, frameWidth=16,
       frameHeight=24, maps=['*'], earlierPrefixPixelSHA256=sha(base.tobytes()))
ground_images = {}
for mid, m in D['groundMaps'].items():
    im = Image.new('RGBA', (m['width'] * 16, m['height'] * 16), D['palette']['sand'])
    draw = ImageDraw.Draw(im)
    for y, row in enumerate(m['ground']):
        assert len(row) == m['width']
        for x, char in enumerate(row):
            assert char in '.=#'
            if m['interior']:
                im.alpha_composite(floor, (x * 16, y * 16))
            else:
                draw.rectangle((x * 16, y * 16, x * 16 + 15, y * 16 + 15),
                               fill=D['palette']['path'] if char == '=' else D['palette']['sand'])
            if char == '#':
                draw.rectangle((x * 16, y * 16, x * 16 + 15, y * 16 + 15), fill=D['palette']['woodTop'])
                draw.line((x * 16, y * 16 + 15, x * 16 + 15, y * 16 + 15), fill=D['palette']['wallEdge'])
    ground_images[mid] = im
    f = target(m['plannedPath']); im.save(f)
    record(f, m['plannedPath'], kind='image', key='opening:ground:' + mid,
           width=im.width, height=im.height, maps=[mid], squarePx=16)
for row in D['artwork']:
    im = Image.open(ROOT / row['path']).convert('RGBA')
    assert im.size == (row['width'], row['height'])
    f = target(row['plannedPath']); shutil.copyfile(ROOT / row['path'], f)
    assert sha(f.read_bytes()) == row['sha256']
    record(f, row['plannedPath'], kind='image', key='opening:' + row['id'],
           width=im.width, height=im.height, maps=list(maps), originalPixelsExact=True,
           nativeHumanReview='pending')
models = []
for row in D['models']:
    src = ROOT / row['original']['path']; f = target(row['plannedPath']); shutil.copyfile(src, f)
    assert sha(f.read_bytes()) == row['original']['sha256']
    with wave.open(str(f)) as wav:
        assert wav.getnchannels() == 1 and wav.getsampwidth() == 2 and wav.getframerate() == 22050
        samples = wav.readframes(wav.getnframes()); assert len(samples) == row['clip']['sampleBytes']
        peak = max(abs(v[0]) for v in struct.iter_unpack('<h', samples)); assert peak == row['clip']['peak'] and peak > 0
    model = {'id': row['id'], 'ar': row['ar'], 'en': row['en'], 'path': row['plannedPath'],
             'sha256': sha(f.read_bytes()), 'bytes': f.stat().st_size, 'registeredRow': row['registeredRow'],
             'nativeHumanRecording': False, 'review': 'pending-native-review', 'actualPlayback': False}
    models.append(model)
    record(f, row['plannedPath'], kind='audio', key='audio:' + row['id'], maps=list(maps))

stills = OUT / 'stills'; stills.mkdir(); things = {'screens': {}}
cast_rows = {row['id']: D['baseAtlas']['rowCount'] + i for i, row in enumerate(D['appendedRows'])}
for mid, m in maps.items():
    im = ground_images[mid].copy(); placed = []
    for p in sorted(m['sprites'], key=lambda s: s.get('depth', 0)):
        picture = Image.open(ROOT / props[p['asset']]['path']).convert('RGBA')
        im.alpha_composite(picture, (round(p['x']), round(p['y'])))
        placed.append({'name': p['id'], 'kind': 'placed prop', 'x': p['x'] / 16,
                       'y': p['y'] / 16, 'w': picture.width / 16, 'h': picture.height / 16,
                       'note': 'Original compiled placement; support=' + str(p.get('supportId', 'none'))})
    for p in m['people']:
        y = cast_rows[p['id']] * 24; picture = atlas.crop((0, y, 16, y + 24))
        im.alpha_composite(picture, (p['x'] * 16, p['y'] * 16 - 8))
        placed.append({'name': p['id'], 'kind': 'faceless recurring person', 'x': p['x'],
                       'y': p['y'] - .5, 'w': 1, 'h': 1.5, 'note': 'Exact frozen look, six appended atlas rows'})
    name = mid + '-full.png'; im.resize((im.width * 2, im.height * 2), Image.Resampling.NEAREST).save(stills / name)
    things['screens'][name] = {'label': m['name'], 'squarePx': 16, 'zoom': 2, 'camera': [0, 0], 'things': placed}
with (stills / 'things.json').open('x') as f: json.dump(things, f, indent=2)
for file, expected in D['pins'].items(): assert sha((ROOT / file).read_bytes()) == expected, file
for row in props.values(): assert sha((ROOT / row['path']).read_bytes()) == row['sha256']
result = {'schemaVersion': 1, 'sourceOnly': True, 'inputs': {'path': str(INPUT.relative_to(ROOT)), 'sha256': INPUT_SHA},
          'assets': assets, 'models': models, 'canonical': D['canonical'], 'extraStillPropPins': props,
          'atlas': {**D['baseAtlas'], 'filename': D['plannedAtlasFilename'], 'rowCount': D['baseAtlas']['rowCount'] + 6,
                    'height': atlas.height, 'rows': D['baseAtlas']['rows'] + [r['id'] for r in D['appendedRows']]},
          'earlierAtlasPixelsExact': True, 'appendedRows': D['appendedRows'], 'imageFiles': 41,
          'newModelFiles': 50, 'canonicalReuseFiles': 9, 'wholeMapStills': 4,
          'registered': False, 'nativeHumanReview': 'pending', 'actualLearning': 0,
          'actualPlayback': False, 'actualCompiled': False, 'actualWholeJourney': False, 'published': False}
manifest = INPUT.parent / 'materialized-manifest.json'
with manifest.open('x') as f: json.dump(result, f, indent=2, ensure_ascii=False); f.write('\n')
print(json.dumps({'manifest': str(manifest.relative_to(ROOT)), 'sha256': sha(manifest.read_bytes()),
                  'assets': len(assets), 'images': 41, 'newModels': 50, 'canonicalReuses': 9,
                  'atlasRows': atlas.height // 24, 'stillMaps': 4, 'originalPrefixPixelsExact': True,
                  'actualRegistration': False, 'actualPlayback': False, 'published': False}))
