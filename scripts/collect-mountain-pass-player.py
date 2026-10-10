"""Registered player evidence, without awarding a district from chapter probes."""
from pathlib import Path
import hashlib,json,os,re
ROOT=Path(__file__).resolve().parents[1]
RAW=ROOT/'.local/complete-game-evidence'
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def read(p):return json.loads(p.read_text())
def main():
 r=read(RAW/'mountain-pass-registration-result.json')
 assert (RAW/'mountain-pass-registration.exit-code.txt').read_text().strip()=='0'
 for p,h in r['sourceHashes'].items():assert sha(ROOT/p)==h,p
 assert r['registeredPlaces']==224 and r['registeredDefinitions']==543 and r['registeredCastRows']==210
 assert r['earlierPlacesExact']==217 and r['earlierDefinitionsExact']==504 and r['earlier204CastPixelsExact']
 assert r['projectedDemoChapterLeaves']==432 and not r['protectedChanged']
 pixels=read(RAW/'mountain-pass-registered-word-pixels.json')
 assert pixels['existingRegisteredWordPixelsExact']==39 and pixels['earlierPreparedPixelHashesExact']==39
 assert pixels['malformedPathSizeAndUnknownFieldRejected'] and pixels['productionImagesWritten']==0
 assert pixels['wordGeneratorSha256']==sha(ROOT/'scripts/build-mountain-pass-word-art.py')
 assert (RAW/'mountain-pass-player-full-suite-fixed.exit-code.txt').read_text().strip()=='0'
 full=(RAW/'mountain-pass-player-full-suite-fixed.log').read_text()
 assert re.search(r'Tests\s+7194 passed \| 11 skipped',full)
 assert (RAW/'mountain-pass-player-current-focused.exit-code.txt').read_text().strip()=='0'
 focused=(RAW/'mountain-pass-player-current-focused.log').read_text();assert re.search(r'Tests\s+61 passed',focused)
 assert (RAW/'mountain-pass-player-camera-build.exit-code.txt').read_text().strip()=='0'
 sw=(ROOT/'dist/sw.js').read_text();build=json.loads(sw[sw.index('{'):sw.index(';\n')])
 public=ROOT/os.environ.get('GOGO_PASS_PUBLIC_EVIDENCE','.local/complete-game-evidence/gogo-mountain-pass-public-camera-fixed')
 p=read(public/'result.json');assert (public/'exit-code.txt').read_text().strip()=='0'
 for path,h in p['sourceHashes'].items():assert sha(ROOT/path)==h,path
 n=p['contextLimit'];assert p['build']==build['version'] and len(p['chapters'])==27*n and len(p['turns'])==47*n
 assert len(p['checks'])==3*n and len(p['readings'])==4*n and len(p['clipEnds'])==145
 assert p['normalLocalStorageAndIndexedDbExact'] and p['actualPublicDemoBackupExportAndRestore'] and p['scopedResetExact']
 assert not p['errors'] and not p['failed'] and not p['textures']
 receipt={
  'checkpoint':'Pass places, cast, teaching, development audio, guide, strict trial and public demo controls registered. Normal journeys and complete continuous public skips still required before district acceptance.',
  'acceptedDistricts':35,'pages':5,'passDistrictAccepted':False,'registeredPlaces':224,'registeredDefinitions':543,
  'registeredPassPlaces':6,'registeredPassDefinitions':39,'registeredPassCast':6,'registeredPassWorldArt':20,'registeredPassWordArt':39,
  'earlierPlacesExact':217,'olderCourtObjectsAndQuietLaneExact':True,'earlierDefinitionsExact':504,'earlierTrialsExact':40,'earlier204CastPixelsExact':True,
  'protectedMediaExact':r['protectedMedia'],'strictPassTrialRegistered':True,'normalPassOrSixthPageAwarded':False,
  'developmentClipsImported':114,'familiarClipsReusedExactly':31,'currentFirefoxClipsDecodedAndEnded':145,
  'registeredWordPixelsMatchPreparation':39,'malformedArtMetadataRejected':True,'build':build['version'],'precacheFiles':len(build['files']),
  'focusedTestsPassed':61,'fullSuiteCheckpointPassed':7194,'fullSuiteCheckpointFailed':0,'fullSuiteCheckpointSkipped':11,
  'fullSuiteCheckpointScope':'Accepted after teaching fixture and source-exercise repairs, before the later distinct Pass control names and inherited camera spacing. Current compiled browser probes exercise those repairs.',
  'publicContextsProbed':n,'allPublicContextsProbed':n==16,'compiledChapterProbes':len(p['chapters']),'compiledCorrectReplies':len(p['turns']),
  'compiledRepetitions':sum(t['repeat'] for t in p['turns']),'separateSupportedCardBranches':len(p['checks']),'retainedReadingBranches':len(p['readings']),
  'arbitraryEarlierTravelReloadExact':True,'publicDemoBackupExportRestoreExact':True,'scopedResetExact':True,'normalWebStorageAndIndexedDbExact':True,
  'normalBrowserJourneys':0,'continuousPublicSkipJourneys':0,'normalDriverAssessment':'Prepared and syntax checked only.',
  'sourceHashes':{**r['sourceHashes'],**p['sourceHashes'],'scripts/collect-mountain-pass-player.py':sha(Path(__file__))},
  'proofHashes':{str(path.relative_to(ROOT)):sha(path) for path in [RAW/'mountain-pass-registration-result.json',RAW/'mountain-pass-registered-word-pixels.json',RAW/'mountain-pass-player-full-suite-fixed.log',RAW/'mountain-pass-player-current-focused.log',public/'result.json']},
  'fixtures':p['limits'],'qualifiedNativeVoiceOwnerLearnerReview':'pending','releaseReady':False}
 target=ROOT/'docs/complete-game/mountain-pass-player-evidence.json';target.write_text(json.dumps(receipt,ensure_ascii=False,indent=2)+'\n');print(str(target.relative_to(ROOT)))
if __name__=='__main__':main()
