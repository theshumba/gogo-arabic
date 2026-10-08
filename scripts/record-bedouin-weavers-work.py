"""Checkpoint actual isolated work; preserve earlier media and owner records."""
from pathlib import Path
from PIL import Image
import argparse,hashlib,json,re
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'docs/stills-bedouin-weavers-state-study'
def sha(path):return hashlib.sha256(Path(path).read_bytes()).hexdigest()
def write(path,data,preserve=False):
    path=ROOT/path;text=json.dumps(data,ensure_ascii=False,indent=2)+'\n'
    if preserve:
        for literal in re.findall(r'"(?:\\.|[^"\\])*"',path.read_text()):
            if '\\u' in literal:text=text.replace(json.dumps(json.loads(literal),ensure_ascii=False),literal)
    path.write_text(text)
parser=argparse.ArgumentParser();parser.add_argument('--baseline',required=True);parser.add_argument('--render-handle',required=True);parser.add_argument('--test-handle',required=True);parser.add_argument('--tests',required=True);args=parser.parse_args()
baseline=json.loads(Path(args.baseline).read_text());changed=[p for p,h in baseline.items() if not (ROOT/p).is_file() or sha(ROOT/p)!=h];assert len(baseline)==3414 and not changed,changed
result=json.loads((OUT/'resolved.json').read_text());tests=json.loads(Path(args.tests).read_text())
assert tests['numFailedTests']==0 and tests['numPassedTests']==37 and len(tests['testResults'])==3
assert len(result['states'])==23 and all(b['state']['oasisJourney']['campWeavers']['work']['reported'] for b in result['branches'].values())
production=json.loads((ROOT/'public/assets/opening/placements.json').read_text());assert len(production['maps'])==164 and len(production['peopleRows'])==150
assert not set(result['data']['maps'])&set(production['maps']);assert len(result['data']['peopleRows'])==156
old=Image.open(ROOT/'public/assets/opening/people.png').convert('RGBA');people=Image.open(OUT/'assets/people.png').convert('RGBA');assert people.crop((0,0,256,old.height)).tobytes()==old.tobytes()
historical=json.loads((ROOT/'docs/stills-bedouin-weavers-study/placements.json').read_text())
old_art=[k for k in historical['assets'] if k.startswith('camp-weavers-')];assert len(old_art)==31
for key in old_art:assert sha(OUT/'assets'/(key+'.png'))==sha(ROOT/'docs/stills-bedouin-weavers-study/assets'/(key+'.png'))
new_art={k:v for k,v in result['data']['assets'].items() if k.startswith('camp-weavers-')};assert len(new_art)==42
for key,meta in new_art.items():
    art=Image.open(OUT/'assets'/(key+'.png'));assert art.size==(meta['w'],meta['h']) and art.getbbox(),key
