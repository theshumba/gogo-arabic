"""Record the initial Orchard source/art checkpoint, without claiming player access."""
import hashlib
import json
import subprocess
from collections import deque
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'docs/complete-game/orchard-construction-evidence.json'
assert not OUT.exists(), 'Keep the historical construction snapshot; record later playable evidence separately.'
read = lambda path: json.loads((ROOT / path).read_text())
sha = lambda path: hashlib.sha256((ROOT / path).read_bytes()).hexdigest()
manifest = read('public/assets/opening/placements.json')
states = read('docs/stills-complete-opening/states.json')
things = read('docs/stills-complete-opening/things.json')
maps = {k: v for k, v in manifest['maps'].items() if v['districtId'] == 'farmland:orchard'}
art = {k: v for k, v in manifest['assets'].items() if v.get('original') == 'scripts/build-orchard-assets.py'}
assert len(maps) == 6 and len(art) == 45 and len(manifest['maps']) == 134
old_manifest = json.loads(Path('/tmp/gogo-placements-before-orchard.json').read_text())
assert manifest['peopleRows'][:112] == old_manifest['peopleRows']
assert all(manifest['castKeys'][k] == v for k, v in old_manifest['castKeys'].items())
old = Image.open('/tmp/gogo-people-before-orchard.png').convert('RGBA')
new = Image.open(ROOT / 'public/assets/opening/people.png').convert('RGBA')
assert old.size == (256, 2688) and new.size == (256, 2832)
assert old.tobytes() == new.crop((0, 0, *old.size)).tobytes()

def blocked(m, x, y):
    if x < 0 or y < 0 or x >= m['width'] or y >= m['height'] or m['ground'][y][x] in '#B~':
        return True
    if any(o.get('kind') == 'door' and o.get('warp') and o['x'] == x and o['y'] == y for o in m['interactions']):
        return False
    return any(o['x'] <= x < o['x'] + o['width'] and o['y'] <= y < o['y'] + o['height'] for o in m['collision']) or any(p['x'] == x and p['y'] == y for p in m['people'])

traversal = []
for key, m in maps.items():
    start = (m['start']['x'], m['start']['y'])
    assert not blocked(m, *start)
    q, seen = deque([start]), {start}
    while q:
        x, y = q.popleft()
        for dx, dy in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
            cell = (x + dx, y + dy)
            if cell not in seen and not blocked(m, *cell):
                seen.add(cell)
                q.append(cell)
    targets, arrivals = [], []
    for target in [o for o in m['interactions'] if o.get('activity') or o.get('warp')] + m['people']:
        b = target.get('bounds') or dict(x=target['x'], y=target['y'], width=1, height=1)
        reachable = any(max(b['x'] - x, 0, x - (b['x'] + b['width'] - 1)) + max(b['y'] - y, 0, y - (b['y'] + b['height'] - 1)) <= 1 for x, y in seen)
        assert reachable, (key, target['id'])
        targets.append(dict(id=target['id'], reachable=True))
        if target.get('warp'):
            w = target['warp']
            assert not blocked(manifest['maps'][w['to']], w['x'], w['y'])
            arrivals.append(dict(id=target['id'], to=w['to'], safe=True))
    assert all(any(s['id'] == sprite['supportId'] for s in m['supports']) for sprite in m['sprites'] if sprite.get('supportId'))
    traversal.append(dict(id=key, mapId=m['mapId'], reachableSquares=len(seen), activitiesAndPeople=targets, safeArrivals=arrivals))

presets = []
for name, state in states.items():
    if not name.startswith('orchard-'):
        continue
    leaf = state['journey']['orchard']
    allocations = leaf['allocations']
    remaining = [n - sum(a['quantity'] for a in allocations if a['lot'] == lot) for lot, n in [('firm-apples', 3), ('soft-apples', 2), ('sweet-grapes', 4), ('sour-pomegranates', 2)]]
    assert sum(remaining) + sum(a['quantity'] for a in allocations) == 11
    presets.append(dict(name=name, map=state['map'], phase=leaf['phase'], allocations=allocations, carried=leaf['carried'], delivered=leaf['delivered'], reports=leaf['reports'], remainingBasketStock=remaining, attempts=leaf['attempts']))
