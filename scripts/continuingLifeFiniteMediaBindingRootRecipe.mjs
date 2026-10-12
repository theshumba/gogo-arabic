// Root may consume actual supplied stages after their independent freeze. This creates no output or plan.
import assert from'node:assert/strict';import{fileURLToPath}from'node:url';
import{read,pin,composeBinding}from'./continuingLifeFiniteMediaBinding-core.mjs';
export async function continuingLifeFiniteMediaBindingRootRecipe(refs){assert(refs?.artifactReady&&refs?.connectedStage&&refs?.saveSchemaStage,'Supply all three exact pinned actual stage references');return composeBinding(refs);}
if(process.argv[1]===fileURLToPath(import.meta.url)){assert.equal(process.argv.length,3,'Use one Root-owned JSON file of exact artifactReady/connectedStage/saveSchemaStage references');const refs=JSON.parse(await read(process.argv[2]));for(const r of Object.values(refs))await pin(r);console.log(JSON.stringify(await continuingLifeFiniteMediaBindingRootRecipe(refs),null,2));}
