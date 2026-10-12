"""Reproduce the circled downstairs source, then remove only its three floor props.

Only .local/openingJarSourceRepair is written. This is a historical still-builder
candidate, not a current campaign change or an owner verdict. No browser, build,
save or production image is changed. Existing art is composed by its own renderer.
"""
from pathlib import Path
from PIL import Image, ImageChops
import ast
import hashlib
import json
import os
import sys

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / '.local/openingJarSourceRepair'
SOURCE = ROOT / 'docs/stills/scenes.py'
CIRCLE = (805, 238, 1025, 380)
RESERVE = 1610612736
BUDGET = 1048576
REMOVE = '''    for dx in (4, 30):
        sc.add(JAR if dx == 4 else POT, ox + 150 + dx // 3, oy + 34)
    sc.add(SACK, ox + 168, oy + 34)
'''
BASE_IMAGES = {
    'docs/stills/out/02-downstairs-g.png': 'a68672e0e3d49eb898f5c65752a99a3ca8ded6e735b2be694c174486cbcc1c15',
    'docs/stills/png/03-downstairs-with-mum.png': 'b21e3a3fec43c70d0a72403057f3b4e3737e8a85ac11008408874ede6b608ce5',
}


def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def rgba_sha(image):
    return hashlib.sha256(image.convert('RGBA').tobytes()).hexdigest()


def write_json(path, value):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(value, ensure_ascii=False, indent=2) + '\n')


def capacity():
    s = os.statvfs(ROOT)
    available = s.f_bavail * s.f_frsize
    if available < RESERVE + BUDGET:
        raise RuntimeError('Preserve the 1.5GiB shared build reserve')
    return available


def render(text):
    """Use the actual Scene/downstairs implementation, without its output writes."""
    sys.dont_write_bytecode = True
    sys.path.insert(0, str(ROOT / 'docs/stills'))
    scope = {'__file__': str(SOURCE), '__name__': 'openingJarSourceRepairPrivate'}
    exec(compile(text, str(SOURCE), 'exec'), scope)
    captured = {}

    def capture(scene, name):
        assert name == '02-downstairs-g'
        captured['items'] = [{'ordinal': i, 'x': x, 'y': y,
                              'width': art.width, 'height': art.height,
                              'depth': depth, 'rgbaSHA256': rgba_sha(art)}
                             for i, (depth, x, y, art) in enumerate(scene.items)]
        captured['ground'] = scene.img.copy()
        for _, x, y, art in sorted(scene.items, key=lambda t: t[0]):
            scene.img.alpha_composite(art, (x, y))
        captured['native'] = scene.img.copy()
        captured['image'] = scene.img.resize((1280, 768), Image.Resampling.NEAREST)
        return captured['image']

    scope['Scene'].render = capture
    scope['downstairs']('g')
    captured['assets'] = {name: scope[name] for name in ('JAR', 'POT', 'SACK')}
    return captured


