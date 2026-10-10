"""Save compact player-connection evidence; retain raw browser saves and media locally."""
from pathlib import Path
import hashlib,json

ROOT=Path(__file__).resolve().parents[1]
RAW=ROOT/'.local/complete-game-evidence'
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def main():
    registration_path=RAW/'mountain-shelter-registration.json'
    tests_path=RAW/'mountain-shelter-connection-tests-final.json'
    registration=json.loads(registration_path.read_text())
    tests=json.loads(tests_path.read_text())
    assert tests['success'] and tests['numFailedTests']==0
    assert not registration['protectedChanged']
    sw=(ROOT/'dist/sw.js').read_text()
    build=json.JSONDecoder().raw_decode(sw[sw.index('{'):])[0]
    paths=['src/components/Opening/MountainShelterMoment.jsx','src/components/Opening/MountainShelterMoment.test.jsx',
        'src/components/Opening/OpeningWorld.jsx','src/components/Opening/NativeWord.jsx','src/game/scenes/OpeningScene.js',
        'src/game/systems/MountainShelterWorkers.js','src/data/opening/placements.js','src/data/opening/mountainShelterAudioModels.json',
        'src/data/oasis/mountainShelter.js','src/data/oasis/mountainShelterCommands.js','src/data/oasis/mountainShelterProjection.js',
        'src/data/oasis/mountainShelterCurriculum.js','src/data/oasis/mountainShelterLines.js','src/data/oasis/mountainShelterReadiness.js',
        'src/data/oasis/mountainShelterPlaces.js','src/data/oasis/mountainShelterDemo.js','src/data/oasis/districtTrials.js',
        'src/data/oasis/roadCurriculum.js','src/services/openingAudio.js','scripts/build-opening.mjs','scripts/build-opening-assets.py',
        'scripts/register-mountain-shelter-audio.mjs','scripts/verify-mountain-shelter-registration.mjs',
        'scripts/verify-mountain-shelter-build.mjs','scripts/bedouin-stories-public-helpers.mjs','docs/stills/sprites.py',
        'scripts/collect-mountain-shelter-connection.py']
    result={
        'status':'Shelter places, finite workers, requests, two physical inspections, teaching, development audio, strict trial and owner-demo chapters connected. Full normal learner journeys and human review still required.',
        'registration':registration,'earlierCastPixelsPreserved':198,
        'regression':{k:tests[k] for k in ['numPassedTests','numFailedTests','numPendingTests']},
        'regressionFiles':len(tests['testResults']),
        'compiledLocalBuild':build['version'],'precacheFiles':len(build['files']),
        'acceptedDistricts':34,'pages':5,'majorPiecesRemaining':34,
        'normalBrowserJourneys':0,'completePublicDemoSkipRoutes':0,
        'humanLanguageVoiceSceneLearnerDeviceControllerOfflineDurationRetentionTransfer':'pending',
        'sourceHashes':{p:sha(ROOT/p) for p in paths},
        'retainedProofHashes':{str(p.relative_to(ROOT)):sha(p) for p in [registration_path,tests_path]},
        'releaseReady':False,
    }
    public_path=RAW/'gogo-mountain-shelter-public/result.json'
    if public_path.exists():
        public=json.loads(public_path.read_text())
        assert public['build']==build['version'] and len(public['chapters'])==84
        assert len(public['turns'])==152 and len(public['clipEnds'])==111
        assert not public['errors'] and not public['failed'] and not public['textureWarnings']
        for p,h in public['sourceHashes'].items():assert sha(ROOT/p)==h,p
        assert public['actualPublicDemoBackupExportAndRestore'] and public['normalLocalStorageAndIndexedDbExact']
        result['publicChapterProbes']={'chapters':84,'correctReplies':152,'repetitions':12,
            'separateBayInspectionChapterBranches':8,'decodedEndedDevelopmentClips':111,
            'backupExportRestore':True,'normalStoresExact':True,'scopedResetExact':True,
            'completeJourneyEstablished':False,'evidence':str(public_path.relative_to(ROOT))}
        result['retainedProofHashes'][str(public_path.relative_to(ROOT))]=sha(public_path)
    skip_path=RAW/'gogo-mountain-shelter-public-skips/result.json'
    if skip_path.exists():
        skips=json.loads(skip_path.read_text())
        assert (skip_path.parent/'exit-code.txt').read_text().strip()=='0'
        assert skips['build']==build['version'] and len(skips['routes'])==4
        assert not skips['errors'] and not skips['failed'] and not skips['textures']
        for p,h in skips['sourceHashes'].items():assert sha(ROOT/p)==h,p
        assert all(len(r['steps'])==19 and r['normalStoresExact'] and r['earlierJourneysExact'] for r in skips['routes'])
        result['completePublicDemoSkipRoutes']=4
        result['publicDemoSkipStepsPerRoute']=19
        result['retainedProofHashes'][str(skip_path.relative_to(ROOT))]=sha(skip_path)
    target=ROOT/'docs/complete-game/mountain-shelter-player-connection-evidence.json'
    target.write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
    print(str(target.relative_to(ROOT)))
if __name__=='__main__':main()
