import {CORDOBA_SPACES} from './cordobaPlaces.js';
import {nativeSpaceBlocked} from './nativePlaceTools.js';
import {cordobaAvailable,cordobaConversation,cordobaTurn,CORDOBA_READINGS} from './cordoba.js';
import {CORDOBA_TALK_WORDS} from './cordobaCurriculum.js';
import {cordobaWordsTaught,cordobaCanWrite,cordobaWrittenReply,cordobaProfile} from './cordobaLearning.js';
export function cordobaNear(root,id,demo=false){const o=demo===true?root.demo?.opening:root.opening,p=o?.position,space=CORDOBA_SPACES[o?.map];if(!p||!space||nativeSpaceBlocked(space,p.x,p.y)||space.people.some(n=>n.x===p.x&&n.y===p.y))return false;const t=[...space.people,...space.objects].find(t=>t.id===id);return Boolean(t&&Math.max(t.x-p.x,0,p.x-t.x-(t.w||1)+1)+Math.max(t.y-p.y,0,p.y-t.y-(t.h||1)+1)<=1);}
export function canonicalCordobaCommand(root,e,demo=false){
 const s=root?.oasisJourney?.cordoba,o=demo===true?{...root.demo?.opening,profile:root.demo?.profile}:root.opening;if(!s||!e||!cordobaAvailable(root,demo)||root.time?.isPaused||e.revision!==s.revision)return null;const base={type:e.type,revision:s.revision},c=cordobaConversation(s),t=cordobaTurn(s);
 if(['hear','support','model','clarify','reply'].includes(e.type)){
  if(!c||e.turn!==s.turn||!cordobaNear(root,c.person,demo)||e.type!=='support'&&!cordobaWordsTaught(o,CORDOBA_TALK_WORDS[s.phase],demo))return null;
  if(['hear','clarify'].includes(e.type)&&e.line!==t.prompt||e.type==='model'&&!t.choices.includes(e.line))return null;
  if(e.type==='reply'){const mode=e.mode==='written'?'written':cordobaProfile(o)==='beginner'?'selected-listen':'selected-read';if(e.mode&&!['written','selected-listen','selected-read'].includes(e.mode)||mode==='written'&&!cordobaCanWrite(o,s,demo))return null;const selected=mode==='written'?cordobaWrittenReply(s,e.text):e.selected;if(!t.choices.includes(selected)||mode==='written'&&!s.practised.includes(selected))return null;return {...base,turn:s.turn,mode,selected,demo:demo===true};}
  return {...base,turn:s.turn,...(['hear','model','clarify'].includes(e.type)?{line:e.line}:{})};
 }
 const r=CORDOBA_READINGS.find(r=>r.id===e.id);if(['reading-model','reading'].includes(e.type)){if(!s.reported||!r||!cordobaNear(root,r.object,demo)||!cordobaWordsTaught(o,r.words,demo)||e.type==='reading-model'&&!r.models.includes(e.line)||e.type==='reading'&&!r.models.includes(e.selected))return null;return {...base,id:r.id,...(e.type==='reading-model'?{line:e.line}:{selected:e.selected})};}
 const actor={start:'cordobalayla',wind:'cordoba-thread-bench',weave:'cordoba-loom',dye:'cordoba-vats',inspect:e.sample==='east'?'cordoba-east-sample':e.sample==='west'?'cordoba-west-sample':null,dry:'cordoba-rack',deliver:e.recipient==='salma'?'cordoba-salma-shelf':e.recipient==='hind'?'cordoba-hind-shelf':null,report:'cordobalayla',return:e.person}[e.type];if(!actor||!cordobaNear(root,actor,demo))return null;
 const fields={start:['variant'],wind:['units'],weave:['panels','units'],dye:['water','pigment'],inspect:['sample'],dry:['checked'],deliver:['recipient','panels'],return:['person']}[e.type]||[];return {...base,...Object.fromEntries(fields.map(k=>[k,e[k]]))};
}
