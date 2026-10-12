import http from 'node:http';
import fs from 'node:fs/promises';
import {createReadStream} from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';

assert.equal(process.argv.length, 4, 'Supply the actual product receipt and its SHA256');
const root=process.cwd(), [productPath, productSHA]=process.argv.slice(2);
assert(productPath.startsWith('.local/campaignCompletePreview/builds/') && /^[a-f0-9]{64}$/.test(productSHA));
const digest=bytes=>createHash('sha256').update(bytes).digest('hex');
const bytes=await fs.readFile(productPath); assert.equal(digest(bytes),productSHA);
const product=JSON.parse(bytes); assert.equal(product.actualProductCompiled,true); assert.equal(product.published,false);
assert(product.site.startsWith('.local/campaignCompletePreview/builds/') && product.site.endsWith('/site'));
const inventoryBytes=await fs.readFile(product.privateInventory.path); assert.equal(digest(inventoryBytes),product.privateInventory.sha256);
const inventory=JSON.parse(inventoryBytes), files=new Map(inventory.files.map(row=>[row.file,row]));
assert(files.has('index.html')&&files.has('bootstrap.js'));
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.png':'image/png','.svg':'image/svg+xml','.wav':'audio/wav','.m4a':'audio/mp4','.mp3':'audio/mpeg','.woff':'font/woff','.woff2':'font/woff2','.ttf':'font/ttf','.otf':'font/otf'};
const server=http.createServer(async(req,res)=>{
  try {
    if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);res.end();return;}
    const pathname=decodeURIComponent(new URL(req.url,'http://127.0.0.1:3247').pathname);
    const file=['/','/opening'].includes(pathname)?'index.html':pathname.slice(1);
    if(!file||file.includes('\\')||file.split('/').includes('..')||!files.has(file)){res.writeHead(404);res.end();return;}
    const absolute=path.resolve(root,product.site,file), row=files.get(file), stat=await fs.lstat(absolute);
    assert(stat.isFile()&&!stat.isSymbolicLink()&&stat.size===row.bytes); assert.equal(await fs.realpath(absolute),absolute);
    res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Content-Length':stat.size,'Cache-Control':'no-store','X-GoGo-Private-Product':productSHA,'X-Content-Type-Options':'nosniff'});
    if(req.method==='HEAD'){res.end();return;}
    const stream=createReadStream(absolute); stream.on('error',()=>res.destroy()); res.on('close',()=>stream.destroy()); stream.pipe(res);
  } catch {if(!res.headersSent)res.writeHead(500);res.end();}
});
server.on('error',error=>{console.error(error.code==='EADDRINUSE'?'Another local app is using port3247. No app was stopped.':error.message);process.exitCode=1;});
server.listen(3247,'127.0.0.1',()=>console.log(JSON.stringify({url:'http://127.0.0.1:3247/?mode=demo',actualServerPID:process.pid,product:productPath,productSHA256:productSHA,localOnly:true,published:false})));
