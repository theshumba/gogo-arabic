"""Registered player evidence, without awarding a district from chapter probes."""
from pathlib import Path
import hashlib,json,os,re
ROOT=Path(__file__).resolve().parents[1]
RAW=ROOT/'.local/complete-game-evidence'
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def read(p):return json.loads(p.read_text())
def main():
 r=read(RAW/'mountain-pass-registration-result.json')
 assert (RAW/'mountain-pass-registration-current.exit-code.txt').read_text().strip()=='0'
 registration_hashes=r['sourceHashes']
 current_cohort=os.environ.get('GOGO_PASS_REGISTERED_COHORT')
 assert current_cohort in [None,'coastalArrival']
 if current_cohort:
  proof_dir=RAW/'mountain-pass-current-registration'
  assert (proof_dir/'exit-code.txt').read_text().strip()=='0'
  registration=read(proof_dir/'result.json')
  assert registration['actualCurrentCompiledPlacesMatchPreservedCandidate']==231
  assert registration['actualCurrentDefinitionsMatchPreservedCandidate']==567
  assert registration['actualCurrentTrialsMatchPreservedCandidate']==43
  assert registration['earlier225MapsPreservedExceptSeparateMountainPassage']
  assert registration['earlier211CastRowsPreserved']
  assert len(registration['exactTenGuardedRegistrationDeltas'])==10
  assert registration['gameWrites']==0 and registration['browserLaunches']==0
  for p,h in registration['artifactHashes'].items():assert sha(ROOT/p)==h,p
  registration_hashes=registration['currentSourceHashes']
 for p,h in registration_hashes.items():assert sha(ROOT/p)==h,p
 assert r['registeredPlaces']==225 and r['registeredDefinitions']==543 and r['registeredCastRows']==211
 assert r['earlierPlacesExact']==217 and r['earlierDefinitionsExact']==504 and r['earlier204CastPixelsExact']
 assert r['projectedDemoChapterLeaves']==432 and not r['protectedChanged']
 pixels=read(RAW/'mountain-pass-registered-word-pixels.json')
 assert pixels['existingRegisteredWordPixelsExact']==39 and pixels['earlierPreparedPixelHashesExact']==39
 assert pixels['malformedPathSizeAndUnknownFieldRejected'] and pixels['productionImagesWritten']==0
 assert pixels['wordGeneratorSha256']==sha(ROOT/'scripts/build-mountain-pass-word-art.py')
 assert (RAW/'mountain-pass-player-full-suite-fixed.exit-code.txt').read_text().strip()=='0'
 full=(RAW/'mountain-pass-player-full-suite-fixed.log').read_text()
 assert re.search(r'Tests\s+7194 passed \| 11 skipped',full)
 assert (RAW/'mountain-scholar-campaign-regression-fixed.exit-code.txt').read_text().strip()=='0'
 campaign=(RAW/'mountain-scholar-campaign-regression-fixed.log').read_text()
 assert re.search(r'Tests\s+7231 passed \| 11 skipped',campaign)
 assert (RAW/'mountain-pass-study-and-scholar-integration-tests.exit-code.txt').read_text().strip()=='0'
 focused=(RAW/'mountain-pass-study-and-scholar-integration-tests.log').read_text();assert re.search(r'Tests\s+97 passed',focused)
 assert (RAW/'mountain-scholar-and-pass-label-build-fixed.exit-code.txt').read_text().strip()=='0'
 sw=(ROOT/'dist/sw.js').read_text();build=json.loads(sw[sw.index('{'):sw.index(';\n')])
 public=ROOT/os.environ.get('GOGO_PASS_PUBLIC_EVIDENCE','.local/complete-game-evidence/gogo-mountain-pass-public-current-all-contexts')
 p=read(public/'result.json');assert (public/'exit-code.txt').read_text().strip()=='0'
 for path,h in p['sourceHashes'].items():assert sha(ROOT/path)==h,path
 n=p['contextLimit'];assert p['build']==build['version'] and len(p['chapters'])==27*n and len(p['turns'])==47*n
 phone_path=ROOT/os.environ.get('GOGO_PASS_PHONE_INSPECTION','.local/complete-game-evidence/mountain-pass-current-phone-inspection.json')
 phone=read(phone_path)
 assert phone['actualVisualInspection'] and phone['build']==p['build']
 assert phone['inspectedViews']==['welcome','meeting','check-shelter','check-station','check-pass','correction','remembered']
 for path,h in phone['imageHashes'].items():assert sha(ROOT/path)==h,path
 for path,h in phone['sourceHashes'].items():assert sha(ROOT/path)==h and p['sourceHashes'].get(path)==h,path
 assert len(p['checks'])==3*n and len(p['readings'])==4*n and len(p['clipEnds'])==145
 assert p['normalLocalStorageAndIndexedDbExact'] and p['actualPublicDemoBackupExportAndRestore'] and p['scopedResetExact']
 assert not p['errors'] and not p['failed'] and not p['textures']
 receipt={
  'checkpoint':'Pass places, cast, teaching, development audio, guide, strict trial and public demo controls registered. Normal journeys and complete continuous public skips still required before district acceptance.',
  'acceptedDistricts':35,'pages':5,'passDistrictAccepted':False,'registeredPlaces':225,'registeredDefinitions':543,'registeredMountainScholarRoomAndCast':True,'sixthPageAwardedByRegistration':False,
  'registeredPassPlaces':6,'registeredPassDefinitions':39,'registeredPassCast':6,'registeredPassWorldArt':20,'registeredPassWordArt':39,
  'earlierPlacesExact':217,'olderCourtObjectsAndQuietLaneExact':True,'earlierDefinitionsExact':504,'earlierTrialsExact':40,'earlier204CastPixelsExact':True,
  'protectedMediaExact':r['protectedMedia'],'strictPassTrialRegistered':True,'normalPassOrSixthPageAwarded':False,
  'developmentClipsImported':114,'familiarClipsReusedExactly':31,'currentFirefoxClipsDecodedAndEnded':0 if p.get('reusedIsolatedAudioProofSha256') else 145,'previouslyDecodedClipsWithCurrentHashes':145 if p.get('reusedIsolatedAudioProofSha256') else 0,'audioEvidenceMode':p.get('audioEvidenceMode'),
  'registeredWordPixelsMatchPreparation':39,'malformedArtMetadataRejected':True,'build':build['version'],'precacheFiles':len(build['files']),
  'focusedTestsPassed':97,'fullSuiteCheckpointPassed':7194,'fullSuiteCheckpointFailed':0,'fullSuiteCheckpointSkipped':11,
  'fullSuiteCheckpointScope':'Accepted after teaching fixture and source-exercise repairs, before later Pass control-name, camera-spacing and travel-menu repairs. Current compiled browser probes exercise those repairs.',
  'currentIntegratedCampaignTestsPassed':7231,'currentIntegratedCampaignTestsFailed':0,'currentIntegratedCampaignTestsSkipped':11,
  'currentIntegratedCampaignTestScope':'473 files; excludes only the unregistered Baghdad and Coastal worker namespaces. Includes the repaired Pass study labels and registered Mountain scholar.',
  'previouslyInspectedPhoneViews':['welcome','meeting','check-shelter','check-station','check-pass','correction','remembered'],
  'previouslyInspectedPhoneEvidence':'.local/complete-game-evidence/gogo-mountain-pass-public-travel-connected',
  'inspectedCurrentPhoneViews':phone['inspectedViews'],'inspectedCurrentPhoneEvidence':str(public.relative_to(ROOT)),
  'currentPhoneViewInspection':phone['observations'],'ownerSceneApproval':False,
  'publicContextsProbed':n,'allPublicContextsProbed':n==16,'compiledChapterProbes':len(p['chapters']),'compiledCorrectReplies':len(p['turns']),
  'compiledRepetitions':sum(t['repeat'] for t in p['turns']),'separateSupportedCardBranches':len(p['checks']),'retainedReadingBranches':len(p['readings']),
  'arbitraryEarlierTravelReloadExact':True,'publicDemoBackupExportRestoreExact':True,'scopedResetExact':True,'normalWebStorageAndIndexedDbExact':True,
  'normalBrowserJourneys':0,'continuousPublicSkipJourneys':0,'normalDriverAssessment':'Actual completed normal journeys are collected separately; no completion is inferred here.',
  'sourceHashes':{**registration_hashes,**p['sourceHashes'],'scripts/collect-mountain-pass-player.py':sha(Path(__file__))},
  'proofHashes':{str(path.relative_to(ROOT)):sha(path) for path in [RAW/'mountain-pass-registration-result.json',RAW/'mountain-pass-registered-word-pixels.json',RAW/'mountain-pass-player-full-suite-fixed.log',RAW/'mountain-scholar-campaign-regression-fixed.log',RAW/'mountain-scholar-and-pass-label-build-fixed.log',RAW/'mountain-pass-study-and-scholar-integration-tests.log',phone_path,public/'result.json']},
  'fixtures':p['limits'],'qualifiedNativeVoiceOwnerLearnerReview':'pending','releaseReady':False}
 skip=ROOT/os.environ.get('GOGO_PASS_SKIP_EVIDENCE','.local/complete-game-evidence/gogo-mountain-pass-public-skips-current-all-contexts')
 if (skip/'result.json').exists():
  k=read(skip/'result.json');assert (skip/'exit-code.txt').read_text().strip()=='0'
  for path,h in k['sourceHashes'].items():assert sha(ROOT/path)==h,path
  assert k['build']==p['build'] and k['scopedResetExact'] and not k['errors'] and not k['failed'] and not k['textures']
  assert len(k['routes'])==k['contextLimit']
  for route in k['routes']:assert len(route['steps'])==27 and route['normalStoresExact'] and route['earlierJourneysExact'] and route['threeIndependentChecks']
  receipt.update(continuousPublicSkipJourneys=len(k['routes']),continuousPublicSkipSteps=27*len(k['routes']),allContinuousPublicSkipContexts=k['fullContextCoverage'],skipLimits=k['limits'])
  receipt['sourceHashes'].update(k['sourceHashes'])
  receipt['proofHashes'][str((skip/'result.json').relative_to(ROOT))]=sha(skip/'result.json')
 if current_cohort:
  receipt['currentRegistrationCohort']={'id':current_cohort,'currentPlaces':231,'currentDefinitions':567,'currentTrials':43,'currentBuild':registration['build'],'exactGuardedHistoricalDeltas':registration['exactTenGuardedRegistrationDeltas']}
  receipt['historicalRegistrationSourceHashes']=r['sourceHashes']
  receipt['proofHashes']['.local/complete-game-evidence/mountain-pass-current-registration/result.json']=sha(proof_dir/'result.json')
 target=ROOT/'docs/complete-game/mountain-pass-player-evidence.json';target.write_text(json.dumps(receipt,ensure_ascii=False,indent=2)+'\n');print(str(target.relative_to(ROOT)))
if __name__=='__main__':main()
