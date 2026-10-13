
// SHA-256 over the exact UTF-8 source bytes, with no browser or storage dependency.
export function courtyardTransferSHA256(text){
 const bytes=new TextEncoder().encode(text),length=Math.ceil((bytes.length+9)/64)*64,buffer=new Uint8Array(length);buffer.set(bytes);buffer[bytes.length]=128;
 const view=new DataView(buffer.buffer),bits=bytes.length*8;view.setUint32(length-8,Math.floor(bits/4294967296));view.setUint32(length-4,bits>>>0);
 const initial=[],constants=[];for(let p=2;constants.length<64;p++){let prime=true;for(let n=2;n*n<=p;n++)if(p%n===0){prime=false;break;}if(prime){if(initial.length<8)initial.push((Math.sqrt(p)%1*4294967296)>>>0);constants.push((Math.cbrt(p)%1*4294967296)>>>0);}}
 const state=initial.slice(),w=new Uint32Array(64),rotate=(x,n)=>(x>>>n)|(x<<(32-n));
 for(let start=0;start<length;start+=64){for(let n=0;n<16;n++)w[n]=view.getUint32(start+n*4);for(let n=16;n<64;n++){const a=w[n-15],b=w[n-2];w[n]=(w[n-16]+(rotate(a,7)^rotate(a,18)^(a>>>3))+w[n-7]+(rotate(b,17)^rotate(b,19)^(b>>>10)))>>>0;}
 let [a,b,c,d,e,f,g,h]=state;for(let n=0;n<64;n++){const t1=(h+(rotate(e,6)^rotate(e,11)^rotate(e,25))+((e&f)^(~e&g))+constants[n]+w[n])>>>0,t2=((rotate(a,2)^rotate(a,13)^rotate(a,22))+((a&b)^(a&c)^(b&c)))>>>0;h=g;g=f;f=e;e=(d+t1)>>>0;d=c;c=b;b=a;a=(t1+t2)>>>0;}[a,b,c,d,e,f,g,h].forEach((v,n)=>state[n]=(state[n]+v)>>>0);}
 return state.map(v=>v.toString(16).padStart(8,'0')).join('');
}
export const COURTYARD_TRANSFER_ORIGINS=Object.freeze(['http://127.0.0.1:3001','http://localhost:3001']);
export function courtyardTransferEnvelope(sourceText,mode,sourceOrigin){
 if(!['normal','demo'].includes(mode)||!COURTYARD_TRANSFER_ORIGINS.includes(sourceOrigin))throw Error('Export the selected mode from its original courtyard address.');
 return {format:'gogo-courtyard-transfer',version:2,mode,sourceKey:mode==='demo'?'gogo-demo:gogo-living-courtyard-v1':'gogo-living-courtyard-v1',sourceOrigin,sourceSHA256:courtyardTransferSHA256(sourceText),sourceText};
}
export function courtyardTransferRead(value,mode){
 if(!value||Object.keys(value).sort().join()!=='format,mode,sourceKey,sourceOrigin,sourceSHA256,sourceText,version'||value.format!=='gogo-courtyard-transfer'||value.version!==2||value.mode!==mode||value.sourceKey!==(mode==='demo'?'gogo-demo:gogo-living-courtyard-v1':'gogo-living-courtyard-v1')||!COURTYARD_TRANSFER_ORIGINS.includes(value.sourceOrigin)||typeof value.sourceText!=='string'||value.sourceSHA256!==courtyardTransferSHA256(value.sourceText))throw Error('This transfer file has a changed checksum, origin or play mode. Export it again from the original courtyard.');
 return value;
}
