"""Record standalone controller evidence separately from historical construction."""
from pathlib import Path
from PIL import Image
import argparse,hashlib,json,re,subprocess
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'docs/stills-bedouin-herds-state-study'
def sha(path):return hashlib.sha256(Path(path).read_bytes()).hexdigest()
def write(path,data,preserve=False):
    path=ROOT/path;text=json.dumps(data,ensure_ascii=False,indent=2)+'\n'
    if preserve:
        for literal in re.findall(r'"(?:\\.|[^"\\])*"',path.read_text()):
            if '\\u' in literal:text=text.replace(json.dumps(json.loads(literal),ensure_ascii=False),literal)
    path.write_text(text)

parser=argparse.ArgumentParser()
for name in ('baseline','build-handle','main-render-handle','test-handle','study-handle'):parser.add_argument('--'+name,required=True)
args=parser.parse_args()
baseline=json.loads(Path(args.baseline).read_text());changed=[p for p,h in baseline.items() if not (ROOT/p).is_file() or sha(ROOT/p)!=h];assert not changed,changed
result=json.loads((OUT/'resolved.json').read_text());data=result['data'];assert len(data['maps'])==6 and len(result['states'])==20
production=json.loads((ROOT/'public/assets/opening/placements.json').read_text());assert len(production['maps'])==158 and not set(data['maps'])&set(production['maps'])
old=Image.open(ROOT/'public/assets/opening/people.png').convert('RGBA');study=Image.open(OUT/'assets/people.png').convert('RGBA')
assert len(production['peopleRows'])==144 and len(data['peopleRows'])==150 and study.crop((0,0,old.width,old.height)).tobytes()==old.tobytes()
bundle=Image.open(OUT/'assets/camp-herds-held-feed.png').convert('RGBA');rack=Image.open(OUT/'assets/camp-herds-feed-rack-full.png').convert('RGBA')
assert bundle.size==(13,16) and bundle.tobytes()==rack.crop((2,2,15,18)).tobytes()
images=sorted((OUT/'png').glob('*.png'))+sorted((OUT/'full/png').glob('*.png'))+[OUT/'camel-cells.png',OUT/'feed-grips.png'];assert len(images)==68
screens=json.loads((OUT/'things.json').read_text())['screens'];assert len(screens)==66
assert sum(any(t['kind']=='camp-herds-held-feed' for t in s['things']) for s in screens.values())==24
branches={}
for id,b in result['branches'].items():
    s=b['final'];assert s['reported'] and s['stock']=={'feed':3,'water':1} and s['progress']==77 and s['waterProgress']==2
    assert b['correctReplies']==21 and b['repetitions']==4 and b['familiarWritten']==4 and len(b['restores'])==7
    assert any(r['progress']==51 and r['reason']=='members in two places' for r in b['restores'])
    previous=None;crossings=[]
    for row in b['trace']:
        entities=[{'id':'herder',**row['herder']},*row['animals']]
        if previous:
            for p in entities:
                before=next(n for n in previous if n['id']==p['id'])
                if before['map']!=p['map']:crossings.append({'id':p['id'],'progress':row['progress'],'from':{k:before[k] for k in ('map','x','y','dir')},'to':{k:p[k] for k in ('map','x','y','dir')}})
        previous=entities
    animal_crossings=[c for c in crossings if c['id']!='herder'];assert [c['progress'] for c in animal_crossings]==[51,57]
    branches[id]={'ticksAt50ms':b['ticks'],'changedRecords':len(b['trace']),'traceSha256':hashlib.sha256(json.dumps(b['trace'],sort_keys=True).encode()).hexdigest(),'restores':b['restores'],'crossings':crossings,'correctReplies':21,'repetitions':4,'familiarWritten':4,'unselectedGroupUnchanged':b['unselectedGroupUnchanged'],'final':s}
