"""Record isolated story/curriculum and agent scene inspection without inventing player evidence."""
from pathlib import Path
from PIL import Image
import argparse,hashlib,json,re,subprocess
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'docs/stills-bedouin-weavers-story-study'
def sha(path):return hashlib.sha256(Path(path).read_bytes()).hexdigest()
def write(path,data,preserve=False):
    path=ROOT/path;text=json.dumps(data,ensure_ascii=False,indent=2)+'\n'
    if preserve:
        for literal in re.findall(r'"(?:\\.|[^"\\])*"',path.read_text()):
            if '\\u' in literal:text=text.replace(json.dumps(json.loads(literal),ensure_ascii=False),literal)
    path.write_text(text)
parser=argparse.ArgumentParser();parser.add_argument('--baseline',required=True);parser.add_argument('--render-handle',required=True);parser.add_argument('--test-handle',required=True);parser.add_argument('--tests',required=True);args=parser.parse_args()
baseline=json.loads(Path(args.baseline).read_text());changed=[p for p,h in baseline.items() if not (ROOT/p).is_file() or sha(ROOT/p)!=h];assert len(baseline)==3553 and not changed,changed
result=json.loads((OUT/'resolved.json').read_text());tests=json.loads(Path(args.tests).read_text());assert tests['numFailedTests']==0 and tests['numPassedTests']==55 and len(tests['testResults'])==4
production=json.loads((ROOT/'public/assets/opening/placements.json').read_text());assert len(production['maps'])==164 and len(production['peopleRows'])==150
assert len(result['states'])==12 and len(result['branches'])==8 and not set(result['data']['maps'])&set(production['maps'])
for id,b in result['branches'].items():
    assert b['final']['phase']=='reported' and len(b['final']['readings'])==5 and len(b['final']['returns'])==6
    if id.startswith('demo-'):assert not b['final']['attempts'] and not b['final']['practised']
    else:assert b['correctReplies']==25 and b['writtenReplies']==(0 if id.startswith('beginner') else 6) and b['wrongReplies']==6 and b['repetitions']==5 and b['earlierRevisionAttempts']==2
