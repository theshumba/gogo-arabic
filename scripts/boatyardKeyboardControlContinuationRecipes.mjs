import assert from 'node:assert/strict';
const header="import {boatyardKeyboardApproach,boatyardKeyboardCarry} from './boatyardKeyboardControlContinuation.mjs';\n";
const a=" async function approach(id,person=false,warp=false){",b=" async function moveTo(goal){";
const aa=a+"\n  if(mode==='normal')return boatyardKeyboardApproach(page,{state,opening,ready,id,person,warp,mode});";
const bb=b+"\n  if(mode==='normal')return boatyardKeyboardCarry(page,{state,opening,goal,mode});";
function once(text,from,to){assert.equal(text.split(from).length,2);return text.replace(from,to);}
export function deriveKeyboard15Helper(before){return once(once(header+before,a,aa),b,bb);}
export function restoreKeyboard15Helper(after){assert(after.startsWith(header));return once(once(after.slice(header.length),aa,a),bb,b);}
