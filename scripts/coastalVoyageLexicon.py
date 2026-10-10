"""Sixth Coastal allocation, retained dictionary bytes only, no downloads."""
from pathlib import Path
import hashlib,json,re,subprocess
ROOT=Path(__file__).resolve().parents[1]
SOURCE=ROOT/'asset-library/data/arabic/kaikki-wiktionary/kaikki.org-dictionary-Arabic.jsonl'
PICKS=[(660, 'أُسْبُوع', 'week (unit of time)', 'usbu', 'week', 'ʔusbūʕun'), (661, 'شَهْر', 'month (unit of time)', 'shahr', 'month', 'šahrun'), (1504, 'سَفَر', 'departure, journey, travel', 'safar', 'travel', 'safarun'), (6961, 'إِقْرَار', 'confirmation, affirmation', 'iqrar', 'confirmation', 'ʔiqrārun'), (10907, 'رُكُوب', 'embarking', 'rukub', 'embarking', 'rukūbun'), (11323, 'تَصْدِيق', 'confirmation, confirming an assertion', 'tasdiq', 'confirming an assertion', 'taṣdīqun'), (11504, 'قُدُوم', 'arrival; coming', 'qudum', 'arrival', 'qudūmun'), (11587, 'مُرُور', 'passage, transit', 'murur', 'passage', 'murūrun'), (13858, 'رُخْصَة', 'permit', 'rukhsa', 'permit', 'ruḵṣatun'), (14189, 'رَاكِب', 'passenger, rider', 'rakib', 'passenger', 'rākibun'), (14773, 'مَدًى', 'duration, period, term, goal', 'mada', 'duration', 'madan'), (25090, 'تَدَرُّج', 'sequence', 'tadarruj', 'sequence', 'tadarrujun'), (60163, 'إِبْطَاء', 'delay', 'ibta', 'delay', 'ʔibṭāʔun'), (60795, 'مُهْلَة', 'extra period of time, grace period, extension, leeway, respite, delay, deferment', 'muhla', 'extra period of time', 'muhlatun'), (62793, 'مَرْسًى', 'anchorage, harbour, marina, dock, jetty', 'marsa', 'anchorage', 'marsan'), (70381, 'مُتَتَالِيَة', 'sequence, progression', 'mutataliya', 'progression', 'mutatāliyatun'), (72484, 'غُدُوّ', 'morning journey', 'ghuduw', 'morning journey', 'ġuduwwun'), (75446, 'مَآل', 'end, result, outcome, consequence', 'maal', 'outcome', 'maʔālun'), (918, 'رَئِيس', 'captain', 'rais', 'captain', 'raʔīsun'), (1980, 'مَلَّاح', 'mariner, shipman, sailor, helmsman', 'mallah', 'sailor', 'mallāḥun'), (1928, 'قِلْع', 'sail, canvas', 'qil', 'sail', 'qilʕun'), (7890, 'أَنْجَر', 'anchor', 'anjar', 'anchor', 'ʔanjarun'), (14684, 'مَجَاز', 'passage, road', 'majaz', 'passageway', 'majāzun')]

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
   selected[id]={'lemma':row['word'],'canonicalForm':form,'sourceForms':forms,'selectedGloss':gloss,'sourceSense':senses[0],'sourceLine':n,'sourceLineSha256':hashlib.sha256(raw).hexdigest(),'ar':form if form in ['مَدًى','مَرْسًى'] else form+'ٌ','en':en,'tr':tr,'teachingFormAdaptation':('Exact retained defective noun canonical form, including its tanwin; qualified/native review pending.' if form in ['مَدًى','مَرْسًى'] else 'Indefinite nominative tanwin added to the exact canonical noun. Context narrows the retained sense; qualified/native review pending.')}
 assert len(selected)==23 and digest.hexdigest()=='21109d073ba3c433d47f5621b8547268d1814f930c97c1d5da52d479a4dab549'
 ordered={r[3]:selected[r[3]] for r in PICKS}
 strip=lambda s:re.sub('[\u064b-\u065f\u0670]','',s)
 registered=json.loads(subprocess.check_output(['node','scripts/coastalVoyageWordGuard.mjs'],cwd=ROOT,text=True))
 earlier={strip(w['ar']):id for id,w in registered.items()}
 for id,w in ordered.items():
  assert id not in registered,(id,'canonical ID already registered')
  assert strip(w['ar']) not in earlier,(id,earlier.get(strip(w['ar'])))
 evidence={'source':str(SOURCE.relative_to(ROOT)),'sourceBytes':SOURCE.stat().st_size,'sourceSha256':digest.hexdigest(),'licence':'Wiktionary contributors via Kaikki, CC BY-SA 4.0/GFDL. See retained SOURCE.txt.','review':'pending-qualified-native-review','words':ordered,'budget':{'regional':140,'arrival':24,'boatyard':24,'travel':24,'islets':23,'deliveries':22,'voyage':23,'selected':140,'remaining':0,'futureAllocations':[]},'limits':'Dictionary nouns are exact retained evidence. Tanwin, narrowed teaching gloss, original sentences and maritime fiction still need qualified/native review. No quotation, historical date or real travel advice is asserted.'}
 (ROOT/'docs/complete-game/coastalVoyageLexicon.json').write_text(json.dumps(evidence,ensure_ascii=False,indent=2)+'\n')
 words={id:{'ar':v['ar'],'tr':v['tr'],'en':v['en'],'source':'docs/complete-game/coastalVoyageLexicon.json:words.'+id,'review':'pending-native-review','teachingFormAdaptation':v['teachingFormAdaptation']} for id,v in ordered.items()}
 (ROOT/'src/data/oasis/coastalVoyageWords.js').write_text('// Exact retained noun forms, isolated source, native review pending.\nexport const COASTAL_VOYAGE_WORDS='+json.dumps(words,ensure_ascii=False,indent=2)+';\n')
 print(json.dumps({'words':23,'selectedCoastal':140,'remaining':0,'sourceSha256':digest.hexdigest()}))
if __name__=='__main__':main()
