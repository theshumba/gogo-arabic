// Read-only source-fixture mapping. Actual Root builds instead create the declared helper file.
import fs from'node:fs';import path from'node:path';import assert from'node:assert/strict';import{registerHooks}from'node:module';import{pathToFileURL,fileURLToPath}from'node:url';import{transformSync}from'esbuild';
import{ROOT,sha,HELPER,HELPER_SHA}from'./reviewInputHostIntegrationCore.mjs';
export function reviewInputHostIntegrationModule(composition,{resolveAbsent=true,loaded=[]}={}){
 assert.equal(composition.declaredAbsentHelper.file,HELPER);assert.equal(composition.declaredAbsentHelper.beforeSHA256,null);assert.equal(composition.declaredAbsentHelper.afterSHA256,HELPER_SHA);const root=path.resolve(ROOT,composition.sourceRoot),rows=new Map(composition.rows.map(r=>[pathToFileURL(path.join(root,r.file)).href,r])),helper=pathToFileURL(path.join(root,HELPER)).href;
 assert(!fs.existsSync(path.join(root,HELPER)),'The original helper slot must genuinely be absent for this fixture');
 const stripped=url=>{const u=new URL(url);u.search='';u.hash='';return u.href;};
 return registerHooks({
  resolve(specifier,context,next){if(resolveAbsent&&context.parentURL&&(specifier.startsWith('.')||specifier.startsWith('file:'))){const target=stripped(new URL(specifier,context.parentURL).href);if(target===helper){assert(rows.has(target));return{url:target,shortCircuit:true};}}return next(specifier,context);},
  load(url,context,next){const u=new URL(url);if(u.protocol!=='file:')return next(url,context);const target=stripped(url),row=rows.get(target),file=fileURLToPath(target);
   if(row){const source=fs.readFileSync(path.resolve(ROOT,row.candidate));assert.equal(sha(source),row.afterSHA256);if(row.beforeSHA256!==null)assert.equal(sha(fs.readFileSync(file)),row.beforeSHA256);else assert.equal(target,helper);loaded.push({file:row.file,originalTarget:file,declaredAbsent:row.beforeSHA256===null,actualSource:row.candidate,sha256:row.afterSHA256,sourceFixtureOnly:true});if(file.endsWith('.jsx'))return{format:'module',source:transformSync(source.toString().replaceAll('import.meta.env.BASE_URL',JSON.stringify('/')),{loader:'jsx',format:'esm',jsx:'automatic',target:'es2022'}).code,shortCircuit:true};return{format:'module',source:source.toString(),shortCircuit:true};}
   if(file.startsWith(root+path.sep)&&file.endsWith('.css'))return{format:'module',source:'export default {};',shortCircuit:true};
   if(file.startsWith(root+path.sep)&&file.endsWith('.jsx'))return{format:'module',source:transformSync(fs.readFileSync(file,'utf8').replaceAll('import.meta.env.BASE_URL',JSON.stringify('/')),{loader:'jsx',format:'esm',jsx:'automatic',target:'es2022'}).code,shortCircuit:true};
   return next(url,context);
  }
 });
}
