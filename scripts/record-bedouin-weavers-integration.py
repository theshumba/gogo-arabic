"""Record the local runtime checkpoint without treating chapter visits as full journeys."""
from pathlib import Path
import argparse, hashlib, io, json, re, subprocess
from PIL import Image
ROOT=Path(__file__).resolve().parents[1]
def sha(p): return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def write(path,data,preserve=False):
    p=ROOT/path;text=json.dumps(data,ensure_ascii=False,indent=2)+'\n'
    if preserve:
        for literal in re.findall(r'"(?:\\.|[^"\\])*"',p.read_text()):
            if '\\u' in literal:text=text.replace(json.dumps(json.loads(literal),ensure_ascii=False),literal)
    p.write_text(text)
parser=argparse.ArgumentParser()
for name in ('build','tests','road-tests','render','audio','public'):parser.add_argument('--'+name+'-handle',required=True)
args=parser.parse_args()
baseline=json.loads(Path('/tmp/gogo-weavers-integration-baseline.json').read_text())
assert len(baseline)==3665 and all((ROOT/p).is_file() for p in baseline)
changed=[p for p,h in baseline.items() if sha(ROOT/p)!=h]
assert set(changed)=={'public/assets/opening/placements.json','public/assets/opening/people.png','public/assets/opening/CREDITS.txt'}
old=Image.open(io.BytesIO(subprocess.check_output(['git','show','HEAD:public/assets/opening/people.png'],cwd=ROOT))).convert('RGBA')
new=Image.open(ROOT/'public/assets/opening/people.png').convert('RGBA')
assert old.size==(256,3600) and new.size==(256,3744)
assert old.tobytes()==new.crop((0,0,256,3600)).tobytes()
tests=json.loads(Path('/tmp/gogo-weavers-integration-passing-tests.json').read_text())
road=json.loads(Path('/tmp/gogo-weavers-final-road-tests.json').read_text())
assert tests['success'] and tests['numPassedTests']==6662 and tests['numFailedTests']==0 and tests['numPendingTests']==11 and len(tests['testResults'])==399
assert road['success'] and road['numPassedTests']==21 and road['numFailedTests']==0 and len(road['testResults'])==3
build=json.loads((ROOT/'dist/sw.js').read_text().splitlines()[0].removeprefix('self.__GOGO_BUILD__ = ').removesuffix(';'))
assert len(build['files'])==4342
public=json.loads(Path('/tmp/gogo-bedouin-weavers-presets/result.json').read_text())
assert public['buildVersion']==build['version'] and len(public['presets'])==22 and len(public['firstReplies'])==2
assert public['fullStoryJourneys']==0 and public['normalJourneys']==0 and not public['errors'] and not public['failed']
assert public['normalLocalStorageUnchanged'] and public['scopedResetPreservesEarlierJourney'] and public['developmentHooksAbsent']
for p,h in public['sourceHashes'].items():assert sha(ROOT/p)==h,p
public['recording']={'ownedHandle':args.public_handle,'terminalExitCode':0,'scope':'All 22 public demo presets, two actual first replies/reloads and scoped reset; no full story, normal profile, trial, physical route or IndexedDB proof.'}
public['inspectedImages']={p.name:sha(p) for p in Path('/tmp/gogo-bedouin-weavers-presets').glob('*-first-reply.png')}
write('docs/complete-game/bedouin-weavers-presets-evidence.json',public)
audio=json.loads(Path('/tmp/gogo-opening-audio-evidence.json').read_text())
assert audio['clipsDecodedAndEnded']==59 and len(audio['clips'])==59 and all(c['ended'] and c['duration']>0 for c in audio['clips'])
audio['recording']={'ownedHandle':args.audio_handle,'terminalExitCode':0,'scope':'Actual muted 4x Firefox decoding/ends at the local prefixed media URLs; not a dialogue, learner or pronunciation assessment. The clip proof preceded the final Pages-prefix app rebuild; all clip bytes are identical.'}
manifest=json.loads((ROOT/'public/assets/opening/audio/bedouin-weavers-manifest.json').read_text())
assert set(manifest)=={c['id'] for c in audio['clips']}
audio['clipHashes']={id:sha(ROOT/'public/assets/opening/audio'/c['file']) for id,c in manifest.items()}
write('docs/complete-game/bedouin-weavers-audio-evidence.json',audio)
registration=json.loads(Path('/tmp/gogo-weavers-registration.json').read_text());counts=registration['counts']
assert counts=={'sourcePlaces':170,'sourceArtDefinitions':892,'cast':156,'words':373,'trials':27,'masters':4} and len(registration['edges'])==12
screens=json.loads((ROOT/'docs/stills-complete-opening/things.json').read_text())['screens'];assert len(screens)==1111
inspected=[m+'-phone.png' for m in ('weaverscourt','dyerslane','weavingtent','dyestore','clothshelter','weavertent')]+['camp-weavers-'+v+'-'+s+'-phone.png' for v in ('stripes','checks') for s in ('partialWeave','dry','atReport')]
sources=list(public['sourceHashes'])+['docs/complete-game/bedouin-weavers-registered-language-review.json','scripts/record-bedouin-weavers-integration.py','scripts/build-road-audio.mjs','scripts/build-opening.mjs','scripts/build-opening-assets.py','scripts/build-bedouin-weavers-assets.py','scripts/bedouin-weavers-still-recipes.mjs','scripts/opening-audio-manifest.mjs','src/data/oasis/journey.js','src/data/oasis/roadCurriculum.js','src/data/oasis/districtTrials.js','src/data/oasis/bedouinHerds.js','src/data/oasis/bedouinHerdsPlaces.js','src/data/opening/placements.js','src/data/opening/audioModels.json','src/services/saveManager.js','src/store/slices/oasisJourneySlice.js','src/store/slices/openingSlice.js','src/store/slices/demoSlice.js','src/components/Opening/NativeWord.jsx','src/store/slices/__tests__/bedouinWeaversSave.test.js','src/components/Opening/BedouinWeaversMoment.test.jsx','src/game/scenes/__tests__/OpeningScene.bedouinWeavers.test.js','src/data/__tests__/bedouinWeaversTrial.test.js']
evidence={'status':'Connected local Weavers runtime checkpoint; complete public and normal journeys pending','counts':counts,'bundledArtEntries':885,'developmentModels':972,'parentSaveIntegrated':True,'olderMissingLeafStartsFresh':True,
 'story':{'conversations':6,'correctReplies':25,'requiredReplays':5,'familiarWritesReadingProfiles':6,'comparisons':5,'returns':6,'changedRequestsKeepOriginalRevisions':True,'normalRawTextStored':False},
 'trial':{'words':20,'newDefinitions':12,'knownReuses':8,'requires':['campHerdsPassed','campWeaversReady'],'strongPercent':97,'delayedIndependentRecallRequired':True,'perfectAnswers':True,'calmMode':True,'roadRequires':['campWelcomePassed','campHerdsPassed','farmland manuscript page'],'fifthScholarOrPage':False},
 'sourceSaveChecks':{'checks':8,'scope':'Legacy missing leaf, real normal/demo slots and backup validators, request/work conservation, demo isolation and all preset validation. Partial states remain explicit source fixtures, not normal earned journeys.'},
 'pagesBuild':{'version':build['version'],'precacheFiles':len(build['files']),'ownedHandle':args.build_handle,'terminalExitCode':0},
 'tests':{'passed':6662,'failed':0,'skipped':11,'files':399,'ownedHandle':args.tests_handle,'terminalExitCode':0,'finalGuidanceChecks':{'passed':21,'files':3,'ownedHandle':args.road_tests_handle,'terminalExitCode':0},'initialFailures':'Two obsolete unregistered-source assertions; missing real timers in the new UI test; a missing image-origin mock; 26 obsolete global count assertions across two regression runs. All corrected without skipping.'},
 'mainStills':{'views':1111,'addedViews':144,'inspectedNewViews':12,'remainingNewViewsToInspect':132,'ownedHandle':args.render_handle,'terminalExitCode':0,'fixture':'Twenty source/demo states per variant, with prior gates, teaching, model acknowledgements, approaches and clock minutes explicit. Not browser learning or walked player journeys. Report phones crop the distant display.'},
 'preservation':{'previousFiles':3665,'unchanged':3662,'changed':changed,'missing':[],'all967EarlierMainViewsUnchanged':True,'allEarlierVoiceBytesUnchanged':True,'all150EarlierCastRowsPixelIdentical':True,'allOwnerRecordsUnchanged':True,'allThreeHistoricalWeaversStudiesUnchanged':True},
 'audioIdCorrection':{'newDistinctIds':['wvWhatNeed','wvReady','wvRepeatFemale'],'earlierCampClipsUnchanged':True,'reason':'cwReady had different earlier Camp text; every new word/model is now checked against the registered clip text, and the generator rejects future overlap.'},
 'buildCorrections':['Generate base supports before derived cargo crops, independent of sorted asset JSON.','Local voice and Firefox required their existing host permissions; no sudo or Chrome.','Root-base browser attempts stayed blank; the final build uses GH_PAGES=true and its actual public chapters pass.'],
 'publicPresetEvidence':'docs/complete-game/bedouin-weavers-presets-evidence.json','audioEvidence':'docs/complete-game/bedouin-weavers-audio-evidence.json','directedPortalDefinitions':registration['edges'],
 'fullPublicJourneys':0,'normalLearnerJourneys':0,'normalProfiles':{p:'pending' for p in ('reader','letters','beginner')},'humanLanguageVoiceSceneLearnerDeviceControllerDurationTransfer':'pending','releaseReady':False,
 'sourceHashes':{p:sha(ROOT/p) for p in sources},'inspectedMainImageHashes':{n:sha(ROOT/'docs/stills-complete-opening/png'/n) for n in inspected},
 'generatedPreviewOutputs':'Native art/audio, compiled placements/model metadata and still output remain local build products; source builders, review declarations and evidence are the local commit scope.'}
