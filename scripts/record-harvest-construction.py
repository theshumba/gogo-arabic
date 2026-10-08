"""Record shared native construction separately from absent physical/player/learning evidence."""
from pathlib import Path
from PIL import Image
import hashlib,json,re,subprocess

root=Path(__file__).resolve().parents[1]
sha=lambda p:hashlib.sha256(Path(p).read_bytes()).hexdigest()
baseline_path=Path('/tmp/gogo-harvest-before-construction.json')
baseline=json.loads(baseline_path.read_text())
assert len(baseline)==2804
changed=[name for name,digest in baseline.items() if sha(root/name)!=digest]
expected=['public/assets/opening/placements.json','public/assets/opening/CREDITS.txt','public/assets/opening/people.png']
assert sorted(changed)==sorted(expected),changed
old_cast=Image.open('/tmp/gogo-harvest-prior-cast.png').convert('RGBA')
new_cast=Image.open(root/'public/assets/opening/people.png').convert('RGBA')
assert old_cast.size==(256,3120) and new_cast.size==(256,3288)
assert old_cast.tobytes()==new_cast.crop((0,0,256,3120)).tobytes()
compiled=json.loads((root/'public/assets/opening/placements.json').read_text())
assert (len(compiled['maps']),len(compiled['assets']),len(compiled['peopleRows']))==(152,778,137)
maps={id:m for id,m in compiled['maps'].items() if m['districtId']=='farmland:harvest'}
assert len(maps)==6
art={id:m for id,m in compiled['assets'].items() if m.get('original')=='scripts/build-harvest-assets.py'}
assert len(art)==52
art_evidence={}
for id,meta in art.items():
 path=root/'public/assets/opening'/f'{id}.png'
 with Image.open(path) as im:
  assert im.size==(meta['w'],meta['h']) and im.mode=='RGBA' and im.getbbox()
  art_evidence[id]={'nativeSize':list(im.size),'sha256':sha(path),'source':meta['original']}
