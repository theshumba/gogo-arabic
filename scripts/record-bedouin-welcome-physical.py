"""Record guarded Camp groundwork and source views. No playable Camp or browser claim."""
from pathlib import Path
import hashlib,json,re,subprocess,sys
root=Path(__file__).resolve().parents[1]
test_log,test_handle,build_log,build_handle,render_log=sys.argv[1:]
digest=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
tests=Path(test_log).read_text();build=Path(build_log).read_text();render=Path(render_log).read_text()
files=int(re.search(r'Test Files\s+(\d+) passed \(\1\)',tests).group(1))
checks=int(re.search(r'Tests\s+(\d+) passed \(\1\)',tests).group(1))
assert 'Rendered 21 opening stills' in render
build_id=re.search(r'precache: 4024 files, build ([0-9a-f]{12})',build).group(1)
prior=json.loads(Path('/tmp/gogo-before-bedouin-construction-media.json').read_text())
changed=[p for p,h in prior.items() if not (root/p).is_file() or digest(root/p)!=h]
assert len(prior)==2979 and not changed,changed
base=json.loads((root/'public/assets/opening/placements.json').read_text())
assert len(base['maps'])==152 and len(base['peopleRows'])==137 and len(base['assets'])==778
assert not set(['welcomecircle','tentlane','hosttent','guesttent','supplytent','meetingshelter'])&set(base['maps'])
out=root/'docs/stills-bedouin-welcome-state'
views=json.loads((out/'things.json').read_text())['screens'];assert len(views)==21
images={str(p.relative_to(root)):digest(p) for p in sorted((out/'png').glob('*.png'))};assert len(images)==21
old_views=list((root/'docs/stills-bedouin-welcome-study/png').glob('*.png'))+list((root/'docs/stills-bedouin-welcome-study/full/png').glob('*.png'))
assert len(old_views)==45
for p in old_views:
 assert subprocess.check_output(['git','show','HEAD:'+str(p.relative_to(root))],cwd=root)==p.read_bytes(),p
proof=json.loads(Path('/tmp/gogo-bedouin-welcome-physical-construction.json').read_text())
assert len(proof['constructionStates'])==7 and set(proof['variants'])=={'rania','munira'}
for variant in proof['variants'].values():assert variant['workerSteps']>60 and variant['workerWarps']==4 and variant['chosenGuestOnly'] and variant['makerReturnedHome']
migration=json.loads(Path('/tmp/gogo-bedouin-welcome-backup-migration.json').read_text())
for p,h in migration['sourceHashes'].items():assert digest(root/p)==h,p
sources=[
 'src/data/oasis/bedouinWelcome.js','src/data/oasis/bedouinWelcomeWork.js','src/data/oasis/bedouinWelcomePlaces.js','src/data/oasis/bedouinWelcomeCurriculum.js','src/data/oasis/bedouinWelcomeCommands.js','src/data/oasis/bedouinWelcomeProjection.js',
 'src/game/systems/BedouinWelcomeWorkers.js','src/game/scenes/OpeningScene.js','src/data/opening/placements.js','src/store/slices/oasisJourneySlice.js',
 'src/data/__tests__/bedouinWelcomeCommands.test.js','src/game/scenes/__tests__/OpeningScene.bedouinWelcome.test.js','src/store/slices/__tests__/bedouinWelcomeSave.test.js',
 'scripts/exercise-bedouin-welcome-physical.mjs','scripts/study-bedouin-welcome-state.py','scripts/record-bedouin-welcome-physical.py','docs/stills/opening.py',
]
evidence={
 'status':'guarded physical controller, saved-state projection and dormant scene hooks; Camp remains unregistered and unreachable',
 'sourceCheckpoint':subprocess.check_output(['git','rev-parse','HEAD'],cwd=root,text=True).strip(),'sourceHashes':{p:digest(root/p) for p in sources},
 'physicalCommands':{'actualFarmlandMasterAndFourthPageRequired':True,'nearCurrentPersonAndSupportedObject':True,'taughtPrimaryModalityRequired':True,'optionalFamiliarWritingRequiresReadTeaching':True,'rawWrittenInputDiscarded':True,'workerStepsAndAuthoredDoorwaysOnly':True,'savedAndLivePlayerWorkerReservations':True,'pausedClockAndFrozenHiddenPageHeld':True,'authoritativeSequentialWorkClockAndBackwardRebase':True,'staleResetMotionDropped':True,'noSpeakingOrFSRSCredit':True},
 'sceneIntegration':{'controllerHookAndNativeFrameProjectionPresent':True,'controllerConstructedOnlyWhenAllSixPlacesRegistered':True,'normalControllerRequiresMasterAndFourthPage':True,'runtimeRegistration':False,'sceneHarnessUsesMockedPhaserAndRealConstructionCompiler':True,'seatedFlagMeansReservedMatArrival':True,'distinctSeatedPostureStillPending':True},
 'constructionExercise':proof,'render':{'views':21,'inspectedByAgent':True,'ownerApproval':False,'imageHashes':images,'metadataHash':digest(out/'things.json'),'logHash':digest(Path(render_log))},
 'tests':{'files':files,'checks':checks,'terminalHandle':test_handle,'exitCode':0,'logHash':digest(Path(test_log)),'earlierInitialFailures':'three harness failures, missing final choice model practice and incorrect backup return shape; corrected and rerun'},
 'build':{'id':build_id,'precacheFiles':4024,'terminalHandle':build_handle,'exitCode':0,'logHash':digest(Path(build_log)),'existingLargeChunkWarnings':True},
 'priorActualFourPageBackupMigration':migration,
 'production':{'places':152,'castRows':137,'artEntries':778,'registeredWords':343,'developmentModels':813,'districtTrials':24,'mastersAndPages':4,'earlierMediaAndMainStillsCompared':2979,'changed':changed,'earlierMainStillsRetained':856,'earlierConstructionViewsRetained':45,'mainStillsNotRerenderedThisCheckpoint':True},
 'browserJourneysThisCheckpoint':0,'nativeReview':False,'releaseReady':False,
 'unfinished':['register six places and seven cast rows; generate native art/ground and contextual teaching/model audio','player conversation and voice controls; strict district trial and remembered opening facts','actual guarded Farmland arrival and return; isolated owner demo travel/moments/reset','public and all three normal same-profile Firefox Camp journeys','distinct sitting/work poses and fuller regional life','qualified language/recording/scene review and full-game promise'],
}
path=root/'docs/complete-game/bedouin-welcome-physical-evidence.json';path.write_text(json.dumps(evidence,ensure_ascii=False,indent=2)+'\n')
print('Recorded guarded Camp controller, 21 saved-state views and preserved prior media/backups. No Camp browser journey.')
