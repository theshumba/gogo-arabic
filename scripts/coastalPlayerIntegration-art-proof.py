"""Private original-pixel/native-support proof, never a player or owner verdict."""
from pathlib import Path
from PIL import Image
import hashlib,importlib.util,json,ast,os
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'.local/coastalPlayerIntegration/art';OUT.mkdir(parents=True,exist_ok=True)
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
protected={str(p.relative_to(ROOT)):sha(p) for p in (ROOT/'public/assets/opening').rglob('*') if p.is_file()}
spec=importlib.util.spec_from_file_location('coastalPlayerIntegration_private_runtime',ROOT/'scripts/coastalPlayerIntegration-runtime-art.py');runtime=importlib.util.module_from_spec(spec);spec.loader.exec_module(runtime)
data=json.loads((ROOT/'.local/coastalPlayerIntegration/placements.json').read_text());contracts=runtime.contracts();runtime.generate(data,OUT);runtime.build_ground(data,OUT)
prior=Image.open(ROOT/'public/assets/opening/people.png').convert('RGBA');sheet=runtime.cast_sheet(data,prior);sheet.save(OUT/'people.png');assert sheet.crop((0,0,256,prior.height)).tobytes()==prior.tobytes()
rows={}
for key in contracts['assets']:
 stem=key.split('-')[0];original=ROOT/'.local'/stem/'study/assets'/(key+'.png');current=OUT/(key+'.png');assert Image.open(original).convert('RGBA').tobytes()==Image.open(current).convert('RGBA').tobytes(),key;rows[key]={'sha256':sha(current),'originalPixelsExact':True}
for key,row in contracts['wordPixels'].items():
 assert sha(OUT/(key+'.png'))==row['sha256'];rows[key]={'sha256':row['sha256'],'dictionaryBoundOriginalPixelsExact':True}
for person,_,_ in contracts['cast']:
 stem=next(n for n in ('coastalTravel','coastalIslets','coastalDeliveries','coastalVoyage','coastalScholar') if person.startswith(n));originalData=json.loads((ROOT/'.local'/stem/'study/placements.json').read_text());original=Image.open(ROOT/'.local'/stem/'study/assets/people.png').convert('RGBA');before=originalData['peopleRows'].index(person);after=data['peopleRows'].index(person);assert original.crop((0,before*24,256,(before+1)*24)).tobytes()==sheet.crop((0,after*24,256,(after+1)*24)).tobytes(),person
rejected=[]
for key in list(contracts['assets'])[:1]+list(contracts['words'])[:1]:
 malformed=json.loads(json.dumps(data));malformed['assets'][key]['w']+=1
 try:runtime.validate(malformed,contracts);raise RuntimeError('Malformed native metadata accepted')
 except AssertionError:rejected.append(key)
for candidate in (ROOT/'.local/coastalPlayerIntegration/candidates').rglob('*.py'):ast.parse(candidate.read_text())
changed=[p for p,h in protected.items() if not (ROOT/p).exists() or sha(ROOT/p)!=h];assert not changed,changed
stageContracts=[]
for stage in ('Travel','Islets','Deliveries','Voyage','Scholar'):
 os.environ['GOGO_COASTAL_REGISTER_THROUGH']=stage
 contract=runtime.contracts();candidate=json.loads((ROOT/'.local/coastalPlayerIntegration/stages'/stage/'placements.json').read_text());runtime.validate(candidate,contract)
 assert all(row[0] in candidate['peopleRows'] for row in contract['cast'])
 assert all(key in candidate['maps'] for key in contract['ids'])
 stageContracts.append({'through':stage,'maps':len(contract['ids']),'cast':len(contract['cast']),'pieces':len(contract['assets']),'wordDiagrams':len(contract['words']),'actualCompiledMetadataBound':True})
os.environ.pop('GOGO_COASTAL_REGISTER_THROUGH',None)
receipt={'stageNativeContracts':stageContracts,'privateSourceOnly' :True,'originalPieces':len(contracts['assets']),'distinctContextDiagrams':len(contracts['words']),'newCastRowsExact':len(contracts['cast']),'earlierCastRowsExact':prior.height//24,'nativeCast':[16,24],'nativeScale':1,'groundLayers':len(contracts['ids']),'malformedMetadataRejected':rejected,'protectedFiles':len(protected),'protectedChanged':changed,'pixels':rows,'sourceHashes':contracts['sourceHashes'],'productionWrites':0,'actualBrowsers':0,'actualJourneys':0,'ownerNativeQualifiedReview':'pending','releaseReady':False}
(ROOT/'.local/coastalPlayerIntegration/art-proof.json').write_text(json.dumps(receipt,indent=2)+'\n');print(json.dumps({k:v for k,v in receipt.items() if k not in ('pixels','sourceHashes')}))
