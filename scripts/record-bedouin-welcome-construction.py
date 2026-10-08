"""Record terminal construction/build checks without claiming a playable Camp journey."""
from pathlib import Path
import hashlib,json,re,subprocess,sys
root=Path(__file__).resolve().parents[1]
def digest(path):return hashlib.sha256(path.read_bytes()).hexdigest()
test_log,test_handle,build_log,build_handle,main_log,main_handle,study_log=sys.argv[1:]
tests=Path(test_log).read_text();build=Path(build_log).read_text();main=Path(main_log).read_text();study=Path(study_log).read_text()
assert '129 passed (129)' in tests and '2484 passed (2484)' in tests
assert 'Rendered 856 opening stills' in main and 'Rendered 39 opening stills' in study
build_id=re.search(r'precache: 4024 files, build ([0-9a-f]{12})',build).group(1)
old=json.loads(Path('/tmp/gogo-before-bedouin-construction-media.json').read_text())
changed=[p for p,h in old.items() if not (root/p).is_file() or digest(root/p)!=h]
assert len(old)==2979 and not changed,changed
base=json.loads((root/'public/assets/opening/placements.json').read_text())
study_dir=root/'docs/stills-bedouin-welcome-study'
construction=json.loads((study_dir/'placements.json').read_text())
views={**json.loads((study_dir/'things.json').read_text())['screens'],**json.loads((study_dir/'full/things.json').read_text())['screens']}
assert len(views)==45
for view in ['phone','laptop','monitor']:
 assert (study_dir/'png'/('meetingshelter-'+view+'.png')).read_bytes()==(study_dir/'png'/('camp-shade-loose-'+view+'.png')).read_bytes()
sources=['src/data/oasis/bedouinWelcomePlaces.js','src/data/oasis/bedouinWelcomeCurriculum.js','src/data/oasis/bedouinWelcome.js','src/data/oasis/bedouinWelcomeWork.js','src/data/__tests__/bedouinWelcomePlaces.test.js','src/data/__tests__/bedouinWelcome.test.js','src/store/slices/__tests__/bedouinWelcomeSave.test.js','src/data/oasis/journey.js','src/store/slices/oasisJourneySlice.js','src/data/opening/placements.js','docs/stills/opening.py','docs/stills/sprites.py','scripts/build-bedouin-welcome-assets.py','scripts/study-bedouin-welcome.py','scripts/check-bedouin-welcome-backups.mjs','scripts/record-bedouin-welcome-construction.py','docs/complete-game/bedouin-welcome-content-draft.json','public/assets/kenmi/militarycamp/military-tents.png']
changed_views=[];unchanged_views=[]
for folder in [study_dir/'png',study_dir/'full/png']:
 for path in sorted(folder.glob('*.png')):
  prior=subprocess.run(['git','show','HEAD:'+str(path.relative_to(root))],cwd=root,capture_output=True)
  (changed_views if prior.returncode or prior.stdout!=path.read_bytes() else unchanged_views).append(str(path.relative_to(study_dir)))
assert len(changed_views)==31 and len(unchanged_views)==14
migration=json.loads(Path('/tmp/gogo-bedouin-welcome-backup-migration.json').read_text())
assert set(migration['profiles'])=={'reader','letters','beginner'}
for p,h in migration['sourceHashes'].items():assert digest(root/p)==h,p
evidence=json.loads((root/'docs/complete-game/bedouin-welcome-construction-evidence.json').read_text())
evidence.update({
 'sourceCheckpoint':subprocess.check_output(['git','rev-parse','HEAD'],cwd=root,text=True).strip(),
 'sourceHashes':{p:digest(root/p) for p in sources},
 'productionBuild':{'id':build_id,'precacheFiles':4024,'terminalHandle':build_handle,'exitCode':0,'logHash':digest(Path(build_log))},
 'tests':{'files':129,'checks':2484,'terminalHandle':test_handle,'exitCode':0,'logHash':digest(Path(test_log))},
 'productionStills':{'count':856,'terminalHandle':main_handle,'exitCode':0,'logHash':digest(Path(main_log))},
 'constructionRender':{'count':45,'exitCode':0,'logHash':digest(Path(study_log)),'inspectedByAgent':True,'newOrChangedViewsInspected':changed_views,'unchangedEarlierInspectedViews':unchanged_views,'identicalLooseAndBaseViews':True,'ownerApproval':False},
 'productionMediaComparison':{'checked':len(old),'changed':changed,'baselineHash':digest(Path('/tmp/gogo-before-bedouin-construction-media.json'))},
 'productionTotals':{'places':len(base['maps']),'castRows':len(base['peopleRows']),'artEntries':len(base['assets']),'developmentModels':len(json.loads((root/'src/data/opening/audioModels.json').read_text())),'registeredWords':343},
 'studyOnly':{'places':6,'castRows':len(construction['peopleRows']),'newWordCandidates':6,'unchangedReuses':14,'directedInternalPortals':12},
 'status':'unregistered scenes and tested additive story/save groundwork; no playable Camp registration or new browser journey',
 'storyGroundwork':{'leaf':'oasisJourney.campWelcome','originalModelCandidates':42,'correctConversationTurns':19,'actualReplayEventsRequired':4,'familiarWritingSteps':3,'supportedStudies':4,'selectedGuestVariants':2,'workerRoutesExercisedWithNativeGridWalkerInTests':True,'sceneWorkerLoopAndPhysicalCommandsWired':False,'sourceStateAndPublicBackupCodecOnly':True,'priorActualFourPageCheckpointMigration':migration},
 'unfinished':['runtime registration, actual scene worker/guest walks and physical command guards','player conversations, teaching and model audio','normal trial and isolated playable demo controls','actual guarded Farmland arrival and return','public and three normal Firefox journeys','qualified/native language and recording review','owner scene review','full regional life and full-game regression/human outcome assessment'],
 'releaseReady':False,
})
assert evidence['productionTotals']=={'places':152,'castRows':137,'artEntries':778,'developmentModels':813,'registeredWords':343}
path=root/'docs/complete-game/bedouin-welcome-construction-evidence.json';path.write_text(json.dumps(evidence,ensure_ascii=False,indent=2)+'\n')
print('Recorded six unconnected places, 45 source views, additive story/backups and unchanged production media; no Camp browser play claim.')
