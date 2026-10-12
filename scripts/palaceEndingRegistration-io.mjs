// Local regular-file evidence only. No network, browser, application or positive parent creation.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';

export const PALACE_ENDING_REGISTRATION_ROOT=path.resolve(path.dirname(new URL(import.meta.url).pathname),'..');
export const PALACE_ENDING_REGISTRATION_PROPOSAL='.local/palaceEndingRegistration/source-v4/proposal.json';
export const PALACE_ENDING_REGISTRATION_NORMAL_DATA='.local/palaceEndingRegistration/source-normal-data-v4.json';
export const PALACE_ENDING_REGISTRATION_PLACEMENTS='.local/palaceEndingRegistration/placements-v4.json';
export const PALACE_ENDING_REGISTRATION_BROWSER_SOURCE='.local/palaceEndingRegistration/browser-source-proof-v4.json';
export const PALACE_ENDING_REGISTRATION_PROFILES=['reader','letters','beginner'];
export const PALACE_ENDING_REGISTRATION_PAGES=['oasis_village','ancient_library','desert_marketplace','farmland','bedouin_camp','mountain_village','coastal_port','royal_palace'];
export const palaceEndingRegistrationSHA=bytes=>createHash('sha256').update(bytes).digest('hex');
export const palaceEndingRegistrationBytes=file=>fs.readFile(path.resolve(PALACE_ENDING_REGISTRATION_ROOT,file));
export const palaceEndingRegistrationJSON=async file=>JSON.parse(await palaceEndingRegistrationBytes(file));
export async function palaceEndingRegistrationSpace(additional=0){
 const v=await fs.statfs(PALACE_ENDING_REGISTRATION_ROOT,{bigint:true});
 assert(v.bavail*v.bsize>=1610612736n+BigInt(additional),'Keep the 1.5 GiB reserve');
}
export function palaceEndingRegistrationRejectFixture(value){
 for(const key of ['sourceFixtureOnly','sourceOnly','sourceFixture','fixture','predecessorFixture','demoOnly'])
  assert.notEqual(value?.[key],true,'Source/demo fixtures cannot be genuine whole eighth-Scholar or earned-page parents');
}
export async function palaceEndingRegistrationPrivateFile(file){
 assert(typeof file==='string'&&file&&!file.split(/[\\/]/).includes('..'),'An exact local private evidence path is required');
 const original=path.resolve(PALACE_ENDING_REGISTRATION_ROOT,file),base=await fs.realpath(path.join(PALACE_ENDING_REGISTRATION_ROOT,'.local'));
 const resolved=await fs.realpath(original);assert(resolved.startsWith(base+path.sep),'Evidence stays in the private local tree');
 assert((await fs.lstat(original)).isFile(),'Independent regular private file required');
 let at=path.parse(original).root;
 for(const part of original.slice(at.length).split(path.sep)){at=path.join(at,part);assert(!(await fs.lstat(at)).isSymbolicLink(),'No symlink in a private evidence path');}
 return original;
}
export async function palaceEndingRegistrationIndependentFile(base,name){
 assert(typeof name==='string'&&name&&!path.isAbsolute(name)&&!name.split(/[\\/]/).includes('..'));
 const original=path.resolve(base,name);assert(original.startsWith(path.resolve(base)+path.sep));
 const resolved=await fs.realpath(original);assert(resolved.startsWith(await fs.realpath(base)+path.sep));
 let at=base;for(const part of name.split(/[\\/]/)){at=path.join(at,part);assert(!(await fs.lstat(at)).isSymbolicLink(),'No independent snapshot symlink');}
 assert((await fs.lstat(original)).isFile());return original;
}
export async function palaceEndingRegistrationFrozenData(){
 // This descriptor is written only after the exact Scholar graph is frozen and Ending composition passes.
 const d=await palaceEndingRegistrationJSON('.local/palaceEndingRegistration/source-data.json');
 assert.equal(d.sourceOnly,true);assert.equal(d.scholarGraphPinned,true);assert.equal(d.compositionReady,true);
 assert(d.file.startsWith('.local/palaceEndingRegistration/fixtures/')&&!d.file.includes('..'));
 assert.equal(palaceEndingRegistrationSHA(await palaceEndingRegistrationBytes(d.file)),d.sha256);
 const p=await palaceEndingRegistrationJSON(PALACE_ENDING_REGISTRATION_PROPOSAL);
 assert.equal(p.sourceOnly,true);assert.equal(p.applied,false);assert.equal(p.previousStage,'PalaceScholar');
 for(const row of p.baseInputs)assert.equal(palaceEndingRegistrationSHA(await palaceEndingRegistrationBytes(row.file)),row.sha256,row.file);
 for(const row of p.files)assert.equal(palaceEndingRegistrationSHA(await palaceEndingRegistrationBytes(row.candidate)),row.afterSHA256,row.candidate);
 return import(pathToFileURL(path.resolve(PALACE_ENDING_REGISTRATION_ROOT,d.file)).href);
}