old_stills=[name for name in baseline if name.startswith('docs/stills-complete-opening/png/')]
assert len(old_stills)==803
screens=json.loads((root/'docs/stills-complete-opening/things.json').read_text())['screens']
assert len(screens)==847
stills=[p for p in (root/'docs/stills-complete-opening/png').glob('*.png') if str(p.relative_to(root)) not in baseline]
assert len(stills)==44
tests_path=Path('/tmp/gogo-harvest-construction-tests.log');tests=tests_path.read_text()
assert re.search(r'Test Files\s+10 passed \(10\)',tests) and re.search(r'Tests\s+185 passed \(185\)',tests)
assert 'harvestPlaces.test.js (8 tests)' in tests
build_path=Path('/tmp/gogo-harvest-construction-build.log');build_text=build_path.read_text()
build=json.loads((root/'dist/sw.js').read_text().splitlines()[0].removeprefix('self.__GOGO_BUILD__ = ')[:-1])
assert '✓ built in' in build_text and f"build {build['version']}" in build_text and len(build['files'])==3961
stills_path=Path('/tmp/gogo-harvest-construction-stills.log')
assert 'Rendered 847 opening stills' in stills_path.read_text()
counts=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {NATIVE_WORDS} from './src/data/oasis/roadCurriculum.js';import models from './src/data/opening/audioModels.json' with {type:'json'};import {NATIVE_TRIALS} from './src/data/oasis/districtTrials.js';console.log(JSON.stringify({words:Object.keys(NATIVE_WORDS).length,models:Object.keys(models).length,trials:Object.keys(NATIVE_TRIALS).length}));"],cwd=root,text=True))
assert counts=={'words':329,'models':765,'trials':26}
source=['src/data/oasis/harvestPlaces.js','src/data/opening/placements.js','scripts/build-harvest-assets.py','scripts/build-opening-assets.py','scripts/build-opening.mjs','docs/stills/sprites.py','docs/stills/opening.py','src/data/__tests__/harvestPlaces.test.js','scripts/record-harvest-construction.py']
viewed=['harvestgreen-phone.png','harvestfieldroute-phone.png','harvestbarn-laptop.png','harvestkitchen-phone.png','seedlibrary-laptop.png','camproad-phone.png','harvestgreen-full.png','farm-harvest-allocated-laptop.png','farm-harvest-served-laptop.png','farm-harvest-construction-grip-3-left-laptop.png','farm-harvest-construction-grip-2-up-laptop.png']
evidence={
 'scope':'Six native source places, original pixel grids, append-only cast, pure conserved stock projections and explicitly static carrier grip poses. No actual worker walking, physical commands, world-clock production, player lessons, model ends, trial, scholar meeting or fourth page is claimed.',
 'sourceCheckpoint':subprocess.check_output(['git','rev-parse','HEAD'],cwd=root,text=True).strip(),
 'checks':{'affected':185,'files':10,'newSceneChecks':8,'storyChecks':22,'terminalHandle':13134,'exitCode':0},
 'build':{'base':'GitHub Pages','version':build['version'],'precacheFiles':len(build['files']),'terminalHandle':42204,'exitCode':0,'browserJourneyOnThisBuild':False},
 'stills':{'total':847,'new':44,'fourViewsPerBasePlace':24,'pureStockAndCardRecipes':12,'staticCarrierGripRecipes':8,'terminalHandle':44211,'exitCode':0},
 'counts':{'sourcePlaces':152,'earlierConnectedPlaces':146,'newConstructionPlaces':6,'castRows':137,'newFacelessRows':7,'artEntries':778,'newOriginalEntries':52,'registeredDefinitions':329,'registeredDevelopmentModels':765,'districtTrials':23,'masterChallengesAndPages':3},
 'sceneDefinitions':[{'key':id,'id':m['mapId'],'people':[p['id'] for p in m['people']],'activities':[i['id'] for i in m['interactions'] if i.get('activity')]} for id,m in maps.items()],
 'conservedPortions':{'readyStock':3,'barnReserveAfterAllocation':1,'sharedMealAfterServing':2,'cargoOwner':'carrier, never Amal','allSourceStageSums':3,'stockLocationsDerived':True},
 'composition':'Initial phone views retain the whole main plan/crop/counters. Barn receiving, raised reserve and meal pickup are separate. Kitchen preparation and serving align vertically. Seed-library season/family/personal/folio cards have declared table supports. A distinct broad barn front has only its visible door carved. No absent Camp destination portal exists.',
 'nativeArt':art_evidence,
 'dedicatedWorkerBundle':'Two 16 by 12 native grids with four directions and four frame grips each; prior Groves date-basket and player carry flags are untouched. Static pose metadata explicitly disclaims walking.',
 'allEarlierMediaAndStillsPreserved':{'baselineFiles':2804,'unchangedFiles':2801,'priorStills':803,'priorCastRowsPixelIdentical':130,'expectedMetadataAndAppendedSheetChanges':changed,'privateBaselineSha256':sha(baseline_path)},
 'newStillSha256':{p.name:sha(p) for p in sorted(stills)},
 'visuallyInspectedFinalStills':{name:sha(root/'docs/stills-complete-opening/png'/name) for name in viewed},
 'resources':'Existing semantic palette, faceless cast, native furniture and VectoRaith fronts. Inspected unreviewed Roots of Pacha 1245560-000, Necesse 1169040-014/002 and Travellers Rest 1139980-000 inform separate crop/work paths without pixel copies. Stillroom verdicts and open floor-jar circle are unchanged.',
 'nativeWordsRegistered':False,'newVoicesGenerated':False,'normalForwardGateConnected':False,'physicalCommandBoundary':False,'actualWorkerWalking':False,'savedWorkerPositions':False,'canonicalClockPreparation':False,'playerPanelsConnected':False,'newTrialConnected':False,'newScholarOrFourthPage':False,'normalAndDemoHarvestFirefoxJourney':False,
 'humanLanguageVoiceSceneLearnerDurationDeviceControllerTransferReview':'pending','fullRegression':'pending','releaseReady':False,
 'sourceSha256':{name:sha(root/name) for name in source},
 'privateLogSha256':{'tests':sha(tests_path),'build':sha(build_path),'stills':sha(stills_path)},
}
(root/'docs/complete-game/harvest-construction-evidence.json').write_text(json.dumps(evidence,ensure_ascii=False,indent=2)+'\n')
print(json.dumps({'checks':185,'build':build['version'],'places':152,'newStills':44,'priorStillsPreserved':803,'releaseReady':False}))