counts=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {NATIVE_WORDS} from './src/data/oasis/roadCurriculum.js';import {NATIVE_TRIALS} from './src/data/oasis/districtTrials.js';import {BEDOUIN_HERDS_LINES as lines} from './src/data/oasis/bedouinHerds.js';import {BEDOUIN_HERDS_WORDS as words,BEDOUIN_HERDS_DISTRICT as district} from './src/data/oasis/bedouinHerdsCurriculum.js';const masters=Object.keys(NATIVE_TRIALS).filter(id=>id.endsWith('Master'));console.log(JSON.stringify({registeredWords:Object.keys(NATIVE_WORDS).length,registeredTrials:Object.keys(NATIVE_TRIALS).length-masters.length,masters:masters.length,modelCandidates:Object.keys(lines).length,candidateWords:Object.keys(words).length,districtWords:district.words.length}));"],cwd=ROOT,text=True));assert counts['modelCandidates']==40 and counts['candidateWords']==12 and counts['districtWords']==20
build=json.loads((ROOT/'dist/sw.js').read_text().splitlines()[0].removeprefix('self.__GOGO_BUILD__ = ').removesuffix(';'))
lexical_path='asset-library/data/arabic/kaikki-wiktionary/kaikki.org-dictionary-Arabic.jsonl'
raw=(ROOT/lexical_path).read_text().splitlines(keepends=True)[2561];r=json.loads(raw)
feminine=next(f for f in r['forms'] if f.get('form')=='الرَّاعِيَةَ');assert set(['definite','feminine','accusative','singular']).issubset(feminine['tags'])
sources=['src/data/oasis/bedouinHerds.js','src/data/oasis/bedouinHerdsPlaces.js','src/data/oasis/bedouinHerdsWork.js','src/data/oasis/bedouinHerdsCommands.js','src/data/oasis/bedouinHerdsProjection.js','src/data/oasis/bedouinHerdsCurriculum.js','src/game/systems/BedouinHerdsWorkers.js','src/game/systems/NativeGridWalker.js','src/data/__tests__/bedouinHerdsCommands.test.js','src/data/__tests__/bedouinHerdsConstruction.test.js','scripts/build-bedouin-herds-assets.py','scripts/resolve-bedouin-herds-states.mjs','scripts/study-bedouin-herds-state.py','scripts/record-bedouin-herds-work.py','docs/stills/opening.py','docs/stills/sprites.py','src/data/opening/placements.js','src/data/opening/audioModels.json','src/data/oasis/roadCurriculum.js','src/data/oasis/districtTrials.js','docs/complete-game/bedouin-herds-content-draft.json','docs/complete-game/bedouin-herds-work-groundwork.md']
evidence={
 'status':'standalone bounded conversations, escort controller and saved-position construction; unregistered and not playable',
 'nativeSquarePx':16,'castPx':[16,24],'camelCellPx':[48,32],'camelFeetSquares':[3,1],'studyArtEntries':24,'newStudyEntriesThisCheckpoint':7,
 'heldFeed':{'nativePx':[13,16],'source':'exact crop from the supported four-bundle rack','samePixels':True,'directions':4,'framesPerDirection':4,'inventoryScaling':False},
 'curriculum':counts,'registeredModels':len(json.loads((ROOT/'src/data/opening/audioModels.json').read_text())),
 'feminineHerderForm':{'source':lexical_path,'recordLine':2562,'recordSha256':hashlib.sha256(raw.encode()).hexdigest(),'inspectedForm':feminine,'wholeDialogueReview':'pending; an inspected noun form does not establish qualified phrase review'},
 'branches':branches,'fixtures':result['fixtures'],
 'study':{'ownedHandle':args.study_handle,'terminalExitCode':0,'savedStates':20,'sceneViews':66,'nativeBoards':2,'inspectedImages':68,'thingsHash':sha(OUT/'things.json'),'resolvedHash':sha(OUT/'resolved.json'),'registeredCastRows':144,'studyCastRows':150,'earlierCastPixelsUnchanged':True,'phoneScope':'The camera follows the active front camel and guide; a back camel may be outside its view. Actual coordinates and split-world views prove animal conservation.'},
 'tests':{'passed':83,'filesPassed':10,'newStoryControllerChecks':13,'ownedHandle':args.test_handle,'terminalExitCode':0,'fullRegressionRerun':False},
 'pagesBuild':{'version':build['version'],'precacheFiles':len(build['files']),'ownedHandle':args.build_handle,'terminalExitCode':0},
 'mainStills':{'views':901,'ownedHandle':args.main_render_handle,'terminalExitCode':0,'comparedPreviousFiles':len(baseline),'changed':changed,'scope':'direct prior opening media/manifests and all 901 main PNGs'},
 'sourceHashes':{p:sha(ROOT/p) for p in sources},'inspectedImageHashes':{str(p.relative_to(ROOT)):sha(p) for p in images},
 'historicalConstruction':'bedouin-herds-construction-evidence.json remains an earlier source snapshot; it is not rewritten',
 'parentSaveIntegration':False,'runtimeRegistration':False,'newTeachingOrTrial':False,'newAudio':False,'herdsBrowserJourneys':0,
 'humanSceneReview':'not inferred; owner records and jar circle untouched','nativeLanguageReview':'pending','learnerOrSpeakingOutcome':False,'releaseReady':False,
}
path='docs/complete-game/bedouin-herds-work-evidence.json';write(path,evidence)
coverage_path='docs/complete-game/coverage.json';coverage=json.loads((ROOT/coverage_path).read_text())
groundwork={'storySource':'src/data/oasis/bedouinHerds.js','controllerSource':'src/game/systems/BedouinHerdsWorkers.js','evidence':path,'sourceScenes':6,'runtimeRegisteredScenes':0,'physicalControllerPresent':True,'parentSaveIntegrated':False,'sceneViews':66,'nativeBoards':2,'studyArtEntries':24,'modelCandidates':40,'candidateWords':12,'knownReuses':8,'turns':21,'repetitions':4,'familiarWritten':4,'branchesExercised':2,'restoresPerBranch':7,'browserJourneys':0,'humanReview':'pending','releaseReady':False}
coverage['opening']['bedouinHerdsWorkGroundwork']=groundwork
next(w for w in coverage['worlds'] if w['id']=='bedouin_camp')['nativeHerdsWorkGroundwork']=groundwork.copy();write(coverage_path,coverage,True)
route_path='docs/complete-game/route-plan.json';route=json.loads((ROOT/route_path).read_text());before_counts=route['counts'].copy()
scene_ids={m['mapId'] for m in data['maps'].values()}
for m in route['maps']:
    if m['id'] in scene_ids:m.update(status='native-unregistered-story-and-controller-groundwork',workGroundworkEvidence=path)
story=next(s for s in route['storyDependencies'] if s['id']=='bedouin_camp:herds:story');story.update(status='native-unregistered-story-and-controller-groundwork',workGroundworkEvidence=path,physicalControllerPresent=True,parentSaveIntegrated=False,runtimeConnected=False,modelCandidates=40,releaseReady=False)
assert route['counts']==before_counts;write(route_path,route,True)
print(json.dumps({'standaloneBranches':2,'restores':14,'inspectedImages':68,'registeredHerdsPlaces':0,'affectedTests':83,'unchangedPreviousFiles':len(baseline),'productionBuild':build['version'],'releaseReady':False}))
