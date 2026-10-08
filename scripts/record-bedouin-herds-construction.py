"""Record isolated native construction, preserving the full route and existing player proofs."""
from pathlib import Path
from PIL import Image
import argparse,hashlib,json,re,subprocess
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'docs/stills-bedouin-herds-study'
def sha(path):return hashlib.sha256(Path(path).read_bytes()).hexdigest()
def write(path,data,preserve=False):
    path=ROOT/path;text=json.dumps(data,ensure_ascii=False,indent=2)+'\n'
    if preserve:
        for literal in re.findall(r'"(?:\\.|[^"\\])*"',path.read_text()):
            if '\\u' in literal:text=text.replace(json.dumps(json.loads(literal),ensure_ascii=False),literal)
    path.write_text(text)

args=argparse.ArgumentParser();args.add_argument('--baseline',required=True);args.add_argument('--build-handle',required=True);args.add_argument('--main-render-handle',required=True);args.add_argument('--test-handle',required=True);options=args.parse_args()
baseline=json.loads(Path(options.baseline).read_text());changed=[p for p,h in baseline.items() if not (ROOT/p).is_file() or sha(ROOT/p)!=h]
assert not changed,changed
data=json.loads((OUT/'placements.json').read_text());variants=json.loads((OUT/'variants.json').read_text());production=json.loads((ROOT/'public/assets/opening/placements.json').read_text())
assert len(data['maps'])==6 and len(production['maps'])==158
assert not set(data['maps'])&set(production['maps'])
assert len(production['peopleRows'])==144 and len(data['peopleRows'])==150
old=Image.open(ROOT/'public/assets/opening/people.png').convert('RGBA');study=Image.open(OUT/'assets/people.png').convert('RGBA')
assert study.crop((0,0,old.width,old.height)).tobytes()==old.tobytes()
for maps in variants.values():
    members=[o for m in maps.values() for o in m['interactions'] if o.get('herdMember')]
    assert len(members)==4 and len({o['id'] for o in members})==4
    assert all(o['w']==3 and o['h']==1 for o in members)