assert len(presets) == 15
assert next(p for p in presets if p['name'] == 'orchard-reported')['remainingBasketStock'] == [1, 2, 1, 2]
stills = [f'docs/stills-complete-opening/png/{key}-{view}.png' for key in maps for view in ['full', 'phone', 'laptop', 'monitor']]
stills += [f'docs/stills-complete-opening/png/{p["name"]}-laptop.png' for p in presets]
assert len(stills) == 39 and len(things['screens']) == 708
original_art = []
for key, metadata in art.items():
    path = 'public/' + metadata['path']
    with Image.open(ROOT / path) as im:
        assert im.size == (metadata['w'], metadata['h']), key
    original_art.append(dict(id=key, **metadata, sha256=sha(path)))
tests = Path('/tmp/gogo-orchard-construction-tests.log').read_text()
geometry = Path('/tmp/gogo-orchard-final-geometry-tests.log').read_text()
bundle = Path('/tmp/gogo-orchard-construction-vite.log').read_text()
assert '127 passed (127)' in tests and '9 passed (9)' in tests
assert '16 passed (16)' in geometry and 'built in 7.33s' in bundle
assert len(read('src/data/opening/audioModels.json')) == 656
sources = ['src/data/oasis/orchard.js', 'src/data/oasis/orchardCurriculum.js', 'src/data/oasis/orchardPlaces.js', 'src/data/oasis/journey.js', 'src/data/opening/placements.js', 'src/data/__tests__/orchard.test.js', 'scripts/build-opening.mjs', 'scripts/build-opening-assets.py', 'scripts/build-orchard-assets.py', 'docs/stills/opening.py', 'docs/stills/sprites.py', 'public/assets/opening/placements.json', 'public/assets/opening/people.png', 'docs/stills-complete-opening/states.json']
evidence = dict(
    scope='Local source, additive save validation, original art and shared-data stills only. Orchard player controls, normal entry, teaching, trial, voices and Firefox journeys remain unconnected. No human review or release claim.',
    sourceBaseCommit=subprocess.check_output(['git', 'rev-parse', 'HEAD'], cwd=ROOT, text=True).strip(),
    nativeSceneDefinitions=134, priorConnectedPlaces=128, nativeWordDefinitions=299,
    runtimeDevelopmentModels=656, nativeDistrictTrials=20, manuscriptPages=3,
    castRows=118, requiredArtEntries=len(manifest['assets']), sharedStills=708,
    first112CastRows=dict(idsUnchanged=True, rgbaPixelsIdentical=True, oldSize=old.size, newSize=new.size),
    newOrchardStills=[dict(path=p, sha256=sha(p)) for p in stills],
    originalArt=original_art, compiledTraversal=traversal, actualEventPresets=presets,
    checks=dict(passing=127, files=9, orchardChecks=16, finalGeometryRerun=dict(passing=16, files=1, overlapsAffectedSuite=True), fullSuiteRun=False,
                correctedFailures=['Earlier aggregate assertions expected 112 cast rows and 128 scene definitions.', 'Initial cast assignment order shifted the earlier Canal rows; appending Orchard after Canal restores identical earlier pixels and IDs.']),
    productionBuild=dict(passed=True, output='private /tmp/gogo-orchard-construction-dist', browserRun=False, precacheGenerated=False),
    plannedLearning=dict(newDefinitions=10, unchangedReuses=10, bankWords=20, originalDialogueModels=25, plannedNewModelClips=35, registered=False, audioGenerated=False, qualifiedReviewed=0),
    sourceHashes=[dict(path=p, sha256=sha(p)) for p in sources],
    remaining=['Guarded commands, player moments and actual Channel Route forward gate after Canal pass and third page.', 'Registered ten words, twenty-word teaching/trial, 35 development clips and scoped independent demo controls.', 'Public and three fresh same-profile normal Firefox journeys, partial reload/public backup, actual cargo/destination recovery, normal-byte isolation and failed-art Canvas recovery.', 'Complete Orchard and the other three later Farmland districts, full regional bank, life, scholar and fourth page.', 'All other promised whole-game work and qualified/native, owner and real learner review.'])
assert evidence['requiredArtEntries'] == 644
OUT.write_text(json.dumps(evidence, indent=2, ensure_ascii=False) + '\n')
print(json.dumps(dict(scenes=len(maps), originalArt=len(art), newStills=len(stills), castRows=118, preservedCastRows=112, presets=len(presets), affectedChecks=127)))
