"""Pinned supporting lemma evidence only, introduces zero standalone word definitions."""
from pathlib import Path
import hashlib,json,re
ROOT=Path(__file__).resolve().parents[1];SOURCE=ROOT/'asset-library/data/arabic/kaikki-wiktionary/kaikki.org-dictionary-Arabic.jsonl'
clean=lambda s:re.sub('[\u064b-\u065f\u0670]','',s)
def run():
 wanted={'ثمانية':'ثَمَانِيَة','مخطوط':'مَخْطُوط','جمع':'جَمَعَ','رتب':'رَتَّبَ','واصل':'وَاصَلَ','شهادة':'شَهَادَة'};selected={};digest=hashlib.sha256()
 for i,raw in enumerate(SOURCE.open('rb'),1):
  digest.update(raw);row=json.loads(raw);key=clean(row.get('word',''))
  if key not in wanted or key in selected:continue
  if key in{'جمع','رتب','واصل'}and row.get('pos')!='verb':continue
  selected[key]={'sourceLine':i,'lineSha256':hashlib.sha256(raw).hexdigest(),'canonicalForm':row['word'],'pos':row.get('pos'),'glosses':[g for s in row.get('senses',[])for g in s.get('glosses',[])][:3],'authoredDiacriticForm':wanted[key],'diacriticReview':'Original model vocalisation, qualified/native review pending; not inferred from an unvowelled source headword.','specificModelForms':[f for f in row.get('forms',[])if f.get('form')in['جَمَعْتُ','أُرَتِّبُ','أُوَاصِلُ']]}
 assert len(selected)==6,selected.keys();assert digest.hexdigest()=='21109d073ba3c433d47f5621b8547268d1814f930c97c1d5da52d479a4dab549'
 result={'source':str(SOURCE.relative_to(ROOT)),'sourceBytes':SOURCE.stat().st_size,'sourceSha256':digest.hexdigest(),'licence':'Wiktionary contributors through Kaikki, CC BY-SA4.0/GFDL; existing SOURCE.txt retained.','supportingLemmas':selected,'newStandaloneDefinitions':0,'review':'Supporting lemma evidence does not approve full sentence grammar, connected endings, transliteration, voice or human speaking. Qualified/native review pending.'}
 (ROOT/'docs/complete-game/palaceEndingLexicalEvidence.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n');print(json.dumps({'supportingLemmas':len(selected),'newDefinitions':0,'dictionarySha256':digest.hexdigest()}))
if __name__=='__main__':run()
