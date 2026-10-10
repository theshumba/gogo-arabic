"""Third Coastal allocation, retained dictionary bytes only, no downloads."""
from pathlib import Path
import hashlib,json,re,subprocess
ROOT=Path(__file__).resolve().parents[1]
SOURCE=ROOT/'asset-library/data/arabic/kaikki-wiktionary/kaikki.org-dictionary-Arabic.jsonl'
PICKS=[
(2002,'مَوْضِع','position','mawdi','position','mawḍiʕun'),
(4621,'تَقْوِيم','calendar','taqwim','calendar','taqwīmun'),
(6131,'تَوَقُّف','stopping (intransitive)','tawaqquf','stopping','tawaqqufun'),
(10274,'إِيَاب','return','iyab','return journey','ʔiyābun'),
(8388,'اِتِّجَاه','a direction','ittijah','direction','ittijāhun'),
(10545,'اِقْتِرَاح','suggestion','iqtirah','suggestion','iqtirāḥun'),
(10553,'اِلْتِقَاء','meeting, junction','iltiqa','meeting','iltiqāʔun'),
(10862,'ذَهَاب','going','dhahabGoing','going','ḏahābun'),
(10956,'تَسْجِيل','registration','tasjil','registration','tasjīlun'),
(10263,'خَرِيطَة','map','kharita','map','ḵarīṭatun'),
(11465,'تَغْيِير','changing, alteration, modification, variation','taghyir','change','taġyīrun'),
(11763,'تَوْجِيه','directing, pointing','tawjih','directing','tawjīhun'),
(13715,'سَبِيل','way, path, road','sabil','way','sabīlun'),
(13889,'إِعْلَان','announcement','ilan','announcement','ʔiʕlānun'),
(14854,'إِرْشَاد','guidance','irshad','guidance','ʔiršādun'),
(26644,'تَنَقُّل','traveling, migration','tanaqqul','traveling','tanaqqulun'),
(59139,'طَابُور','line, row, file, queue, column','tabur','queue','ṭābūrun'),
(62346,'مَقْصِد','purpose, goal, aim, destination','maqsid','goal','maqṣidun'),
(63515,'اِسْتِفْسَار','a question, query, inquiry','istifsar','inquiry','istifsārun'),
(64086,'رُبَّان','captain, pilot (the man in charge of a ship, yore and today, and also of aircraft)','rubban','captain','rubbānun'),
(68643,'مُغَادَرَة','departure','mughadara','departure','muġādaratun'),
(70364,'مُنْعَطَف','turn (change of direction), curve, bend','munataf','bend','munʕaṭafun'),
(70807,'مُفْتَرَق','junction, intersection (of roads)','muftaraq','junction','muftaraqun'),
(77375,'تَسَلْسُل','sequence, succession, continuity (e.g. of events)','tasalsul','sequence','tasalsulun'),
]
def main():
 selected={};wanted={r[0]:r for r in PICKS};digest=hashlib.sha256()
 with SOURCE.open('rb') as f:
  for n,raw in enumerate(f,1):
   digest.update(raw)
   if n not in wanted:continue
   _,form,gloss,id,en,tr=wanted[n];row=json.loads(raw)
   forms=[x for x in row.get('forms',[]) if x.get('form')==form and 'canonical' in x.get('tags',[])]
   senses=[s for s in row.get('senses',[]) if gloss in s.get('glosses',[])]
   assert row['pos']=='noun' and forms and len(senses)==1,(id,n)
   assert not set(senses[0].get('tags',[]))&{'dialectal','colloquial','Egyptian','Moroccan','Levantine','Gulf-Arabic'}
   selected[id]={'lemma':row['word'],'canonicalForm':form,'sourceForms':forms,'selectedGloss':gloss,'sourceSense':senses[0],'sourceLine':n,'sourceLineSha256':hashlib.sha256(raw).hexdigest(),'ar':form+'ٌ','en':en,'tr':tr,'teachingFormAdaptation':'Indefinite nominative tanwin added to the exact canonical noun. Context narrows the retained sense; qualified/native review pending.'}
 assert len(selected)==24 and digest.hexdigest()=='21109d073ba3c433d47f5621b8547268d1814f930c97c1d5da52d479a4dab549'
 ordered={r[3]:selected[r[3]] for r in PICKS}
 strip=lambda s:re.sub('[\u064b-\u065f\u0670]','',s)
 registered=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import{WORDS}from'./src/data/opening/learning.js';import{COASTAL_BOATYARD_WORDS}from'./src/data/oasis/coastalBoatyardWords.js';console.log(JSON.stringify({...WORDS,...COASTAL_BOATYARD_WORDS}));"],cwd=ROOT,text=True))
 earlier={strip(w['ar']):id for id,w in registered.items()}
 for id,w in ordered.items():
  assert id not in registered,(id,'canonical ID already registered')
  assert strip(w['ar']) not in earlier,(id,earlier.get(strip(w['ar'])))
 evidence={'source':str(SOURCE.relative_to(ROOT)),'sourceBytes':SOURCE.stat().st_size,'sourceSha256':digest.hexdigest(),'licence':'Wiktionary contributors via Kaikki, CC BY-SA 4.0/GFDL. See retained SOURCE.txt.','review':'pending-qualified-native-review','words':ordered,'budget':{'regional':140,'arrival':24,'boatyard':24,'travel':24,'selected':72,'remaining':68,'futureAllocations':[23,23,22]},'limits':'Dictionary nouns are exact retained evidence. Tanwin, narrowed teaching gloss, original sentences and maritime fiction still need qualified/native review. No quotation, historical date or real travel advice is asserted.'}
 (ROOT/'docs/complete-game/coastalTravelLexicon.json').write_text(json.dumps(evidence,ensure_ascii=False,indent=2)+'\n')
 words={id:{'ar':v['ar'],'tr':v['tr'],'en':v['en'],'source':'docs/complete-game/coastalTravelLexicon.json:words.'+id,'review':'pending-native-review','teachingFormAdaptation':v['teachingFormAdaptation']} for id,v in ordered.items()}
 (ROOT/'src/data/oasis/coastalTravelWords.js').write_text('// Exact retained noun forms, isolated source, native review pending.\nexport const COASTAL_TRAVEL_WORDS='+json.dumps(words,ensure_ascii=False,indent=2)+';\n')
 print(json.dumps({'words':24,'selectedCoastal':72,'remaining':68,'sourceSha256':digest.hexdigest()}))
if __name__=='__main__':main()
