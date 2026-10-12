import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
import {build, transform} from 'esbuild';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';

const root = process.cwd(), out = '.local/postStoryHistoricalContextPreview';
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const rows = [
  ['baghdad', 'Baghdad', 'Abbasid Baghdad in the 8th and 9th centuries', 'https://www.metmuseum.org/essays/the-art-of-the-abbasid-period-750-1258', 'The Met places Baghdad founding in 762 within the Abbasid period and discusses its early cultural and commercial role.'],
  ['cordoba', 'Cordoba', 'Cordoba in the 8th to 10th centuries', 'https://whc.unesco.org/en/urban-heritage-atlas/cordoba/', 'UNESCO identifies the city cultural importance between the 8th and 10th centuries.'],
  ['timbuktu', 'Timbuktu', 'Timbuktu in the 15th and 16th centuries', 'https://whc.unesco.org/en/list/119/', 'UNESCO places the city economic and cultural high point in the 15th and 16th centuries.'],
  ['damascus', 'Damascus', 'Umayyad Damascus, 661 to 750', 'https://www.metmuseum.org/essays/the-art-of-the-umayyad-period-661-750', 'The Met dates the Umayyad dynasty 661 to 750 and identifies Damascus as its capital.'],
  ['cairo', 'Cairo', 'Cairo in the 14th century', 'https://whc.unesco.org/en/list/89/', 'UNESCO identifies the 14th century as a high point of Historic Cairo.'],
  ['fez', 'Fez', 'Marinid Fez in the 13th and 14th centuries', 'https://whc.unesco.org/en/list/170/', 'UNESCO describes medieval Fez and its development under the Marinids.'],
  ['samarkand', 'Samarkand', 'Timurid Samarkand in the 14th and 15th centuries', 'https://whc.unesco.org/en/list/603/', 'UNESCO identifies the 14th to 15th century Timurid development.'],
  ['granada', 'Granada', 'Nasrid Granada in the 13th and 14th centuries', 'https://whc.unesco.org/en/list/314/', 'UNESCO describes the Nasrid city and 13th to 14th century Generalife.'],
];
export const HISTORICAL_CONTEXT = Object.fromEntries(rows.map(([id, city, inspiration, sourceURL, evidence]) => [id, {id, city, inspiration, sourceURL, evidence, sourceCheckedOn: '2026-10-12', peopleAndNeighbourhoodFictional: true, teachingRegister: 'Present-day Modern Standard Arabic, alongside separately verified Classical and Quranic reading', historicalReconstruction: false, qualifiedHistoricalReview: false}]));
const component = `import {POST_STORY_HISTORICAL_CONTEXT} from '../../data/oasis/postStoryHistoricalContext.js';
export default function PostStoryHistoricalContextMoment({world}) {
  const context=POST_STORY_HISTORICAL_CONTEXT[world];
  if(!context)return null;
  return <details><summary>About {context.city}</summary><p>Inspired by {context.inspiration}. The neighbourhood and people are imagined. Arabic practice uses present-day formal Arabic.</p><a href={context.sourceURL} target="_blank" rel="noopener noreferrer">Historical source</a></details>;
}
`;
async function pin(file, expected) {const bytes = await fs.readFile(file); assert.equal(hash(bytes), expected, file); return bytes;}
async function write(file, bytes) {await fs.mkdir(path.dirname(file), {recursive: true}); await fs.writeFile(file, bytes, {flag: 'wx'}); return {path: file, sha256: hash(bytes), bytes: Buffer.byteLength(bytes)};}
async function main() {
  assert.equal(process.argv.length, 5, 'Declare an exact full private parent, its hash and a fresh name');
  const [parentPath, parentSHA, name] = process.argv.slice(2);
  assert(parentPath.startsWith('.local/') && /^[a-f0-9]{64}$/.test(parentSHA) && /^[a-zA-Z0-9_-]+$/.test(name));
  const stat = await fs.statfs(root); assert(Number(stat.bavail)*Number(stat.bsize)>=1610612736+4194304, 'Preserve the strict1.5GiB reserve');
  const parent = JSON.parse(await pin(parentPath, parentSHA));
  assert.equal(parent.schemaVersion, 1); assert.equal(parent.baseProposalSHA256, '429f6549e17dca808184100c7faaa38089b0dc09f69e46549bb13aa8cd3c58c0');
  assert(parent.files.length>=968 && parent.sourceOnly && !parent.actualPlayed && !parent.actualBuild);
  const file = 'src/components/Opening/PostStoryCompletePreviewMoment.jsx', previous = parent.files.find(row=>row.file===file); assert(previous);
  const old = (await pin(previous.candidate, previous.afterSHA256)).toString(); assert(!old.includes('PostStoryHistoricalContextMoment'));
  let current = "import PostStoryHistoricalContextMoment from './PostStoryHistoricalContextMoment.jsx';\n" + old;
  assert(current.includes('if(!d)return null;'));
  current = current.replace('if(!d)return null;', 'if(!d)return null;const wrapHistorical=child=><><PostStoryHistoricalContextMoment world={d.key}/>{child}</>;');
  let wrapped = 0;
  current = current.replace(/return (<(?:ContinuingLifeIntegrationMoment|SeaOfInkNativeConnectedMoment|GardenOfHarmonyPlayerMoment|Component)\b[^;]*\/>);/g, (_, child)=>{wrapped++; return 'return wrapHistorical('+child+');';});
  assert.equal(wrapped, 4, 'All four original dispatch returns retained');
  const directory = out+'/'+name;
  const source = {
    'src/data/oasis/postStoryHistoricalContext.js': 'export const POST_STORY_HISTORICAL_CONTEXT='+JSON.stringify(HISTORICAL_CONTEXT,null,2)+';\n',
    'src/components/Opening/PostStoryHistoricalContextMoment.jsx': component,
    [file]: current,
  };
  for(const [logical, text] of Object.entries(source)) await transform(text, {loader: logical.endsWith('.jsx')?'jsx':'js', jsx:'automatic'});
  const layerRows=[];
  for(const [logical,text] of Object.entries(source)) {
    const candidate=directory+'/source/'+logical; const row=await write(candidate,text);
    layerRows.push({file:logical,candidate,beforeSHA256:logical===file?previous.afterSHA256:null,afterSHA256:row.sha256});
  }
  const result=await build({entryPoints:[path.resolve(directory+'/source/src/components/Opening/PostStoryHistoricalContextMoment.jsx')],bundle:true,platform:'node',format:'cjs',packages:'external',jsx:'automatic',write:false,logLevel:'silent'});
  const module={exports:{}}, require=createRequire(import.meta.url); new Function('require','module','exports',result.outputFiles[0].text)(require,module,module.exports);
  for(const row of rows){const html=renderToStaticMarkup(React.createElement(module.exports.default,{world:row[0]})); assert(html.includes(row[1])&&html.includes(row[2])&&html.includes(row[3])&&html.includes('present-day formal Arabic'));}
  assert.equal(renderToStaticMarkup(React.createElement(module.exports.default,{world:'gardenOfHarmony'})), '');
  const layer={schemaVersion:1,label:'Source-backed context for eight imagined historical city neighbourhoods',baseProposalSHA256:parent.baseProposalSHA256,files:layerRows,media:[],sourceOnly:true,parent:{path:parentPath,sha256:parentSHA},actualApplication:false,actualBuild:false,actualBrowser:false,actualPlayed:false,qualifiedHistoricalReview:false,published:false};
  const fullRows=parent.files.map(row=>{const addition=layerRows.find(addition=>addition.file===row.file); return addition?{...addition,beforeSHA256:row.beforeSHA256}:row;});
  for(const row of layerRows)if(!fullRows.some(oldRow=>oldRow.file===row.file))fullRows.push(row);
  const overlay=await write(directory+'/layer-overlay.json',JSON.stringify(layer,null,2)+'\n');
  const full=await write(directory+'/overlay.json',JSON.stringify({...parent,label:layer.label,files:fullRows,historicalContextParent:layer.parent,historicalContextWorlds:8,qualifiedHistoricalReview:false},null,2)+'\n');
  const receipt={sourceOnly:true,actualGeneratorPID:process.pid,parent:layer.parent,overlay,fullOverlay:full,sourceFiles:layerRows,parsers:3,actualRenderedCityContexts:8,fantasyAndHomeContextOmitted:true,originalDispatchReturnsRetained:4,newWords:0,newMaps:0,newMedia:0,normalAndDemoStateChanged:false,actualBuild:false,actualBrowser:false,actualPlayed:false,qualifiedHistoricalReview:false,ownerAcceptance:false,published:false};
  await write(directory+'/receipt.json',JSON.stringify(receipt,null,2)+'\n'); console.log(JSON.stringify(receipt));
}
await main();