images=sorted(list((OUT/'png').glob('*.png'))+list(OUT.glob('*.png')));assert len(images)==76
sources=['src/data/oasis/bedouinWeaversPlaces.js','src/data/oasis/bedouinWeaversWork.js','src/data/oasis/bedouinWeaversWorkCommands.js','src/data/oasis/bedouinWeaversProjection.js','src/game/systems/BedouinWeaversWorkers.js','scripts/build-bedouin-weavers-assets.py','scripts/resolve-bedouin-weavers-work.mjs','scripts/study-bedouin-weavers-work.py','scripts/record-bedouin-weavers-work.py','src/data/__tests__/bedouinWeaversWork.test.js','src/data/__tests__/bedouinWeaversConstruction.test.js','docs/stills/sprites.py','docs/stills/opening.py','src/data/opening/placements.js','src/data/oasis/roadCurriculum.js','src/data/oasis/districtTrials.js','src/data/opening/audioModels.json','docs/complete-game/bedouin-weavers-work-groundwork.md']
evidence_path='docs/complete-game/bedouin-weavers-work-evidence.json'
evidence={'status':'actual isolated supply, loom, drying and return controller; unregistered and not playable',
 'runtimeRegisteredScenes':164,'registeredWeaversScenes':0,'studyScenes':6,'sourceScenesIncludingConstruction':170,'registeredCastRows':150,'studyCastRows':156,'earlierCastPixelsUnchanged':True,'studyArtEntries':42,'newWorkArtEntries':11,'oldConstructionArtEntriesPreserved':31,
 'savedWorkStates':23,'sceneViews':69,'nativeBoards':7,'inspectedImages':76,'inspectionMethod':'All phone views plus laptop/monitor contact views, and seven native pose/cargo boards; agent inspection only',
 'physicalWork':{'clock':'twelve distinct local weave minutes, four drying minutes, at most one increment per current minute','stripes':{'material':'wool','bundles':2,'colour':'blue','finalStock':{'wool':0,'cotton':2,'red':2,'blue':1}},'checks':{'material':'cotton','bundles':1,'colour':'red','finalStock':{'wool':2,'cotton':1,'red':1,'blue':2}},'return':'inspect actual dry frame, maker carries it to court, walks to coordinator, separate player report, walks home','makerConservedAcrossAllProjectedScenes':True,'nativeExactRackCrops':True,'workFrames':4,'walkingGripEntries':16,'allCargoClearsFeet':True},
 'branches':{k:{'ticks':b['ticks'],'restoreCount':b['restores'],'acceptedEvents':len(b['trace']),'final':b['state']['oasisJourney']['campWeavers']['work']} for k,b in result['branches'].items()},
 'fixtures':{'order':'variant and agreed=true; no actual conversation yet','earlierStory':'Camp Welcome/Herds passed and Farmland page fixture','player':'explicit clear approaches and camera positions; no player movement or interaction UI proof','clock':'explicit local minute advances; no real-time duration claim','reload':'JSON round trips through leaf validator and controller recreation, including half-step test; no parent save integration','speakingOrLearningEvidence':False},
 'render':{'ownedHandle':args.render_handle,'terminalExitCode':0,'sharedCompilerAndRenderer':True,'mainCollectionRerun':False},
 'tests':{'ownedHandle':args.test_handle,'terminalExitCode':0,'passed':37,'filesPassed':3,'weaversConstruction':11,'weaversWork':13,'existingHerdsCommands':13,'fullRegressionRerun':False},
 'preservation':{'comparedFiles':3414,'baselineSha256':sha(args.baseline),'scope':'opening production media, all 967 main views, 25 original views, owner Stillroom records/crops and previous Weavers construction output','scopeCounts':{prefix:sum(p.startswith(prefix) for p in baseline) for prefix in ['public/assets/opening/','docs/stills-complete-opening/png/','docs/stills/png/','docs/review-tool/data/','docs/stills-bedouin-weavers-study/']},'changed':changed,'productionBuildRerun':False,'browserRerun':False},
 'correctedFailures':['Placement parity initially compared array order; cord coordinates and depth match shared compiler when compared by authored values','Native builder initially matched pull cord as a staged loom; exact cord branch restored','Initial held cloth extended below feet; all sixteen grips raised to y=5 and rerendered'],
 'sourceHashes':{p:sha(ROOT/p) for p in sources},'inspectedImageHashes':{str(p.relative_to(ROOT)):sha(p) for p in images},'resolvedHash':sha(OUT/'resolved.json'),'thingsHash':sha(OUT/'things.json'),
 'ownerRecordsUntouched':True,'ownerSceneReview':'not inferred','languageReview':'pending','audio':'not-authored','storyLearningParentSaveDemo':'not-integrated','releaseReady':False}
write(evidence_path,evidence)
summary={'source':'src/game/systems/BedouinWeaversWorkers.js','evidence':evidence_path,'physicalControllerPresent':True,'runtimeConnected':False,'registeredScenes':0,'savedWorkStates':23,'sceneViews':69,'nativeBoards':7,'studyArtEntries':42,'oldArtEntriesPreserved':31,'normalBrowserJourneys':0,'demoBrowserJourneys':0,'languageReview':'pending','ownerReview':'not inferred','releaseReady':False}
path='docs/complete-game/coverage.json';coverage=json.loads((ROOT/path).read_text());coverage['opening']['bedouinWeaversWork']=summary.copy()
camp=next(w for w in coverage['worlds'] if w['id']=='bedouin_camp');camp['nativeWeaversWork']=summary.copy();write(path,coverage,True)
path='docs/complete-game/route-plan.json';route=json.loads((ROOT/path).read_text());counts=route['counts'].copy()
for scene in route['maps']:
    if scene.get('districtId')=='bedouin_camp:weavers':scene['workEvidence']=evidence_path
story=next(s for s in route['storyDependencies'] if s['id']=='bedouin_camp:weavers:story');story.update(status='native-unregistered-construction-physical-work-and-lexical-groundwork',workEvidence=evidence_path,physicalControllerPresent=True,runtimeConnected=False)
assert route['counts']==counts;write(path,route,True)
print(json.dumps({'workBranches':2,'inspectedImages':76,'passedTests':37,'unchangedComparedFiles':3414,'registeredWeaversScenes':0,'releaseReady':False}))
