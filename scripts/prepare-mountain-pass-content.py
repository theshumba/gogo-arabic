"""Retain exact local noun forms for Departure without registering learning content."""
from pathlib import Path
import hashlib,json,subprocess,unicodedata

ROOT=Path(__file__).resolve().parents[1]
SOURCE='asset-library/data/arabic/kaikki-wiktionary/kaikki.org-dictionary-Arabic.jsonl'
SELECTIONS=[
 ('tansiq',69317,1,'coordination'),('tawdih',72517,1,'clarification'),
 ('khulasa',69227,0,'gist'),('takid',16798,1,'confirmation'),
 ('istilam',10507,1,'receiving'),('mamarr',13714,1,'pass'),
 ('ubur',17163,1,'crossing'),('marhala',13269,0,'stage'),
 ('mahatta',5141,0,'station'),('imkan',13252,1,'possibility'),
 ('ihtimal',2961,2,'probability'),('mustaqbal',8249,0,'future'),
 ('wusul',11795,1,'arrival'),('masuliya',785,0,'responsibility'),
 ('muhimma',2048,4,'mission'),('tawzi',66836,1,'distribution'),
 ('maabar',69002,0,'crossing'),('ruju',10882,1,'return'),
 ('khuruj',10108,1,'going out'),('dukhul',10840,1,'entering'),
 ('suud',17132,1,'climbing'),('hudur',10768,3,'attendance'),
 ('ikhtiyar',10445,1,'choice'),('ajal',18231,1,'deadline'),
 ('mudda',13080,1,'duration'),('fajr',925,1,'dawn'),
 ('ghurub',1765,2,'sunset'),('ithbat',63076,2,'proof'),
 ('mubadara',71895,2,'initiative'),('miad',60436,1,'schedule'),
 ('qafila',2377,0,'caravan'),('jadwal',2521,2,'schedule'),
 ('sabab',704,1,'reason'),('natija',7906,0,'result'),
 ('madkhal',13736,0,'entrance'),('makhraj',4381,0,'exit'),
 ('qaida',5210,7,'rule'),('hadaf',1950,2,'goal'),
 ('iltizam',59980,2,'commitment'),
]
CORE_REUSE=['ghadan','waad','haja','shart','tawaqqu','qarar']
REGIONAL_REUSE=['taab','raha','tahdhir','malja','khutta','rahil','rafiq','murshid','wijha','khabar','sijill','tasheeh','takhir','mawid','niyya','haml','fahs','ittifaq']
def bare(s):return ''.join(c for c in unicodedata.normalize('NFD',s) if unicodedata.category(c)!='Mn')
def main():
 code='import {NATIVE_WORDS as words} from "./src/data/oasis/roadCurriculum.js"; import {MOUNTAIN_ARRIVAL_REGIONAL_WORDS as a} from "./src/data/oasis/mountainArrivalCurriculum.js"; import {MOUNTAIN_HEALER_REGIONAL_WORDS as b} from "./src/data/oasis/mountainHealerCurriculum.js"; import {MOUNTAIN_HEARTH_REGIONAL_WORDS as c} from "./src/data/oasis/mountainHearthCurriculum.js"; import {MOUNTAIN_WEATHER_REGIONAL_WORDS as d} from "./src/data/oasis/mountainWeatherCurriculum.js"; import {MOUNTAIN_SHELTER_REGIONAL_WORDS as e} from "./src/data/oasis/mountainShelterCurriculum.js"; console.log(JSON.stringify({words,union:[...new Set([...a,...b,...c,...d,...e])]}));'
 baseline=json.loads(subprocess.check_output(['node','--input-type=module','-e',code],cwd=ROOT,text=True));existing=baseline['words'];assert len(existing)==504
 used={bare(w['ar']):id for id,w in existing.items()};wanted={line for _,line,_,_ in SELECTIONS};records={};digest=hashlib.sha256()
 with (ROOT/SOURCE).open('rb') as f:
  for line_no,raw in enumerate(f,1):
   digest.update(raw)
   if line_no in wanted:records[line_no]=(json.loads(raw),hashlib.sha256(raw).hexdigest())
 assert digest.hexdigest()=='21109d073ba3c433d47f5621b8547268d1814f930c97c1d5da52d479a4dab549'
 words={};forms=set()
 for id,line,sense,gloss in SELECTIONS:
  d,line_hash=records[line];assert d['pos']=='noun';assert id not in existing;assert bare(d['word']) not in used,d['word']
  form=next(f for f in d['forms'] if {'indefinite','nominative','singular'}<=set(f.get('tags',[])) and 'dual' not in f.get('tags',[]))
  ar=form['form'];assert bare(ar)==bare(d['word']);assert bare(ar) not in forms;forms.add(bare(ar))
  selected=d['senses'][sense]['glosses'];assert any(gloss in g for g in selected),(id,selected)
  words[id]={'ar':ar,'tr':form['roman'],'en':gloss,'review':'pending-qualified-review','evidence':{'lemma':d['word'],'partOfSpeech':d['pos'],'sourceLine':line,'rawLineSha256':line_hash,'selectedSenseIndex':sense,'selectedGlosses':selected,'inspectedForm':ar,'formTags':form['tags'],'teachingFormAdaptation':'None. Exact local indefinite nominative singular form.'}}
 for id in CORE_REUSE+REGIONAL_REUSE:assert id in existing
 union=set(baseline['union']);assert len(union)==141;assert len(words)==39
 result={'status':'Exact-source unregistered noun selections. Qualified/native review pending. No runtime places, words, audio, trials or pages added.','source':SOURCE,'sourceBytes':(ROOT/SOURCE).stat().st_size,'sourceSha256':digest.hexdigest(),'licence':'CC BY-SA 4.0 and GFDL; Wiktionary contributors via Kaikki, local SOURCE.txt.','purpose':'Pass Departure: relay the corrected weather account, distinguish a forecast from a confirmed plan, retain individual rest needs, agree a departure condition and hand the account to the next guide. Studies compare timing, directions, alternatives and commitments. No travel-safety certification or guaranteed forecast.','existingDefinitionBaseline':len(existing),'newDefinitions':len(words),'coreWords':[id for id,_,_,_ in SELECTIONS[:14]]+CORE_REUSE,'regionalReuse':REGIONAL_REUSE,'existingReuseForms':{id:{'ar':existing[id]['ar'],'en':existing[id]['en']} for id in CORE_REUSE+REGIONAL_REUSE},'mountainUnionBefore':len(union),'mountainUnionWithDraft':len(union|set(words)|set(CORE_REUSE+REGIONAL_REUSE)),'mountainNewDefinitionsBefore':101,'mountainNewDefinitionsWithDraft':140,'remainingMountainNewDefinitionAllowance':0,'overlapMethod':'Stable IDs and NFD-stripped unvowelled lemmas compared with all 504 registered definitions and every new selection. Different meanings use the inspected dictionary sense, never an inferred homograph.','words':words}
 (ROOT/'docs/complete-game/mountain-pass-content-draft.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
 print(json.dumps({'sourceChecked':True,'baseline':len(existing),'newDefinitions':len(words),'coreWords':len(result['coreWords']),'regionalUnion':result['mountainUnionWithDraft'],'registeredNewDefinitions':0}))
if __name__=='__main__':main()
