import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {requireCapacity,ref,physical,stable} from './campaignCompletePreviewCore.mjs';
import {loadCampaignCompletePocketProductMedia,campaignCompletePocketNormalizedLayer,POCKET_PRODUCT_PACKETS,pocketProductFingerprint} from './campaignCompletePocketProductMedia.mjs';

export async function prepareCampaignCompletePocketProductMediaABI(){
  await requireCapacity(1048576);
  const loaded=await loadCampaignCompletePocketProductMedia();
  const normalized=campaignCompletePocketNormalizedLayer(loaded);
  await assert.rejects(fs.access(physical(normalized.ref.path)),{code:'ENOENT'});
  const output=path.posix.dirname(normalized.ref.path);
  await fs.mkdir(physical(output),{recursive:true});
  await fs.writeFile(physical(normalized.ref.path),normalized.bytes,{flag:'wx'});
  const actual=await ref(normalized.ref.path);assert.deepEqual(actual,normalized.ref);
  for(const row of loaded.media.values())await pocketProductFingerprint(row);
  const descriptor={schemaVersion:1,kind:'campaign-complete-pocket-explicit-media-abi',originalRecitationLayerPinned:POCKET_PRODUCT_PACKETS.recitationLayer,normalizedRecitationLayer:actual,packets:loaded.packets,change:'media.file additionally declares identical media.destination',sourceRows:loaded.recitationLayer.files.length,sourceRowsUnchanged:true,mediaRows:22,backingBytesUnchanged:true,actualMediaCopied:0,actualSourceConstructorPID:process.pid,testsRun:false,browserLaunches:0,serverListeners:0,fullBuildsRun:0,published:false};
  const file=output+'/media-abi.json';await fs.writeFile(physical(file),stable(descriptor),{flag:'wx'});
  const receipt=await ref(file);console.log(JSON.stringify({receipt,originalRecitationLayerPinned:descriptor.originalRecitationLayerPinned,normalizedRecitationLayer:actual,actualMediaCopied:0,published:false}));return{receipt,descriptor};
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){assert.equal(process.argv.length,2);await prepareCampaignCompletePocketProductMediaABI();}