camel=Image.open(ROOT/'public/assets/kenmi/desert/animals/camel/camel-1.png').convert('RGBA');camel_checks={}
for key,meta in data['assets'].items():
    if not key.startswith('camp-herds-camel-'):continue
    x,y,w,h=meta['crop'];source=camel.crop((x,y,x+w,y+h));made=Image.open(OUT/'assets'/(key+'.png')).convert('RGBA')
    for xx in range(0,w,48):
        cell=source.crop((xx,0,xx+48,32))
        if meta['flipCells']:cell=cell.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
        assert cell.tobytes()==made.crop((xx,0,xx+48,32)).tobytes(),key
    camel_checks[key]={'nativeCellPx':[48,32],'frames':w//48,'sourceRow':y//32,'wholeCellFlip':meta['flipCells'],'exactPixels':True,'sha256':sha(OUT/'assets'/(key+'.png'))}
screens=json.loads((OUT/'things.json').read_text())['screens'];assert len(screens)==42
images=sorted((OUT/'png').glob('*.png'))+sorted((OUT/'full/png').glob('*.png'))+[OUT/'native-atlas.png'];assert len(images)==43
build=json.loads((ROOT/'dist/sw.js').read_text().splitlines()[0].removeprefix('self.__GOGO_BUILD__ = ').removesuffix(';'))
counts=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {NATIVE_WORDS} from './src/data/oasis/roadCurriculum.js';import {NATIVE_TRIALS} from './src/data/oasis/districtTrials.js';const masters=Object.keys(NATIVE_TRIALS).filter(id=>id.endsWith('Master'));console.log(JSON.stringify({words:Object.keys(NATIVE_WORDS).length,trials:Object.keys(NATIVE_TRIALS).length-masters.length,masters:masters.length}));"],cwd=ROOT,text=True))
models=len(json.loads((ROOT/'src/data/opening/audioModels.json').read_text()))
sources=['src/data/oasis/bedouinHerdsPlaces.js','scripts/build-bedouin-herds-assets.py','scripts/study-bedouin-herds.py','scripts/record-bedouin-herds-construction.py','src/data/__tests__/bedouinHerdsConstruction.test.js','docs/stills/sprites.py','docs/stills/opening.py','src/data/opening/placements.js','src/data/oasis/roadCurriculum.js','src/data/oasis/districtTrials.js','src/data/opening/audioModels.json','docs/complete-game/bedouin-herds-content-draft.json','docs/complete-game/bedouin-herds-next-addition.md']
evidence={
    'status':'inspected unregistered native construction and lexical groundwork; not playable',
    'sceneDefinitions':[{'id':m['mapId'],'nativeId':m['id'],'people':[p['id'] for p in m['people']],'dimensions':[m['width'],m['height']]} for m in data['maps'].values()],
    'nativeSquarePx':16,'castPx':[16,24],'constructionStates':12,'sceneViews':42,'nativeAtlasViews':1,'studyCastRows':150,'registeredCastRows':144,'earlierCastPixelsUnchanged':True,
    'studyArtEntries':17,'originalSupportAndRecordEntriesIncludingVariants':13,'existingKenmiCellStrips':4,'camelCellProof':camel_checks,'fourAnimalsConservedInEveryStaticBranch':True,
    'lexicalCandidates':12,'unchangedKnownReuses':8,'sourceSceneDefinitionsIncludingConstruction':164,'registeredSourceScenes':158,'registeredDevelopmentWords':counts['words'],'developmentModels':models,'registeredTrials':counts['trials'],'regionalScholarsAndPages':counts['masters'],
    'pagesBuild':{'version':build['version'],'precacheFiles':len(build['files']),'ownedHandle':options.build_handle,'terminalExitCode':0},
    'mainStills':{'views':901,'ownedHandle':options.main_render_handle,'terminalExitCode':0,'comparedPreviousFiles':len(baseline),'scope':'pre-existing direct public/assets/opening files and all 901 main opening PNGs','changed':changed},
    'tests':{'passed':64,'filesPassed':8,'newConstructionChecks':11,'ownedHandle':options.test_handle,'terminalExitCode':0,'fullRegressionRerun':False},
    'sourceHashes':{p:sha(ROOT/p) for p in sources},'inspectedImageHashes':{str(p.relative_to(ROOT)):sha(p) for p in images},
    'placementHash':sha(OUT/'placements.json'),'variantHash':sha(OUT/'variants.json'),'thingsHash':sha(OUT/'things.json'),
    'humanSceneReview':'not inferred; owner records untouched','nativeLanguageReview':'pending','audio':'not authored','walking':'not implemented; snapshots use native poses only','savesAndDemo':'not integrated or exercised for Herds','learnerOrSpeakingOutcome':False,'releaseReady':False,
}
evidence_path='docs/complete-game/bedouin-herds-construction-evidence.json';write(evidence_path,evidence)
coverage_path='docs/complete-game/coverage.json';coverage=json.loads((ROOT/coverage_path).read_text())
coverage['opening']['sourceSceneCount']=164
coverage['opening']['constructionOnlyDistricts']=sorted(set(coverage['opening']['constructionOnlyDistricts']+['bedouin_camp:herds']))
coverage['opening']['bedouinHerdsConstruction']={'source':'src/data/oasis/bedouinHerdsPlaces.js','artBuilder':'scripts/build-bedouin-herds-assets.py','evidence':evidence_path,'sourceScenes':6,'runtimeRegisteredScenes':0,'sceneViews':42,'nativeAtlasViews':1,'newStudyPeople':6,'studyArtEntries':17,'lexicalCandidates':12,'knownReuses':8,'languageReview':'pending','ownerReview':'not inferred','physicalControllerPresent':False,'browserJourneys':0,'releaseReady':False}
world=next(w for w in coverage['worlds'] if w['id']=='bedouin_camp');world['nativeHerdsGroundwork']=coverage['opening']['bedouinHerdsConstruction'].copy();write(coverage_path,coverage,True)
route_path='docs/complete-game/route-plan.json';route=json.loads((ROOT/route_path).read_text());before_counts=route['counts'].copy();scene_ids={m['mapId'] for m in data['maps'].values()}
for m in route['maps']:
    if m['id'] in scene_ids:m.update(status='native-unregistered-construction',sceneReview='inspected-construction-pending-owner',languageReview='pending',constructionEvidence=evidence_path)
assert sum(m['id'] in scene_ids for m in route['maps'])==6
story=next(s for s in route['storyDependencies'] if s['id']=='bedouin_camp:herds:story')
story.update(status='native-unregistered-construction-and-lexical-groundwork',constructionEvidence=evidence_path,nativeScenes=6,lexicalCandidates=12,knownReuses=8,runtimeConnected=False,releaseReady=False)
assert route['counts']==before_counts
write(route_path,route,True)
print(json.dumps({'constructionScenes':6,'viewsAndAtlas':43,'productionBuild':build['version'],'unchangedComparedFiles':len(baseline),'runtimeRegisteredHerdsScenes':0,'releaseReady':False}))
