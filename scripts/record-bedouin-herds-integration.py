"""Record the connected Herds snapshot without rewriting earlier proofs."""
from pathlib import Path
from PIL import Image
import argparse, hashlib, json, re, subprocess

ROOT = Path(__file__).resolve().parents[1]
def sha(path):
    return hashlib.sha256(Path(path).read_bytes()).hexdigest()
def write(path, data, preserve=False):
    path = ROOT / path
    text = json.dumps(data, ensure_ascii=False, indent=2) + '\n'
    if preserve:
        for literal in re.findall(r'"(?:\\.|[^"\\])*"', path.read_text()):
            if '\\u' in literal:
                text = text.replace(json.dumps(json.loads(literal), ensure_ascii=False), literal)
    path.write_text(text)

parser = argparse.ArgumentParser()
for name in ('baseline', 'public-result', 'unit-result', 'build-handle', 'render-handle', 'unit-handle', 'public-handle'):
    parser.add_argument('--' + name, required=True)
args = parser.parse_args()
proof = json.loads(Path(args.public_result).read_text())
assert proof['publicBuild'] and proof['developmentHooksAbsent']
assert len(proof['presets']) == 16 and len(proof['journeys']) == 2 and len(proof['clips']) == 52
assert proof['normalLocalStorageUnchanged'] and proof['scopedResetPreservesEarlierJourney']
assert proof['physicalCampRoadReturnAndReload'] and proof['lateSkipDoesNotRegress']
assert not proof['errors'] and not proof['failed']
for path, value in proof['sourceHashes'].items():
    assert sha(ROOT / path) == value, path
tests = json.loads(Path(args.unit_result).read_text())
assert tests['success'] and tests['numPassedTests'] == 6600 and tests['numFailedTests'] == 0
assert tests['numPendingTests'] == 11 and len(tests['testResults']) == 392
build = json.loads((ROOT / 'dist/sw.js').read_text().splitlines()[0].removeprefix('self.__GOGO_BUILD__ = ').removesuffix(';'))
assert proof['buildVersion'] == build['version'] and proof['precacheFiles'] == len(build['files'])
production = json.loads((ROOT / 'public/assets/opening/placements.json').read_text())
assert len(production['maps']) == 164 and len(production['peopleRows']) == 150 and len(production['assets']) == 833
baseline = json.loads(Path(args.baseline).read_text())
missing = [p for p in baseline if not (ROOT / p).is_file()]
changed = [p for p, value in baseline.items() if (ROOT / p).is_file() and sha(ROOT / p) != value]
expected = {'public/assets/opening/ground-tentlane.png', 'public/assets/opening/placements.json',
            'public/assets/opening/CREDITS.txt', 'public/assets/opening/people.png',
            'docs/stills-complete-opening/png/tentlane-full.png'}
