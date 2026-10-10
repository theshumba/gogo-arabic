import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';

// A failed image destroys the opening scene and cancels its remaining images.
// Retain every cancellation, accepting only requests begun during that fault.
export function trackFirefoxOpeningRequests(page,{includeCampaignImages=false}={}){
  const tracks=url=>url.includes('/assets/opening/')||(includeCampaignImages&&new URL(url).pathname.includes('/assets/')&&new URL(url).pathname.endsWith('.png'));
 let phase='journey';
 const started=new WeakMap(),responses=[],failed=[];
 page.on('request',request=>started.set(request,phase));
 page.on('response',response=>{if(tracks(response.url()))responses.push({url:response.url(),status:response.status(),phase:started.get(response.request())});});
 page.on('requestfailed',request=>{if(tracks(request.url()))failed.push({url:request.url(),error:request.failure()?.errorText,startedDuring:started.get(request),failedDuring:phase});});
 return {responses,failed,tracks,includeCampaignImages,beginArtFault(){phase='controlled-art-failure';},beginRecoveredOpening(){phase='recovered-opening';}};
}

export async function assertFirefoxOpeningRequestsRecovered(page,requests,faultSuffix){
 const expected=row=>row.startedDuring==='controlled-art-failure'&&row.error==='NS_BINDING_ABORTED'&&new URL(row.url).pathname.endsWith('.png')&&!row.url.endsWith(faultSuffix);
 assert.deepEqual(requests.failed.filter(row=>!expected(row)),[],'Unexpected opening request failures remain failures.');
 const recovered=[];
 for(const row of requests.failed){
  const response=await page.request.get(row.url);
  assert.equal(response.status(),200,'Every cancelled image is available after the actual fault is removed');
  const bytes=await response.body();
  assert.equal(bytes.subarray(0,8).toString('hex'),'89504e470d0a1a0a','The recovered response is actual PNG data');
  recovered.push({...row,recoveryHTTPStatus:response.status(),recoverySHA256:createHash('sha256').update(bytes).digest('hex')});
 }
 return {unexpectedFailures:[],controlledSceneCancellations:recovered,eachCancelledImageRecovered:true};
}
