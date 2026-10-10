"""Source-only compact checkpoint, with measured continuations and no private learner saves."""
from pathlib import Path
import hashlib,json
ROOT=Path(__file__).resolve().parents[1]
def read(p):return json.loads((ROOT/p).read_text())
def sha(p):return hashlib.sha256((ROOT/p).read_bytes()).hexdigest()
def main():
    base='.local/complete-game-evidence/mountain-pass-story-demo';raw=base+'/result.json';assert (ROOT/base/'exit-code.txt').read_text().strip()=='0'
    result=read(raw);story=result['storyDemoEvidence'];render_path='docs/stills-mountain-pass-demo-study/construction.json';render=read(render_path)
    assert len(story['branches'])==12 and len(story['demoEvidence'])==864 and len(story['consecutiveRoutes'])==16
    assert story['sourceChapterKinds']==story['sourceSkipKinds']==27 and story['sourceContexts']==16
    assert render['sourceStoryDemoOnly'] and render['states']==96 and render['renderedViews']==390 and render['protectedChanged']==[]
    assert render['preservedCastRows']==204 and render['castRows']==210 and render['originalArtEntries']==20
    hashes={**story['sourceHashes'],**render['sourceHashes']}
    for p,digest in hashes.items():assert sha(p)==digest,p
    for p,digest in story['rawHashes'].items():assert sha(p)==digest,p
    for profile,parent in story['parents'].items():
        p=Path(parent['path']);assert hashlib.sha256(p.read_bytes()).hexdigest()==parent['sha256']
        s=json.loads(p.read_text());assert s['opening']['profile']==profile and s['opening']['facts']['mountainShelterPassed']
    for b in story['branches']:
        assert b['correctReplies']==47 and b['wrongRecoveries']==3 and b['repetitions']==3 and b['familiarWrites']==(0 if b['profile']=='beginner' else 2)
        assert b['wholeStoryJSONRestores']==36 and b['readings']==4 and b['returns']==6 and b['ledger']['reported'] and b['ledger']['routeBook']=='guide'
    for b in story['demoEvidence']:assert b['reported'] and b['readings']==4 and b['normalOpeningAndEarlierJourneyLeavesExact'] and b['demoLearningEvidenceEmpty']
    for b in story['consecutiveRoutes']:assert len(b['steps'])==27 and b['restoredAfterEverySkip'] and b['attempts']==b['practised']==0
    test=story['tests'];assert sha(test['path'])==test['sha256'];tests=read(test['path']);assert tests['success'] and tests['numPassedTests']==57 and tests['numFailedTests']==0
    readiness_path='.local/complete-game-evidence/mountain-pass-readiness-current-tests.json';ready=read(readiness_path);assert ready['success'] and ready['numPassedTests']==4 and ready['numFailedTests']==0
    for p in ['src/data/oasis/mountainPassReadiness.js','src/data/oasis/__tests__/mountainPassReadiness.test.js','scripts/collect-mountain-pass-story-demo.py']:hashes[p]=sha(p)
    pictures=['demo-east-wet-sami-quiet-wrong-time-meeting-phone.png','demo-west-wet-rana-quiet-wrong-need-check-shelter-phone.png','demo-west-wet-rana-quiet-wrong-need-correction-phone.png','demo-west-wet-rana-quiet-wrong-need-returning-phone.png','demo-east-wet-sami-quiet-wrong-time-rehearsal-phone.png','demo-east-wet-sami-quiet-wrong-time-remembered-phone.png']
    images={'docs/stills-mountain-pass-demo-study/png/'+p:sha('docs/stills-mountain-pass-demo-study/png/'+p) for p in pictures}
    proof={raw:sha(raw),render_path:sha(render_path),test['path']:test['sha256'],readiness_path:sha(readiness_path),**story['rawHashes']}
    receipt={'status':'Unregistered Pass normal/source-demo story, measured guide continuations and strict trial preparation. Main save, media, teaching and player integration remain pending.','sourceOnly':True,'maps':6,'originalArtEntries':20,'sourceParents':{p:v['sha256'] for p,v in story['parents'].items()},'normalSourceBranches':story['branches'],'normalSourceAcceptedEvents':sum(b['events'] for b in story['branches']),'normalWholeStoryJSONRestores':sum(b['wholeStoryJSONRestores'] for b in story['branches']),'sourceDemoChapterKinds':27,'sourceDemoSkipKinds':27,'sourceContexts':16,'sourceDemoContinuations':864,'sourceDemoChapterContinuations':sum(b['skipBefore'] is None for b in story['demoEvidence']),'sourceFreshSkipContinuations':sum(b['skipBefore'] is not None for b in story['demoEvidence']),'sourceDemoContinuationProfiles':{p:sum(b['profile']==p for b in story['demoEvidence']) for p in ['beginner','letters','reader']},'sourceDemoAcceptedEvents':sum(b['events'] for b in story['demoEvidence']),'sourceDemoMeasuredMovementEvents':sum(b['movement'] for b in story['demoEvidence']),'sourceDemoWholeStoryJSONRestores':sum(b['wholeStoryJSONRestores'] for b in story['demoEvidence']),'sourceConsecutiveSkipRoutes':story['consecutiveRoutes'],'sourceStates':96,'renderedViews':390,'protectedFilesUnchanged':render['protectedFiles'],'inspectedCurrentPhoneViews':images,'inspectionNotes':['The station meeting has the guide beside the emptied route-book table. The carried up-facing book uses its behind grip.','The correction chapter still shows only the older retelling. Both supported cards are visible before the return.','The shelter approach retains the existing vertical cast overhang. No owner scene approval is inferred.'],'focusedTests':{'storyDemoWorkAndChoicePassed':57,'readinessPassed':4,'failed':0},'sourceHashes':hashes,'retainedProofHashes':proof,'mainSaveCodecRegistration':False,'registeredWordsVoicesTrialsPagesAdded':0,'normalBrowserJourneys':0,'publicBrowserJourneys':0,'acceptedDistricts':34,'acceptedPages':5,'fixtures':'Actual completed same-profile Shelter source parents. Unregistered taught records, player approaches and model callbacks remain explicit. Separate source demo root uses real canonical story/check commands and measured guide movement, not the public demo reducer or save codec. Demo profiles are independent controls, not new learner outcome evidence.','pending':['Fresh Shelter reader/letter-aware continuations and Camp returns plus current compiled public chapter/skip proof before district acceptance','Pass root/public save, isolated audio, contextual teaching/word illustrations, player/trial/demo registration and actual normal/public continuations','Qualified/native Arabic and voices, owner scene judgement and learner/device/controller/offline/duration/retention/transfer evidence','Sixth scholar/page, Coastal/Palace, all post-story/optional/continuing-life/full-game requirements'],'releaseReady':False}
    (ROOT/'docs/complete-game/mountain-pass-story-demo-evidence.json').write_text(json.dumps(receipt,indent=2)+'\n')
    print(json.dumps({k:receipt[k] for k in ['normalSourceAcceptedEvents','normalWholeStoryJSONRestores','sourceDemoContinuations','sourceDemoAcceptedEvents','sourceDemoMeasuredMovementEvents','sourceDemoWholeStoryJSONRestores','renderedViews','protectedFilesUnchanged','releaseReady']}))
if __name__=='__main__':main()
