import http from 'node:http';

// A disposable loopback-only fixture. It changes no assets or running server.
export async function withBedouinScholarArtFault(run,{upstream='http://127.0.0.1:3133'}={}){
 let enabled=false;const hits=[];
 const server=http.createServer(async(req,res)=>{
  const url=new URL(req.url,upstream);
  if(url.pathname==='/__bedouin_scholar_art_fault__'){
   enabled=req.method==='POST';res.writeHead(200,{'content-type':'application/json','cache-control':'no-store'});res.end(JSON.stringify({enabled,hits}));return;
  }
  if(enabled&&url.pathname==='/assets/opening/camp-departure-folio-page.png'){
   hits.push(url.pathname);res.writeHead(404,{'content-type':'image/png','cache-control':'no-store'});res.end('Deliberately missing Camp scholar fixture.');return;
  }
  try{
   const headers={...req.headers,host:url.host};delete headers['accept-encoding'];delete headers.connection;
   const body=['GET','HEAD'].includes(req.method)?undefined:await new Promise((resolve,reject)=>{const chunks=[];req.on('data',b=>chunks.push(b));req.on('end',()=>resolve(Buffer.concat(chunks)));req.on('error',reject);});
   const r=await fetch(url,{method:req.method,headers,body});res.statusCode=r.status;
   for(const[k,v]of r.headers)if(!['content-length','content-encoding','connection','transfer-encoding','cache-control'].includes(k))res.setHeader(k,v);
   res.setHeader('cache-control','no-store');res.end(req.method==='HEAD'?undefined:Buffer.from(await r.arrayBuffer()));
  }catch(e){res.writeHead(502,{'content-type':'text/plain'});res.end('Local fixture upstream failed.');}
 });
 await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve);});
 const base='http://127.0.0.1:'+server.address().port;
 try{return await run({base,control:base+'/__bedouin_scholar_art_fault__',hits});}finally{server.closeAllConnections();await new Promise(resolve=>server.close(resolve));}
}
