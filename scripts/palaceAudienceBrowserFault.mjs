// Local disposable art 404 proxy. Never change production files or owner's server.
import http from 'node:http';import assert from 'node:assert/strict';
export async function withPalaceAudienceBrowserFault(run,{upstream='http://127.0.0.1:3133'}={}){
 const origin=new URL(upstream);assert(['localhost','127.0.0.1','[::1]'].includes(origin.hostname));let enabled=false;const hits=[],faultSuffix='/assets/opening/palaceAudience-corrected-count.png';
 const server=http.createServer(async(req,res)=>{
  const url=new URL(req.url,origin);if(url.pathname==='/__palaceAudience_browser_art_fault__'){if(req.method==='POST')enabled=true;else if(req.method==='DELETE')enabled=false;res.writeHead(200,{'content-type':'application/json','cache-control':'no-store'});res.end(JSON.stringify({enabled,hits}));return;}
  if(enabled&&url.pathname.endsWith(faultSuffix)){hits.push({path:url.pathname,status:404});res.writeHead(404,{'content-type':'image/png','cache-control':'no-store'});res.end('Disposable Audience image failure.');return;}
  try{const headers={...req.headers,host:url.host};delete headers['accept-encoding'];delete headers.connection;const body=['GET','HEAD'].includes(req.method)?undefined:await new Promise((resolve,reject)=>{const chunks=[];req.on('data',b=>chunks.push(b));req.on('end',()=>resolve(Buffer.concat(chunks)));req.on('error',reject);});const r=await fetch(url,{method:req.method,headers,body});res.statusCode=r.status;for(const[k,v]of r.headers)if(!['content-length','content-encoding','connection','transfer-encoding','cache-control'].includes(k))res.setHeader(k,v);res.setHeader('cache-control','no-store');res.end(req.method==='HEAD'?undefined:Buffer.from(await r.arrayBuffer()));}catch{res.writeHead(502,{'content-type':'text/plain'});res.end('Local Audience fixture upstream failed.');}
 });
 await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve);});const host='http://127.0.0.1:'+server.address().port;
 try{return await run({base:host+origin.pathname.replace(/\/$/,''),control:host+'/__palaceAudience_browser_art_fault__',hits,faultSuffix});}finally{server.closeAllConnections();await new Promise(resolve=>server.close(resolve));}
}