write('docs/complete-game/bedouin-weavers-integration-evidence.json',evidence)
current={'source':'src/data/oasis/bedouinWeavers.js','evidence':'docs/complete-game/bedouin-weavers-integration-evidence.json','runtimeRegisteredPlaces':6,'parentSaveIntegrated':True,'newDefinitions':12,'knownReuses':8,'developmentVoiceClips':59,'nativePeople':6,'nativeTrial':'campWeavers','publicChapterPresets':22,'publicFirstReplies':2,'publicFullJourneys':0,'normalLearnerJourneys':0,'humanReview':'pending','releaseReady':False}
coverage=json.loads((ROOT/'docs/complete-game/coverage.json').read_text());opening=coverage['opening']
opening['constructionOnlyDistricts']=[d for d in opening['constructionOnlyDistricts'] if d!='bedouin_camp:weavers']
opening['playerConnectionPendingBrowserDistricts']=list(dict.fromkeys(opening['playerConnectionPendingBrowserDistricts']+['bedouin_camp:weavers']))
opening['sourceSceneCount']=170;opening['bedouinWeavers']=current
opening['runtime']='170 registered native places. Weavers has connected lessons, work, saves, trial and Herds road; all 22 public demo presets and both first replies/reloads pass. Complete public work/route and all three normal Weavers continuations remain pending. Earlier Welcome/Herds/Farmland proofs remain historical snapshots. The full game and human review remain unfinished.'
opening['modelVoice']='972 registered local development models, including 59 new Weavers clips with actual muted Firefox decode/end evidence. All qualified/native voice and language review remains pending.'
updated={r['id'] for r in registration['records']};opening['connectedDemoMaps']=[r for r in opening['connectedDemoMaps'] if r['id'] not in updated]+registration['records'];assert len(opening['connectedDemoMaps'])==170
next(w for w in coverage['worlds'] if w['id']=='bedouin_camp')['nativeWeavers']=current.copy();coverage['learning']['campaignIntegration']=opening['runtime'];write('docs/complete-game/coverage.json',coverage,True)
route=json.loads((ROOT/'docs/complete-game/route-plan.json').read_text());before=route['counts'].copy();world=next(w for w in route['worlds'] if w['id']=='bedouin_camp')
world.update(status='native-welcome-herds-weavers-intermediate',nativePlaces=18,nativeDistinctPeople=19,nativeDistrictTrials=3,weaversIntegrationEvidence=current['evidence'],weaversPublicPresets='docs/complete-game/bedouin-weavers-presets-evidence.json',weaversFullPublicEvidence='pending',weaversNormalProfiles={p:'pending' for p in ('reader','letters','beginner')},regionalStoryComplete=False,releaseReady=False)
ids={r['id'] for r in registration['records'] if r['districtId']=='bedouin_camp:weavers'}
for m in route['maps']:
    if m['id'] in ids:m.update(status='native-connected-intermediate',source='src/data/opening/placements.js',integrationEvidence=current['evidence'],publicFullJourney='pending',normalJourneys='pending',sceneReview='twelve-current-phone-views-inspected; remaining-current-views-and-owner-review-pending',languageReview='pending',releaseReady=False)
