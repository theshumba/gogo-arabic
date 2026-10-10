"""Exact local evidence for the second Coastal allocation, no new downloads."""
from pathlib import Path
import hashlib,json,subprocess
ROOT=Path(__file__).resolve().parents[1]
SOURCE=ROOT/'asset-library/data/arabic/kaikki-wiktionary/kaikki.org-dictionary-Arabic.jsonl'
PICKS=[
 (80,'سُمْك','thickness','sumk','thickness','sumkun'),
 (654,'قَطْرَان','tar','qitran','tar','qaṭrānun'),
 (1409,'دِهَان','paint, varnish','dihan','paint','dihānun'),
 (2058,'طُول','length','tul','length','ṭūlun'),
 (8343,'بَكَرَة','pulley, block, wheel in a simple machine','bakara','pulley','bakaratun'),
 (13804,'قِيَاس','size, dimension, measurement','qiyas','measurement','qiyāsun'),
 (17512,'عَارِضَة','a cross-piece of wood, beam, lintel, girder and the like','arida','beam','ʕāriḍatun'),
 (58843,'سِقَالَة','scaffolding','siqala','scaffolding','siqālatun'),
 (59954,'إِطَار','frame, framework (also from doors and eyewear, and about things that are called hoop or tire in English, and likewise figuratively)','itar','frame','ʔiṭārun'),
 (60908,'تَرْمِيم','reconstruction, reparation, restoration, rebuilding','tarmim','restoration','tarmīmun'),
 (61296,'وَتَد','wood peg, wedge, picket, stake, brad','watad','wooden peg','watadun'),
 (64651,'إِسْفِين','wedge (in many senses, including in wedge-writing and as a simple machine)','isfin','wedge','ʔisfīnun'),
 (70221,'دَفَّة','helm, rudder of a ship','daffa','rudder','daffatun'),
 (70227,'مِشْبَك','clip, clamp, peg, brooch etc.','mishbak','clamp','mišbakun'),
 (74469,'نِجَارَة','carpentry, woodworking, cabinetmaking','nijara','carpentry','nijāratun'),
 (1857,'شَمْع','wax','sham','wax','šamʕun'),
 (3603,'مَفْصِل','joint','mafsil','joint','mafṣilun'),
 (13880,'صِيَانَة','maintenance (keeping a machine in operation)','siyana','maintenance','ṣiyānatun'),
 (14707,'قَاع','bottom (the lowest part of a container)','qaaBottom','bottom','qāʕun'),
 (14936,'طِلَاء','tar, pitch, paint, liniment, oil, ointment, varnish, plaster, etc. (anything used for smearing, painting, varnishing, anointing, etc.)','tilaa','coating','ṭilāʔun'),
 (63754,'إِزْمِيل','chisel, scraper, shoe-knife','izmil','chisel','ʔizmīlun'),
 (65143,'بُرْغِيّ','screw, bolt, a threaded metal fastener','burghi','screw','burġiyyun'),
 (66429,'بُرْشَام','rivet','bursham','rivet','buršāmun'),
 (70822,'نُشَارَة','sawdust','nushara','sawdust','nušāratun'),
]
def main():
 wanted={r[0]:r for r in PICKS};selected={};verbs={};digest=hashlib.sha256()
 with SOURCE.open('rb') as f:
  for n,raw in enumerate(f,1):
   digest.update(raw)
   if n not in wanted:continue
   _,form,gloss,id,en,tr=wanted[n];row=json.loads(raw)
   forms=[x for x in row.get('forms',[]) if x.get('form')==form and 'canonical' in x.get('tags',[])]
   senses=[s for s in row.get('senses',[]) if gloss in s.get('glosses',[])]
   assert row['pos']=='noun' and forms and len(senses)==1,(id,n)
   assert not set(senses[0].get('tags',[]))&{'dialectal','colloquial','Egyptian','Moroccan','Levantine','Gulf-Arabic'}
   selected[id]={'lemma':row['word'],'canonicalForm':form,'sourceForms':forms,'selectedGloss':gloss,'sourceSense':senses[0],'sourceLine':n,'sourceLineSha256':hashlib.sha256(raw).hexdigest(),'ar':form+'ٌ','en':en,'tr':tr,'teachingFormAdaptation':'Indefinite nominative tanwin added to the exact canonical form; contextual gloss narrowed from the retained sense. Qualified/native review pending.'}
 assert len(selected)==24 and digest.hexdigest()=='21109d073ba3c433d47f5621b8547268d1814f930c97c1d5da52d479a4dab549'
 ordered={r[3]:selected[r[3]] for r in PICKS}
 evidence={'source':str(SOURCE.relative_to(ROOT)),'sourceBytes':SOURCE.stat().st_size,'sourceSha256':digest.hexdigest(),'licence':'Wiktionary contributors via Kaikki, CC BY-SA 4.0/GFDL. See retained SOURCE.txt.','review':'pending-qualified-native-review','words':ordered,'budget':{'regional':140,'arrival':24,'boatyard':24,'remaining':92,'futureAllocations':[24,23,23,22]},'limits':'Exact noun evidence, not sentence quotations, native grammar approval, historical reconstruction or maritime repair advice.'}
 target=ROOT/'docs/complete-game/coastalBoatyardLexicon.json';target.write_text(json.dumps(evidence,ensure_ascii=False,indent=2)+'\n')
 words={id:{'ar':v['ar'],'tr':v['tr'],'en':v['en'],'source':'docs/complete-game/coastalBoatyardLexicon.json:words.'+id,'review':'pending-native-review','teachingFormAdaptation':v['teachingFormAdaptation']} for id,v in ordered.items()}
 (ROOT/'src/data/oasis/coastalBoatyardWords.js').write_text('// Exact local noun selections, unregistered and pending qualified/native review.\nexport const COASTAL_BOATYARD_WORDS='+json.dumps(words,ensure_ascii=False,indent=2)+';\n')
 print(json.dumps({'words':24,'sourceSha256':digest.hexdigest(),'regionalRemaining':92}))
if __name__=='__main__':main()
