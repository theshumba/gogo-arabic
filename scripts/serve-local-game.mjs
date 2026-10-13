import http from 'node:http';
import fs from 'node:fs/promises';
import {createReadStream} from 'node:fs';
import path from 'node:path';
const root=process.cwd();
const site=path.resolve('.local/campaignCompletePlayableProduct/builds/complete384-story-pocket-v8-20261013T0103Z/site');
const inventory=JSON.parse(await fs.readFile('.local/campaignCompletePlayableProduct/builds/complete384-story-pocket-v8-20261013T0103Z/final-served-files.json','utf8'));
const backing=new Map(inventory.files.map(row=>[row.file,path.resolve(row.path)]));
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.webmanifest':'application/manifest+json','.png':'image/png','.svg':'image/svg+xml','.jpg':'image/jpeg','.woff':'font/woff','.woff2':'font/woff2','.ttf':'font/ttf','.otf':'font/otf','.wav':'audio/wav','.mp3':'audio/mpeg','.ogg':'audio/ogg'};
http.createServer(async(req,res)=>{
  try{
    if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);res.end();return;}
    if(!['127.0.0.1:3250','localhost:3250'].includes(req.headers.host)){res.writeHead(421);res.end();return;}
    const url=new URL(req.url,'http://127.0.0.1:3250');
    if(url.pathname==='/save-load'){res.writeHead(302,{Location:'/?mode='+(['normal','demo'].includes(url.searchParams.get('mode'))?url.searchParams.get('mode'):'normal')+'&view=saves'});res.end();return;}
    const file=['/','/opening','/game','/pocket'].includes(url.pathname)?'index.html':decodeURIComponent(url.pathname).slice(1);
    if(!file||file.split('/').some(part=>!part||part==='.'||part==='..')||file.includes('\\')){res.writeHead(404);res.end();return;}
    let target=path.join(site,file),stat;
    try{stat=await fs.stat(target);}catch{target=backing.get(file);if(!target){res.writeHead(404);res.end();return;}stat=await fs.stat(target);}
    if(!stat.isFile()||!target.startsWith(root+'/')){res.writeHead(404);res.end();return;}
    res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Content-Length':stat.size,'Cache-Control':'no-store','X-GoGo-Local-Game':'3250','Service-Worker-Allowed':'/'});
    if(req.method==='HEAD'){res.end();return;}
    createReadStream(target).on('error',()=>res.destroy()).pipe(res);
  }catch{if(!res.headersSent)res.writeHead(500);res.end();}
}).listen(3250,'127.0.0.1',()=>console.log('Gogo Arabic is running at http://127.0.0.1:3250/'));
