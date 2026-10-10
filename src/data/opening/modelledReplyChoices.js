// Display positions depend on the saved conversation, never on the correct answer.
// A turn advances the rotation, while reloads and model replays keep it stable.
export function modelledReplyChoices(choices,conversation,state={}){
 if(!Array.isArray(choices)||choices.length<2)return [...(choices||[])];
 const context=String(conversation)+'|'+String(state.variant??state.order??'')+'|'+String(state.revision??0);
 let seed=0;for(const letter of context)seed=(seed+letter.charCodeAt(0))%choices.length;
 const offset=(seed+(Number.isInteger(state.turn)?state.turn:0))%choices.length;
 return [...choices.slice(offset),...choices.slice(0,offset)];
}
