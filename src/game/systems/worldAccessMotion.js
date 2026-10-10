// Presentation only. Native movement duration, collision, arrivals and carried stock stay unchanged.
export const worldAccessReduced=(settings={},system=false)=>Boolean(settings.reducedMotion||settings.motion==='reduce'||system);
export function worldAccessDisplay(walker,reduced=false){const d=walker.display;return reduced?{...d,frame:0,lift:0}:d;}
export function worldAccessSpriteFrame(sprite,time,reduced=false){return reduced?0:Math.floor(time/(sprite.frameMs||240))%(sprite.frames||1);}
export function worldAccessReveal(text,words=Infinity){if(typeof text!=='string')throw Error('Arabic text must remain exact');if(words===Infinity)return text;if(!Number.isInteger(words)||words<0)throw Error('Whole-word reveal only');return words? (text.match(/^\s*/u)?.[0]||'')+(text.match(/\S+\s*/gu)?.slice(0,words).join('')||''):'';}

export const worldAccessDrawSample=(sample,reduced=false)=>sample&&reduced?{...sample,frame:0,lift:0}:sample;
