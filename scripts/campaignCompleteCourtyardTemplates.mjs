export const courtyardTransferHash=String.raw`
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
`;

export const courtyardPublicCodec=String.raw`
import {campaignCompleteStoryConnectionReadBackup as predecessor} from './campaignCompleteStoryConnectionPublicCodec.js';
import {cloudContinuityDecode,cloudContinuityEncode,cloudContinuityJSON,cloudContinuityBound} from './cloudContinuityPolicy.js';
import {courtyardCampaignApplySave} from './courtyardCampaignIntegration.js';
export function campaignCompleteCourtyardReadBackup(raw){
 cloudContinuityBound(raw,4194304);const input=cloudContinuityJSON(raw,4194304),data=cloudContinuityDecode(input.data);
 if((input.mode||'normal')!=='normal'||!data||typeof data!=='object'||Array.isArray(data))throw Error('A normal campaign backup is required.');
 if(!Object.prototype.hasOwnProperty.call(data,'courtyardCampaign'))return predecessor(raw);
 const {courtyardCampaign,...older}=data,base=predecessor(JSON.stringify({...input,data:cloudContinuityEncode(older)})),root={...base.data,courtyardCampaign};
 courtyardCampaignApplySave(root,'normal');return {...base,data:root};
}
export const campaignCompleteCloudValidatePublic=campaignCompleteCourtyardReadBackup;
`;

export function courtyardCloudPolicy(predecessor){
 let s=predecessor.replace("import registry from './campaignCompleteStoryConnectionCloudRegistry.json'", "import registry from './campaignCompleteCourtyardCloudRegistry.json'").replace("from './campaignCompletePocketCloudPolicy.js'", "from './campaignCompleteStoryConnectionCloudPolicy.js'").replaceAll('campaignCompleteStoryConnectionReadBackup','campaignCompleteCourtyardReadBackup').replace("from './campaignCompleteStoryConnectionPublicCodec.js'", "from './campaignCompleteCourtyardPublicCodec.js'").replace("import {validateStoryConnection} from '../data/oasis/campaignCompleteStoryConnection.js';", "import {courtyardCampaignApplySave} from './courtyardCampaignIntegration.js';");
 s=s.replaceAll('storyConnection','courtyardCampaign').replaceAll('Story and Pocket','Courtyard, Story and Pocket').replaceAll('whole Story','whole Courtyard').replaceAll("gogo-campaign-story-pocket-continuation","gogo-campaign-courtyard-story-pocket-continuation").replaceAll('version:5','version:6').replaceAll('version<5','version<6').replaceAll('version!==5','version!==6');
 s=s.replace("leaf=validateStoryConnection(courtyardCampaign,{mode:'normal',root:native})", "leaf=courtyardCampaignApplySave({...native,courtyardCampaign},'normal').courtyardCampaign");
 s=s.replace("registryFingerprints:Object.freeze({4:registry.parentRegistry.fingerprint,5:registry.fingerprint})", "registryFingerprints:Object.freeze({...parent.registryFingerprints,6:registry.fingerprint})");
 return s;
}

export function courtyardTransferHTML(){return `<!doctype html>
<html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Copy original courtyard work</title>
<style>:root{--surface:#f7efd9;--ink:#382b20;--line:#997d4f;--focus:#315d47;}*{box-sizing:border-box}body{margin:0;background:var(--surface);color:var(--ink);font:18px/1.6 system-ui,sans-serif}main{max-width:650px;margin:8vh auto;padding:24px}button,select{font:inherit;min-height:48px;border:2px solid var(--line);background:var(--surface);color:var(--ink);padding:10px 14px}button:focus-visible,select:focus-visible{outline:3px solid var(--focus);outline-offset:3px}label{display:block;margin:20px 0}p{margin:16px 0}</style>
<main><h1>Keep your original courtyard</h1><p>Download its work record, then choose this file in the campaign's Courtyard tools. The campaign shows both workyards before you choose whether to copy. Your original stays here.</p><label>Choose the original play mode <select id="mode"><option value="normal">Normal courtyard</option><option value="demo">Separate demo courtyard</option></select></label><button id="download">Download this courtyard record</button><p id="message" role="status">The courtyard is read only when you press Download.</p><p>After downloading, return to the campaign and choose Courtyard, then Choose transfer file. You can keep the campaign workyard or copy the original work. A copied workyard can be undone.</p></main>
<script type="module">
${courtyardTransferHash.replaceAll('export ','')}
const mode=document.getElementById('mode'),message=document.getElementById('message'),button=document.getElementById('download');
const selected=new URLSearchParams(location.search).get('mode');if(['normal','demo'].includes(selected))mode.value=selected;
button.addEventListener('click',()=>{try{if(!COURTYARD_TRANSFER_ORIGINS.includes(location.origin))throw Error('Open this tool on the original 127.0.0.1:3001 or localhost:3001 address.');const selectedMode=mode.value,key=selectedMode==='demo'?'gogo-demo:gogo-living-courtyard-v1':'gogo-living-courtyard-v1',sourceText=localStorage.getItem(key);if(sourceText===null)throw Error('No courtyard record exists in this play mode on this address. Try the other original address with the same mode.');if(new TextEncoder().encode(sourceText).length>100000)throw Error('This original record is too large. It remains unchanged.');const town=JSON.parse(sourceText);if(!town||typeof town!=='object'||Array.isArray(town)||!Number.isFinite(town.minute))throw Error('The original record cannot be read. It remains unchanged.');const envelope=courtyardTransferEnvelope(sourceText,selectedMode,location.origin),url=URL.createObjectURL(new Blob([JSON.stringify(envelope,null,2)+'\\n'],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download='courtyard-'+selectedMode+'-transfer.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),0);message.textContent='Download started. Return to the campaign and choose this transfer file. The original courtyard is unchanged.';}catch(error){message.textContent=error.message;}});
</script></html>\n`;}
