"""Compact actual main-reducer/public-save evidence, with fixtures kept explicit."""
from pathlib import Path
import hashlib,json
ROOT=Path(__file__).resolve().parents[1]
RAW=ROOT/'.local/complete-game-evidence'
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def main():
 p=RAW/'mountain-pass-root-result.json';r=json.loads(p.read_text())
 assert (RAW/'mountain-pass-root-current.exit-code.txt').read_text().strip()=='0'
 assert r['mainJourneySaveRegistered'] and not r['playerRegistrationAssessed']
 for path,h in r['sourceHashes'].items():assert sha(ROOT/path)==h,path
 modes={d['mode']:d for d in r['results']};assert set(modes)=={'normal','demo'}
 reports=[]
 for mode,d in modes.items():
  assert len(d['branches'])==12 and d['actualPublicCodec'] and d['malformedImportLeavesStoreUnchanged']
  assert len(d['chapters'])==(432 if mode=='demo' else 0)
  for profile,parent in d['parents'].items():
   assert sha(ROOT/parent['path'])==parent['sha256'],profile
  for b in d['branches']:
   assert b['readings']==4 and b['returns']==6 and b['threeIndependentChecks']
   assert b['retainedCorrectionAndCondition'] and b['earlierRecordsExact'] and not b['normalPassAwarded']
   if mode=='normal':assert b['correct']==47 and b['wrong']==3 and b['written']==(0 if b['profile']=='beginner' else 2) and b['sourceTeachingCannotEstablishReadiness']
   else:assert b['correct']==0 and b['wrong']==0 and b['written']==0
  if mode=='demo':assert d['slotIsolation'] and d['demoPredecessor']
  reports.append({'mode':mode,'branches':d['branches'],'publicCodecRestores':sum(b['restores'] for b in d['branches']),'authoredChapterLeavesRestored':len(d['chapters']),'sameProfileParentProofs':d['parents'],'demoSlotIsolation':d['slotIsolation'],'demoPredecessor':d['demoPredecessor']})
 receipt={'checkpoint':'Pass Departure registered in the main journey reducers and public save codec. Player/teaching/trial/audio integration and real browser journeys remain ahead.','acceptedDistricts':35,'pages':5,'mainJourneySaveRegistered':True,'modes':reports,'additiveOldSaveMigration':True,'malformedImportLeavesCurrentStoreUnchanged':True,'normalPassOrSixthPageAwarded':False,'normalBrowserJourneys':0,'publicBrowserJourneys':0,'sourceHashes':{**r['sourceHashes'],'scripts/collect-mountain-pass-root.py':sha(Path(__file__))},'retainedProofHashes':{str(p.relative_to(ROOT)):sha(p)},'fixtures':r['fixtures'],'qualifiedNativeVoiceOwnerLearnerReview':'pending','releaseReady':False}
 target=ROOT/'docs/complete-game/mountain-pass-root-evidence.json';target.write_text(json.dumps(receipt,ensure_ascii=False,indent=2)+'\n');print(str(target.relative_to(ROOT)))
if __name__=='__main__':main()
