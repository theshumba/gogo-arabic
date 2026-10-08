"""Record isolated construction and lexical provenance, without claiming a playable district."""
from pathlib import Path
from PIL import Image
import argparse,hashlib,json,re,subprocess
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'docs/stills-bedouin-weavers-study'
def sha(path):return hashlib.sha256(Path(path).read_bytes()).hexdigest()
def write(path,data,preserve=False):
    path=ROOT/path;text=json.dumps(data,ensure_ascii=False,indent=2)+'\n'
    if preserve:
        for literal in re.findall(r'"(?:\\.|[^"\\])*"',path.read_text()):
            if '\\u' in literal:text=text.replace(json.dumps(json.loads(literal),ensure_ascii=False),literal)
    path.write_text(text)
parser=argparse.ArgumentParser();parser.add_argument('--baseline',required=True);parser.add_argument('--render-handle',required=True);parser.add_argument('--test-handle',required=True);parser.add_argument('--tests',required=True);args=parser.parse_args()
baseline=json.loads(Path(args.baseline).read_text());changed=[p for p,h in baseline.items() if not (ROOT/p).is_file() or sha(ROOT/p)!=h];assert not changed,changed
data=json.loads((OUT/'placements.json').read_text());variants=json.loads((OUT/'variants.json').read_text());production=json.loads((ROOT/'public/assets/opening/placements.json').read_text())
assert len(data['maps'])==6 and len(production['maps'])==164 and not set(data['maps'])&set(production['maps'])
assert len(data['peopleRows'])==156 and len(production['peopleRows'])==150
old=Image.open(ROOT/'public/assets/opening/people.png').convert('RGBA');new=Image.open(OUT/'assets/people.png').convert('RGBA')
assert new.crop((0,0,old.width,old.height)).tobytes()==old.tobytes()
art={k:m for k,m in data['assets'].items() if k.startswith('camp-weavers-')};assert len(art)==31
for key,meta in art.items():
    made=Image.open(OUT/'assets'/(key+'.png'));assert made.size==(meta['w'],meta['h']) and made.getbbox(),key
for maps in variants.values():assert len([p for m in maps.values() for p in m['people'] if p['id']=='haniyaweaver'])==1
draft=json.loads((ROOT/'docs/complete-game/bedouin-weavers-content-draft.json').read_text());assert sha(ROOT/draft['source'])==draft['sourceSha256']
words=draft['words'];assert len(words)==12 and len(draft['reuse'])==8;wanted={w['evidence']['sourceLine']:w for w in words.values()};record_indices={};inspected=0
for number,raw in enumerate((ROOT/draft['source']).open('rb'),1):
    row=json.loads(raw);lemma=row['word'];index=record_indices.get(lemma,0);record_indices[lemma]=index+1
    if number not in wanted:continue
    word=wanted[number];ev=word['evidence'];assert lemma==ev['lemma'] and row['pos']==ev['partOfSpeech'] and index==ev['selectedRecordIndex']
    assert hashlib.sha256(raw).hexdigest()==ev['recordSha256']
    assert row['senses'][ev['selectedSenseIndex']]['glosses']==ev['glosses']
    assert any(f['form']==word['ar'] and f.get('tags')==ev['tags'] for f in row['forms']);inspected+=1
