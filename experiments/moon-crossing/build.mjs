import {build} from 'esbuild';
import {readFileSync as read,writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {homedir} from 'node:os';
import {resolve} from 'node:path';
import {execFileSync} from 'node:child_process';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const target=process.argv[2]||homedir()+'/Desktop/GoGo Arabic - Moon Crossing 3D.html';
const src=p=>read(p,'utf8'),data=(p,t)=>'data:'+t+';base64,'+read('../../public/'+p).toString('base64');
const libs='../oasis-3d/vendor/',font='assets/revamp/fonts/';
const sounds={},words={};
const vocab=JSON.parse(src('../../src/data/opening/audioModels.json'));
for(const id of ['qamar','najm']){
  words[id]=vocab[id].ar;sounds[id]=data('assets/opening/audio/'+vocab[id].file,'audio/wav');
}
for(const id of ['night','water','step-0','step-1','door-open','stairs'])sounds[id]=data('revamp/sfx/'+id+'.m4a','audio/mp4');
const {outputFiles}=await build({entryPoints:['game.js'],bundle:true,write:false,minify:true,format:'iife',target:'es2022',alias:{three:resolve(libs+'three.module.js')}});
const classic=execFileSync(process.execPath,['../../docs/stills-royal-court/build.mjs','/dev/stdout'],{maxBuffer:5000000}).toString()
 .replace('</style>', 'body{background:transparent}main.single{padding:0;width:min(94vw,calc((100svh - 152px)*1.087));min-width:0}header,#switcher,footer,.single .brand{display:none!important}.single .talk{background:var(--night)}</style>')
 .replace('window.ready=true;',`expand(2);select(2);window.addEventListener('message',e=>{if(e.source!==parent)return;
 if(e.data==='hide'){held.clear();active=-1;voice?.pause();ambience?.pause()}
 if(e.data==='show'){active=2;courts[2].canvas.focus()}
 if(e.data==='reset')courts[2].reset();
 if(typeof e.data?.sound==='boolean'&&sound!==e.data.sound)toggleSound()});
 window.ready=true;`)
 .replace("if(e.key==='Escape')return expand(-1);","if(e.key==='Escape')return parent.postMessage('return','*');")
 .replace("if('123'.includes(e.key))return expand(Number(e.key)-1);","if('123'.includes(e.key))return;")
 .replace('if(!sound)toggleSound();','if(!sound)return;')
 .replace('if(!c.el.hidden){','if(!c.el.hidden&&active===2){')
 .replace('function soundscape(){','function soundscape(){if(!window.ready)return;');
const content=src('index.html').replace('NASKH_FONT',data(font+'NotoNaskhArabic.ttf','font/ttf'))
 .replace('/*ASSETS*/',()=> 'const media='+JSON.stringify({sounds,words,classic:Buffer.from(classic).toString('base64')})+';')
 .replace('/*BUNDLE*/',()=>outputFiles[0].text.replaceAll('</script','<\\/script'));
writeFileSync(target,content+'\n<!--\n'+src(libs+'LICENSE')+'\n'+src('../../public/'+font+'NotoNaskhArabic-OFL.txt')+'\n-->\n');
console.log(target);
