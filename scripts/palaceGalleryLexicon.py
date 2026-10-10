# coding: utf-8
"""Owned exact-source Gallery candidates, never writes earlier Palace or shared files."""
import hashlib,json,pathlib
ROOT=pathlib.Path(__file__).resolve().parents[1];SOURCE=ROOT/'asset-library/data/arabic/kaikki-wiktionary/kaikki.org-dictionary-Arabic.jsonl'
PICKS=[(8829, 'تَشْكِيل', 'Arabic diacritics, vocalization, vowelization, tashkil', 'Diacritics', 'diacritics', 'taškīlun'),
(766, 'حَرَكَة', 'vowel, especially of languages written in the Arabic script', 'Vowel', 'vowel', 'ḥarakatun'),
(14230, 'ضَمَّة', 'damma, ḍamma, the diacritic in the Arabic script that represents the vowel /u/, appearing as a small curl placed above a letter: ـُ', 'Damma', 'damma', 'ḍammatun'),
(14337, 'فَتْحَة', 'fatha, fatḥa (a vowel sign in Arabic-based scripts, signifying a short /a/ sound in Classical Arabic)', 'Fatha', 'fatha', 'fatḥatun'),
(14338, 'كَسْرَة', 'kasra (a vowel in Arabic signifying an /i/ sound)', 'Kasra', 'kasra', 'kasratun'),
(1842, 'تَنْوِين', 'nunation', 'Tanwin', 'nunation', 'tanwīnun'),
(13031, 'شَدَّة', 'shadda', 'Shadda', 'shadda', 'šaddatun'),
(8681, 'إِعْرَاب', 'desinential inflection, ʾiʿrāb', 'Inflection', 'word ending inflection', 'iʿrābun'),
(34105, 'نَصْب', 'accusative case', 'Accusative', 'accusative case', 'naṣbun'),
(6822, 'جَرّ', 'oblique case, genitive case', 'Genitive', 'genitive case', 'jarrun'),
(3650, 'مُفْرَد', 'singular', 'Singular', 'singular', 'mufradun'),
(3537, 'جَمْع', 'plural, a form of a noun denoting multiples by its sense', 'Plural', 'plural', 'jamʿun'),
(59203, 'نُطْق', 'pronunciation (way of uttering a word)', 'Pronunciation', 'pronunciation', 'nuṭqun'),
(64752, 'مُقَارَنَة', 'comparison', 'Comparison', 'comparison', 'muqāranatun'),
(3611, 'اِخْتِلَاف', 'difference', 'Difference', 'difference', 'iḫtilāfun'),
(72973, 'مُطَابَقَة', 'matching', 'Matching', 'matching', 'muṭābaqatun'),
(2359, 'تَحْلِيل', 'analysis', 'Analysis', 'analysis', 'taḥlīlun'),
(5142, 'وُضُوح', 'being visible, being clearly seen, clarity, clearness', 'Clarity', 'clarity', 'wuḍūḥun'),
(7482, 'مَقْطَع', 'excerpt, passage (of a text)', 'Passage', 'passage of text', 'maqṭaʿun'),
(8353, 'نَحْو', 'syntax, grammar', 'Grammar', 'grammar', 'naḥwun'),
(58886, 'لَفْظ', 'wording, formulation', 'Wording', 'wording', 'lafẓun'),
(58920, 'ضَبْط', 'correctness, accuracy, exactness', 'Accuracy', 'accuracy', 'ḍabṭun'),
(58968, 'اِسْتِدْلَال', 'inferring, deducing (from a premise)', 'Inference', 'inference', 'istidlālun')]
VERBS={3368:('قَرَأَ','to read'),13873:('أَعَادَ','to repeat')}
ENDING_FORMS={267:['كِتَابٌ','كِتَابًا','كِتَابٍ'],7983:['سَطْرًا']}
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
  selected['palaceGallery'+key]={'ar':form+'ٌ','tr':tr,'en':en,'canonicalForm':form,'sourceLine':n,'sourceLineSha256':hashlib.sha256(raw).hexdigest(),'selectedGloss':gloss,'sourceSense':senses[0],'sourceForms':[f for f in r.get('forms',[])if f.get('form')in[form,form+'ٌ']],'teachingFormAdaptation':'Indefinite nominative tanwin added to exact source canonical form; English contextual adaptation and qualified/native review pending.'}
 assert len(selected)==23
 return {'status':'Unregistered source candidates, not native approval or learner acceptance.','source':str(SOURCE.relative_to(ROOT)),'sourceBytes':SOURCE.stat().st_size,'sourceSha256':digest.hexdigest(),'licence':'Wiktionary contributors via Kaikki, CC BY-SA 4.0/GFDL; retained SOURCE.txt. Exact short selections only.','words':{'palaceGallery'+p[3]:selected['palaceGallery'+p[3]]for p in PICKS},'verbFormEvidence':verbs,'endingFormEvidence':endings,'verbBudgetStatus':'Supporting lemmas are not additional new standalone definitions.'}
if __name__=='__main__':
 e=extract();(ROOT/'docs/complete-game/palaceGalleryLexicon.json').write_text(json.dumps(e,ensure_ascii=False,indent=2)+'\n');words={id:{**{k:w[k]for k in('ar','tr','en','teachingFormAdaptation')},'review':'pending-native-review','source':'docs/complete-game/palaceGalleryLexicon.json:words.'+id}for id,w in e['words'].items()};(ROOT/'src/data/oasis/palaceGalleryWords.js').write_text('// Exact local-source draft candidates, no registration or language approval.\nexport const PALACE_GALLERY_WORDS='+json.dumps(words,ensure_ascii=False,indent=2)+';\n');print(json.dumps({'sourceSha256':e['sourceSha256'],'selected':len(words)}))
