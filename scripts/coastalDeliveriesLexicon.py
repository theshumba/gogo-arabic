"""Fifth Coastal allocation, retained dictionary bytes only, no downloads."""
from pathlib import Path
import hashlib,json,re,subprocess
ROOT=Path(__file__).resolve().parents[1]
SOURCE=ROOT/'asset-library/data/arabic/kaikki-wiktionary/kaikki.org-dictionary-Arabic.jsonl'
PICKS=[(4939, 'عَدَد', 'number', 'adad', 'number', 'ʕadadun'), (7493, 'لِفَافَة', 'envelope, wrapping, covering, swaddling; wrap, bundle', 'lifafa', 'wrapper', 'lifāfatun'), (10570, 'اِنْفِصَال', 'separation, disconnection, detachment, splitting', 'infisal', 'separation', 'infiṣālun'), (11457, 'تَغْلِيف', 'enveloping, covering, wrapping, coating', 'taghlif', 'wrapping', 'taġlīfun'), (11793, 'وَصْلَة', 'a link', 'wasla', 'link', 'waṣlatun'), (13758, 'كَمِّيَّة', 'quantity, amount', 'kamiyya', 'quantity', 'kammiyyatun'), (14934, 'رَبْطَة', 'band, rope, string', 'rabta', 'band', 'rabṭatun'), (16787, 'إِعَادَة', 'repeating, reiterating', 'iada', 'repetition', 'ʔiʕādatun'), (17349, 'تَوْصِيل', 'delivering', 'tawsil', 'delivering', 'tawṣīlun'), (58143, 'حَاجِز', 'fence, gate, railing', 'hajiz', 'railing', 'ḥājizun'), (58597, 'جَفَاف', 'dryness; aridity (a lack of moisture)', 'jafaf', 'dryness', 'jafāfun'), (58773, 'تَوْصِيلَة', 'delivery, ride, the conveyance of a thing or more things or persons to another place', 'tawsila', 'delivery', 'tawṣīlatun'), (59537, 'رِبَاط', 'A thing with which one ties, binds or makes fast: tie, band, ribbon, ligature, bondage, bond, fetter', 'ribat', 'ribbon', 'ribāṭun'), (60714, 'مُحْتَوًى', 'content', 'muhtawa', 'content', 'muḥtawan'), (62639, 'عَائِق', 'hindrance, obstacle, impediment, hitch', 'aaiq', 'obstacle', 'ʕāʔiqun'), (66677, 'رَافِعَة', 'crane, derrick, hoist', 'rafia', 'crane', 'rāfiʕatun'), (69029, 'اِبْتِلَال', 'wetting', 'ibtilal', 'wetting', 'ibtilālun'), (69890, 'رِزْمَة', 'bundle, packet, bale', 'rizma', 'packet', 'rizmatun'), (71945, 'تَمَزُّق', 'rupture, tear, laceration', 'tamazzuq', 'tear', 'tamazzuqun'), (72678, 'تَعْوِيض', 'replacement, substitution', 'taawid', 'replacement', 'taʕwīḍun'), (74582, 'اِنْزِلَاق', 'slipping, skidding', 'inzilaq', 'slipping', 'inzilāqun'), (75398, 'مُلْصَق', 'sticker (small label with adhesive on one side)', 'mulsaq', 'sticker', 'mulṣaqun')]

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
   selected[id]={'lemma':row['word'],'canonicalForm':form,'sourceForms':forms,'selectedGloss':gloss,'sourceSense':senses[0],'sourceLine':n,'sourceLineSha256':hashlib.sha256(raw).hexdigest(),'ar':form if form=='مُحْتَوًى' else form+'ٌ','en':en,'tr':tr,'teachingFormAdaptation':('Exact retained defective noun canonical form, including its tanwin; qualified/native review pending.' if form=='مُحْتَوًى' else 'Indefinite nominative tanwin added to the exact canonical noun. Context narrows the retained sense; qualified/native review pending.')}
 assert len(selected)==22 and digest.hexdigest()=='21109d073ba3c433d47f5621b8547268d1814f930c97c1d5da52d479a4dab549'
 ordered={r[3]:selected[r[3]] for r in PICKS}
 strip=lambda s:re.sub('[\u064b-\u065f\u0670]','',s)
 registered=json.loads(subprocess.check_output(['node','scripts/coastalDeliveriesWordGuard.mjs'],cwd=ROOT,text=True))
 earlier={strip(w['ar']):id for id,w in registered.items()}
 for id,w in ordered.items():
  assert id not in registered,(id,'canonical ID already registered')
  assert strip(w['ar']) not in earlier,(id,earlier.get(strip(w['ar'])))
 evidence={'source':str(SOURCE.relative_to(ROOT)),'sourceBytes':SOURCE.stat().st_size,'sourceSha256':digest.hexdigest(),'licence':'Wiktionary contributors via Kaikki, CC BY-SA 4.0/GFDL. See retained SOURCE.txt.','review':'pending-qualified-native-review','words':ordered,'budget':{'regional':140,'arrival':24,'boatyard':24,'travel':24,'islets':23,'deliveries':22,'selected':117,'remaining':23,'futureAllocations':[23]},'limits':'Dictionary nouns are exact retained evidence. Tanwin, narrowed teaching gloss, original sentences and maritime fiction still need qualified/native review. No quotation, historical date or real travel advice is asserted.'}
 (ROOT/'docs/complete-game/coastalDeliveriesLexicon.json').write_text(json.dumps(evidence,ensure_ascii=False,indent=2)+'\n')
 words={id:{'ar':v['ar'],'tr':v['tr'],'en':v['en'],'source':'docs/complete-game/coastalDeliveriesLexicon.json:words.'+id,'review':'pending-native-review','teachingFormAdaptation':v['teachingFormAdaptation']} for id,v in ordered.items()}
 (ROOT/'src/data/oasis/coastalDeliveriesWords.js').write_text('// Exact retained noun forms, isolated source, native review pending.\nexport const COASTAL_DELIVERIES_WORDS='+json.dumps(words,ensure_ascii=False,indent=2)+';\n')
 print(json.dumps({'words':22,'selectedCoastal':117,'remaining':23,'sourceSha256':digest.hexdigest()}))
if __name__=='__main__':main()
