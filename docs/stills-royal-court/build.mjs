import {readFileSync,writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {homedir} from 'node:os';

process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const read = p=>readFileSync(p,'utf8');
const base = '../../public/', here = 'revamp/places/audience-court/';
const data = (p,mime)=>'data:'+mime+';base64,'+readFileSync(base+p).toString('base64');
const place=JSON.parse(read(base+here+'place.json'));
const images = [here+'ground.png',here+'objects.png','assets/opening/people.png'].map(p=>data(p,'image/png'));
const sounds={};
for(const id of ['water','night','birds-day','step-0','step-1','bump','door-open','page'])
  sounds[id]=data('revamp/sfx/'+id+'.m4a','audio/mp4');
const models=JSON.parse(read('../../src/data/opening/audioModels.json'));
const words={};
for (const [id,pron,en] of [['qamar','qamar','Moon'],['najm','najm','Star'],['maa','māʾ','Water'],['bab','bāb','Door']]){
  const {file,ar}=models[id];
  sounds[id]=data('assets/opening/audio/'+file,file.endsWith('.wav')?'audio/wav':'audio/mp4');
  words[id]={ar,pron,en};
}
const walker=read('../../src/game/systems/NativeGridWalker.js').replace(/^export /gm,'');
const js=[walker,'const assets='+JSON.stringify({place,images,sounds,words})+';',read('paint.js'),read('play.js')].join('\n');
const html=read('viewer.html').replace('PIXEL_FONT',data('assets/fonts/PixeloidSans.ttf','font/ttf'))
  .replace('ARABIC_FONT',data('assets/revamp/fonts/NotoNaskhArabic.ttf','font/ttf')).replace('/*GAME*/',()=>js);
writeFileSync(process.argv[2]||homedir()+'/Desktop/GoGo Arabic - Three Courts.html',html);