assert not missing and set(changed) == expected and len(baseline) == 3115
old_cast = subprocess.check_output(['git', 'show', 'HEAD:public/assets/opening/people.png'], cwd=ROOT)
import io
old = Image.open(io.BytesIO(old_cast)).convert('RGBA')
new = Image.open(ROOT / 'public/assets/opening/people.png').convert('RGBA')
assert old.size == (256, 3456) and new.size == (256, 3600)
assert old.tobytes() == new.crop((0, 0, old.width, old.height)).tobytes()
node = r"""
import {OPENING_PLACEMENTS as p,openingBlocked} from './src/data/opening/placements.js';
import {NATIVE_WORDS} from './src/data/oasis/roadCurriculum.js';
import {NATIVE_TRIALS} from './src/data/oasis/districtTrials.js';
const maps=Object.values(p.maps),herds=maps.filter(m=>m.districtId==='bedouin_camp:herds'),ids=new Set(herds.map(m=>m.id)),edges=[];
for(const map of maps)for(const i of map.interactions){if(!i.warp)continue;const w=i.warp,to=p.maps[w.to];if(!ids.has(map.id)&&!ids.has(to.id))continue;
if(openingBlocked(to,w.x,w.y)||to.interactions.some(t=>t.warp&&t.x===w.x&&t.y===w.y))throw new Error('Unsafe arrival '+i.id);
const edge={from:map.mapId,to:to.mapId,kind:'native-door-or-path',portal:i.id,arrival:{x:w.x,y:w.y,dir:w.dir},safeEntry:'shared-native-placement-validated',arrivalOnReturnPortal:false,source:'src/data/opening/placements.js',demoRequires:'built-and-safe'};
if(i.requiresMasterPage)edge.nativePageRequired=i.requiresMasterPage;if(i.requires)edge.nativeFactsRequired=i.requires;edges.push(edge);}
const records=maps.filter(m=>ids.has(m.id)||m.id==='tentlane').map(m=>({id:m.mapId,districtId:m.districtId,people:m.people.map(p=>p.id),portals:m.interactions.filter(i=>i.warp).map(i=>({id:i.id,to:p.maps[i.warp.to].mapId})),supports:m.supports.map(s=>s.id),languageReview:'pending-native-review',releaseReady:false}));
const masters=Object.keys(NATIVE_TRIALS).filter(k=>k.endsWith('Master'));
console.log(JSON.stringify({sourcePlaces:maps.length,sourceArtDefinitions:Object.keys(p.assets).length,cast:Object.keys(p.peopleRows).length,words:Object.keys(NATIVE_WORDS).length,trials:Object.keys(NATIVE_TRIALS).length-masters.length,masters:masters.length,records,edges}));
"""
counts = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', node], cwd=ROOT, text=True))
assert len(counts['edges']) == 12 and counts['words'] == 361 and counts['trials'] == 26
screens = json.loads((ROOT / 'docs/stills-complete-opening/things.json').read_text())['screens']
assert len(screens) == 967
herds_ids = {'herdgate', 'grazingroute', 'keeperstent', 'feedshelter', 'waterstop', 'resttent'}
new_screens = [name for name in screens if name.startswith('camp-herds-') or name.split('-')[0] in herds_ids]
assert len(new_screens) == 66
images = [ROOT / 'docs/stills-complete-opening/png' / name for name in new_screens]
connection = sorted((ROOT / 'docs/stills-bedouin-herds-connection/png').glob('*.png')) + sorted((ROOT / 'docs/stills-bedouin-herds-connection/full/png').glob('*.png'))
assert len(connection) == 8
public_images = [Path(args.public_result).parent / (variant + '-complete.png') for variant in ('tree', 'rock')]
public_path = 'docs/complete-game/bedouin-herds-build-evidence.json'
integration_path = 'docs/complete-game/bedouin-herds-integration-evidence.json'
proof['recording'] = {'ownedHandle': args.public_handle, 'terminalExitCode': 0,
                      'inspectedScreenshots': {p.name: sha(p) for p in public_images},
                      'scope': 'Public demo and actual muted accelerated media ends; no normal lesson, independent recall or spoken assessment.'}
write(public_path, proof)
preservation = {'previousFiles': len(baseline), 'unchanged': len(baseline) - len(changed), 'changed': changed,
                'missing': missing, 'earlier144CastRowsPixelIdentical': True,
                'allEarlierVoiceBytesUnchanged': True,
                'scope': 'Earlier opening media including nested voices/manifests and all 901 previous main PNGs; cast appends six rows.'}
sources = list(proof['sourceHashes']) + ['scripts/bedouin-herds-still-recipes.mjs', 'scripts/build-opening.mjs',
    'scripts/build-opening-assets.py', 'scripts/build-road-audio.mjs', 'scripts/opening-audio-manifest.mjs',
    'scripts/study-bedouin-herds-connection.py', 'scripts/record-bedouin-herds-integration.py',
    'src/store/slices/__tests__/bedouinHerdsSave.test.js', 'src/components/Opening/BedouinHerdsMoment.test.jsx',
    'src/game/scenes/__tests__/OpeningScene.bedouinHerds.test.js', 'src/data/__tests__/bedouinHerdsTrial.test.js']
