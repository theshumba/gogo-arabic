import http from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {resolve,extname,sep} from 'node:path';
const root=fileURLToPath(new URL('.',import.meta.url)),vendor=fileURLToPath(new URL('../oasis-3d/vendor/',import.meta.url)),ambience=fileURLToPath(new URL('../oasis-3d/assets/',import.meta.url));
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.mp3':'audio/mpeg','.ogg':'audio/ogg'};
let latest={};const port=Number(process.env.LANTERN_PORT||3166);
http.createServer(async(req,res)=>{try{
 const url=new URL(req.url,'http://localhost');
 if(url.pathname==='/__event'&&req.method==='POST'){let body='';for await(const c of req){body+=c;if(body.length>20000){res.writeHead(413).end();return;}}latest=JSON.parse(body);res.writeHead(204).end();return;}
 if(url.pathname==='/__state'){res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'}).end(JSON.stringify(latest));return;}
 let base=root,name=url.pathname==='/'?'/index.html':url.pathname;
 if(name.startsWith('/vendor/')){base=vendor;name=name.slice(7);}else if(name.startsWith('/ambience/')){base=ambience;name=name.slice(9);if(!['/fountain-water.ogg','/birds-daytime.mp3'].includes(name)){res.writeHead(404).end();return;}}
 const path=resolve(base,'.'+decodeURIComponent(name));if(!path.startsWith(base.endsWith(sep)?base:base+sep)||!(await stat(path)).isFile()){res.writeHead(404).end();return;}
 res.writeHead(200,{'Content-Type':types[extname(path)]||'application/octet-stream','Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'}).end(await readFile(path));
 }catch{res.writeHead(404).end('Not found');}
}).listen(port,'127.0.0.1',()=>console.log(`Lantern Lane: http://127.0.0.1:${port}/`));
