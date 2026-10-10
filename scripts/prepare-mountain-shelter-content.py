"""Verify selected local dictionary forms and preserve their exact source evidence."""
from pathlib import Path
import hashlib,json,subprocess,unicodedata
ROOT=Path(__file__).resolve().parents[1]
SOURCE='asset-library/data/arabic/kaikki-wiktionary/kaikki.org-dictionary-Arabic.jsonl'
# A line identifies the homograph; a sense identifies the meaning used here.
SELECTIONS=[
 ('minshar',5652,0,'saw'),('saqf',3917,1,'roof'),
 ('tathbit',72879,1,'fixing'),('raf',3511,1,'lifting'),
 ('haml',4018,1,'carrying'),('rabt',6565,3,'tying'),
 ('fahs',67143,1,'examination'),('ataba',66696,0,'threshold'),
 ('sitar',61524,0,'curtain'),('wisada',14973,0,'cushion'),
 ('battaniya',5653,0,'blanket'),('dif',67742,1,'warmth'),
 ('dajij',69646,1,'noise'),('khiyata',74470,0,'sewing'),
 ('firash',533,3,'mattress'),('jidar',3937,0,'wall'),
 ('qufl',1790,1,'lock'),('fath',3785,1,'opening'),
 ('daf',6744,2,'push'),('aman',8683,1,'safety'),
 ('ikhtibar',10446,1,'test'),('sukun',10972,1,'quiet'),
 ('tayya',63974,0,'fold'),('hafa',65910,0,'edge'),
 ('matana',66671,1,'sturdiness'),('hasir',67496,0,'mat'),
]
CORE_REUSE=['haja','raha','shart','waad','ghadan','malja']
REGIONAL_REUSE=['lawh','mismar','mitraqa','qumash','khayt','ibra','ruqaa','shaqq','khashab','habl','hudu','waqt']
def bare(s):return ''.join(c for c in unicodedata.normalize('NFD',s) if unicodedata.category(c)!='Mn')
def main():
 code='import {WORDS} from "./src/data/opening/learning.js"; import {MOUNTAIN_ARRIVAL_REGIONAL_WORDS as a} from "./src/data/oasis/mountainArrivalCurriculum.js"; import {MOUNTAIN_HEALER_REGIONAL_WORDS as b} from "./src/data/oasis/mountainHealerCurriculum.js"; import {MOUNTAIN_HEARTH_REGIONAL_WORDS as c} from "./src/data/oasis/mountainHearthCurriculum.js"; import {MOUNTAIN_WEATHER_REGIONAL_WORDS as d} from "./src/data/oasis/mountainWeatherCurriculum.js"; console.log(JSON.stringify({words:WORDS,union:[...new Set([...a,...b,...c,...d])]}));'
 baseline=json.loads(subprocess.check_output(['node','--input-type=module','-e',code],cwd=ROOT,text=True));existing=baseline['words'];assert len(existing)==478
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
  words[id]={'ar':ar,'tr':form['roman'],'en':gloss,'review':'pending-qualified-review','evidence':{'lemma':d['word'],'partOfSpeech':d['pos'],'sourceLine':line,'rawLineSha256':line_hash,'selectedSenseIndex':sense,'selectedGlosses':selected,'inspectedForm':ar,'formTags':form['tags'],'teachingFormAdaptation':'None. Exact selected local indefinite nominative singular form.'}}
 for id in CORE_REUSE+REGIONAL_REUSE:assert id in existing
 union=set(baseline['union']);assert len(union)==104
 result={'status':'Exact-source unregistered noun selections. Qualified/native review remains pending. No runtime maps, words, audio, trials or pages are added.','source':SOURCE,'sourceBytes':(ROOT/SOURCE).stat().st_size,'sourceSha256':digest.hexdigest(),'licence':'CC BY-SA 4.0 and GFDL; Wiktionary contributors via Kaikki, local SOURCE.txt.','purpose':'Shelter Workshop: hear two different requests, reserve finite cloth and timber, prepare two places, test the actual requested conditions, correct a mistaken assignment and promise a later return. Fictional repair work is not building or safety instruction.','existingDefinitionBaseline':len(existing),'newDefinitions':len(words),'coreWords':[id for id,_,_,_ in SELECTIONS[:14]]+CORE_REUSE,'regionalReuse':REGIONAL_REUSE,'existingReuseForms':{id:{'ar':existing[id]['ar'],'en':existing[id]['en']} for id in CORE_REUSE+REGIONAL_REUSE},'mountainUnionBefore':len(union),'mountainUnionWithDraft':len(union|set(words)|set(CORE_REUSE+REGIONAL_REUSE)),'mountainNewDefinitionsBefore':75,'mountainNewDefinitionsWithDraft':101,'remainingMountainNewDefinitionAllowance':39,'overlapMethod':'Stable ID and NFD-stripped unvowelled lemma compared against all 478 current definitions and all selected new forms; no overlap. Homographs are selected by exact dictionary line and sense.','words':words}
 target=ROOT/'docs/complete-game/mountain-shelter-content-draft.json';target.write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
 print(json.dumps({'sourceChecked':True,'baseline':len(existing),'newDefinitions':len(words),'coreWords':len(result['coreWords']),'regionalUnion':result['mountainUnionWithDraft'],'registeredNewDefinitions':0}))
if __name__=='__main__':main()
