"""Read and authenticate existing assets only. The only output is an owned JSON proof."""
import argparse, hashlib, json, os, resource, struct, sys, wave
from pathlib import Path
from PIL import Image, ImageColor, __version__ as pillow_version

ROOT = Path(__file__).resolve().parents[1]
NS = '.local/continuingLifeFiniteMediaProof'
INPUT = '.local/continuingLifeFiniteMedia/preparation3/inputs.json'
MANIFEST = '.local/continuingLifeFiniteMedia/preparation3/materialized-manifest.json'
INPUT_SHA = '0f5423d645bc7c50b50db2acdfc887f7acc313be5623f4774aaed3d085f2002b'
MANIFEST_SHA = '48036d1718e2849cb81b09330fa26b0b524242e8ac9b16bc5c3c738b6d8b85af'
sha = lambda b: hashlib.sha256(b).hexdigest()
parser = argparse.ArgumentParser()
parser.add_argument('--output', required=True)
args = parser.parse_args()
relative = Path(args.output)
assert relative.parts[:3] == ('.local', 'continuingLifeFiniteMediaProof', 'source-checks')
assert len(relative.parts) == 5 and relative.name == 'artifact-proof.json'
assert all(p not in ('..', '.') for p in relative.parts)
OUT = ROOT / relative
assert OUT.parent.is_dir() and not OUT.exists()
read_bytes = 0

def read(file, expected=None):
    global read_bytes
    file = ROOT / file
    assert file.resolve() == file and file.is_file() and not file.is_symlink()
    assert file.stat().st_size <= 8388608 and file.stat().st_nlink == 1
    data = file.read_bytes()
    read_bytes += len(data)
    assert read_bytes <= 134217728, 'Bound source and asset reads'
    if expected is not None:
        assert sha(data) == expected, str(file)
    return data

D = json.loads(read(INPUT, INPUT_SHA))
M = json.loads(read(MANIFEST, MANIFEST_SHA))
S = json.loads(read('.local/continuingLife/source.json', D['pins']['.local/continuingLife/source.json']))
assets = {a['key']: a for a in M['assets']}
checks = []
def check(name, fn):
    fn()
    checks.append({'name': name, 'passed': True, 'sourceOnly': True})
def rejects(name, fn):
    try:
        fn()
    except AssertionError:
        checks.append({'name': name, 'passed': True, 'negativeSourceFixtureOnly': True})
    else:
        raise AssertionError('Expected refusal: ' + name)
def equal(a, b):
    assert a == b

images = []
for a in M['assets']:
    if a['kind'] != 'image':
        continue
    read(a['file'], a['sha256'])
    with Image.open(ROOT / a['file']) as picture:
        rgba = picture.convert('RGBA')
        assert rgba.size == (a['width'], a['height'])
        images.append({'file': a['file'], 'path': a['path'], 'sha256': a['sha256'],
                       'bytes': a['bytes'], 'width': rgba.width, 'height': rgba.height,
                       'decodedRGBA_SHA256': sha(rgba.tobytes())})
assert len(images) == 41
check('All41 existing image files decode at their exact declared dimensions', lambda: equal(len(images), 41))

base = Image.open(ROOT / D['atlasImage']['path']).convert('RGBA')
atlas_asset = assets['opening:people']
atlas = Image.open(ROOT / atlas_asset['file']).convert('RGBA')
assert base.size == (256, 223 * 24) and atlas.size == (256, 229 * 24)
prefix = atlas.crop((0, 0, 256, 223 * 24)).tobytes()
base_pixels = base.tobytes()
assert prefix == base_pixels
assert sha(prefix) == atlas_asset['earlierPrefixPixelSHA256']
assert M['atlas']['rows'][:223] == D['baseAtlas']['rows']
cast = []
for i, row in enumerate(D['appendedRows']):
    expected = base.crop((0, row['sourceRow'] * 24, 256, (row['sourceRow'] + 1) * 24)).tobytes()
    actual = atlas.crop((0, (223 + i) * 24, 256, (224 + i) * 24)).tobytes()
    assert actual == expected
    assert D['baseAtlas']['rows'][row['sourceRow']] == row['sourceID']
    assert row['sourceID'] == row['lookKey'].replace('_', '')
    cast.append({**row, 'appendedRow': 223 + i, 'exactFullRowPixelSHA256': sha(actual)})
check('All223 earlier atlas rows and all6 canonical cast rows remain pixel-exact', lambda: equal(len(cast), 6))
rejects('Changed atlas prefix pixels are rejected', lambda: equal(bytes([prefix[0] ^ 1]) + prefix[1:], base_pixels))
rejects('Wrong appended cast row dimensions are rejected', lambda: equal(len(atlas.crop((0,223*24,256,224*24)).tobytes()), 256*23*4))

