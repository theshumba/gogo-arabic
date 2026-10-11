import fs from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {build} from 'esbuild';
// Memory-only graph evaluation. No app build, storage host, browser, network or media.
export async function continuingLifeIntegrationGraph(edition,entry,{candidate=true,execute=true}={}){
 const root=process.cwd(),base=path.resolve('.local/nativeOfflineIntegration/preparation12/'+edition+'/source'),out=path.resolve('.local/continuingLifeIntegration/candidates/'+edition),targetCandidates=[...(candidate?[path.join(out,entry)]:[]),path.join(base,entry),path.join(root,entry)];let target;for(const p of targetCandidates){try{await fs.access(p);target=p;break;}catch{}}if(!target)throw Error('Missing exact sparse graph entry');
 const plugin={name:'continuing-life-exact-sparse-source',setup(b){b.onResolve({filter:/^\./},async a=>{const actual=path.resolve(path.dirname(a.importer),a.path),rel=a.importer.startsWith(out)?path.relative(out,actual):a.importer.startsWith(base)?path.relative(base,actual):path.relative(root,actual);for(const origin of [...(candidate?[path.join(out,rel)]:[]),path.join(base,rel),path.join(root,rel)])for(const ext of ['','.js','.jsx','.json']){try{await fs.access(origin+ext);return{path:origin+ext};}catch{}}return null;});}};
 const result=await build({entryPoints:[target],bundle:true,write:false,outdir:path.join(out,'memory-only'),format:'esm',platform:execute?'node':'browser',target:'es2022',plugins:[plugin],metafile:true,logLevel:'silent'}),file=result.outputFiles[0];
 return {exports:execute?await import('data:text/javascript;base64,'+Buffer.from(file.contents).toString('base64')):undefined,executed:execute,entry:target,sha256:createHash('sha256').update(file.contents).digest('hex'),inputs:Object.keys(result.metafile.inputs),write:false};
}