def prepare():
    free = capacity()
    # Freeze owner records and the six existing mixed files without writing them.
    owner_files = ['docs/review-tool/data/review.json', 'docs/review-tool/data/taste.md',
                   'docs/review-tool/data/fix-list.md']
    mixed = json.loads((ROOT / '.local/postStoryCompletePreview/source-inventory.json').read_text())
    owner_files += list(mixed['ownerMixedFilePins'])
    owner_files += list(BASE_IMAGES)
    owner_files += ['docs/stills/scenes.py', 'docs/stills/sprites.py',
                    '.local/postStoryDistinctCast/cast-overlay.json',
                    '.local/postStoryDistinctCast/people-distinct-84.png',
                    '.local/postStoryDistinctCast/postStoryDistinctCastGrips.js']
    owner_pins = {file: sha(ROOT / file) for file in owner_files}
    for file, digest in BASE_IMAGES.items():
        assert owner_pins[file] == digest, 'The exact reviewed historical still changed'
    fix_list = (ROOT / 'docs/review-tool/data/fix-list.md').read_text()
    assert 'Pixels 805,238 to 1025,380 of 1280x769' in fix_list
    assert "Why are there random jars on the floor?" in fix_list
    original = SOURCE.read_text()
    assert original.count(REMOVE) == 1
    candidate = original.replace(REMOVE, '')
    before_ast, after_ast = ast.parse(original), ast.parse(candidate)
    old_function = next(n for n in before_ast.body if isinstance(n, ast.FunctionDef) and n.name == 'downstairs')
    new_function = next(n for n in after_ast.body if isinstance(n, ast.FunctionDef) and n.name == 'downstairs')
    removed = [n for n in old_function.body if original.splitlines()[n.lineno - 1].strip().startswith(
               ('for dx in (4, 30):', 'sc.add(SACK, ox + 168, oy + 34)'))]
    assert len(removed) == 2
    old_function.body = [n for n in old_function.body if n not in removed]
    assert ast.dump(before_ast, include_attributes=False) == ast.dump(after_ast, include_attributes=False), \
        'Only the exact floor-prop loop and sack call may change'
    before, after = render(original), render(candidate)
    old_world = Image.open(ROOT / 'docs/stills/out/02-downstairs-g.png').convert('RGBA')
    old_screen = Image.open(ROOT / 'docs/stills/png/03-downstairs-with-mum.png').convert('RGBA')
    assert before['image'].tobytes() == old_world.tobytes(), 'Full source reproduction must be exact'
    assert before['image'].crop(CIRCLE).tobytes() == old_screen.crop(CIRCLE).tobytes(), \
        'The actual screenshot circle must map exactly to the reproduced source'
    assert before['ground'].tobytes() == after['ground'].tobytes()
    expected = [('JAR', 215, 66), ('POT', 224, 66), ('SACK', 232, 66)]
    removed_items = []
    for name, x, y in expected:
        art = before['assets'][name]
        item = next(i for i in before['items'] if i['x'] == x and i['y'] == y
                    and i['rgbaSHA256'] == rgba_sha(art))
        box = [x * 4, y * 4, (x + art.width) * 4, (y + art.height) * 4]
        assert CIRCLE[0] <= box[0] < box[2] <= CIRCLE[2]
        assert CIRCLE[1] <= box[1] < box[3] <= CIRCLE[3]
        removed_items.append(dict(item, name=name.lower(), asset='docs/mockups/assets/' + name.lower() + '.png',
                                  assetSHA256=sha(ROOT / 'docs/mockups/assets' / (name.lower() + '.png')),
                                  screenshotBounds=box, support=None, sourceFunction='downstairs'))
    retained = [item for item in before['items'] if item not in [
        {k: r[k] for k in item} for r in removed_items]]
    comparable = lambda items: [{k: v for k, v in row.items() if k != 'ordinal'} for row in items]
    assert comparable(retained) == comparable(after['items']), 'All retained placements must stay exact'
    assert len(before['items']) == 8 and len(after['items']) == 5
    diff = ImageChops.difference(before['image'].convert('RGB'), after['image'].convert('RGB'))
    changed_box = diff.getbbox()
    assert changed_box and CIRCLE[0] <= changed_box[0] < changed_box[2] <= CIRCLE[2]
    assert CIRCLE[1] <= changed_box[1] < changed_box[3] <= CIRCLE[3]
    changed_pixels = sum(a != b for a, b in zip(before['image'].getdata(), after['image'].getdata()))
    # The current campaign has a different, already supported household layout.
    current = json.loads((ROOT / 'public/assets/opening/placements.json').read_text())['maps']['downstairs']
    containers = [s for s in current['sprites'] if s['asset'] in ('jar', 'pot', 'sack')]
    assert len(containers) == 4
    for prop in containers:
        assert prop.get('supportId') in ('shelfjars:dresser', 'water-stand')
    runtime_rows = [{k: s[k] for k in ('id', 'asset', 'x', 'y', 'width', 'height', 'supportId')}
                    for s in containers]
    OUT.mkdir(parents=True, exist_ok=True)
    candidate_source = OUT / 'source/docs/stills/scenes.py'
    candidate_source.parent.mkdir(parents=True, exist_ok=True)
    candidate_source.write_text(candidate)
    before_path, after_path = OUT / 'before-world.png', OUT / 'candidate-world.png'
    before['image'].save(before_path); after['image'].save(after_path)
    before['image'].crop(CIRCLE).save(OUT / 'before-circle.png')
    after['image'].crop(CIRCLE).save(OUT / 'candidate-circle.png')
    comparison = Image.new('RGBA', (440, 142))
    comparison.alpha_composite(before['image'].crop(CIRCLE), (0, 0))
    comparison.alpha_composite(after['image'].crop(CIRCLE), (220, 0))
    comparison.save(OUT / 'before-vs-candidate-circle.png')
    overlay = {'schemaVersion': 1, 'sourceOnly': True,
        'scope': 'Exact historical downstairs still, companion overlay only',
        'compatibleWithPostStoryRuntimeSource': False,
        'files': [{'file': 'docs/stills/scenes.py', 'candidate': str(candidate_source.relative_to(ROOT)),
                   'beforeSHA256': sha(SOURCE), 'afterSHA256': sha(candidate_source),
                   'change': 'Remove only the three floor containers inside the owner circle'}],
        'media': [{'file': 'docs/stills/out/02-downstairs-g.png', 'candidate': str(after_path.relative_to(ROOT)),
                   'beforeSHA256': sha(ROOT / 'docs/stills/out/02-downstairs-g.png'),
                   'afterSHA256': sha(after_path), 'nativePixels': [320, 192], 'wholeSceneZoom': 4}],
        'ownerScreenshotUnchanged': True, 'ownerCircleStillOpen': True,
        'actualApplication': False, 'actualBuild': False, 'actualBrowser': False,
        'actualPlayed': False, 'qualifiedAcceptance': False, 'ownerAcceptance': False,
        'fullReleaseAcceptance': False}
    write_json(OUT / 'overlay.json', overlay)
    retained_names = [('Counter/cupboard', 'furnishing'), ('Table', 'furnishing'),
                      ('Potted tree', 'plant'), ('Umm Amal', 'faceless-person'),
                      ('Amal', 'faceless-person')]
    write_json(OUT / 'things.json', {'screens': {
        'candidate-world.png': {'label': 'Downstairs source candidate, three circled floor props removed',
            'squarePx': 16, 'zoom': 4, 'camera': [0, 0],
            'things': [{'name': retained_names[row['ordinal']][0], 'kind': retained_names[row['ordinal']][1],
                        'x': row['x'] / 16, 'y': row['y'] / 16, 'w': row['width'] / 16,
                        'h': row['height'] / 16, 'note': 'exact unchanged source placement'} for row in after['items']]},
        'candidate-circle.png': {'label': 'Actual circled floor area after source removal',
            'squarePx': 16, 'zoom': 4, 'camera': [CIRCLE[0] / 4, CIRCLE[1] / 4], 'things': []}}})
    for file, digest in owner_pins.items():
        assert sha(ROOT / file) == digest, 'An original or owner file changed: ' + file
    report = {'schemaVersion': 1, 'sourceOnly': True,
        'exactHistoricalSourceReproduced': True, 'exactCircledScreenshotCropReproduced': True,
        'circlePixels': list(CIRCLE), 'nativeCircleBounds': [v / 4 for v in CIRCLE],
        'sourceFunction': 'docs/stills/scenes.py:downstairs', 'removedSourceNodes': 2,
        'removedActualFloorProps': removed_items, 'retainedStandingItems': len(after['items']),
        'retainedPlacementsAndGroundExact': True, 'pixelChangesConfinedToOwnerCircle': True,
        'changedScreenshotPixelBounds': list(changed_box), 'changedScreenshotPixels': changed_pixels,
        'beforeRGBA256': rgba_sha(before['image']), 'candidateRGBA256': rgba_sha(after['image']),
        'currentRuntimeContainersAlreadyHaveNamedSupports': runtime_rows,
        'currentRuntimeChangeRequiredForThisHistoricalCircle': False,
        'ownerAndMixedFilesUnchanged': owner_pins, 'overlaySHA256': sha(OUT / 'overlay.json'),
        'builder': {'file': str(Path(__file__).relative_to(ROOT)), 'sha256': sha(Path(__file__))},
        'existingAssetsReused': True, 'newDrawnAssets': 0, 'newDownloads': 0,
        'actualOwnerScreenReplacement': False, 'ownerCircleStillOpen': True,
        'actualApplication': False, 'actualBuild': False, 'actualBrowser': False,
        'actualPlayed': False, 'qualifiedAcceptance': False, 'ownerAcceptance': False,
        'fullReleaseAcceptance': False, 'availableBytesAtStart': free, 'reservedBytes': RESERVE,
        'boundedSourceAndArtBytes': BUDGET,
        'limitations': ['The owner screenshot and review circle are unchanged.',
                        'This source candidate does not claim a new current-game repair.',
                        'Owner appearance feedback and any later on-screen capture remain required.']}
    write_json(OUT / 'receipt.json', report)
    private = [p for p in OUT.rglob('*') if p.is_file() and p.name != 'private-inventory.json']
    size = sum(p.stat().st_size for p in private)
    assert size < BUDGET
    write_json(OUT / 'private-inventory.json', {'schemaVersion': 1, 'sourceOnly': True,
        'ownedSourcePaths': ['scripts/openingJarSourceRepair.py', 'docs/complete-game/openingJarSourceRepair.md'],
        'privateScope': '.local/openingJarSourceRepair/', 'privateFilesListed': len(private),
        'totalPrivateFiles': len(private) + 1, 'privateBytesExcludingInventory': size,
        'inventoryExcludedFromOwnHash': True,
        'files': [{'file': str(p.relative_to(ROOT)), 'sha256': sha(p), 'bytes': p.stat().st_size}
                  for p in sorted(private)], 'actualApplication': False, 'ownerAcceptance': False})
    print(json.dumps({'sourceOnly': True, 'removedFloorProps': 3,
        'exactBeforeReproduction': True, 'changedPixels': changed_pixels,
        'changedPixelBounds': changed_box, 'outsideCircleUnchanged': True,
        'sourceBeforeSHA256': sha(SOURCE), 'sourceAfterSHA256': sha(candidate_source),
        'overlaySHA256': sha(OUT / 'overlay.json'), 'privateBytes': size,
        'actualApplication': False, 'ownerCircleStillOpen': True, 'ownerAcceptance': False}))


if __name__ == '__main__':
    prepare()