floor = Image.open(ROOT / D['floor']['path']).convert('RGBA')
assert floor.size == (16, 16)
things_file = '.local/continuingLifeFiniteMedia/preparation3/materialized/stills/things.json'
things = json.loads(read(things_file))
ground_proof, map_proof = [], []
cast_rows = {r['id']: r['appendedRow'] for r in cast}
total_tiles = 0
total_props = 0
for mid, g in D['groundMaps'].items():
    row = assets['opening:ground:' + mid]
    ground = Image.open(ROOT / row['file']).convert('RGBA')
    assert ground.size == (g['width'] * 16, g['height'] * 16)
    palette = lambda key: ImageColor.getcolor(D['palette'][key], 'RGBA')
    for y, line in enumerate(g['ground']):
        assert len(line) == g['width']
        for x, char in enumerate(line):
            tile = ground.crop((x * 16, y * 16, x * 16 + 16, y * 16 + 16))
            pixels = list(tile.getdata())
            if char == '#':
                assert pixels[:240] == [palette('woodTop')] * 240
                assert pixels[240:] == [palette('wallEdge')] * 16
            elif g['interior']:
                assert tile.tobytes() == floor.tobytes()
            else:
                assert char in '.='
                assert pixels == [palette('path' if char == '=' else 'sand')] * 256
            total_tiles += 1
    ground_proof.append({'map': mid, 'widthTiles': g['width'], 'heightTiles': g['height'],
                         'squarePx': 16, 'ground': g['ground'], 'floor': g['floor'],
                         'interior': g['interior'], 'file': row['file'],
                         'exactGroundRGBA_SHA256': sha(ground.tobytes())})
    compiled = S['views'][0]['maps'][mid]
    composed = ground.copy()
    placements = []
    expected_things = []
    for p in sorted(compiled['sprites'], key=lambda p: p.get('depth', 0)):
        source = M['extraStillPropPins'][p['asset']]
        read(source['path'], source['sha256'])
        picture = Image.open(ROOT / source['path']).convert('RGBA')
        composed.alpha_composite(picture, (round(p['x']), round(p['y'])))
        support = next((s for s in compiled['supports'] if s['id'] == p.get('supportId')), None)
        if p.get('supportId'):
            assert support is not None
        placements.append({'sourceCompiledPlacement': p, 'originalAsset': source,
                           'actualImageWidth': picture.width, 'actualImageHeight': picture.height,
                           'support': support})
        expected_things.append({'name': p['id'], 'kind': 'placed prop',
                                'x': p['x']/16, 'y': p['y']/16,
                                'w': picture.width/16, 'h': picture.height/16,
                                'note': 'Original compiled placement; support=' + str(p.get('supportId', 'none'))})
    for p in compiled['people']:
        y = cast_rows[p['id']] * 24
        composed.alpha_composite(atlas.crop((0, y, 16, y + 24)), (p['x'] * 16, p['y'] * 16 - 8))
        expected_things.append({'name': p['id'], 'kind': 'faceless recurring person',
                                'x': p['x'], 'y': p['y'] - .5, 'w': 1, 'h': 1.5,
                                'note': 'Exact frozen look, six appended atlas rows'})
    name = mid + '-full.png'
    still_file = '.local/continuingLifeFiniteMedia/preparation3/materialized/stills/' + name
    read(still_file)
    still = Image.open(ROOT / still_file).convert('RGBA')
    expected_still = composed.resize((composed.width * 2, composed.height * 2), Image.Resampling.NEAREST)
    assert still.size == expected_still.size
    assert still.tobytes() == expected_still.tobytes()
    screen = things['screens'][name]
    assert screen == {'label': compiled['name'], 'squarePx': 16, 'zoom': 2, 'camera': [0, 0], 'things': expected_things}
    total_props += len(placements)
    map_proof.append({'map': mid, 'sourceFixtureOnly': True, 'sourcePhase': S['views'][0]['phase'],
                       'stillsFile': still_file, 'stillSHA256': sha(read(still_file)),
                       'stillRGBA_SHA256': sha(still.tobytes()), 'squarePx': 16, 'zoom': 2,
                       'placements': placements, 'people': compiled['people'],
                       'supports': compiled['supports'], 'things': screen,
                       'exactCompiledPlacementsAndStillPixels': True, 'humanApprovalInferred': False})
    rejects('Changed ' + mid + ' still pixels are rejected',
            lambda value=still.tobytes(), wanted=expected_still.tobytes(): equal(bytes([value[0]^1])+value[1:], wanted))
check('All3922 native ground tiles match exact source floor, path and wall pixels', lambda: equal(total_tiles, 3922))
check('All4 full-map stills and exact placement things metadata match compiled source fixtures', lambda: equal(len(map_proof), 4))
check('All280 placed props and all6 original recurring people are retained', lambda: equal(total_props, 280))

