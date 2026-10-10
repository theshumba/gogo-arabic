"""Exact local source selections. Writes only new Palace Arrival namespace files."""
import hashlib,json,pathlib
ROOT=pathlib.Path(__file__).resolve().parents[1]
SOURCE=ROOT/'asset-library/data/arabic/kaikki-wiktionary/kaikki.org-dictionary-Arabic.jsonl'
PICKS=[
(73347,'عَرِيضَة','petition, a written representation','Petition','written petition','ʿarīḍatun'),
(3020,'كَاتِب','clerk','Clerk','clerk','kātibun'),
(13432,'حَاجِب','doorman, gatekeeper','Gatekeeper','gatekeeper','ḥājibun'),
(3194,'اِسْتِقْبَال','reception','Reception','reception','istiqbālun'),
(14140,'جَلْسَة','session, sitting','Session','session','jalsatun'),
(16642,'تَعْدِيل','change','Amendment','amendment','taʿdīlun'),
(67043,'هَامِش','margin','Margin','margin','hāmišun'),
(59720,'مُلَخَّص','summary, outline, highlight','Summary','summary','mulaḫḫaṣun'),
(16314,'بَيَان','statement','Statement','statement','bayānun'),
(2014,'عَدْل','justice, equity','Justice','justice','ʿadlun'),
(7249,'مُقَابَلَة','meeting; encounter','Meeting','meeting','muqābalatun'),
(60243,'بَلَاط','palace, court','Court','royal court','balāṭun'),
(7302,'دِيوَان','register (registration book)','Register','register book','dīwānun'),
(14935,'فِقْرَة','paragraph','Paragraph','paragraph','fiqratun'),
(782,'وَاجِب','duty, obligation','Duty','duty','wājibun'),
(10035,'قَصْر','large stone building from which power is projected, castle, palace','Palace','palace','qaṣrun'),
(899,'وَزِير','vizier','Vizier','vizier','wazīrun'),
(14250,'لَقَب','title','Title','title','laqabun'),
(2830,'اِحْتِرَام','respect','Respect','respect','iḥtirāmun'),
(7348,'اِفْتِتَاح','opening, introduction, inauguration, commencement, the starting off or beginning a thing','Opening','opening','iftitāḥun'),
(13388,'مُرْفَق','an attachment','Attachment','attachment','murfaqun'),
(60215,'حُجَّة','piece of evidence, proof, legal record','Argument','supporting argument','ḥujjatun'),
(67095,'مُقَدِّمَة','introduction, preface, prelude','Introduction','introduction','muqaddimatun'),
(72424,'خَاتِمَة','end, closure, termination, conclusion, outcome','Conclusion','conclusion','ḫātimatun')]
VERBS={324:('صَدَرَ','to emerge; to come up; to spring; to issue; to rise'),5098:('سَجَّلَ','to register, enter, make an entry'),8526:('اِسْتَلَمَ','to receive, to obtain'),58456:('قَارَنَ','to juxtapose, to compare')}
def extract():
 verbs={}
 wanted={p[0]:p for p in PICKS};selected={};digest=hashlib.sha256()
 for number,raw in enumerate(SOURCE.open('rb'),1):
  digest.update(raw)
  if number in VERBS:
   form,gloss=VERBS[number];row=json.loads(raw);forms=[f for f in row.get('forms',[])if f.get('form')==form];senses=[sense for sense in row.get('senses',[])if sense.get('glosses')==[gloss]]
   assert forms and len(senses)==1,(number,form,gloss)
   verbs[form]={'sourceLine':number,'sourceLineSha256':hashlib.sha256(raw).hexdigest(),'exactSelectedForm':form,'selectedGloss':gloss,'sourceForms':forms,'sourceSense':senses[0],'modelAdaptation':'Original fictional contexts, not source quotations. Future prefixes, person suffixes, connected endings and the decision context remain authored adaptations pending native/qualified review.'}
  if number not in wanted:continue
  _,form,gloss,key,en,tr=wanted[number];row=json.loads(raw)
  assert row['pos']=='noun'
  assert any(x.get('form')==form and 'canonical'in x.get('tags',[]) for x in row.get('forms',[])),key
  senses=[s for s in row.get('senses',[]) if gloss in s.get('glosses',[])];assert len(senses)==1,key
  assert not set(senses[0].get('tags',[]))&{'dialectal','colloquial','Egyptian','Moroccan','Levantine','Gulf-Arabic'},key
  id='palaceArrival'+key
  selected[id]={'ar':form+'ٌ','tr':tr,'en':en,'canonicalForm':form,'sourceLine':number,'sourceLineSha256':hashlib.sha256(raw).hexdigest(),'selectedGloss':gloss,'sourceSense':senses[0],'sourceForms':[x for x in row.get('forms',[]) if x.get('form') in [form,form+'ٌ']],'teachingFormAdaptation':'Indefinite nominative tanwin added to exact canonical source form; selected contextual English adaptation and native/qualified review pending.'}
 assert len(selected)==24
 return {'status':'Unregistered source candidates, not qualified/native approval or player acceptance.','source':str(SOURCE.relative_to(ROOT)),'sourceBytes':SOURCE.stat().st_size,'sourceSha256':digest.hexdigest(),'licence':'Wiktionary contributors via Kaikki, CC BY-SA 4.0/GFDL; retained asset-library/data/arabic/kaikki-wiktionary/SOURCE.txt. Exact short selections only.','words':{('palaceArrival'+p[3]):selected['palaceArrival'+p[3]] for p in PICKS},'verbFormEvidence':verbs,'verbBudgetStatus':'Four exact lemma forms support authored contexts; these are not four new standalone word definitions or assessed grammar competence.'}
if __name__=='__main__':
 e=extract();(ROOT/'docs/complete-game/palaceArrivalLexicon.json').write_text(json.dumps(e,ensure_ascii=False,indent=2)+'\n')
 words={id:{**{k:w[k] for k in ('ar','tr','en','teachingFormAdaptation')},'review':'pending-native-review','source':'docs/complete-game/palaceArrivalLexicon.json:words.'+id} for id,w in e['words'].items()}
 (ROOT/'src/data/oasis/palaceArrivalWords.js').write_text('// Draft source vocabulary. No word, voice or learner approval is implied.\nexport const PALACE_ARRIVAL_WORDS='+json.dumps(words,ensure_ascii=False,indent=2)+';\n')
 print(json.dumps({'sourceSha256':e['sourceSha256'],'selected':len(words)}))
