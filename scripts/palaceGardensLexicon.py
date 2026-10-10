# coding: utf-8
"""Owned exact-source Gardens candidates, never writes earlier Palace or shared files."""
import hashlib,json,pathlib
ROOT=pathlib.Path(__file__).resolve().parents[1];SOURCE=ROOT/'asset-library/data/arabic/kaikki-wiktionary/kaikki.org-dictionary-Arabic.jsonl'
PICKS=[(13007, 'بُسْتَانِيّ', 'gardener', 'Gardener', 'gardener', 'bustāniyyun'),
(66009, 'نَافُورَة', 'fountain (artificial water feature)', 'Fountain', 'fountain', 'nāfūratun'),
(61000, 'سَقِيفَة', 'pergola, arbour, arcade, bower', 'Pergola', 'pergola', 'saqīfatun'),
(60241, 'سِيَاج', 'hedge', 'Hedge', 'hedge', 'siyājun'),
(70255, 'شَتْلَة', 'plantling, seedling, sapling', 'Seedling', 'seedling', 'šatlatun'),
(1171, 'زَهْر', 'flowers, blooms, blossoms', 'Blossoms', 'blossoms', 'zahrun'),
(58595, 'أَوْلَوِيَّة', "priority; precedence (an item's relative importance)", 'Priority', 'priority', 'ʾawlawiyyatun'),
(72462, 'تَخْصِيص', 'allocation, allotment, reserving', 'Allocation', 'allocation', 'taḫṣīṣun'),
(2338, 'سَقْي', 'watering, irrigation', 'Watering', 'watering', 'saqyun'),
(13880, 'صِيَانَة', 'maintenance (keeping a machine in operation)', 'Maintenance', 'maintenance', 'ṣiyānatun'),
(58146, 'حَجْز', 'booking, reservation, RSVP, order', 'Reservation', 'reservation', 'ḥajzun'),
(2895, 'إِجَازَة', 'permission, authorization', 'Permission', 'permission', 'ʾijāzatun'),
(72863, 'عُهْدَة', 'charge, responsibility, trusteeship', 'Responsibility', 'responsibility', 'ʿuhdatun'),
(17199, 'تَفْتِيش', 'inspection', 'Inspection', 'inspection', 'taftīšun'),
(10736, 'مُحَافَظَة', 'preservation', 'Preservation', 'preservation', 'muḥāfaẓatun'),
(16828, 'اِحْتِيَاط', 'precaution, caution, carefulness', 'Precaution', 'precaution', 'iḥtiyāṭun'),
(4095, 'حَدّ', 'boundary, border', 'Boundary', 'boundary', 'ḥaddun'),
(67090, 'أَرِيج', 'fragrance', 'Fragrance', 'fragrance', 'ʾarījun'),
(66195, 'اِسْتِجْمَام', 'recreation', 'Recreation', 'recreation', 'istijmāmun'),
(65512, 'اِعْتِدَال', 'moderation; mildness', 'Moderation', 'moderation', 'iʿtidālun'),
(66820, 'سَعَة', 'capacity', 'Capacity', 'capacity', 'saʿatun'),
(3346, 'أَمِين', 'curator, custodian, sponsor, chamberlain', 'Custodian', 'custodian', 'ʾamīnun'),
(17250, 'كِفَايَة', 'sufficiency', 'Sufficiency', 'sufficiency', 'kifāyatun')]
VERBS={3368:('قَرَأَ','to read'),13873:('أَعَادَ','to repeat')}
ENDING_FORMS={}
def extract():
 wanted={p[0]:p for p in PICKS};selected={};verbs={};endings={};digest=hashlib.sha256()
 for n,raw in enumerate(SOURCE.open('rb'),1):
  digest.update(raw)
  if n in ENDING_FORMS:
   r=json.loads(raw);forms=[f for f in r.get('forms',[])if f.get('form')in ENDING_FORMS[n]];assert len(forms)==len(ENDING_FORMS[n]);endings[r['word']]={'sourceLine':n,'sourceLineSha256':hashlib.sha256(raw).hexdigest(),'exactForms':forms,'status':'Attested word inflections only. Full fictional contexts remain pending qualified/native review.'}
  if n in VERBS:
   form,gloss=VERBS[n];r=json.loads(raw);forms=[f for f in r.get('forms',[])if f.get('form')==form];senses=[s for s in r.get('senses',[])if s.get('glosses')==[gloss]];assert forms and len(senses)==1
   verbs[form]={'sourceLine':n,'sourceLineSha256':hashlib.sha256(raw).hexdigest(),'exactSelectedForm':form,'sourceForms':forms,'contextForms':[f for f in r.get('forms',[])if f.get('form')=='أَعِيدِي'],'selectedGloss':gloss,'sourceSense':senses[0],'adaptation':'Authored fictional sentence contexts, suffixes and connected endings remain pending qualified/native review.'}
  if n not in wanted:continue
  _,form,gloss,key,en,tr=wanted[n];r=json.loads(raw);assert r['pos']=='noun';assert any(f.get('form')==form and 'canonical'in f.get('tags',[])for f in r.get('forms',[]));senses=[s for s in r.get('senses',[])if gloss in s.get('glosses',[]) and 'Internet'not in s.get('tags',[])];assert len(senses)==1,(key,senses)
  assert not set(senses[0].get('tags',[]))&{'dialectal','colloquial','Egyptian','Moroccan','Levantine','Gulf-Arabic'}
  selected['palaceGardens'+key]={'ar':form+'ٌ','tr':tr,'en':en,'canonicalForm':form,'sourceLine':n,'sourceLineSha256':hashlib.sha256(raw).hexdigest(),'selectedGloss':gloss,'sourceSense':senses[0],'sourceForms':[f for f in r.get('forms',[])if f.get('form')in[form,form+'ٌ']],'teachingFormAdaptation':'Indefinite nominative tanwin added to exact source canonical form; English contextual adaptation and qualified/native review pending.'}
 assert len(selected)==23
 return {'status':'Unregistered source candidates, not native approval or learner acceptance.','source':str(SOURCE.relative_to(ROOT)),'sourceBytes':SOURCE.stat().st_size,'sourceSha256':digest.hexdigest(),'licence':'Wiktionary contributors via Kaikki, CC BY-SA 4.0/GFDL; retained SOURCE.txt. Exact short selections only.','words':{'palaceGardens'+p[3]:selected['palaceGardens'+p[3]]for p in PICKS},'verbFormEvidence':verbs,'endingFormEvidence':endings,'verbBudgetStatus':'Supporting lemmas are not additional new standalone definitions.'}
if __name__=='__main__':
 e=extract();(ROOT/'docs/complete-game/palaceGardensLexicon.json').write_text(json.dumps(e,ensure_ascii=False,indent=2)+'\n');words={id:{**{k:w[k]for k in('ar','tr','en','teachingFormAdaptation')},'review':'pending-native-review','source':'docs/complete-game/palaceGardensLexicon.json:words.'+id}for id,w in e['words'].items()};(ROOT/'src/data/oasis/palaceGardensWords.js').write_text('// Exact local-source draft candidates, no registration or language approval.\nexport const PALACE_GARDENS_WORDS='+json.dumps(words,ensure_ascii=False,indent=2)+';\n');print(json.dumps({'sourceSha256':e['sourceSha256'],'selected':len(words)}))
