"""Compact source receipts, without private parent saves or generated bulk art."""
from pathlib import Path
import hashlib,json
ROOT=Path(__file__).resolve().parents[1]
def sha(p):return hashlib.sha256((ROOT/p).read_bytes()).hexdigest()
def main():
 raw='.local/complete-game-evidence/mountain-pass-work/result.json'
 assert (ROOT/'.local/complete-game-evidence/mountain-pass-work/exit-code.txt').read_text().strip()=='0'
 result=json.loads((ROOT/raw).read_text());work=result['workEvidence'];render_path='docs/stills-mountain-pass-study/construction.json';render=json.loads((ROOT/render_path).read_text())
 assert len(work['branches'])==4 and len(result['data']['maps'])==6
 assert render['sourceWorkOnly'] and render['states']==len(result['states'])==76 and render['renderedViews']==310
 assert render['protectedChanged']==[] and render['preservedCastRows']==204 and render['castRows']==210
 assert render['originalArtEntries']==20 and render['constructionChecks']['allSixPlacesConnected']
 assert not work['mainSaveCodecRegistration'] and work['normalBrowserJourneys']==work['publicBrowserJourneys']==0
 hashes={**work['sourceHashes'],**render['sourceHashes']}
 for p,digest in hashes.items():assert sha(p)==digest,p
 parent='.local/complete-game-evidence/gogo-mountain-shelter-reader/trial-state.json';assert sha(parent)==work['actualShelterReaderParentSha256']
 branches=[]
 for b in work['branches']:
  s=b['state']['oasisJourney']['mountainPass'];assert s['work']['reported'] and s['work']['conditionAgreed'] and s['work']['corrected'] and s['work']['retellingHeard']
  assert s['work']['index']==3 and len(b['restores'])==14
  branches.append({'route':b['route'],'variant':b['variant'],'events':len(b['events']),'snapshots':len(b['snapshots']),'workLeafRestores':len(b['restores']),'sourceFixtures':b['sourceFixtures']})
 inspected=['passcourt-phone.png','passcouncil-phone.png','passstation-phone.png','highpass-phone.png','shelter-first-wrong-time-shelter-arrival-phone.png','shelter-first-wrong-time-next-guide-phone.png','shelter-first-wrong-time-pass-arrival-phone.png']
 images={'docs/stills-mountain-pass-study/png/'+p:sha('docs/stills-mountain-pass-study/png/'+p) for p in inspected}
 test_path='.local/complete-game-evidence/mountain-pass-work/scoped-tests-observed.json';tests=json.loads((ROOT/test_path).read_text());assert tests['exit']==0 and tests['passed']==14 and tests['failed']==0
 for p,digest in tests['sourceHashes'].items():assert sha(p)==digest,p
 hashes['scripts/collect-mountain-pass-work.py']=sha('scripts/collect-mountain-pass-work.py')
 receipt={'status':'Unregistered six-place construction and four measured source route rehearsals. Story flags and player approaches are explicit fixtures. No normal/public campaign journey or language approval.','sourceOnly':True,'maps':6,'originalArtEntries':20,'newSourceCastRows':6,'earlierRegisteredCastRowsPreserved':204,'branches':branches,'acceptedEvents':sum(b['events'] for b in branches),'workLeafJSONRestores':sum(b['workLeafRestores'] for b in branches),'sourceStates':76,'renderedViews':310,'constructionChecks':render['constructionChecks'],'protectedFilesUnchanged':render['protectedFiles'],'inspectedCurrentViews':images,'sourceHashes':hashes,'retainedProofHashes':{raw:sha(raw),render_path:sha(render_path),test_path:sha(test_path)},'actualShelterReaderParentSha256':sha(parent),'scopedTestsObservedInSession':tests,'mainSaveCodecRegistration':False,'runtimeWordsVoicesTrialsPagesAdded':0,'normalBrowserJourneys':0,'publicBrowserJourneys':0,'acceptedDistricts':34,'acceptedPages':5,'pending':['Three completed same-profile Shelter parents before full-profile Pass source continuation','Canonical guarded conversations, fully vowelled fictional models, teaching and strict trial','Public normal/demo save integration, chapter jumps/skips/reset and actual player journeys','Qualified/native language and voice review, owner scene judgement and all learner/device/offline/outcome evidence','Sixth Mountain scholar/page and every later campaign/post-story/optional/continuing-life/full-game requirement'],'releaseReady':False}
 (ROOT/'docs/complete-game/mountain-pass-work-evidence.json').write_text(json.dumps(receipt,indent=2)+'\n')
 print(json.dumps({k:receipt[k] for k in ['maps','acceptedEvents','workLeafJSONRestores','renderedViews','protectedFilesUnchanged','runtimeWordsVoicesTrialsPagesAdded','releaseReady']}))
if __name__=='__main__':main()
