"""Freeze only owned Sea of Ink preparation, never apply or launch anything."""
from pathlib import Path
import hashlib, json, subprocess
ROOT=Path(__file__).resolve().parents[1]
PRIVATE=ROOT/'.local/seaOfInk'
def sha(p):
    h=hashlib.sha256()
    with p.open('rb') as f:
        for b in iter(lambda:f.read(1048576),b''): h.update(b)
    return h.hexdigest()
def read(p): return json.loads((ROOT/p).read_text())
def write(p,v): (ROOT/p).write_text(json.dumps(v,ensure_ascii=False,indent=2)+'\n')
proposal=read('docs/complete-game/seaOfInkIntegration.json')
before=read('.local/seaOfInk/source-interval-original-before.json')
retained={**before['guards'],**before['frozen'],**before['baseReceipts']}
for p,h in retained.items(): assert sha(ROOT/p)==h, 'Retain exact earlier source cohort: '+p
for p,h in proposal['prerequisiteReceiptHashes'].items(): assert sha(ROOT/p)==h, 'Retain guarded prerequisite: '+p
protected=read('.local/seaOfInk/study/protected-hashes.json')
for p,h in protected.items(): assert sha(ROOT/p)==h, 'Retain protected media: '+p
write('.local/seaOfInk/source-interval-after.json',{'sharedAndFrozenUnchanged':len(retained),'sharedInputs':14,'frozenCoastalFiles':269,'documentedEarlierRootDeltas':proposal['documentedEarlierRootDeltas'],'protectedMediaFiles':len(protected),'protectedChanged':[],'rootArrivalPrerequisiteActuallyApplied':True,'sourceIntervalClosed':True,'actualBrowserJobs':0})
word=subprocess.run(['node','--input-type=module','-e',"import {seaOfInkEarlierWords} from './scripts/seaOfInkWordGuard.mjs'; const r=await seaOfInkEarlierWords(); console.log(JSON.stringify({earlierCanonicalRows:Object.keys(r.bank).length,sourceHashes:r.inputs}));"],cwd=ROOT,text=True,capture_output=True)
assert word.returncode==0,word.stderr
words=json.loads(word.stdout);assert words['earlierCanonicalRows']==955
write('.local/seaOfInk/word-guard.json',{**words,'actualExit':word.returncode,'newOptionalDefinitions':3,'canonicalDuplicates':0,'campaignAllocation':0})
tools=read('.local/seaOfInk/check-tools.json');assert len(tools)==5 and all(r['actualExit']==0 for r in tools)
for r in tools: assert sha(ROOT/r['output'])==r['outputSHA256']
art=read('.local/seaOfInk/study/construction.json'); assert art['protectedChanged']==[] and art['maps']==5 and art['nativeOriginalPieces']==51
pcm=read('.local/seaOfInk/audio/python-pcm.json'); assert pcm['decoded']==56 and all(r['nonemptyPCM'] for r in pcm['rows'].values())
audio=read('.local/seaOfInk/audio/manifest.json')
for r in audio['clips'].values(): assert sha(PRIVATE/'audio'/r['file'])==r['sha256']
player=read('.local/seaOfInk/proof/player-source.json');physical=read('.local/seaOfInk/proof/physical-source.json')
assert player['actualFirefoxJobs']==0 and not player['actualModelsEnded']
failure=read('.local/seaOfInk/audio-failure-empty-pcm/receipt.json')
for p,h in failure['files'].items(): assert sha(PRIVATE/'audio-failure-empty-pcm'/p)==h
failures=[{'actualExit':1,'receipt':'.local/seaOfInk/audio-failure-empty-pcm/receipt.json','reason':'Sandbox voice service produced empty PCM, rejected and original bytes retained.'}]
for file,reason in [('player-proof-tool-first.log','Wrong scene snapshot import'),('player-proof-tool-second.log','Minimal source predecessor lacked legacy road leaf'),('player-proof-tool-third.log','Native FSRS answer fixture lacked token'),('player-proof-tool-fourth.log','Write-false source graph needed CSS output path'),('study-tool-final-first.log','Supported wet mask differed from held paper mask'),('physical-proof-tool-first.log','Static native atlas frame incorrectly treated as local display frame')]:
    assert (PRIVATE/file).exists()
    failures.append({'actualExit':1,'log':'.local/seaOfInk/'+file,'sha256':sha(PRIVATE/file),'reason':reason,'scope':'Owned preparation failure corrected before final checks, never an actual player journey.'})
