"""Compact source receipts, without committing private saves or generated art."""
from pathlib import Path
import hashlib,json

ROOT=Path(__file__).resolve().parents[1]
RAW=ROOT/'.local/complete-game-evidence'
SOURCE=RAW/'mountain-shelter-story-inspection-source.json'
TESTS=RAW/'mountain-shelter-story-inspection-tests.json'
RENDER=ROOT/'docs/stills-mountain-shelter-story-current/construction.json'
OUT=ROOT/'docs/complete-game/mountain-shelter-story-demo-evidence.json'
INSPECTED=[
    'sami-quiet-inspected-quiet-phone.png','rana-quiet-inspected-dry-phone.png',
    'sami-quiet-reading-older-assignment-phone.png','sami-quiet-reading-finite-stock-phone.png',
    'rana-quiet-promise-complete-phone.png','sami-quiet-carrying-phone.png',
    'sami-quiet-inspected-quiet-laptop.png','rana-quiet-inspected-dry-laptop.png',
]
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def main():
    raw=json.loads(SOURCE.read_text());e=raw['sourceEvidence'];t=json.loads(TESTS.read_text());r=json.loads(RENDER.read_text())
    assert t['success'] and t['numFailedTests']==0 and t['numPassedTests']==31
    for p,h in e['sourceHashes'].items():assert sha(ROOT/p)==h,p
    assert r['storySourceHashes']==e['sourceHashes'] and not r['protectedChanged']
    assert len(e['branches'])==24 and len(e['demoEvidence'])==160 and len(e['consecutiveRoutes'])==4
    branches=[]
    for b in e['branches']:
        assert b['priorOpeningAndJourneyRecordsUnchanged'] and b['noLearningTrialOrPageConsequence']
        assert sha(Path(b['actualPredecessorPath']))==b['actualPredecessorSha256']
        assert (b['priorTaught'],b['priorTrials'],b['pages'])==(478,18,5)
        assert (b['readings'],b['returns'],b['repetitions'])==(4,6,3)
        assert (b['correct'],b['wrong'],b['written'])==((0,0,0) if b['demo'] else (38,3,0 if b['profile']=='beginner' else 2))
        l=b['conservedFinalLedger'];assert (l['clothStock'],l['patchStock'],l['boardStock'],l['fastenerStock'])==(1,1,2,2)
        assert l['quietPrepared'] and l['dryPrepared'] and l['oldAssignmentKept'] and l['assignment']!={'quiet':l['dryVisitor'],'dry':l['quietVisitor']}
        branches.append({k:b[k] for k in ['profile','variant','order','demo','actualPredecessorSha256','correct','wrong','written','repetitions','readings','returns']}|{'acceptedEvents':len(b['events']),'storyLeafJSONRestores':len(b['restores'])})
    for b in e['demoEvidence']:assert b['continuedToReportAndFourReadings'] and b['normalOpeningAndEarlierJourneysUnchanged'] and b['attempts']==0
    for b in e['consecutiveRoutes']:assert b['bothPlaceChecks'] and b['oldAssignmentRetained'] and b['promiseClarified'] and b['attempts']==b['practised']==0
    inspected={str((RENDER.parent/'png'/name).relative_to(ROOT)):sha(RENDER.parent/'png'/name) for name in INSPECTED}
    evidence={
        'status':'Shelter source story, physical inspection conditions, conserved work and isolated demo only. Not registered or accepted as a playable district.',
        'acceptedDistricts':34,'pages':5,'registeredMaps':e['registeredMaps'],'registeredDefinitions':e['registeredDefinitions'],
        'registeredShelterDefinitions':e['registeredDistrictDefinitions'],'draftDefinitions':e['draftDistrictDefinitions'],
        'coreWords':e['districtCoreWords'],'regionalStudyWords':e['districtRegionalWords'],'pendingNativeReviewModels':e['pendingReviewModelDrafts'],
        'sourceBranches':len(branches),'sourceAcceptedEvents':sum(b['acceptedEvents'] for b in branches),'wholeStoryLeafJSONRestores':sum(b['storyLeafJSONRestores'] for b in branches),
        'normalReplies':38,'wrongRecoveries':3,'repetitions':3,'familiarWritesPerReadingProfile':2,'beginnerWrites':0,
        'independentPlaceChecks':2,'retainedReadings':4,'characterReturns':6,'restDiscoveryAndTwoPersonalMemories':True,
        'fourOutputsUniqueAcrossProjectedSnapshots':True,'finiteStockRemaining':{'clothPanels':1,'patches':1,'boards':2,'fasteners':2},
        'earlier478Words18TrialsAndFivePagesExact':True,'sourceDemoChapters':e['sourceDemoChapters'],'sourceDemoSkipKinds':e['sourceDemoSkips'],
        'chapterAndSkipContinuations':len(e['demoEvidence']),'consecutiveSkipRoutes':e['consecutiveRoutes'],
        'states':r['states'],'renderedViews':r['renderedViews'],'protectedFilesUnchanged':r['protectedFiles'],'inspectedImages':inspected,
        'phoneInspectionFix':'Earlier source views placed both bays off the phone edge. Shared test tables now sit beside their bays, and clear inspection approaches keep the entire bay within 390px width at native zoom 2. Earlier render/source attempts are retained.',
        'scopedTests':{'passed':t['numPassedTests'],'failed':t['numFailedTests'],'skipped':t['numPendingTests']},
        'fullRegressionRerun':False,'normalBrowserJourneys':0,'publicBrowserJourneys':0,'rootPublicSaveRegistration':False,'releaseReady':False,
        'fixtures':e['branches'][0]['fixtures'],
        'review':'Original fictional fusha drafts, not quotations. Qualified language, native voice, owner scene, learner duration/retention/transfer and device/controller/offline release review remain pending.',
        'branches':branches,'sourceHashes':e['sourceHashes'],
        'supportingSourceHashes':{p:sha(ROOT/p) for p in ['src/data/__tests__/mountainShelter.test.js','src/data/__tests__/mountainShelterWork.test.js','scripts/mountain-shelter-work-exercise.mjs','scripts/collect-mountain-shelter-story.py']},
        'retainedProofHashes':{str(p.relative_to(ROOT)):sha(p) for p in [SOURCE,TESTS,RENDER]},
    }
    OUT.write_text(json.dumps(evidence,ensure_ascii=False,indent=2)+'\n')
    print(json.dumps({'evidence':str(OUT.relative_to(ROOT)),'branches':len(branches),'scopedTests':evidence['scopedTests'],'releaseReady':False}))
if __name__=='__main__':main()
