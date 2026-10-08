"""Record actual first-party Workshop source/art/still construction, without player-save fixtures."""
from pathlib import Path
from PIL import Image
import hashlib, io, json, re
root=Path(__file__).resolve().parents[1]
def sha(path):return hashlib.sha256((root/path).read_bytes()).hexdigest()
before=json.loads(Path('/tmp/gogo-workshops-before-construction.json').read_text())
allowed=['public/assets/opening/placements.json','public/assets/opening/CREDITS.txt','public/assets/opening/people.png']
changed=[path for path,h in before.items() if sha(path)!=h]
assert sorted(changed)==sorted(allowed),changed
people=Image.open(root/'public/assets/opening/people.png').convert('RGBA')
prior=people.crop((0,0,256,124*24));encoded=io.BytesIO();prior.save(encoded,format='PNG')
assert hashlib.sha256(encoded.getvalue()).hexdigest()==before['public/assets/opening/people.png']
data=json.loads((root/'public/assets/opening/placements.json').read_text())
assert len(data['maps'])==146 and len(data['peopleRows'])==130 and len(data['assets'])==726
maps={id:map for id,map in data['maps'].items() if map['districtId']=='farmland:workshops'}
assert len(maps)==6
assets={id:a for id,a in data['assets'].items() if id.startswith('farm-workshops-')}
assert len(assets)==47
asset_hashes={}
for id,a in assets.items():
 path=f'public/assets/opening/{id}.png';im=Image.open(root/path).convert('RGBA')
 assert im.size==(a['w'],a['h']) and im.getbbox(),id
 asset_hashes[path]={'sha256':sha(path),'size':list(im.size),'original':a['original']}
stills=sorted(p for p in (root/'docs/stills-complete-opening/png').glob('*.png') if p.stem.startswith('farm-workshops-') or p.stem.rsplit('-',1)[0] in maps)
assert len(stills)==56
things=json.loads((root/'docs/stills-complete-opening/things.json').read_text())['screens']
assert len(things)==799 and all(p.name in things for p in stills)
recipes=json.loads((root/'docs/stills-complete-opening/states.json').read_text())
assert len([k for k in recipes if k.startswith('farm-workshops-')])==32
logs={name:Path('/tmp/gogo-workshops-construction-'+name+'-final3.log') for name in ['tests','build','stills']}
tests=logs['tests'].read_text();assert re.search(r'Test Files\s+8 passed \(8\)',tests) and re.search(r'Tests\s+135 passed \(135\)',tests)
assert 'Rendered 799 opening stills' in logs['stills'].read_text()
first=(root/'dist/sw.js').read_text().splitlines()[0];build=json.loads(first.removeprefix('self.__GOGO_BUILD__ = ')[:-1]);assert build['version'] in logs['build'].read_text()
source=['src/data/oasis/farmWorkshopsPlaces.js','src/data/oasis/farmWorkshops.js','src/data/oasis/farmWorkshopsCurriculum.js','src/data/opening/placements.js','scripts/build-farm-workshops-assets.py','scripts/build-opening.mjs','scripts/build-opening-assets.py','docs/stills/sprites.py','docs/stills/opening.py','src/data/__tests__/farmWorkshopsPlaces.test.js']
v={
 'scope':'Six native construction scenes and shared-state art/stills only, not a played Workshop district',
 'sourcePlaces':146,'priorConnectedPlaces':140,'newConstructionPlaces':6,'castRows':130,'artEntries':726,'stills':799,
 'newOriginalArtEntries':47,'assetEntriesAreNotDistinctApprovedDesignCount':True,'newStills':56,'newStageRecipes':32,
 'stableMapIds':{id:m['mapId'] for id,m in maps.items()},
 'checks':{'passed':135,'files':8,'newSceneChecks':7,'workshopStoryChecks':20,'terminalHandle':53474,'exitCode':0},
 'build':{'base':'GitHub Pages','version':build['version'],'precacheFiles':len(build['files']),'terminalHandle':8620,'exitCode':0},
 'render':{'terminalHandle':5574,'exitCode':0,'startedAfterBuildTerminal':True},
 'prior124CastRowsPixelAndPngPreserved':True,'allPrior743StillsByteIdentical':True,'allPriorOtherAssetAndAudioBytesIdentical':True,
 'changedPriorFilesOnly':changed,
 'nativeMillSails':{'frameSize':[128,128],'frames':4,'supportedAxle':True,'collision':'mill body only, sails nonsolid'},
 'dedicatedNativeGrips':['wheat','flour','planks','tray'],'inputAndOutputSupportsSeparate':True,
 'sceneViewsInspected':['six-place full/phone/laptop/monitor contact sheet','32-stage contact sheet','corrected mill phone/laptop views','corrected mill phone workbench','final mill output and reduced plank stack'],
 'normalRoadAndTrialConnected':False,'guardedPlayerCommands':False,'playerPanelsConnected':False,'nativeMakerWalkingAndArrivalEvidence':False,'newWordsRegistered':False,'newVoicesGenerated':False,'newBrowserJourney':False,
 'registeredWordsUnchanged':319,'developmentModelsUnchanged':729,'districtTrialsUnchanged':22,'scholarsPagesUnchanged':3,
 'historicalGroundworkEvidence':'docs/complete-game/farm-workshops-groundwork-evidence.json',
 'humanSceneNativeVoiceLearnerDurationTransferReview':'pending','fullRegression':'pending','releaseReady':False,
 'sourceSha256':{p:sha(p) for p in source},'originalAssetEvidence':asset_hashes,
 'newGroundSha256':{f'public/assets/opening/ground-{id}.png':sha(f'public/assets/opening/ground-{id}.png') for id in maps},
 'newStillSha256':{str(p.relative_to(root)):sha(str(p.relative_to(root))) for p in stills},
 'privateLogSha256':{name:hashlib.sha256(p.read_bytes()).hexdigest() for name,p in logs.items()},
}
(root/'docs/complete-game/farm-workshops-construction-evidence.json').write_text(json.dumps(v,ensure_ascii=False,indent=2)+'\n')
print(json.dumps({'constructionScenes':6,'sourcePlaces':146,'newArtEntries':47,'newStills':56,'allPriorArtAndStillsPreserved':True,'checks':135,'build':build['version']}))