evidence = {'status': 'Connected intermediate Herds district; public demo recorded, three normal learner continuations pending',
    'counts': {k: v for k, v in counts.items() if k not in ('records', 'edges')}, 'bundledArtEntries': 833,
    'parentSaveIntegrated': True, 'olderMissingLeafStartsFreshWithoutReplacingEarlierJourneys': True,
    'sourceSaveTests': {'checks': 8, 'scope': 'Legacy import, real bounded state/stock validation, partial and split-world JSON/save slots, cross-mode rejection and inert normal demo commands; not a public backup journey'},
    'trial': {'words': 20, 'newDefinitions': 12, 'knownReuses': 8, 'requires': ['campWelcomePassed', 'campHerdsReady'],
              'strongPercent': 97, 'delayedIndependentRecallRequired': True, 'perfectAnswers': True, 'calmMode': True,
              'fourthPageRoadRequirementPreserved': True, 'fifthScholarOrPage': False},
    'story': {'turns': 21, 'requiredRepetitions': 4, 'familiarWrittenRepliesForReadingProfiles': 4,
              'supportedComparisons': 4, 'rememberedReturnScreens': 6, 'publicReturnButtonsExercised': False,
              'publicBranches': 2, 'finiteFinalStock': {'feed': 3, 'water': 1},
              'positionsAndNativeFrames': 'Actual canonical worker/animal records, current and next three-square feet, held-feed grips, pause and reduced motion'},
    'publicEvidence': public_path, 'directedPortalDefinitions': counts['edges'],
    'pagesBuild': {'version': build['version'], 'precacheFiles': len(build['files']), 'ownedHandle': args.build_handle, 'terminalExitCode': 0},
    'mainStills': {'views': 967, 'newInspectedViews': 66, 'ownedHandle': args.render_handle, 'terminalExitCode': 0,
                   'fixtures': 'Earlier pages/facts, taught modalities, model acknowledgements, approach squares and later local clock minutes are explicit; snapshots follow actual canonical controller steps.'},
    'connectionStudy': {'inspectedViewsBeforeRegistration': 8, 'thingsHash': sha(ROOT / 'docs/stills-bedouin-herds-connection/things.json')},
    'tests': {'passed': 6600, 'failed': 0, 'skipped': 11, 'files': 392, 'ownedHandle': args.unit_handle, 'terminalExitCode': 0,
              'initialFailures': 'Six narrow fixture failures, one old worker-controller fixture and 23 outdated global count assertions were corrected; no skipped test was silently treated as passing.'},
    'preservation': preservation, 'sourceHashes': {p: sha(ROOT / p) for p in sources},
    'inspectedImageHashes': {str(p.relative_to(ROOT)): sha(p) for p in images + connection},
    'historicalProofs': 'Construction, standalone work and earlier Welcome/Farmland browser snapshots remain unchanged historical evidence.',
    'normalProfilesBackupFailedMediaAndDelayedTrial': 'pending current Herds browser evidence',
    'humanLanguageAudioSceneLearnerDeviceControllerDurationTransfer': 'pending', 'learnerOrSpeakingOutcome': False, 'releaseReady': False}
write(integration_path, evidence)
coverage_path = 'docs/complete-game/coverage.json'
coverage = json.loads((ROOT / coverage_path).read_text())
opening = coverage['opening']
opening['constructionOnlyDistricts'] = [d for d in opening['constructionOnlyDistricts'] if d != 'bedouin_camp:herds']
opening['sourceSceneCount'] = 164
opening['runtime'] = '164 registered native places, including six Welcome and six Herds places. Current public Herds demo records both groups; its three normal learner continuations are pending. Earlier Welcome/Farmland normal and public proofs remain historical source snapshots. Full regional life, later content and human review remain unfinished.'
updated = {r['id'] for r in counts['records']}
opening['connectedDemoMaps'] = [r for r in opening['connectedDemoMaps'] if r['id'] not in updated] + counts['records']
assert len(opening['connectedDemoMaps']) == 164
current = {'source': 'src/data/oasis/bedouinHerds.js', 'evidence': integration_path, 'publicEvidence': public_path,
           'runtimeRegisteredPlaces': 6, 'parentSaveIntegrated': True, 'newDefinitions': 12, 'knownReuses': 8,
           'developmentVoiceClips': 52, 'nativePeople': 6, 'nativeTrial': 'campHerds', 'publicJourneys': 2,
           'normalLearnerJourneys': 0, 'normalEvidence': 'pending', 'humanReview': 'pending', 'releaseReady': False}
