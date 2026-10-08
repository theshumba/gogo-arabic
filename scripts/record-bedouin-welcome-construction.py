"""Record terminal construction/build checks without claiming a playable Camp journey."""
from pathlib import Path
import hashlib,json,re,subprocess,sys
root=Path(__file__).resolve().parents[1]
def digest(path):return hashlib.sha256(path.read_bytes()).hexdigest()
test_log,test_handle,build_log,build_handle,main_log,main_handle,study_log=sys.argv[1:]
tests=Path(test_log).read_text();build=Path(build_log).read_text();main=Path(main_log).read_text();study=Path(study_log).read_text()
assert '126 passed (126)' in tests and '2459 passed (2459)' in tests
assert 'Rendered 856 opening stills' in main and 'Rendered 27 opening stills' in study
build_id=re.search(r'precache: 4024 files, build ([0-9a-f]{12})',build).group(1)
old=json.loads(Path('/tmp/gogo-before-bedouin-construction-media.json').read_text())
changed=[p for p,h in old.items() if not (root/p).is_file() or digest(root/p)!=h]
assert len(old)==2979 and not changed,changed
base=json.loads((root/'public/assets/opening/placements.json').read_text())
study_dir=root/'docs/stills-bedouin-welcome-study'
construction=json.loads((study_dir/'placements.json').read_text())
views={**json.loads((study_dir/'things.json').read_text())['screens'],**json.loads((study_dir/'full/things.json').read_text())['screens']}
assert len(views)==33
for view in ['phone','laptop','monitor']:
 assert (study_dir/'png'/('meetingshelter-'+view+'.png')).read_bytes()==(study_dir/'png'/('camp-shade-loose-'+view+'.png')).read_bytes()
sources=['src/data/oasis/bedouinWelcomePlaces.js','src/data/oasis/bedouinWelcomeCurriculum.js','src/data/__tests__/bedouinWelcomePlaces.test.js','src/data/opening/placements.js','docs/stills/opening.py','docs/stills/sprites.py','scripts/build-bedouin-welcome-assets.py','scripts/study-bedouin-welcome.py','scripts/record-bedouin-welcome-construction.py','docs/complete-game/bedouin-welcome-content-draft.json','public/assets/kenmi/militarycamp/military-tents.png']
evidence=json.loads((root/'docs/complete-game/bedouin-welcome-construction-evidence.json').read_text())
evidence.update({
 'sourceCheckpoint':subprocess.check_output(['git','rev-parse','HEAD'],cwd=root,text=True).strip(),
 'sourceHashes':{p:digest(root/p) for p in sources},
 'productionBuild':{'id':build_id,'precacheFiles':4024,'terminalHandle':build_handle,'exitCode':0,'logHash':digest(Path(build_log))},
 'tests':{'files':126,'checks':2459,'terminalHandle':test_handle,'exitCode':0,'logHash':digest(Path(test_log))},
 'productionStills':{'count':856,'terminalHandle':main_handle,'exitCode':0,'logHash':digest(Path(main_log))},
 'constructionRender':{'count':33,'exitCode':0,'logHash':digest(Path(study_log)),'inspectedByAgent':True,'identicalLooseAndBaseViews':True,'ownerApproval':False},
 'productionMediaComparison':{'checked':len(old),'changed':changed,'baselineHash':digest(Path('/tmp/gogo-before-bedouin-construction-media.json'))},
 'productionTotals':{'places':len(base['maps']),'castRows':len(base['peopleRows']),'artEntries':len(base['assets']),'developmentModels':len(json.loads((root/'src/data/opening/audioModels.json').read_text())),'registeredWords':343},
 'studyOnly':{'places':6,'castRows':len(construction['peopleRows']),'newWordCandidates':6,'unchangedReuses':14,'directedInternalPortals':12},
 'unfinished':['outer stretches need purposeful scene detail before registration','welcome story state and actual worker/guest walks','dialogue and model audio','additive normal saves and isolated demo','actual Farmland arrival and district trial','public and three normal Firefox journeys','qualified/native language and recording review','owner scene review','full-game regression and human outcome assessment'],
 'releaseReady':False,
})
assert evidence['productionTotals']=={'places':152,'castRows':137,'artEntries':778,'developmentModels':813,'registeredWords':343}
path=root/'docs/complete-game/bedouin-welcome-construction-evidence.json';path.write_text(json.dumps(evidence,ensure_ascii=False,indent=2)+'\n')
print('Recorded six unconnected places, 33 source views and unchanged production media; no Camp play claim.')