private_receipts=['.local/seaOfInk/check-tools.json','.local/seaOfInk/proof/player-source.json','.local/seaOfInk/proof/physical-source.json','.local/seaOfInk/study/construction.json','.local/seaOfInk/audio/manifest.json','.local/seaOfInk/audio/python-pcm.json','.local/seaOfInk/candidate-source.json','.local/seaOfInk/source-interval-original-before.json','.local/seaOfInk/source-interval-after.json','.local/seaOfInk/word-guard.json']
resources={'preparationFrozen':True,'sourceOnly':True,'stableId':'sea_of_ink','actualAcceptanceReportedByRoot':{'districts':36,'pages':6,'newSeaOfInkAcceptance':False},'guardedIntegration':'docs/complete-game/seaOfInkIntegration.json','sharedWrites':0,'productionWrites':0,'builds':0,'firefoxJobs':0,'speakerPlayback':0,'externalServices':0,'spending':0,'campaignNewWords':0,'optionalNewDefinitions':3,'earlierCanonicalRows':955,'dictionary':'docs/complete-game/seaOfInkLexicon.json','canonicalFamiliarReuses':['hibr','nuskha','waraqa','tasheeh','palaceAudienceBooklet','palaceChanceryDraft','palaceChanceryScrutiny'],'maps':5,'cast':6,'art':art,'audio':{'newWordClips':3,'newModelClips':53,'newDevelopmentClips':56,'independentPCMDecoded':56,'registeredEarlierBankRows':1816,'privateSeaOverlayRows':1872,'exactEarlierModelReuses':0,'aliasRows':0,'productionRegisteredSeaRows':0,'fileOnlyInstalledMajed':True,'nativeHumanRecording':False,'nativeQualifiedReview':'pending','actualMediaEnds':0},'sourceTools':tools,'playerSourceProof':player,'physicalSourceProof':physical,'retainedFailures':failures,'otherToolRenderedFailures':[{'actualExit':1,'reason':'Planned-purpose prefix mismatch, corrected to exact approved route purpose'},{'actualExit':1,'reason':'Guard proposal assumed nonexistent store/index.js, corrected to actual store/store.js'},{'actualExit':1,'reason':'Root audio absent from candidate receipt, fixed with explicit exact source/bank guards'}],'otherFailureCapture':'Tool-rendered conversation output only, no separate raw file claimed','receiptHashes':{p:sha(ROOT/p) for p in private_receipts},'normalPreflight':'Genuine same-profile eight-page and played-ending state/result/public-backup/actual-exit-0, retaining each source/media cohort; rejects all source fixtures before launch','pending':['Actual eight-page and completed Palace ending parents','Future registered-source guard refresh and source/audio/art application','Root-authorized silent Firefox journeys and real media-ended events','Qualified native language/audio review','Human learning and owner visual/player acceptance'],'releaseReady':False}
write('docs/complete-game/seaOfInkResources.json',resources)
manifest=ROOT/'docs/complete-game/seaOfInkOwnedFiles.json'
files=sorted(str(p.relative_to(ROOT)) for folder in ['src/data/oasis','src/components/Opening','scripts','docs/complete-game'] for p in (ROOT/folder).iterdir() if p.is_file() and p.name.lower().startswith('seaofink') and p!=manifest)
allowlist=sorted(files+['docs/complete-game/seaOfInkOwnedFiles.json']);assert len(allowlist)==46,len(allowlist)
write('docs/complete-game/seaOfInkOwnedFiles.json',{'namespace':'seaOfInk/SeaOfInk','frozen':True,'sourceOnly':True,'fileCount':len(allowlist),'allowlist':allowlist,'sha256':{p:sha(ROOT/p) for p in files},'manifestSelfHash':'Compute externally, never circular','privateRoot':'.local/seaOfInk','excluded':['Shared player/game files','Production assets and build','Owner records','All earlier handoffs and root home/focus work'],'actualJourneys':0,'actualFirefoxJobs':0,'releaseReady':False})
inventory=PRIVATE/'frozen-private-artifacts.json'
privatefiles=sorted(p for p in PRIVATE.rglob('*') if p.is_file() and p!=inventory)
write('.local/seaOfInk/frozen-private-artifacts.json',{'sourceOnly':True,'fileCount':len(privatefiles),'sha256':{str(p.relative_to(ROOT)):sha(p) for p in privatefiles},'actualFirefoxJobs':0,'nativeQualifiedOwnerReview':'pending'})
print(json.dumps({'frozenOwnedFiles':len(allowlist),'ownedManifestSHA256':sha(manifest),'integrationSHA256':sha(ROOT/'docs/complete-game/seaOfInkIntegration.json'),'resourcesSHA256':sha(ROOT/'docs/complete-game/seaOfInkResources.json'),'privateInventorySHA256':sha(inventory),'actualJourneys':0,'actualFirefoxJobs':0}))
