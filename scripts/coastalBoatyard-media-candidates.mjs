// Prepare additive private copies for the next actual district registration.
// Existing production media, owner art and all running browsers stay unchanged.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {COASTAL_BOATYARD_ART} from '../src/data/oasis/coastalBoatyardArt.js';
import {COASTAL_BOATYARD_IDS} from '../src/data/oasis/coastalBoatyardPlaces.js';
import {COASTAL_BOATYARD_WORDS} from '../src/data/oasis/coastalBoatyardWords.js';
import {COASTAL_BOATYARD_WORD_ART} from '../src/data/oasis/coastalBoatyardTeaching.js';

const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const BASE='.local/complete-game-evidence';
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const read=file=>fs.readFile(path.resolve(ROOT,file));
const json=async file=>JSON.parse((await read(file)).toString('utf8'));

export async function prepareCoastalBoatyardMedia(output=BASE+'/coastalBoatyard-additive-media') {
  const basePath=BASE+'/coastalBoatyard-player-registration/shared-proposals.json';
  const proposal=await json(basePath),pure=await json(BASE+'/coastalBoatyard-player-registration/pure-registration-result.json');
  assert.equal(sha(await read(basePath)),pure.proposalSHA256);
  assert.equal(proposal.sourceOnly,true);assert.equal(proposal.applied,false);
  assert.equal(proposal.copies.length,73);assert.equal(proposal.appendAudioRows,73);
  const artPath=BASE+'/coastalBoatyard-runtime-art/result.json',art=await json(artPath);
  assert.equal(art.unregistered,true);assert.equal(art.productionWrites,0);
  assert.equal(art.earlierCastRowsExact,217);assert.deepEqual(art.protectedChanged,[]);
  for(const [file,expected]of Object.entries(art.sourceHashes))assert.equal(sha(await read(file)),expected,file);
  const pins=(await json('docs/complete-game/silentStableHandoffEvidence.json')).ownerMixedFilePins;
  for(const [file,expected]of Object.entries(pins))assert.equal(sha(await read(file)),expected,file);
  const rows=[];
  async function add(source,destination,expected) {
    assert(/^public\/assets\/opening\/[A-Za-z0-9_/-]+\.(png|wav)$/.test(destination));
    assert(!rows.some(row=>row.destination===destination));
    const actual=await fs.realpath(path.resolve(ROOT,source));
    assert(actual.startsWith(path.join(ROOT,'.local')+path.sep),'Use retained private original media');
    const bytes=await read(actual),hash=sha(bytes);if(expected)assert.equal(hash,expected,source);
    if(destination.endsWith('.png'))assert.equal(bytes.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
    else {assert.equal(bytes.subarray(0,4).toString(),'RIFF');assert.equal(bytes.subarray(8,12).toString(),'WAVE');}
    const old=await read(destination).catch(e=>{if(e.code==='ENOENT')return null;throw e;});
    assert(!old||sha(old)===hash,'Never replace existing production media: '+destination);
    rows.push({source:path.relative(ROOT,actual).split(path.sep).join('/'),destination,sha256:hash,bytes:bytes.length,existingProductionSHA256:old?sha(old):null});
  }
  for(const row of proposal.copies)await add(row.source,row.destination,row.sha256);
  const native=BASE+'/coastalBoatyard-runtime-art/assets/';
  for(const key of [...Object.keys(COASTAL_BOATYARD_ART),...Object.keys(COASTAL_BOATYARD_WORD_ART),...Object.keys(COASTAL_BOATYARD_IDS).map(id=>'ground-'+id)])
    await add(native+key+'.png','public/assets/opening/'+key+'.png');
  for(const id of Object.keys(COASTAL_BOATYARD_WORDS))await add(native+'coastalBoatyard-word-'+id+'.png','public/assets/opening/word-'+id+'.png');
  const sheet=BASE+'/native-people-atlas-registration/Boatyard/art/people-cohort-223.png';
  const sheetBytes=await read(sheet);assert.equal(sheetBytes.readUInt32BE(16),256);assert.equal(sheetBytes.readUInt32BE(20),5352);
  await add(sheet,'public/assets/opening/people-cohort-223.png','ba19f3146b7a0b3ae6352ce5d7ba6544745fcae653e8afac46d028e284e1a154');
  assert.equal(rows.length,160);assert(!rows.some(row=>row.destination==='public/assets/opening/people.png'));
  output=path.resolve(ROOT,output);assert(output.startsWith(path.join(ROOT,BASE)+path.sep));
  assert.equal(await fs.stat(output).catch(()=>null),null,'Retain earlier private preparations');
  await fs.mkdir(output);
  for(const row of rows) {
    const target=path.join(output,'candidates',row.destination);
    await fs.mkdir(path.dirname(target),{recursive:true});await fs.copyFile(path.join(ROOT,row.source),target,fs.constants.COPYFILE_EXCL);
    assert.equal(sha(await fs.readFile(target)),row.sha256,row.destination);
    row.candidate=path.relative(ROOT,target).split(path.sep).join('/');
  }
  for(const [file,expected]of Object.entries(pins))assert.equal(sha(await read(file)),expected,file);
  const result={sourceOnly:true,applied:false,mediaFiles:rows.length,newAudioFiles:73,exactWordDiagramBindings:48,groundLayers:6,nativeProps:32,separateCastRows:223,originalOwnerCastRows:217,originalOwnerCastSHA256:pins['public/assets/opening/people.png'],baseProposalSHA256:sha(await read(basePath)),runtimeArtProofSHA256:sha(await read(artPath)),sourceScriptSHA256:sha(await read('scripts/coastalBoatyard-media-candidates.mjs')),rows,ownerMixedFilePins:pins,productionWrites:0,browserLaunches:0,playback:0,actualBoatyardJourneys:0,qualifiedNativeHumanOwnerAcceptance:'pending',releaseReady:false,published:false};
  await fs.writeFile(path.join(output,'media-candidates.json'),JSON.stringify(result,null,2)+'\n',{flag:'wx'});
  return result;
}

if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
  const result=await prepareCoastalBoatyardMedia(process.argv[2]);
  console.log(JSON.stringify({sourceOnly:true,privateMediaCandidates:result.mediaFiles,productionWrites:0,browserLaunches:0,playback:0,published:false}));
}