old_art=[p for p in (ROOT/'docs/stills-bedouin-weavers-state-study/assets').glob('camp-weavers-*.png')];assert len(old_art)==42
for path in old_art:assert sha(path)==sha(OUT/'assets'/path.name)
old=Image.open(ROOT/'public/assets/opening/people.png').convert('RGBA');people=Image.open(OUT/'assets/people.png').convert('RGBA');assert people.crop((0,0,256,old.height)).tobytes()==old.tobytes()
art={k:m for k,m in result['data']['assets'].items() if k.startswith('camp-weavers-')};assert len(art)==52
for key,meta in art.items():assert Image.open(OUT/'assets'/(key+'.png')).size==(meta['w'],meta['h'])
images=sorted(list((OUT/'png').glob('*.png'))+list(OUT.glob('*.png')));assert len(images)==39
language=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {BEDOUIN_WEAVERS_WORDS as words,BEDOUIN_WEAVERS_DISTRICT as district,BEDOUIN_WEAVERS_STUDY as study} from './src/data/oasis/bedouinWeaversCurriculum.js';import {BEDOUIN_WEAVERS_LINES as models,bedouinWeaversConversation as conversation,bedouinWeaversReadings as readings,bedouinWeaversRequest as request} from './src/data/oasis/bedouinWeavers.js';const phases=['order-talk','pattern-talk','thread-talk','dyer-talk','weaver-talk','report-talk'];console.log(JSON.stringify({words,district,study,models,variants:Object.fromEntries(['stripes','checks'].map(variant=>[variant,{request:request({variant}),conversations:phases.map(phase=>conversation({variant,phase})),comparisons:readings({variant})}]))}));"],cwd=ROOT,text=True))
assert len(language['words'])==12 and len(language['models'])==47 and len(language['district']['words'])==20
review={'status':'unregistered authored language declarations; qualified review and audio pending','source':'docs/complete-game/bedouin-weavers-content-draft.json','sentenceProvenance':'original fictional fusha; not a quotation or native approval','audio':'not-authored','normalTeaching':'not-integrated',**language,'releaseReady':False}
write('docs/complete-game/bedouin-weavers-language-review.json',review)
sources=['src/data/oasis/boundedNativeDialogue.js','src/data/oasis/bedouinWeavers.js','src/data/oasis/bedouinWeaversCommands.js','src/data/oasis/bedouinWeaversCurriculum.js','src/data/oasis/bedouinWeaversPlaces.js','src/data/oasis/bedouinWeaversProjection.js','src/data/oasis/bedouinWeaversWork.js','src/data/oasis/bedouinWeaversWorkCommands.js','src/game/systems/BedouinWeaversWorkers.js','src/data/__tests__/bedouinWeaversStory.test.js','src/data/__tests__/bedouinWeaversConstruction.test.js','scripts/build-bedouin-weavers-assets.py','scripts/exercise-bedouin-weavers-story.mjs','scripts/study-bedouin-weavers-story.py','scripts/record-bedouin-weavers-story.py','docs/complete-game/bedouin-weavers-story-groundwork.md','docs/complete-game/bedouin-weavers-content-draft.json','docs/complete-game/bedouin-weavers-language-review.json','src/data/oasis/roadCurriculum.js','src/data/oasis/districtTrials.js','src/data/opening/audioModels.json','src/data/opening/placements.js','docs/stills/opening.py']
path='docs/complete-game/bedouin-weavers-story-evidence.json'
evidence={'status':'isolated bounded story and actual worker source exercise; not registered or playable','sourceScenesIncludingConstruction':170,'runtimeRegisteredScenes':164,'registeredWeaversScenes':0,'registeredDefinitionsAdded':0,'registeredModelsAdded':0,'registeredAudioAdded':0,'registeredTrialsAdded':0,'parentSaveFieldsAdded':0,'lexicalDeclarations':12,'knownReuses':8,'originalAuthoredModels':47,'languageReviewBundle':'docs/complete-game/bedouin-weavers-language-review.json','exactRetainedLexicalRecordsRechecked':12,'dictionarySha256':sha(ROOT/json.loads((ROOT/'docs/complete-game/bedouin-weavers-content-draft.json').read_text())['source']),
 'story':{'conversations':6,'correctRepliesPerNormalBranch':25,'requiredReplays':5,'familiarWrites':{'reader':6,'letters':6,'beginner':0},'comparisons':5,'rememberedReturns':6,'changeUnstartedOrder':True,'attemptBound':64,'oldDesignRevisionRetained':True,'staleCallbacksRejected':True,'rawInputOrSpeakingScoresSaved':False,'workerTripUsesActualCanonicalStoryAgreement':True,'finalReportRequiresConversationAndActualReturn':True},
 'branches':{k:{**{field:value for field,value in b.items() if field not in ['final','restores']},'restoreCount':len(b['restores'])} for k,b in result['branches'].items()},
 'fixtures':result['fixtures'],'learnerSpeakingDurationOrRetentionOutcome':False,'normalWordsOrStrengthProduced':False,'normalTrialPerformed':False,'parentSaveOrBackupPerformed':False,
 'art':{'studyEntries':52,'newOrderEntries':10,'olderStudyEntriesPreserved':42,'earlierCastPixelsUnchanged':True,'orderDifference':'narrow cotton checks, wider coarse wool stripes; fixed native working footprints','sceneStates':12,'sceneViews':36,'nativeBoards':3,'inspectedImages':39,'inspection':'all phone views and laptop/monitor contact views, plus native atlas and two sixteen-grip boards; agent inspection only'},
 'render':{'ownedHandle':args.render_handle,'terminalExitCode':0,'sharedCompilerAndRenderer':True},'tests':{'ownedHandle':args.test_handle,'terminalExitCode':0,'passed':55,'filesPassed':4,'newStoryChecks':18,'constructionChecks':11,'workChecks':13,'existingHerdsCommandChecks':13,'fullRegressionRerun':False},
 'preservation':{'comparedFiles':3553,'changed':changed,'baselineSha256':sha(args.baseline),'scope':'production opening media, 967 main views, 25 original stills, owner records and both earlier Weavers studies','productionBuildRerun':False,'mainRenderRerun':False,'browserRerun':False,'ownerRecordsUntouched':True},
 'correctedFailures':['Initial test expected only the prior correct reply; the intentionally wrong reply is also retained, so old revision correctly contains two attempts'],
 'sourceHashes':{p:sha(ROOT/p) for p in sources},'inspectedImageHashes':{str(p.relative_to(ROOT)):sha(p) for p in images},'resolvedHash':sha(OUT/'resolved.json'),'thingsHash':sha(OUT/'things.json'),'ownerSceneReview':'not inferred','qualifiedLanguageVoiceReview':'pending','releaseReady':False}
write(path,evidence)
summary={'source':'src/data/oasis/bedouinWeavers.js','evidence':path,'runtimeConnected':False,'sourceConversations':6,'sourceCorrectReplies':25,'comparisons':5,'rememberedReturns':6,'lexicalDeclarations':12,'knownReuses':8,'originalModels':47,'studyArtEntries':52,'sceneViews':36,'nativeBoards':3,'sourceProfiles':['reader','letters','beginner','demo'],'normalBrowserJourneys':0,'demoBrowserJourneys':0,'qualifiedReview':'pending','releaseReady':False}
coverage_path='docs/complete-game/coverage.json';coverage=json.loads((ROOT/coverage_path).read_text());coverage['opening']['bedouinWeaversStory']=summary.copy();next(w for w in coverage['worlds'] if w['id']=='bedouin_camp')['nativeWeaversStory']=summary.copy();write(coverage_path,coverage,True)
route_path='docs/complete-game/route-plan.json';route=json.loads((ROOT/route_path).read_text());counts=route['counts'].copy()
for m in route['maps']:
    if m.get('districtId')=='bedouin_camp:weavers':m['storyEvidence']=path
next(s for s in route['storyDependencies'] if s['id']=='bedouin_camp:weavers:story').update(status='native-unregistered-story-work-curriculum',storyEvidence=path,sourceConversations=6,originalModels=47,sourceCorrectReplies=25,runtimeConnected=False)
assert route['counts']==counts;write(route_path,route,True)
print(json.dumps({'sourceBranches':8,'passedTests':55,'inspectedImages':39,'oldFilesPreserved':3553,'registeredWeaversScenes':0,'releaseReady':False}))
