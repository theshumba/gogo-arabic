import fs from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {build} from 'esbuild';

const root=process.cwd();
const site=path.resolve('.local/campaignCompletePlayableProduct/builds/complete384-story-pocket-v8-20261013T0103Z/site');
const native='.local/campaignCompleteNextNative/builds/courtyard-shared-v10-native-07/artifacts';
const inventory=JSON.parse(await fs.readFile('.local/campaignCompletePlayableProduct/builds/complete384-story-pocket-v8-20261013T0103Z/final-served-files.json','utf8'));
const backing=new Map(inventory.files.map(row=>[row.file,row.path]));
const oldConfiguration=JSON.parse(await fs.readFile('.local/campaignCompletePocketRecitations/builds/full384-story422-v8-native-01/artifacts/worker-configuration.json','utf8'));
const configuration=JSON.parse(await fs.readFile(native+'/worker-configuration.json','utf8'));
const env={DEV:false,PROD:true,MODE:'complete-local-game',BASE_URL:'/',VITE_POSTHOG_KEY:'',VITE_API_URL:''};
const result=await build({absWorkingDir:root,entryPoints:['src/localGame.jsx'],outdir:site,bundle:true,splitting:true,format:'esm',platform:'browser',target:'firefox128',jsx:'automatic',minify:true,metafile:true,write:false,charset:'utf8',legalComments:'inline',entryNames:'assets/game-[hash]',chunkNames:'assets/chunk-[hash]',assetNames:'assets/bundled-[hash]',define:{'import.meta.env':JSON.stringify(env),'process.env.NODE_ENV':'"production"'},loader:{'.png':'file','.svg':'file','.woff':'file','.woff2':'file','.ttf':'file','.otf':'file'}});
const entry=Object.entries(result.metafile.outputs).find(([,row])=>row.entryPoint==='src/localGame.jsx');
if(!entry?.[1].cssBundle)throw Error('The game screen did not compile.');
const url=file=>'/'+path.relative(site,path.resolve(file));
const html=(await fs.readFile(site+'/index.html','utf8')).replace(/\/assets\/game-[A-Za-z0-9_-]+\.css/g,url(entry[1].cssBundle)).replace(/data-entry="[^"]+"/,'data-entry="'+url(entry[0])+'"');
const files=new Map(result.outputFiles.map(file=>[path.relative(site,file.path),Buffer.from(file.contents)]));
files.set('index.html',Buffer.from(html));
files.set('bootstrap.js',await fs.readFile('src/localGameBootstrap.js'));
const shellFiles=[];
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
for(const [file,bytes]of files)shellFiles.push({path:file,bytes:bytes.length,sha256:hash(bytes)});
for(const row of configuration.shellManifest.files.filter(row=>row.path.startsWith('assets/fonts/'))){const bytes=await fs.readFile(backing.get(row.path));shellFiles.push({path:row.path,bytes:bytes.length,sha256:hash(bytes)});}
shellFiles.sort((a,b)=>a.path.localeCompare(b.path));
const total=shellFiles.reduce((sum,row)=>sum+row.bytes,0);
if(total>32*1024*1024)throw Error('The game download exceeds 32 MB.');
configuration.shellManifest={version:hash(Buffer.from(JSON.stringify(shellFiles))),files:shellFiles};
configuration.previousShellVersion=oldConfiguration.shellManifest.version;
configuration.olderShellVersion=oldConfiguration.previousShellVersion;
const worker=await build({absWorkingDir:root,entryPoints:['src/services/localNativeWorker.js'],bundle:true,format:'iife',platform:'browser',target:'firefox128',minify:true,write:false,charset:'utf8',define:{'import.meta.env':JSON.stringify(env),'process.env.NODE_ENV':'"production"'},plugins:[{name:'local-game-download',setup(builder){builder.onResolve({filter:/^local-game-worker-config$/},()=>({path:'configuration',namespace:'local-game-download'}));builder.onLoad({filter:/.*/,namespace:'local-game-download'},()=>({contents:'export default '+JSON.stringify(configuration),loader:'js'}));}}]});
files.set('sw.js',Buffer.from(worker.outputFiles[0].contents));
for(const [file,bytes]of files){const target=path.join(site,file);await fs.mkdir(path.dirname(target),{recursive:true});await fs.writeFile(target,bytes);}
console.log('Built the game and downloads on 3250. Download size: '+(total/1024/1024).toFixed(1)+' MB.');
