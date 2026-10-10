"""Current private media hashes and exact source bindings, without production registration."""
from pathlib import Path
import hashlib,json,wave,array
ROOT=Path(__file__).resolve().parents[1]
PRIVATE=ROOT/'.local/coastalArrival'
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def read(p):return json.loads(p.read_text())
def main():
 art_path=PRIVATE/'word-art/result.json';audio_path=PRIVATE/'audio/manifest.json';browser_path=PRIVATE/'audio/firefox.json';overlay_path=PRIVATE/'audio/overlay.json'
 art=read(art_path);audio=read(audio_path);browser=read(browser_path);overlay=read(overlay_path)
 assert (art['wordCount'],art['uniqueImages'])==(24,24) and art['sourceDefinitionsUnchanged']
 assert not art['playerRegistered'] and not art['learningEvidenceWritten'] and not art['protectedChanged']
 for id,row in art['diagrams'].items():
  assert sha(art_path.parent/row['file'])==row['sha256'],id
  assert row['size']==[32,24] and row['contextSupportOnly'] and row['review']=='pending-qualified-review'
 assert sha(art_path.parent/'teaching-sheet.png')==art['sheetSha256']
 assert (audio['words'],audio['models'],audio['newDevelopmentClips'],audio['exactEarlierClipBindings'])==(24,53,76,1)
 assert len(audio['clips'])==77 and not audio['protectedChanged'] and audio['productionAudioImports']==0
 assert len(browser['clips'])==77 and not browser['errors'] and browser['isolatedMediaOnly']
 assert browser['manifestSha256']==sha(audio_path) and browser['scriptSha256']==sha(ROOT/'scripts/coastalArrivalAudioFirefox.mjs')
 played={row['id']:row for row in browser['clips']};reused={};pcm=[]
 for id,row in audio['clips'].items():
  assert sha(audio_path.parent/row['file'])==row['sha256']==played[id]['sha256']
  assert sha(audio_path.parent/row['decodedFile'])==row['decodedSha256']
  with wave.open(str(audio_path.parent/row['decodedFile']),'rb') as wav:
   assert wav.getsampwidth()==2 and wav.getnframes()>0
   samples=array.array('h',wav.readframes(wav.getnframes()));peak=max(abs(v) for v in samples)
   assert peak>0 and peak==row['peak']
   assert wav.getnchannels()==row['channels'] and wav.getframerate()==row['sampleRate']
   assert abs(wav.getnframes()/wav.getframerate()-row['seconds'])<.00001
  assert played[id]['ended'] and abs(played[id]['duration']-row['seconds'])<.03
  assert row['review']=='pending-native-review' and row['nativeHumanRecording'] is False
  if row.get('reusedFrom'):
   assert not row['generatedForArrival'] and sha(ROOT/row['reusedFrom'])==row['sha256']
   prior=overlay['overlay'][row['canonicalAudioId']];assert prior['source']==row['reusedSource'] and prior['sha256']==row['sha256']
   assert id not in overlay['overlay'];reused[id]=row['canonicalAudioId']
  pcm.append(id)
 assert reused=={'caUnderstood':'mhUnderstood'}
 assert overlay['earlierRowsPreserved']==1740 and overlay['productionImports']==0 and not overlay['protectedChanged']
 hashes={**art['sourceHashes'],**audio['sourceHashes']}
 for path,digest in hashes.items():assert sha(ROOT/path)==digest,path
 for path in ['scripts/coastalArrivalAudioFirefox.mjs','scripts/coastalArrivalMediaEvidence.py','src/data/__tests__/coastalArrivalMedia.test.js']:hashes[path]=sha(ROOT/path)
 receipt={
  'status':'Private Arrival contextual diagrams and development voice preparation. No player or production registration.',
  'words':24,'distinctContextualDiagrams':24,'size':[32,24],
  'validatedDefinitionBindings':24,'sourceFormsGlossesProvenanceAndReviewUnchanged':True,
  'contextSupportOnly':True,'inspectedTeachingSheetSha256':art['sheetSha256'],
  'authoredModelBindings':53,'newWordClips':24,'newModelClips':52,'canonicalExactEarlierReuses':reused,
  'independentlyDecodedNonemptyPCM':len(pcm),'firefoxDecodedAndEnded':len(browser['clips']),
  'earlierAudioRowsPreserved':overlay['earlierRowsPreserved'],
  'voice':'installed macOS Majed, generated development placeholder','nativeHumanRecording':False,
  'paidVoiceCalls':0,'networkVoiceCalls':0,'productionAssetWrites':0,'productionImports':0,'normalGameJourneys':0,
  'guardedArtOwnerReferenceFiles':art['protectedFiles'],'guardedAudioSourceFiles':len(audio['protectedBefore']),
  'protectedChanged':[], 'sourceHashes':hashes,
  'retainedProofHashes':{str(p.relative_to(ROOT)):sha(p) for p in [art_path,audio_path,browser_path,overlay_path]},
  'developmentChecks':51,
  'limits':'The authored source has 53 model IDs, including one exact earlier model reused under its existing audio ID. Diagrams support context, not meaning recognition. Muted accelerated Firefox proves decoding and ending only. Sandboxed speech returned empty PCM and sandboxed Firefox aborted; permitted local service execution produced the checked private files. Native language, voice, owner and learner judgement remain pending.',
  'qualifiedNativeOwnerReview':'pending','releaseReady':False,
 }
 target=ROOT/'docs/complete-game/coastalArrivalMediaEvidence.json';target.write_text(json.dumps(receipt,ensure_ascii=False,indent=2)+'\n');print(json.dumps({k:receipt[k] for k in ['validatedDefinitionBindings','newWordClips','newModelClips','independentlyDecodedNonemptyPCM','firefoxDecodedAndEnded','protectedChanged','releaseReady']}))
if __name__=='__main__':main()
