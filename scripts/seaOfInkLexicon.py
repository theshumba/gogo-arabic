"""Three optional printing words, exact retained declension forms, no downloads."""
from pathlib import Path
import hashlib,json,subprocess,re
ROOT=Path(__file__).resolve().parents[1];SOURCE=ROOT/'asset-library/data/arabic/kaikki-wiktionary/kaikki.org-dictionary-Arabic.jsonl'
PICKS={72441:('tibaa','طِبَاعَةٌ','printing'),67035:('tabaa','طَبْعَةٌ','edition'),65811:('matbaa','مَطْبَعَةٌ','printery, printing press, print shop, any place that prints')}
def main():
 evidence={};digest=hashlib.sha256()
 with SOURCE.open('rb') as f:
  for n,raw in enumerate(f,1):
   digest.update(raw)
   if n not in PICKS:continue
   id,form,gloss=PICKS[n];row=json.loads(raw);forms=[x for x in row.get('forms',[]) if x['form']==form and {'indefinite','nominative','singular'}<=set(x.get('tags',[]))];senses=[s for s in row['senses'] if gloss in s['glosses']]
   assert row['pos']=='noun' and len(forms)==1 and len(senses)==1
   assert not set(senses[0].get('tags',[]))&{'dialectal','colloquial','Egyptian','Moroccan','Levantine','Gulf-Arabic'}
   evidence[id]={'lemma':row['word'],'ar':form,'sourceLine':n,'sourceLineSHA256':hashlib.sha256(raw).hexdigest(),'exactSourceForm':forms[0],'exactSense':senses[0],'gloss':gloss,'adaptation':'None in the Arabic teaching form. Context narrows the retained sense; qualified/native review pending.'}
 assert digest.hexdigest()=='21109d073ba3c433d47f5621b8547268d1814f930c97c1d5da52d479a4dab549'
 prior=json.loads(subprocess.check_output(['node','scripts/seaOfInkWordGuard.mjs'],cwd=ROOT,text=True));strip=lambda s:re.sub('[\u064b-\u065f\u0670]','',s)
 for id,w in evidence.items():
  assert id not in prior['bank']
  assert not any(strip(w['ar'])==strip(old['ar']) for old in prior['bank'].values()),id
 report={'source':str(SOURCE.relative_to(ROOT)),'sourceSHA256':digest.hexdigest(),'sourceBytes':SOURCE.stat().st_size,'licence':'Wiktionary contributors via Kaikki, CC BY-SA 4.0/GFDL, see retained SOURCE.txt.','words':evidence,'canonicalEarlierRows':len(prior['bank']),'canonicalEarlierSourceHashes':prior['inputs'],'reuses':['hibr','nuskha','waraqa','tasheeh','palaceAudienceBooklet','palaceChanceryDraft','palaceChanceryScrutiny'],'campaignAllocation':0,'optionalDefinitions':3,'coastalUnion':140,'newCampaignWords':0,'review':'pending-qualified-native-review','releaseReady':False}
 (ROOT/'docs/complete-game/seaOfInkLexicon.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n');print(json.dumps({'optionalWords':3,'earlierCanonicalRows':len(prior['bank']),'campaignAllocation':0,'sourceSHA256':digest.hexdigest()}))
if __name__=='__main__':main()
