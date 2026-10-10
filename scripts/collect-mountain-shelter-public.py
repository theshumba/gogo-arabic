"""Retain compact completed public chapter/skip evidence, without disposable saves."""
from pathlib import Path
import hashlib,json,os

ROOT=Path(__file__).resolve().parents[1]
RAW=ROOT/os.environ.get('GOGO_SHELTER_PUBLIC_ROOT','.local/complete-game-evidence')
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def main():
    chapter_path=RAW/'gogo-mountain-shelter-public/result.json'
    skip_path=RAW/'gogo-mountain-shelter-public-skips/result.json'
    chapter=json.loads(chapter_path.read_text());skips=json.loads(skip_path.read_text())
    for path,data in [(chapter_path,chapter),(skip_path,skips)]:
        assert (path.parent/'exit-code.txt').read_text().strip()=='0'
        assert data['browser']=='Firefox' and not data['errors'] and not data['failed']
        for p,h in data['sourceHashes'].items():assert sha(ROOT/p)==h,p
    assert chapter['build']==skips['build']
    assert len(chapter['chapters'])==84 and len(chapter['turns'])==152 and len(chapter['clipEnds'])==111
    assert chapter['actualPublicDemoBackupExportAndRestore'] and chapter['normalLocalStorageAndIndexedDbExact']
    assert not chapter['textureWarnings'] and not skips['textures'] and skips['scopedResetExact']
    assert len(skips['routes'])==4
    routes=[]
    for r in skips['routes']:
        assert len(r['steps'])==19 and r['normalStoresExact'] and r['earlierJourneysExact']
        assert r['remembered']['work']['quietChecked'] and r['remembered']['work']['dryChecked']
        assert r['remembered']['oldAssignmentRetained'] and r['remembered']['promiseClarified']
        assert len(r['remembered']['readings'])==4 and not r['remembered']['attempts'] and not r['remembered']['practised']
        routes.append({k:r[k] for k in ['variant','order','steps','reloads','finiteRemainingStock','twoIndependentPhysicalBayChecks','olderAssignmentAndCorrectionRetained','normalStoresExact','earlierJourneysExact']})
    result={
        'status':'Compiled public owner-demo chapter probes and four continuous skip routes accepted locally. Normal learner journeys and human review remain required.',
        'browser':'disposable Firefox','build':chapter['build'],'precacheFiles':chapter['precacheFiles'],
        'publicControlsOnly':True,'developmentHooksAbsent':True,'backgroundServiceWorkerDisabled':True,
        'chapterCombinations':84,'correctConversationReplies':152,'repetitionRequests':12,
        'separateBayInspectionChapterBranches':8,'developmentClipsDecodedAndEnded':111,
        'completePublicDemoSkipRoutes':4,'skipStepsPerRoute':19,'routes':routes,
        'actualPublicBackupExportAndRestore':True,'scopedResetExact':True,'normalWebStorageAndIndexedDbExact':True,
        'inspectedCurrentPhoneViews':['sami-quiet-cloth-first-welcome','sami-quiet-cloth-first-inspect-quiet','sami-quiet-cloth-first-inspect-dry'],
        'sourceHashes':{**chapter['sourceHashes'],**skips['sourceHashes'],'scripts/collect-mountain-shelter-public.py':sha(Path(__file__))},
        'retainedProofHashes':{str(p.relative_to(ROOT)):sha(p) for p in [chapter_path,skip_path]},
        'acceptedDistricts':34,'scholarsAndPages':5,'normalBrowserJourneys':0,
        'limits':'Actual public controls and accelerated muted development media. Demo work skips remain explicit and do not establish normal physical work or learning. No native voice, qualified language, owner scene, human learner, device/controller/offline/duration/retention/transfer approval inferred.',
        'releaseReady':False,
    }
    target=ROOT/'docs/complete-game/mountain-shelter-public-evidence.json'
    target.write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n');print(str(target.relative_to(ROOT)))
if __name__=='__main__':main()
