import http from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {resolve,extname,sep} from 'node:path';
const root=fileURLToPath(new URL('.',import.meta.url));
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.glb':'model/gltf-binary','.png':'image/png','.ogg':'audio/ogg','.mp3':'audio/mpeg'};
let latest={};
http.createServer(async(req,res)=>{try{
 const url=new URL(req.url,'http://localhost');
 if(url.pathname==='/__event'&&req.method==='POST'){let body='';for await(const chunk of req){body+=chunk;if(body.length>20000){res.writeHead(413).end();return;}}latest=JSON.parse(body);res.writeHead(204).end();return;}
 if(url.pathname==='/__state'){res.writeHead(200,{'Content-Type':'application/json'}).end(JSON.stringify(latest));return;}
 const path=resolve(root,'.'+decodeURIComponent(url.pathname==='/'?'/index.html':url.pathname));
 if(!path.startsWith(root.endsWith(sep)?root:root+sep)){res.writeHead(403).end();return;}
 if(!(await stat(path)).isFile()){res.writeHead(404).end();return;}
 res.writeHead(200,{'Content-Type':types[extname(path)]||'application/octet-stream','Cache-Control':'no-cache'});res.end(await readFile(path));
 }catch{res.writeHead(404).end('Not found');}
}).listen(Number(process.env.SOUK_PORT||3156),'127.0.0.1',()=>console.log('Spring Souk playable: http://127.0.0.1:'+(process.env.SOUK_PORT||3156)));
