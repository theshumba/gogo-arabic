"""Extract owned Coastal Arrival selections from the retained local Kaikki evidence."""
import hashlib, json, pathlib, unicodedata
ROOT = pathlib.Path(__file__).resolve().parents[1]
SOURCE = ROOT / 'asset-library/data/arabic/kaikki-wiktionary/kaikki.org-dictionary-Arabic.jsonl'
# Line, exact canonical form, exact selected sense, teaching ID.
PICKS = [
 (16379,'مِينَاء','port, harbor','mina'), (58188,'رَصِيف','pier, wharf, quay','rasif'),
 (12976,'سَفِينَة','ship, vessel','safina'), (59827,'قَارِب','small boat, skiff, dinghy','qarib'),
 (62792,'مِرْسَاة','anchor','mirsat'), (8924,'بَحَّار','seaman, seafarer, sailor','bahhar'),
 (13901,'تَذْكِرَة','ticket','tadhkira'), (8432,'حَقِيبَة','bag','haqiba'),
 (3601,'بَوَّابَة','gate','bawwaba'), (4616,'عَبَّارَة','ferry','abbara'),
 (13927,'شِرَاع','sail','shiraa'), (14685,'جَوَاز','passport','jawaz'),
 (14918,'تَأْشِيرَة','visa','tashira'), (73749,'شِحْنَة','cargo, freight, load, shipment','shihna'),
 (290,'مَخْزَن','storeroom, storehouse','makhzan'), (1575,'سَاحِل','coast','sahil'),
 (2702,'جَزِيرَة','island','jazira'), (549,'مَوْج','torrent, surge, waves','mawj'),
 (13078,'مَدّ','flow of the sea, rising tide (when the ebb has ceased)','madd'),
 (2162,'شَاطِئ','shore, coast, seacoast, beach, strand','shati'),
 (4685,'مَنَارَة','lighthouse','manara'), (64079,'بُوصُلَة','compass','busula'),
 (60967,'طَاقِم','staff, crew, team, personnel (human resources working together occupying a facility)','taqim'),
 (13048,'حَمَّال','porter, carrier','hammal'),
]
VERBS = {44:('سَلَّمْتُ','to hand over, to deliver'),4016:('حَمَلْتُ','to carry (to transport by lifting), to transport, to convey'),4298:('وَصَلَتْ','to arrive at; to reach'),6713:('تَغَيَّرَ','to change, to be altered'),13120:('حَدَثَ','to happen, to take place'),33498:('أُنْزِلَ','to make go down, to get down')}
EN = ['port','quay','ship','small boat','anchor','sailor','ticket','bag','gate','ferry','sail','passport','visa','shipment','storehouse','coast','island','waves','rising tide','shore','lighthouse','compass','crew','porter']
TR = ['mīnāʔun','raṣīfun','safīnatun','qāribun','mirsātun','baḥḥārun','taḏkiratun','ḥaqībatun','bawwābatun','ʕabbāratun','širāʕun','jawāzun','taʔšīratun','šiḥnatun','maḫzanun','sāḥilun','jazīratun','mawjun','maddun','šāṭiʔun','manāratun','būṣulatun','ṭāqimun','ḥammālun']
def extract():
 selected = {}; verbs = {}; digest = hashlib.sha256(); wanted = {p[0]:p for p in PICKS}
 with SOURCE.open('rb') as f:
  for number, raw in enumerate(f,1):
   digest.update(raw)
   if number in VERBS:
    form,gloss=VERBS[number];row=json.loads(raw)
    forms=[x for x in row.get('forms',[]) if x.get('form')==form]
    senses=[x for x in row.get('senses',[]) if gloss in x.get('glosses',[])]
    assert forms and len(senses)==1,(number,form,gloss)
    verbs[form]={'lemma':row['word'],'exactSelectedForm':form,'sourceLine':number,'sourceLineSha256':hashlib.sha256(raw).hexdigest(),'selectedGloss':gloss,'sourceForms':forms,'sourceSense':senses[0],'modelAdaptation':'Authored contexts are not source quotations. وصلَتْ becomes وصلَتِ before the definite article in connected speech; suffix pronouns and sentence case endings still require qualified/native review. The passive descent form is used in an authored unloading context, not asserted as an exact dictionary unloading gloss.'}
   if number not in wanted: continue
   _,form,gloss,id = wanted[number]; row=json.loads(raw)
   assert row['pos']=='noun'
   assert any(x.get('form')==form and 'canonical' in x.get('tags',[]) for x in row.get('forms',[]))
   senses=[s for s in row.get('senses',[]) if gloss in s.get('glosses',[])]
   assert len(senses)==1, (id,senses)
   assert not set(senses[0].get('tags',[])) & {'dialectal','colloquial','Egyptian','Moroccan','Levantine','Gulf-Arabic'}
   selected[id]={'word':row['word'],'canonicalForm':form,'selectedGloss':gloss,'sourceLine':number,'sourceLineSha256':hashlib.sha256(raw).hexdigest(),'sourceForms':[x for x in row.get('forms',[]) if x.get('form') in [form,form+'ٌ']],'sourceSense':senses[0],'ar':form+'ٌ','teachingFormAdaptation':'Added indefinite nominative tanwin to the exact canonical form; qualified/native review pending.'}
 assert len(selected)==24
 ordered={id:selected[id] for _,_,_,id in PICKS}
 evidence={'status':'Unregistered source selections; qualified/native review pending. No audio, trial, page or district acceptance.','source':str(SOURCE.relative_to(ROOT)),'sourceBytes':SOURCE.stat().st_size,'sourceSha256':digest.hexdigest(),'licence':'Wiktionary contributors via Kaikki; CC BY-SA 4.0/GFDL, retained local SOURCE.txt.','words':ordered,'verbFormEvidence':verbs,'verbBudgetStatus':'Six evidenced verb forms support authored sentence models. They are not six additional standalone definitions or accepted learning outcomes.'}
 return evidence
if __name__ == '__main__':
 evidence=extract()
 (ROOT/'docs/complete-game/coastalArrivalLexicon.json').write_text(json.dumps(evidence,ensure_ascii=False,indent=2)+'\n')
 words={id:{'ar':w['ar'],'tr':TR[i],'en':EN[i],'review':'pending-native-review','source':f'docs/complete-game/coastalArrivalLexicon.json:words.{id}','teachingFormAdaptation':w['teachingFormAdaptation']} for i,(id,w) in enumerate(evidence['words'].items())}
 (ROOT/'src/data/oasis/coastalArrivalWords.js').write_text('// Unregistered exact-source noun forms. No icon or voice is claimed.\nexport const COASTAL_ARRIVAL_WORDS = '+json.dumps(words,ensure_ascii=False,indent=2)+';\n')
 print(json.dumps({'sourceSha256':evidence['sourceSha256'],'selections':len(words)}))
