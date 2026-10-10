import {freshProfessionDepth} from './professionDepthState.js';
import {professionDepthExpected} from './professionDepthCommands.js';
export function professionDepthDemoAction(state,id,kind){if(state.mode!=='demo'||!['reveal','continue','skip'].includes(kind))return null;const q=professionDepthExpected(state,id);if(!q)return null;return kind==='reveal'?{answer:q.answer,demo:true}:{type:kind==='skip'?'demo-skip':'answer',path:id,revision:state.revision,answer:q.answer};}
export function professionDepthDemoReset(profile){return freshProfessionDepth('demo',profile);}