assert inspected==12
tests=json.loads(Path(args.tests).read_text());assert tests['numFailedTests']==0 and tests['numPassedTests']==22 and len(tests['testResults'])==2
images=sorted(list((OUT/'png').glob('*.png'))+list((OUT/'full/png').glob('*.png'))+[OUT/'native-atlas.png']);assert len(images)==49
references=['docs/reference-library/media/1139980-006.jpg','docs/reference-library/media/1139980-012.jpg','docs/reference-library/media/1882500-002.jpg']
sources=['src/data/oasis/bedouinWeaversPlaces.js','scripts/build-bedouin-weavers-assets.py','scripts/study-bedouin-weavers.py','scripts/record-bedouin-weavers-construction.py','src/data/__tests__/bedouinWeaversConstruction.test.js','docs/stills/sprites.py','docs/stills/opening.py','src/data/opening/placements.js','src/data/oasis/roadCurriculum.js','src/data/oasis/districtTrials.js','src/data/opening/audioModels.json','docs/complete-game/bedouin-weavers-content-draft.json','docs/complete-game/bedouin-weavers-next-addition.md']
evidence_path='docs/complete-game/bedouin-weavers-construction-evidence.json'
evidence={'status':'inspected unregistered native construction and lexical groundwork; not playable',
 'sceneDefinitions':[{'id':m['mapId'],'nativeId':m['id'],'dimensions':[m['width'],m['height']],'people':[p['id'] for p in m['people']]} for m in data['maps'].values()],
 'nativeSquarePx':16,'castPx':[16,24],'sourceScenesIncludingConstruction':170,'runtimeRegisteredScenes':164,'constructionStates':14,'sceneViews':48,'nativeAtlasViews':1,'originalArtEntries':31,'registeredCastRows':150,'studyCastRows':156,'earlierCastPixelsUnchanged':True,'makerConservedInEightStaticVariants':True,
 'lexicalCandidates':12,'knownReuses':8,'lexicalRecordsRechecked':inspected,'dictionarySha256':draft['sourceSha256'],'existingNarrowDefinitionRetained':True,
 'render':{'ownedHandle':args.render_handle,'terminalExitCode':0,'sharedCompilerAndRenderer':True,'fixture':'Static construction only; no walking, resource consumption, work clock, saving or learning evidence'},
 'tests':{'ownedHandle':args.test_handle,'terminalExitCode':0,'passed':tests['numPassedTests'],'filesPassed':len(tests['testResults']),'newWeaversChecks':11,'fullRegressionRerun':False},
 'productionPreservation':{'comparedFiles':len(baseline),'scope':'public/assets/opening recursively and 25 original docs/stills/png pictures; excludes the 967-view main collection','changed':changed,'registeredScenesDeepEqual':True,'buildRerun':False,'mainRenderRerun':False,'browserRerun':False},
 'sourceHashes':{p:sha(ROOT/p) for p in sources},'inspectedImageHashes':{str(p.relative_to(ROOT)):sha(p) for p in images},'inspectedReferenceHashes':{p:sha(ROOT/p) for p in references},'placementHash':sha(OUT/'placements.json'),'variantHash':sha(OUT/'variants.json'),'thingsHash':sha(OUT/'things.json'),
 'correctedFailures':['Initial syntax error in dye-store room call','Initial missing shade-fixed identifier, replaced with existing shade-ready and native support posts','Initial candidate narrow already existed, retained as a reuse and added inspected dye lemma'],
 'ownerSceneReview':'not inferred; owner records untouched','nativeLanguageReview':'pending','audio':'not-authored','physicalRoutine':'not-implemented','savesAndDemo':'not-integrated','learnerOrSpeakingOutcome':False,'releaseReady':False}
write(evidence_path,evidence)
coverage_path='docs/complete-game/coverage.json';coverage=json.loads((ROOT/coverage_path).read_text())
coverage['opening']['sourceSceneCount']=170
coverage['opening']['constructionOnlyDistricts']=sorted(set(coverage['opening']['constructionOnlyDistricts']+['bedouin_camp:weavers']))
construction={'source':'src/data/oasis/bedouinWeaversPlaces.js','artBuilder':'scripts/build-bedouin-weavers-assets.py','evidence':evidence_path,'sourceScenes':6,'runtimeRegisteredScenes':0,'sceneViews':48,'nativeAtlasViews':1,'newStudyPeople':6,'studyArtEntries':31,'lexicalCandidates':12,'knownReuses':8,'languageReview':'pending','ownerReview':'not inferred','physicalControllerPresent':False,'browserJourneys':0,'releaseReady':False}
coverage['opening']['bedouinWeaversConstruction']=construction
next(w for w in coverage['worlds'] if w['id']=='bedouin_camp')['nativeWeaversGroundwork']=construction.copy();write(coverage_path,coverage,True)
route_path='docs/complete-game/route-plan.json';route=json.loads((ROOT/route_path).read_text());counts=route['counts'].copy();scene_ids={m['mapId'] for m in data['maps'].values()}
for m in route['maps']:
    if m['id'] in scene_ids:m.update(status='native-unregistered-construction',sceneReview='inspected-construction-pending-owner',languageReview='pending',constructionEvidence=evidence_path)
assert sum(m['id'] in scene_ids for m in route['maps'])==6
next(s for s in route['storyDependencies'] if s['id']=='bedouin_camp:weavers:story').update(status='native-unregistered-construction-and-lexical-groundwork',constructionEvidence=evidence_path,nativeScenes=6,lexicalCandidates=12,knownReuses=8,runtimeConnected=False,releaseReady=False)
assert route['counts']==counts;write(route_path,route,True)
print(json.dumps({'constructionScenes':6,'inspectedViewsAndAtlas':49,'passedTests':22,'unchangedComparedFiles':len(baseline),'registeredWeaversScenes':0,'releaseReady':False}))