pairs={(e['from'],e['to']) for e in registration['edges']};route['routes']=[e for e in route['routes'] if (e['from'],e['to']) not in pairs]+registration['edges']
for s in route['storyDependencies']:
    if s['id']=='bedouin_camp:herds:trial':s['nextDistrictNativeConnected']=True
    if s['id']=='bedouin_camp:weavers:trial':s.update(status='native-connected-intermediate',nativeTrial='campWeavers',nativeFact='campWeaversPassed',nativeConditions=['campHerdsPassed','campWeaversReady'],nativeWords=20,nextDistrictNativeConnected=False,integrationEvidence=current['evidence'],normalBrowserEvidence='pending',humanReview='pending',releaseReady=False)
    if s['id']=='bedouin_camp:weavers:story':s.update(status='native-connected-intermediate',runtimeConnected=True,parentSaveIntegrated=True,nativeSave='oasisJourney.campWeavers',integrationEvidence=current['evidence'],normalBrowserEvidence='pending',humanReview='pending',releaseReady=False)
assert route['counts']==before and sum(s['id'].endswith(':trial') for s in route['storyDependencies'])==48 and sum(s['id'].endswith(':master-scholar') for s in route['storyDependencies'])==8
write('docs/complete-game/route-plan.json',route,True)
print(json.dumps({'build':build['version'],'registeredPlaces':170,'testsPassed':6662,'publicPresets':22,'firstReplies':2,'fullPublicJourneys':0,'normalJourneys':0,'preservedFiles':3662,'inspectedMainViews':12,'remainingMainViews':132,'releaseReady':False}))
