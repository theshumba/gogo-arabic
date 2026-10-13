import assert from 'node:assert/strict';
import {pin} from './campaignCompletePreviewCore.mjs';

export async function assertCampaignCompletePocketMediaContext(context,manifest,additive){
  const expected=new Map(manifest.media.map(row=>[row.file,row])),ordinary=new Map(manifest.ordinaryMedia.actualReferencedMedia.map(row=>[row.file,row]));
  for(const row of additive.media.values()){assert(!expected.has(row.file),'Additive media conflicts with original media');expected.set(row.file,row);}
  for(const [file,actual]of context.media){const declared=expected.get(file);assert(declared&&actual.sha256===declared.sha256&&actual.bytes===declared.bytes,'No undeclared registered media can enter the current product: '+file);if(additive.media.has(file))assert.equal(actual.path,declared.path);}
  const ordinaryClosure=[];
  for(const [file,declared]of expected){
    const actual=context.media.get(file);
    if(actual){assert.equal(actual.sha256,declared.sha256);assert.equal(actual.bytes,declared.bytes);continue;}
    assert(!additive.media.has(file),'Every new media alias must be present in the actual ordered context');
    assert.equal(declared.from,'actual-ordinary-placement-art');assert.equal(ordinary.get(file)?.from,declared.from,'Only the original manifest ordinary-media closure can supplement registered media');
    await pin(declared);ordinaryClosure.push(declared);
  }
  assert.equal(context.media.size+ordinaryClosure.length,expected.size);
  return{schemaVersion:1,registeredMediaFiles:context.media.size,ordinaryClosureMediaFiles:ordinaryClosure.length,ordinaryClosure,totalDeclaredMediaFiles:expected.size,allOriginalServedMediaRetained:true,undeclaredRegisteredMedia:0,additiveMediaFiles:additive.media.size};
}