opening['bedouinHerds'] = current
next(w for w in coverage['worlds'] if w['id'] == 'bedouin_camp')['nativeHerds'] = current.copy()
opening['modelVoice'] = '913 registered local Majed development entries, including 52 Herds clips. All 52 new clips decode and end in public Firefox. Qualified/native recordings and language/audio review remain pending.'
if not opening['trial'].startswith('Herds:'):
    opening['trial'] = 'Herds: all twenty taught, actual arrival inspected/reported and four familiar comparisons, then delayed independent recall in the practised modality, 97% strong and perfect answers with calm mode. ' + opening['trial']
coverage['learning']['campaignIntegration'] = opening['runtime']
write(coverage_path, coverage, True)
route_path = 'docs/complete-game/route-plan.json'
route = json.loads((ROOT / route_path).read_text())
before = route['counts'].copy()
world = next(w for w in route['worlds'] if w['id'] == 'bedouin_camp')
world.setdefault('welcomeNormalProfiles', world['normalProfiles'].copy())
world.update(status='native-welcome-and-herds-intermediate', nativePlaces=12, nativeDistinctPeople=13,
             nativeDistrictTrials=2, publicDemo='Welcome both guests historical; Herds both groups current',
             normalProfiles={p: 'Welcome recorded; Herds pending' for p in ('reader', 'letters', 'beginner')},
             herdsPublicEvidence=public_path, herdsNormalEvidence='pending', regionalStoryComplete=False, releaseReady=False)
ids = {r['id'] for r in counts['records'] if r['districtId'] == 'bedouin_camp:herds'}
for m in route['maps']:
    if m['id'] in ids:
        m.update(status='native-connected-intermediate', source='src/data/opening/placements.js',
                 integrationEvidence=integration_path, publicEvidence=public_path,
                 sceneReview='inspected-current-views-pending-owner', languageReview='pending', releaseReady=False)
pairs = {(e['from'], e['to']) for e in counts['edges']}
route['routes'] = [e for e in route['routes'] if (e['from'], e['to']) not in pairs] + counts['edges']
for s in route['storyDependencies']:
    if s['id'] == 'bedouin_camp:welcome:trial':
        s['nextDistrictNativeConnected'] = True
    elif s['id'] == 'bedouin_camp:herds:trial':
        s.update(status='native-connected-intermediate', nativeTrial='campHerds', nativeFact='campHerdsPassed',
                 nativeConditions=['campWelcomePassed', 'campHerdsReady'], nativeWords=20,
                 nextDistrictNativeConnected=False, publicEvidence=public_path, normalBrowserEvidence='pending',
                 humanReview='pending', releaseReady=False)
    elif s['id'] == 'bedouin_camp:herds:story':
        s.update(status='native-connected-intermediate', runtimeConnected=True, parentSaveIntegrated=True,
                 nativeSave='oasisJourney.campHerds', integrationEvidence=integration_path,
                 conversationTurns=21, actualRepetitions=4, familiarWrites=4, supportedComparisons=4,
                 publicEvidence=public_path, normalBrowserEvidence='pending', humanReview='pending', releaseReady=False)
assert route['counts'] == before
assert sum(s['id'].endswith(':trial') for s in route['storyDependencies']) == 48
assert sum(s['id'].endswith(':master-scholar') for s in route['storyDependencies']) == 8
write(route_path, route, True)
print(json.dumps({'build': build['version'], 'publicJourneys': 2, 'newInspectedViews': 66,
                  'registeredPlaces': 164, 'directedHerdsPortals': 12, 'testsPassed': 6600,
                  'earlierFilesUnchanged': 3110, 'normalHerdsJourneys': 'pending', 'releaseReady': False}))
