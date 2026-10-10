"""Compact local preparation receipt, without raw audio, saves or art in Git."""
from pathlib import Path
import hashlib,json
ROOT=Path(__file__).resolve().parents[1]
RAW=ROOT/'.local/complete-game-evidence'
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def read(p):return json.loads(p.read_text())
def main():
 art_path=RAW/'mountain-pass-word-art/result.json';art=read(art_path)
 audio_path=RAW/'mountain-pass-development-audio/manifest.json';audio=read(audio_path)
 browser_path=RAW/'mountain-pass-development-audio-firefox.json';browser=read(browser_path)
 definition_path=RAW/'mountain-pass-teaching-definition-check.json';definitions=read(definition_path)
 assert len(definitions['bindings'])==39 and definitions['sourceDefinitionsUnchanged']
 assert not definitions['learningEvidenceWritten'] and not definitions['playerRegistered']
 assert (art['wordCount'],art['uniqueImages'])==(39,39) and not art['protectedChanged']
 assert len(art['diagrams'])==39 and not art['playerRegistered']
 for id,item in art['diagrams'].items():
  assert sha(art_path.parent/item['file'])==item['sha256'],id
  assert item['review']=='pending-qualified-review' and item['contextSupportOnly']
 assert sha(art_path.parent/'teaching-sheet.png')==art['sheetSha256']
 assert (audio['words'],audio['models'],audio['newDevelopmentClips'],audio['familiarReusedClips'])==(39,106,114,31)
 assert len(audio['clips'])==145 and not audio['protectedChanged']
 assert browser['manifestSha256']==sha(audio_path) and browser['scriptSha256']==sha(ROOT/'scripts/verify-mountain-pass-audio.mjs')
 assert len(browser['clips'])==145 and not browser['errors'] and browser['isolatedMediaOnly']
 played={v['id']:v for v in browser['clips']};reused=[]
 for id,clip in audio['clips'].items():
  assert sha(audio_path.parent/clip['file'])==clip['sha256']==played[id]['sha256'],id
  assert played[id]['ended'] and abs(played[id]['duration']-clip['seconds'])<.03,id
  assert not clip['nativeHumanRecording'] and clip['review']=='pending-native-review'
  if clip.get('reusedFrom'):
   assert not clip['generatedForPass'] and sha(ROOT/clip['reusedFrom'])==clip['sha256']
   reused.append(id)
 assert len(reused)==31
 hashes={**art['sourceHashes'],**audio['sourceHashes'],**definitions['sourceHashes']}
 for p,h in hashes.items():assert sha(ROOT/p)==h,p
 for p in ['scripts/verify-mountain-pass-audio.mjs','scripts/collect-mountain-pass-teaching-audio.py']:
  hashes[p]=sha(ROOT/p)
 receipt={
  'status':'Isolated Pass teaching contexts, native diagrams and development audio. Player registration and real game journeys remain ahead.',
  'acceptedDistricts':34,'pages':5,'newTeachingContexts':39,'distinctNativeDiagrams':39,
  'illustrationSize':[32,24],'abstractWordsNeedContextAndSpokenModel':True,
  'validatedSourceDefinitionBindings':39,'sourceFormsGlossesAndReviewUnchanged':True,
  'inspectedTeachingSheetSha256':art['sheetSha256'],
  'newWordClips':39,'newModelClips':75,'exactFamiliarClips':31,'familiarIds':reused,
  'firefoxDecodedAndEnded':145,'normalBrowserJourneys':0,'publicGameJourneys':0,
  'protectedArtFiles':art['protectedFiles'],'protectedAudioFiles':audio['protectedFiles'],'protectedChanged':[],
  'sourceHashes':hashes,'retainedProofHashes':{str(p.relative_to(ROOT)):sha(p) for p in [art_path,audio_path,browser_path,definition_path]},
  'limits':'Contextual diagrams are teaching supports, not proof of meaning recognition. Muted accelerated Firefox playback proves decoding and ending only. macOS Majed remains a generated development voice, not a native human recording. Main teaching, save, trial and public player integration remain pending.',
  'qualifiedLanguageNativeVoiceOwnerLearnerReview':'pending','releaseReady':False,
 }
 target=ROOT/'docs/complete-game/mountain-pass-teaching-audio-evidence.json'
 target.write_text(json.dumps(receipt,ensure_ascii=False,indent=2)+'\n');print(str(target.relative_to(ROOT)))
if __name__=='__main__':main()
