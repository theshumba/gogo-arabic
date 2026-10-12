// New private source connection only. A source fixture never becomes a played predecessor.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
export const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
export const OUT='.local/palaceEndingNativeHostComposition';
export const ENDING={path:'.local/palaceEndingRegistration/palaceEndingRegistration-ready-source-hashes-v2.json',sha256:'bf9de8f3038a1fac03bdf236a9288996ce91382112f0a88cf290eb163e344e72'};
export const PROPOSAL={path:'.local/palaceEndingRegistration/source-v4/proposal.json',sha256:'429f6549e17dca808184100c7faaa38089b0dc09f69e46549bb13aa8cd3c58c0'};
export const SCHOLAR={path:'.local/palaceScholarRegistration/palaceScholarRegistration-ready-source-hashes.json',sha256:'7af38d7c892e7606213d01883c69fb01cb86750a73af26fa507a37785ecffe70'};
export const BASE={path:'.local/nativePlayableOverlayComposition/v2/root-preparations/root-native-playable-overlay-v2-resume-20261012144154Z/nativeStreamingApplication-prepared.json',sha256:'954596738c432a155f12a4d3b091a07d03d54478fa724f9a41f5c1a33b9d0b1d'};
export const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
export const stable=v=>JSON.stringify(v,(_k,x)=>x&&typeof x==='object'&&!Array.isArray(x)?Object.fromEntries(Object.entries(x).sort(([a],[b])=>a.localeCompare(b))):x);
export const read=f=>fs.readFile(path.resolve(ROOT,f));
export async function localFile(f){assert(typeof f==='string'&&f.startsWith('.local/')&&!f.split(/[\\/]/).includes('..'));let at=ROOT;for(const part of f.split('/')){at=path.join(at,part);assert(!(await fs.lstat(at)).isSymbolicLink(),'No symlink in private evidence');}assert((await fs.lstat(at)).isFile());return at;}
export async function pin(r){assert(r&&typeof r.path==='string'&&!r.path.split(/[\\/]/).includes('..')&&/^[a-f0-9]{64}$/.test(r.sha256));if(r.path.startsWith('.local/'))await localFile(r.path);const b=await read(r.path);assert.equal(sha(b),r.sha256,r.path);return b;}
export async function ref(f){return{path:f,sha256:sha(await read(f))};}
export async function capacity(extra=0){const v=await fs.statfs(ROOT,{bigint:true}),free=Number(v.bavail*v.bsize);assert(free>=1610612736+extra,'Keep1.5GiB reserve and declared additional output/headroom');return free;}
export async function writeNew(f,v){assert(f.startsWith(OUT+'/')||f.startsWith('scripts/palaceEndingNativeHostComposition')||f.startsWith('docs/complete-game/palaceEndingNativeHostComposition'));await capacity(typeof v==='string'?Buffer.byteLength(v):0);await fs.mkdir(path.dirname(path.resolve(ROOT,f)),{recursive:true});await fs.writeFile(path.resolve(ROOT,f),typeof v==='string'||Buffer.isBuffer(v)?v:JSON.stringify(v,null,2)+'\n',{flag:'wx'});return ref(f);}
export function safeName(name){assert(/^[A-Za-z0-9_-]{1,96}$/.test(name));return OUT+'/root-preparations/'+name;}
export function rejectSynthetic(d){for(const k of['synthetic','fixture','sourceFixture','sourceFixtureOnly','sourceOnly','predecessorFixture','demoOnly'])assert.notEqual(d?.[k],true,k+' cannot supply a real Scholar whole');}
export async function preparation(){const m=JSON.parse(await read(OUT+'/manifest-v5.json'));assert.deepEqual(m.endingReady,ENDING);assert.deepEqual(m.endingProposal,PROPOSAL);assert.deepEqual(m.nativeBase,BASE);for(const r of m.sourcePins)await pin(r);for(const r of m.nativeRows)await pin(r.candidate);const p=JSON.parse(await pin(PROPOSAL));assert.equal(p.files.length,82);for(const r of p.files)await pin({path:r.candidate,sha256:r.afterSHA256});return{m,p};}
export async function ready(){const d=JSON.parse(await read(OUT+'/ready-source-hashes.json'));assert.equal(d.sourcePreparationReady,true);assert.equal(d.actualNativeEndingHost,false);assert.equal(d.actualCompiled,false);assert.equal(d.actualPlayedParents,0);for(const[f,h]of Object.entries({...d.files,...d.privateArtifactPins,...d.protectedPins}))await pin({path:f,sha256:h});return ref(OUT+'/ready-source-hashes.json');}
export function closedTool(t){assert.equal(t.exit_code,0);assert.equal(t.session_id,undefined);assert(/^[a-f0-9]+$/.test(t.chunk_id||''));assert.equal(typeof t.output,'string');return true;}
export function compileTerminal(t,command,cwd){assert.deepEqual(t.command,command);assert.equal(t.cwd,cwd);assert.equal(t.actualExitCode,0);assert.equal(t.actualSignal,null);assert.equal(t.error,undefined);assert(Date.parse(t.finishedAtUTC)>=Date.parse(t.startedAtUTC));return true;}
