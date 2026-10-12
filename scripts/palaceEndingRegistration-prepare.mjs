// Independent local source preparation. A frozen Scholar graph is still required for composition.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {palaceEndingAudioSources,palaceEndingAudioBinding} from '../src/data/oasis/palaceEndingAudio.js';

const root=process.cwd(),out='.local/palaceEndingRegistration',sha=b=>createHash('sha256').update(b).digest('hex');
const read=f=>fs.readFile(f),json=async f=>JSON.parse(await read(f));
const disk=await fs.statfs(root,{bigint:true});assert(disk.bavail*disk.bsize>=1610612736n,'Keep the 1.5 GiB reserve');
const audienceFile='.local/palaceAudienceRegistration/palaceAudienceRegistration-ready-source-hashes.json';
assert.equal(sha(await read(audienceFile)),'e97e33be9e74861da27c7bb7a178b5a72eab511a234d5843d9fc4592f5ea8615');
const audience=await json(audienceFile),original=await json('.local/palaceEnding/source-evidence.json');
for(const[f,h]of Object.entries({...audience.files,...audience.privateArtifactPins,...original.ownedHashes}))assert.equal(sha(await read(f)),h,f);
const baseline={sourceOnly:true,independentPreparation:true,scholarGraphPinned:false,compositionReady:false,pins:{...original.ownedHashes,[audienceFile]:sha(await read(audienceFile))}};
for(const f of ['.local/palaceEnding/source-evidence.json','.local/palaceEnding/audio/manifest.json','.local/palaceEnding/study/evidence.json','.local/palaceEnding/media-guards/evidence.json','docs/complete-game/palaceEndingLexicalEvidence.json'])baseline.pins[f]=sha(await read(f));
await fs.writeFile(out+'/independent-baseline.json',JSON.stringify(baseline,null,2)+'\n',{flag:'wx'});
const candidateRows=[];
for(const file of ['src/data/oasis/palaceEnding.js','src/data/oasis/palaceEndingLines.js']){
 const before=await read(file);let code=before.toString();
 if(file.endsWith('/palaceEnding.js')){assert.equal(code.split('palaceAudienceSequence').length-1,1);code=code.replace('palaceAudienceSequence','tasalsul');}
 else{assert(code.includes("prior['paKeep']")&&code.includes("prior['paErase']"));code=code.replace("prior['paKeep']","prior['pauKeep']").replace("prior['paErase']","prior['pauErase']");}
 const candidate=out+'/independent-candidates/'+file;await fs.mkdir(path.dirname(candidate),{recursive:true});await fs.writeFile(candidate,code,{flag:'wx'});
 candidateRows.push({file,candidate,beforeSHA256:sha(before),afterSHA256:sha(Buffer.from(code)),sharedApplied:false});
}
const proposal=await json(audience.sourceProposal),bankRow=proposal.files.find(r=>r.file.endsWith('coastalPlayerIntegrationAudioModels.json')),bank=await json(bankRow.candidate);
const manifest=await json('.local/palaceEnding/audio/manifest.json'),reuses={},copies=[];
for(const[id,model]of Object.entries(palaceEndingAudioSources())){
 const binding=palaceEndingAudioBinding(id,manifest);assert(binding,id);assert.equal(sha(await read(binding.file)),binding.sha256,id);
 const reuse=Object.entries(bank).find(([key,row])=>row.ar===model.ar&&row.en===model.en)?.[0];
 if(reuse)reuses[id]={...bank[reuse],canonicalAudioId:reuse,originalModelSource:model.source};
 else copies.push({id,source:binding.file,sha256:binding.sha256,destination:'public/assets/opening/audio/palace-ending-'+id+'.wav'});
}
const receipt={sourceOnly:true,independentPreparation:true,scholarGraphPinned:false,compositionReady:false,audienceReady:audienceFile,audienceReadySHA256:sha(await read(audienceFile)),candidateRows,canonicalFamiliarWordReuse:{palaceAudienceSequence:'tasalsul'},originalAudienceModelReferences:{paKeep:'pauKeep',paErase:'pauErase'},audioManifest:'.local/palaceEnding/audio/manifest.json',audioManifestSHA256:sha(await read('.local/palaceEnding/audio/manifest.json')),canonicalVoiceReuses:reuses,audioCopies:copies,modelBindings:20,newDefinitions:0,newWordBanks:0,newTrials:0,pageRewards:0,learningStrengthAwarded:0,realScholarParents:0,actualBrowser:0,actualPlayback:0,gameCompilation:0,sharedWrites:0,qualifiedNativeHumanOwnerAcceptance:'pending',published:false};
assert.equal(Object.keys(reuses).length,9);assert.equal(copies.length,11);
await fs.writeFile(out+'/independent-preparation.json',JSON.stringify(receipt,null,2)+'\n',{flag:'wx'});
console.log(JSON.stringify({sourceOnly:true,scholarGraphPinned:false,compositionReady:false,rows:candidateRows.length,bindings:20,canonicalVoiceReuses:9,exactNewWAVReferences:11,newDefinitions:0,newTrials:0,actualPlayback:0}));
