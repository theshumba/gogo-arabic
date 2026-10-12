import assert from 'node:assert/strict';
import {closedChild} from './campaignCompletePreviewDriver.mjs';
import {pin} from './campaignCompletePreviewCore.mjs';
assert.equal(process.env.CAMPAIGN_COMPLETE_PREVIEW_ROOT_BUILD,'1');
assert.equal(process.argv.length,4);
const requestRef={path:process.argv[2],sha256:process.argv[3]}, request=JSON.parse(await pin(requestRef));
await closedChild('scripts/campaignCompletePreviewCompileSuccessor.mjs',{
  nodeOptions:['--max-old-space-size=2048'],scriptArguments:['--compile',requestRef.path,requestRef.sha256],
},request.outputDirectory,'actual-successor-compiler-child',{CAMPAIGN_COMPLETE_PREVIEW_ROOT_BUILD:'1'});
