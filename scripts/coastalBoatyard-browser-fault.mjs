// A scoped, disposable loopback image failure. No production file is changed.
import http from 'node:http';
import assert from 'node:assert/strict';

export async function withCoastalBoatyardArtFault(run,{upstream}={}){
 const origin=new URL(upstream);assert(['127.0.0.1','localhost','[::1]'].includes(origin.hostname));
 const faultSuffix='/coastalBoatyard-kit-held.png',hits=[];let enabled=false;
 const server=http.createServer(async(req,res)=>{
  const url=new URL(req.url,origin);
  if(url.pathname==='/__coastalBoatyard_art_fault__'){
   if(req.method==='POST')enabled=true;else if(req.method==='DELETE')enabled=false;
   res.writeHead(200,{'content-type':'application/json','cache-control':'no-store'});res.end(JSON.stringify({enabled,hits}));return;
  }
  if(enabled&&url.pathname.endsWith('/assets/opening'+faultSuffix)){
   hits.push({path:url.pathname,status:404});res.writeHead(404,{'content-type':'image/png','cache-control':'no-store'});res.end('Disposable actual Boatyard art failure.');return;
  }
  try{
   const headers={...req.headers,host:url.host};delete headers['accept-encoding'];delete headers.connection;
   const body=['GET','HEAD'].includes(req.method)?undefined:await new Promise((resolve,reject)=>{const chunks=[];req.on('data',b=>chunks.push(b));req.on('end',()=>resolve(Buffer.concat(chunks)));req.on('error',reject);});
   const upstreamResponse=await fetch(url,{method:req.method,headers,body});res.statusCode=upstreamResponse.status;
   for(const[key,value]of upstreamResponse.headers)if(!['content-length','content-encoding','connection','transfer-encoding','cache-control'].includes(key))res.setHeader(key,value);
   res.setHeader('cache-control','no-store');res.end(req.method==='HEAD'?undefined:Buffer.from(await upstreamResponse.arrayBuffer()));
  }catch(error){if(!res.destroyed){res.writeHead(502,{'content-type':'text/plain'});res.end('The local Boatyard fixture upstream failed.');}}
 });
 await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve);});
 const host='http://127.0.0.1:'+server.address().port,base=host+origin.pathname.replace(/\/$/,'');
 try{return await run({base,control:host+'/__coastalBoatyard_art_fault__',hits,faultSuffix});}
 finally{server.closeAllConnections();await new Promise(resolve=>server.close(resolve));}
}
