"""Record player-source connection, preserving the missing browser/human evidence."""
from pathlib import Path
import hashlib,json,re,subprocess,wave

root=Path(__file__).resolve().parents[1]
sha=lambda p:hashlib.sha256(Path(p).read_bytes()).hexdigest()
base_path=Path('/tmp/gogo-harvest-before-worker-work.json')
baseline=json.loads(base_path.read_text())
work=json.loads((root/'docs/complete-game/harvest-work-evidence.json').read_text())
for name,digest in work['stills']['visuallyInspectedFinalImages'].items():baseline['docs/stills-complete-opening/png/'+name]=digest
previous_credits=subprocess.check_output(['git','show','2b73af89af83b8260a681605e0c8ac112f81979b:public/assets/opening/CREDITS.txt'],cwd=root)
baseline['public/assets/opening/CREDITS.txt']=hashlib.sha256(previous_credits).hexdigest()
assert len(baseline)==2912
changed=[n for n,d in baseline.items() if sha(root/n)!=d]
assert sorted(changed)==sorted(['public/assets/opening/placements.json','public/assets/opening/CREDITS.txt','public/assets/opening/ground-workshopcourt.png','docs/stills-complete-opening/png/workshopcourt-full.png']),changed
audio=[n for n in baseline if '/audio/' in n];assert len(audio)==793 and not any(n in changed for n in audio)
voices=json.loads((root/'public/assets/opening/audio/harvest-manifest.json').read_text());assert len(voices)==48
voice_evidence={}
for id,v in voices.items():
 p=root/'public/assets/opening/audio'/v['file']
 with wave.open(str(p)) as w:
  assert w.getnframes()>0
  voice_evidence[id]={**v,'frames':w.getnframes(),'sampleRate':w.getframerate(),'sha256':sha(p)}
