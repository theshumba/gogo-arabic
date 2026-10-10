"""Owned exact-source Chancery candidates, never writes earlier Palace or shared files."""
import hashlib,json,pathlib
ROOT=pathlib.Path(__file__).resolve().parents[1];SOURCE=ROOT/'asset-library/data/arabic/kaikki-wiktionary/kaikki.org-dictionary-Arabic.jsonl'
PICKS=[
(60653,'مُسْوَدَّة','draft (an early version of a written work)','Draft','draft','muswaddatun'),
(1792,'ظَرْف','envelope (for a letter)','Envelope','envelope','ẓarfun'),
(2717,'مَتْن','body, text without notes','Body','body of a text','matnun'),
(8349,'نَصّ','text, document','Text','text','naṣṣun'),
(8406,'دَعْوَة','invitation','Invitation','invitation','daʿwatun'),
(10333,'إِرْسَال','sending, dispatching','Despatch','despatch','irsālun'),
(10348,'إِشْعَار','notification','Notification','notification','išʿārun'),
(13434,'بَرِيد','post, mail, an institution to send messages, intelligence','Mail','mail','barīdun'),
(17036,'تَحِيَّة','a greeting','Greeting','greeting','taḥiyyatun'),
(72013,'تَدْقِيق','verification, scrutiny','Scrutiny','scrutiny','tadqīqun'),
(3871,'جُمْلَة','sentence','Sentence','sentence','jumlatun'),
(4615,'عِبَارَة','expression, phrase, term','Expression','expression','ʿibāratun'),
(4918,'تَرْقِيم','punctuation','Punctuation','punctuation','tarqīmun'),
(6336,'اِخْتِصَار','abbreviation','Abbreviation','abbreviation','iḫtiṣārun'),
(7212,'تَحْرِير','redaction, editorship','Editing','editing','taḥrīrun'),
(8807,'ذَيْل','appendix, supplement, postscript','Postscript','postscript','ḏaylun'),
(13841,'طَابَع','postage stamp','Stamp','postage stamp','ṭābaʿun'),
(14998,'صِيغَة','formula','Formula','formula','ṣīġatun'),
(17180,'تَعْلِيق','comment, commentary, notation','Comment','comment','taʿlīqun'),
(17580,'مُرَاسَلَة','correspondence (exchange of letters)','Correspondence','correspondence','murāsalatun'),
(58674,'قَوْس','parenthesis, bracket','Bracket','bracket','qawsun'),
(59196,'ضَمِير','pronoun','Pronoun','pronoun','ḍamīrun'),
(61040,'أُسْلُوب','manner of speaking or writing','Style','writing style','uslūbun'),
(72218,'إِيجَاز','conciseness','Conciseness','conciseness','ījāzun')]
VERBS={5098:('سَجَّلَ','to register, enter, make an entry'),8526:('اِسْتَلَمَ','to receive, to obtain'),13873:('أَعِيدِي','to repeat')}
def extract():
 wanted={p[0]:p for p in PICKS};selected={};verbs={};digest=hashlib.sha256()
 for n,raw in enumerate(SOURCE.open('rb'),1):
  digest.update(raw)
  if n in VERBS:
   form,gloss=VERBS[n];r=json.loads(raw);forms=[f for f in r.get('forms',[])if f.get('form')==form];senses=[s for s in r.get('senses',[])if s.get('glosses')==[gloss]];assert forms and len(senses)==1
   verbs[form]={'sourceLine':n,'sourceLineSha256':hashlib.sha256(raw).hexdigest(),'exactSelectedForm':form,'sourceForms':forms,'selectedGloss':gloss,'sourceSense':senses[0],'adaptation':'Authored fictional sentence contexts, suffixes and connected endings remain pending qualified/native review.'}
  if n not in wanted:continue
  _,form,gloss,key,en,tr=wanted[n];r=json.loads(raw);assert r['pos']=='noun';assert any(f.get('form')==form and 'canonical'in f.get('tags',[])for f in r.get('forms',[]));senses=[s for s in r.get('senses',[])if gloss in s.get('glosses',[]) and 'Internet'not in s.get('tags',[])];assert len(senses)==1,(key,senses)
  assert not set(senses[0].get('tags',[]))&{'dialectal','colloquial','Egyptian','Moroccan','Levantine','Gulf-Arabic'}
  selected['palaceChancery'+key]={'ar':form+'ٌ','tr':tr,'en':en,'canonicalForm':form,'sourceLine':n,'sourceLineSha256':hashlib.sha256(raw).hexdigest(),'selectedGloss':gloss,'sourceSense':senses[0],'sourceForms':[f for f in r.get('forms',[])if f.get('form')in[form,form+'ٌ']],'teachingFormAdaptation':'Indefinite nominative tanwin added to exact source canonical form; English contextual adaptation and qualified/native review pending.'}
 assert len(selected)==24
 return {'status':'Unregistered source candidates, not native approval or learner acceptance.','source':str(SOURCE.relative_to(ROOT)),'sourceBytes':SOURCE.stat().st_size,'sourceSha256':digest.hexdigest(),'licence':'Wiktionary contributors via Kaikki, CC BY-SA 4.0/GFDL; retained SOURCE.txt. Exact short selections only.','words':{'palaceChancery'+p[3]:selected['palaceChancery'+p[3]]for p in PICKS},'verbFormEvidence':verbs,'verbBudgetStatus':'Supporting lemmas are not additional new standalone definitions.'}
if __name__=='__main__':
 e=extract();(ROOT/'docs/complete-game/palaceChanceryLexicon.json').write_text(json.dumps(e,ensure_ascii=False,indent=2)+'\n');words={id:{**{k:w[k]for k in('ar','tr','en','teachingFormAdaptation')},'review':'pending-native-review','source':'docs/complete-game/palaceChanceryLexicon.json:words.'+id}for id,w in e['words'].items()};(ROOT/'src/data/oasis/palaceChanceryWords.js').write_text('// Exact local-source draft candidates, no registration or language approval.\nexport const PALACE_CHANCERY_WORDS='+json.dumps(words,ensure_ascii=False,indent=2)+';\n');print(json.dumps({'sourceSha256':e['sourceSha256'],'selected':len(words)}))
