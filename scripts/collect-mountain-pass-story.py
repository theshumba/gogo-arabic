"""Compact source evidence. Private parent saves, raw dialogue attempts and bulk art stay local."""
from pathlib import Path
import hashlib,json
ROOT=Path(__file__).resolve().parents[1]
def sha(p):return hashlib.sha256((ROOT/p).read_bytes()).hexdigest()
def read(p):return json.loads((ROOT/p).read_text())
def main():
    base='.local/complete-game-evidence/mountain-pass-story'
    assert (ROOT/base/'exit-code.txt').read_text().strip()=='0'
    raw=base+'/result.json';result=read(raw);story=result['storyEvidence']
    render_path='docs/stills-mountain-pass-story/construction.json';render=read(render_path)
    assert len(story['branches'])==8 and render['sourceStoryOnly'] and render['states']==88 and render['renderedViews']==358
    assert render['protectedChanged']==[] and render['preservedCastRows']==204 and render['castRows']==210
    assert render['originalArtEntries']==20 and render['constructionChecks']['allSixPlacesConnected']
    hashes={**story['sourceHashes'],**render['sourceHashes']}
    for p,digest in hashes.items():assert sha(p)==digest,p
    for p,digest in story['rawHashes'].items():assert sha(p)==digest,p
    for profile,parent in story['parents'].items():
        path=Path(parent['path']);assert path.is_file() and hashlib.sha256(path.read_bytes()).hexdigest()==parent['sha256']
        state=json.loads(path.read_text());assert state['opening']['profile']==profile and state['opening']['facts']['mountainShelterPassed']
    for b in story['branches']:
        assert b['talks']==17 and b['correctReplies']==47 and b['wrongRecoveries']==3 and b['repetitions']==3 and b['familiarWrites']==2
        assert b['storyJSONRestores']==36 and b['readings']==4 and b['returns']==6
        assert b['ledger']['reported'] and b['ledger']['correctedRetelling'] and b['ledger']['conditionalPlan'] and b['ledger']['routeBook']=='guide'
    assert story['modelDrafts']==story['modelsUsedInExercisedBranches']==106 and story['newNounDefinitions']==39 and story['coreWords']==20 and story['regionalStudyUnion']==63
    for key in ('tests','distinctChoiceTests'):
        t=story[key];assert sha(t['path'])==t['sha256'];observed=read(t['path']);assert observed['success'] and observed['numFailedTests']==0 and observed['numPassedTests']==t['passed']
    existing_path='.local/complete-game-evidence/distinct-question-existing-contract-tests.json';existing=read(existing_path);assert existing['success'] and existing['numPassedTests']==5 and existing['numFailedTests']==0
    inspected=['reader-shelter-first-wrong-time-correction-phone.png','reader-shelter-first-wrong-time-retelling-phone.png','reader-station-first-wrong-need-checked-station-phone.png','reader-shelter-first-wrong-time-checked-shelter-phone.png','reader-shelter-first-wrong-time-council-phone.png','reader-shelter-first-wrong-time-report-phone.png']
    images={'docs/stills-mountain-pass-story/png/'+p:sha('docs/stills-mountain-pass-story/png/'+p) for p in inspected}
    hashes['scripts/collect-mountain-pass-story.py']=sha('scripts/collect-mountain-pass-story.py')
    receipt={'status':'Unregistered canonical conversations and measured guide rehearsal over two accepted Shelter source parents. Live teaching, media, public saves and demo remain pending.','sourceOnly':True,'maps':6,'originalArtEntries':20,'newSourceCastRows':6,'earlierRegisteredCastRowsPreserved':204,'branches':story['branches'],'actualSourceParentHashes':{p:v['sha256'] for p,v in story['parents'].items()},'acceptedSourceEvents':sum(b['events'] for b in story['branches']),'wholeStoryJSONRestores':sum(b['storyJSONRestores'] for b in story['branches']),'exactSourceNounCandidates':39,'coreWords':20,'regionalStudyUnion':63,'pendingNativeModelDrafts':106,'originalPassModelDrafts':75,'familiarModelsWithEarlierProvenance':31,'sourceStates':88,'renderedViews':358,'protectedFilesUnchanged':render['protectedFiles'],'inspectedCurrentViews':images,'inspectionNotes':['The earlier retelling remains visible while the corrected card is absent before correction. Both cards have supports after correction.','The route book stays with the guide at the court report. The station check view places the departing guide partly at the camera edge.','The shelter card approach retains the existing eight-pixel vertical cast overhang. No owner scene approval is inferred.'],'sourceHashes':hashes,'retainedProofHashes':{raw:sha(raw),render_path:sha(render_path),**story['rawHashes'],story['tests']['path']:story['tests']['sha256'],story['distinctChoiceTests']['path']:story['distinctChoiceTests']['sha256'],existing_path:sha(existing_path)},'focusedTests':{'passed':44,'failed':0,'includesSourceStoryTests':24,'includesExistingPassWorkTests':14,'includesChoiceHelperAndComponentTests':6},'existingTaughtOnlyChoiceContractTests':{'passed':5,'failed':0},'listeningChoiceFix':'Visible answer labels are unique within taught/practised candidates. Exact meanings are preserved, including the two different words labelled condition.','mainSaveCodecRegistration':False,'registeredWordsVoicesTrialsPagesAdded':0,'normalBrowserJourneys':0,'publicBrowserJourneys':0,'acceptedDistricts':34,'acceptedPages':5,'pending':['Shelter beginner retry after duplicated listening-label failure, fresh reader/letters and compiled proofs on the repaired shared choice source, and actual Camp returns','Pass teaching, isolated development audio, strict trial and root/public save registration','Pass demo chapter/skip/travel/reset support and actual same-profile normal/public journeys','Qualified/native Arabic and voices, owner scene judgement and learner/device/offline/duration/retention/transfer evidence','Sixth Mountain scholar/page and every later campaign/post-story/optional/continuing-life/full-game requirement'],'releaseReady':False}
    (ROOT/'docs/complete-game/mountain-pass-story-evidence.json').write_text(json.dumps(receipt,indent=2)+'\n')
    print(json.dumps({k:receipt[k] for k in ['acceptedSourceEvents','wholeStoryJSONRestores','pendingNativeModelDrafts','renderedViews','protectedFilesUnchanged','registeredWordsVoicesTrialsPagesAdded','releaseReady']}))
if __name__=='__main__':main()