compiled=json.loads((root/'public/assets/opening/placements.json').read_text());assert (len(compiled['maps']),len(compiled['assets']),len(compiled['peopleRows']))==(152,778,137)
models=json.loads((root/'src/data/opening/audioModels.json').read_text());assert len(models)==813
checks=Path('/tmp/gogo-harvest-player-tests.log');assert re.search(r'Test Files\s+21 passed \(21\)',checks.read_text()) and re.search(r'Tests\s+266 passed \(266\)',checks.read_text())
final_checks=Path('/tmp/gogo-harvest-player-connection-tests.log');assert re.search(r'Tests\s+5 passed \(5\)',final_checks.read_text())
build_path=Path('/tmp/gogo-harvest-player-build.log');build=json.loads((root/'dist/sw.js').read_text().splitlines()[0].removeprefix('self.__GOGO_BUILD__ = ')[:-1]);assert build['version']=='5ed35be6b599' and len(build['files'])==4024 and '✓ built in' in build_path.read_text()
stills_path=Path('/tmp/gogo-harvest-player-stills.log');assert 'Rendered 853 opening stills' in stills_path.read_text()
screens=json.loads((root/'docs/stills-complete-opening/things.json').read_text())['screens'];assert len(screens)==853
controller_path=Path('/tmp/gogo-harvest-player-worker-exercise.json');controller=json.loads(controller_path.read_text());assert controller['newHarvestReadyRecorded'] and controller['earlierJourneysWordsFactsUnchanged'] and controller['correctReplies']==17
assert json.loads(Path('/tmp/gogo-harvest-player-worker-still-recipes.json').read_text())==json.loads((root/'docs/complete-game/harvest-worker-still-recipes.json').read_text())
source=['scripts/exercise-harvest-work.mjs','src/components/Opening/HarvestMoment.jsx','src/components/Opening/HarvestMoment.test.jsx','src/components/Opening/OpeningWorld.jsx','src/components/Opening/NativeWord.jsx','src/data/oasis/harvestCurriculum.js','src/data/oasis/harvest.js','src/data/oasis/roadCurriculum.js','src/data/oasis/districtTrials.js','src/data/oasis/farmWorkshopsPlaces.js','src/data/oasis/farmWorkshops.js','src/data/opening/placements.js','src/store/slices/openingSlice.js','src/store/slices/oasisJourneySlice.js','src/store/slices/demoSlice.js','src/data/__tests__/harvestConnection.test.js','src/data/__tests__/harvest.test.js','src/data/__tests__/harvestPlaces.test.js','scripts/build-road-audio.mjs','scripts/opening-audio-manifest.mjs','scripts/build-opening.mjs','scripts/record-harvest-player.py']
evidence={
 'scope':'Guided Harvest player/teaching/trial/demo source connection, successful Pages build and sequential shared-data render. No Harvest public or fresh normal Firefox journey, real browser clip ends or human learning/scene approval is claimed.',
 'sourceCheckpoint':subprocess.check_output(['git','rev-parse','HEAD'],cwd=root,text=True).strip(),
 'checks':{'affected':266,'files':21,'newPlayerChecks':10,'newConnectionChecks':5,'terminalHandle':26432,'exitCode':0,'finalTaughtOnlyRecallFixtureCorrection':{'checks':5,'terminalHandle':97316,'exitCode':0}},
 'build':{'base':'GitHub Pages','version':build['version'],'precacheFiles':4024,'terminalHandle':57511,'exitCode':0,'publicFirefoxJourney':False},
 'stills':{'total':853,'new':0,'earlierImagesUnchanged':852,'onlyChangedImage':'workshopcourt-full.png','terminalHandle':81810,'exitCode':0,'visuallyInspectedRoadSha256':sha(root/'docs/stills-complete-opening/png/workshopcourt-full.png')},
 'priorMedia':{'baselineFiles':2912,'unchangedFiles':2908,'expectedChanges':changed,'earlierAudioFilesByteIdentical':793,'wholeCastSheetByteIdentical':True},
 'voiceGeneration':{'newWords':14,'newOriginalFictionalModels':34,'newClips':48,'firstSandboxExitCode':1,'firstSandboxError':'hasad: generated voice contains zero audio samples; existing file preserved','installedMacOSSpeechServiceHandle':67061,'exitCode':0,'nativeHumanRecordings':False,'review':'pending-qualified-and-native-review','clips':voice_evidence,'browserClipEnds':False},
 'counts':{'nativeSourcePlaces':152,'registeredDevelopmentDefinitions':343,'developmentModels':813,'castRows':137,'artEntries':778,'stills':853,'districtTrials':24,'masterChallengesAndPages':3},
 'normalRoad':'Actual Workshop pass and owned third page, lower eastern court road, clear off-portal arrivals and physical return.',
 'playerActivities':['six actual supported inspections','seventeen heard-modelled turns with source repetitions and familiar writing before current help','three explicit role assignments','actual grower arrival and gathered stock','carrier collection, authored route arrivals and two distinct receiving surfaces','two-meal/one-reserve allocation with wrong-split recovery','two shared-clock preparation beats and separate serving/check/report','four supported comparisons, four remembered role returns, route discovery and changeable personal card','twenty district words and meaningful regional reuse study sets','strict delayed-recall trial and independent demo reveal/skip/reset'],
 'trial':'Actual earlier pass and checked/reported story with four studies; all twenty taught, delayed independent recall in the practised modality, 97% strength, perfect answers and calm mode unchanged. Taught-only source fixture has delivery, pass/readiness and correct word list, but no recall, and is refused.',
 'initialCheckFailures':'One construction check expected no forward road; five older district checks expected the prior 329 definitions. Expectations now require the guarded road and actual 343 development definitions.',
 'currentControllerExercise':{**controller,'terminalHandle':9773,'exitCode':0},
 'playerPanelsConnected':True,'nativeWordsRegistered':True,'developmentVoicesGenerated':True,'normalForwardGateConnected':True,'newTrialConnected':True,'newScholarOrFourthPage':False,
 'normalAndDemoHarvestFirefoxJourney':False,'freshNormalProfiles':{'reader':'pending','letters':'pending','beginner':'pending'},
 'qualifiedLanguageVoiceOwnerSceneLearnerDurationDeviceControllerTransferReview':'pending','fullRegression':'pending','releaseReady':False,
 'sourceSha256':{p:sha(root/p) for p in source},
 'privateLogSha256':{'affectedChecks':sha(checks),'finalConnectionChecks':sha(final_checks),'build':sha(build_path),'stills':sha(stills_path),'initialAudio':sha('/tmp/gogo-harvest-audio.log'),'speechServiceAudio':sha('/tmp/gogo-harvest-audio-service.log'),'initialPlayerChecks':sha('/tmp/gogo-harvest-player-first-tests.log'),'currentController':sha(controller_path),'currentControllerLog':sha('/tmp/gogo-harvest-player-worker.log')},
}
(root/'docs/complete-game/harvest-player-evidence.json').write_text(json.dumps(evidence,ensure_ascii=False,indent=2)+'\n')
print(json.dumps({'checks':266,'definitions':343,'models':813,'newClips':48,'build':build['version'],'stills':853,'FirefoxJourney':False,'releaseReady':False}))
