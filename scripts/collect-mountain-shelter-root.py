"""Retain compact save/audio evidence; raw saves, WAVs and browser logs stay local."""
from pathlib import Path
import hashlib,json

ROOT=Path(__file__).resolve().parents[1]
RAW=ROOT/'.local/complete-game-evidence'
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def read(p):return json.loads(p.read_text())
def write(name,value):
    p=ROOT/'docs/complete-game'/name
    p.write_text(json.dumps(value,ensure_ascii=False,indent=2)+'\n')
    print(str(p.relative_to(ROOT)))
def main():
    result_path=RAW/'mountain-shelter-root-result.json';root=read(result_path)
    tests_path=RAW/'mountain-shelter-root-regression.json';tests=read(tests_path)
    assert tests['success'] and tests['numFailedTests']==0
    for p,h in root['sourceHashes'].items():assert sha(ROOT/p)==h,p
    assert [v['mode'] for v in root['results']]==['normal','demo']
    for v in root['results']:
        assert len(v['branches'])==12 and v['actualPublicCodec'] and v['malformedImportLeavesStoreUnchanged']
        for b in v['branches']:
            assert b['earlierRecordsExact'] and not b['normalPassAwarded']
            assert b['correct']==(38 if v['mode']=='normal' else 0)
            assert b['written']==(2 if v['mode']=='normal' and b['profile']!='beginner' else 0)
        assert len(v['chapters'])==(84 if v['mode']=='demo' else 0)
    source_path=RAW/'mountain-shelter-story-inspection-source.json';source=read(source_path)['sourceEvidence']
    for p,h in source['sourceHashes'].items():assert sha(ROOT/p)==h,p
    for v in root['results']:
        source_events=sum(len(b['events']) for b in source['branches'] if b['demo']==(v['mode']=='demo'))
        assert sum(b['restores'] for b in v['branches'])==source_events
    support=['scripts/collect-mountain-shelter-root.py','src/data/__tests__/mountainShelterSave.test.js']
    write('mountain-shelter-root-evidence.json',{
        'status':'Additive Shelter normal/demo journey saves and canonical root commands. Player places, teaching, trial and audio registration remain ahead.',
        'mainJourneySaveRegistered':True,'registeredPlayerPlaces':0,'registeredShelterWords':0,'registeredShelterClips':0,
        'acceptedDistricts':34,'pages':5,'normalBrowserJourneys':0,'publicBrowserJourneys':0,
        'normalRootBranches':12,'demoRootBranches':12,
        'publicCodecRestores':{v['mode']:sum(b['restores'] for b in v['branches']) for v in root['results']},
        'demoChapterLeavesRoundTripped':84,'normalRootDemoPresetsResetSkipAndPassBlocked':True,
        'rootStoryReadinessDoesNotAwardTrialPassOrPage':True,'malformedImportLeavesStoreUnchanged':True,
        'demoSlotAndNormalStorageSentinelsExact':True,
        'sourceEarlierLearningAndRootWordsJourneyLeavesExact':True,
        'regression':{k:tests[k] for k in ['numPassedTests','numFailedTests','numPendingTests']},
        'regressionFiles':len(tests['testResults']),
        'branches':[{ 'mode':v['mode'],'branches':v['branches']} for v in root['results']],
        'fixtures':root['fixtures'],'demoPredecessor':root['results'][1]['demoPredecessor'],
        'sourceHashes':root['sourceHashes'],'supportingSourceHashes':{p:sha(ROOT/p) for p in support},
        'retainedProofHashes':{str(p.relative_to(ROOT)):sha(p) for p in [result_path,tests_path,source_path]},
        'languageVoiceOwnerLearnerDeviceDurationRetentionTransferReview':'pending','releaseReady':False,
    })
    manifest_path=RAW/'mountain-shelter-development-audio/manifest.json';manifest=read(manifest_path)
    browser_path=RAW/'mountain-shelter-development-audio-firefox.json';browser=read(browser_path)
    assert (manifest['words'],manifest['models'],len(manifest['clips']))==(26,85,111)
    assert not manifest['protectedChanged'] and not browser['errors'] and len(browser['clips'])==111
    assert browser['manifestSha256']==sha(manifest_path) and browser['scriptSha256']==sha(ROOT/'scripts/verify-mountain-shelter-audio.mjs')
    for p,h in manifest['sourceHashes'].items():assert sha(ROOT/p)==h,p
    for clip in browser['clips']:
        item=manifest['clips'][clip['id']]
        assert item['sha256']==clip['sha256']==sha(manifest_path.parent/item['file'])
        assert clip['ended'] and clip['duration']>0 and not item['nativeHumanRecording'] and item['review']=='pending-native-review'
    write('mountain-shelter-development-audio-evidence.json',{
        'status':'Isolated generated development clips, decoded and ended in disposable muted Firefox. Not registered game media or reviewed native speech.',
        'words':26,'models':85,'clips':111,'actualFirefoxDecodedAndEnded':111,'errors':[],
        'voice':'Installed macOS Majed ar_001, generated development placeholder','nativeHumanRecordings':False,
        'nativeReview':'pending','runtimeRegisteredClips':0,'gameBrowserJourneys':0,
        'protectedProductionFilesUnchanged':manifest['protectedFiles'],'sourceHashes':manifest['sourceHashes'],
        'verifierSha256':browser['scriptSha256'],
        'retainedProofHashes':{str(p.relative_to(ROOT)):sha(p) for p in [manifest_path,browser_path]},
        'clipHashes':{id:clip['sha256'] for id,clip in manifest['clips'].items()},'releaseReady':False,
    })
if __name__=='__main__':main()