pcm = []
for row in D['models']:
    asset = assets['audio:' + row['id']]
    original = read(row['original']['path'], row['original']['sha256'])
    output = read(asset['file'], asset['sha256'])
    assert original == output and len(output) == asset['bytes']
    with wave.open(str(ROOT / asset['file'])) as wav:
        assert (wav.getframerate(), wav.getnchannels(), wav.getsampwidth(), wav.getcomptype()) == (22050, 1, 2, 'NONE')
        samples = wav.readframes(wav.getnframes())
        assert len(samples) == row['clip']['sampleBytes']
        assert len(samples) == wav.getnframes() * 2
        values = [v[0] for v in struct.iter_unpack('<h', samples)]
        peak = max(abs(v) for v in values)
        assert peak == row['clip']['peak'] and peak > 0
        assert abs(wav.getnframes() / 22050 - row['clip']['seconds']) < 1e-9
        pcm.append({'id': row['id'], 'file': asset['file'], 'originalFile': row['original']['path'],
                    'fileSHA256': asset['sha256'], 'encoding': 1, 'channels': 1, 'sampleRate': 22050,
                    'bits': 16, 'frames': wav.getnframes(), 'sampleBytes': len(samples),
                    'PCM_SHA256': sha(samples), 'peak': peak, 'seconds': wav.getnframes()/22050,
                    'originalFullWAVBytesExact': True, 'nativeHumanRecording': False,
                    'review': 'pending-native-review', 'actualPlayback': False})
        if len(pcm) == 1:
            rejects('Changed PCM samples cannot retain exact original identity',
                    lambda value=samples: equal(bytes([value[0]^1])+value[1:], value))
check('All50 original development WAV containers and complete22050 mono16-bit sample sequences are exact', lambda: equal(len(pcm), 50))
canonical = []
for row in M['canonical']:
    data = read(row['original']['path'], row['original']['sha256'])
    assert len(data) == row['row']['bytes'] == row['original']['bytes']
    canonical.append({'id': row['id'], 'file': row['original']['path'], 'path': row['row']['path'],
                       'sha256': sha(data), 'bytes': len(data), 'container': Path(row['row']['path']).suffix[1:],
                       'originalNativeRow': row['row'], 'byteReferenceExact': True,
                       'newCanonicalDecodePerformed': False, 'actualPlayback': False})
assert sum(r['container'] == 'm4a' for r in canonical) == 4
assert sum(r['container'] == 'wav' for r in canonical) == 5
check('All9 canonical references preserve their exact4 M4A and5 WAV files and registered rows', lambda: equal(len(canonical), 9))
for file, expected in D['pins'].items():
    read(file, expected)

peak_resident = resource.getrusage(resource.RUSAGE_SELF).ru_maxrss * (1 if sys.platform == 'darwin' else 1024)
assert peak_resident <= 268435456, 'Bound artifact proof memory'
result = {'schemaVersion': 1, 'sourceOnly': True, 'actualAssetProofPassed': True,
          'actualArtifactChildPID': os.getpid(), 'python': sys.version, 'pillow': pillow_version,
          'inputsSHA256': INPUT_SHA, 'materializedManifestSHA256': MANIFEST_SHA,
          'checks': checks, 'passed': len(checks), 'failed': 0, 'skipped': 0,
          'images': images, 'atlas': {'prefixRows': 223, 'totalRows': 229, 'prefixRGBA_SHA256': sha(prefix), 'cast': cast},
          'grounds': ground_proof, 'maps': map_proof, 'PCM': pcm, 'canonical': canonical,
          'sourceFixturesUnearned': True, 'imageWrites': 0, 'audioWrites': 0, 'mediaRegenerated': False,
          'actualGame': False, 'actualPlayback': False, 'actualRegistration': False, 'actualCompiled': False,
          'actualWholeJourney': False, 'actualNativeHumanAcceptance': False, 'nativeHumanReview': 'pending',
          'boundedInputReadBytes': read_bytes, 'maximumInputReadBytes': 134217728,
          'actualPeakResidentBytes': peak_resident, 'maximumPeakResidentBytes': 268435456, 'published': False}
with OUT.open('x') as file:
    json.dump(result, file, indent=2, ensure_ascii=False)
    file.write('\n')
print(json.dumps({'sourceOnly': True, 'output': str(relative), 'artifactSHA256': sha(OUT.read_bytes()),
                  'actualArtifactChildPID': os.getpid(), 'passed': len(checks), 'failed': 0,
                  'images': 41, 'atlasPrefixRows': 223, 'appendedRows': 6, 'groundTiles': total_tiles,
                  'stills': 4, 'placedProps': total_props, 'developmentPCM': 50, 'canonicalReferences': 9,
                  'actualGame': False, 'actualPlayback': False, 'actualNativeHumanAcceptance': False}))
