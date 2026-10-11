import{useMemo,useState,useEffect}from'react';import{useStore,useSelector}from'react-redux';import ModelledExchange from'./ModelledExchange.jsx';import ProducedReplyPractice from'./ProducedReplyPractice.jsx';import{producedReplyCoastalBinding}from'../../data/opening/producedReplyBindings.js';import{producedReplyCommand}from'../../data/opening/producedReplyCommands.js';
// Appended optional host only. Default view executes the unchanged actual ModelledExchange.
export default function ProducedReplyCoastalExchange({moment,demo=false,physical,audio,...original}){
 const store=useStore(),rows=useSelector(s=>s.producedReply?.rows);useSelector(s=>s.opening);useSelector(s=>s.demo);useSelector(s=>s.oasisJourney);const paused=useSelector(s=>s.time?.isPaused),[practice,setPractice]=useState(false);
 let current=null;try{current=producedReplyCoastalBinding(store.getState(),moment,{demo,physical:physical?.()||{}});}catch{}
 const definition=useMemo(()=>current,[current?.binding,current?.contextToken]),row=rows?.find(r=>r.key===definition?.key);
 useEffect(()=>{setPractice(false);},[definition?.contextToken]);
 if(practice&&definition)return <ProducedReplyPractice definition={definition} audio={audio} row={row} paused={paused} command={(event,controller)=>store.dispatch(producedReplyCommand(event,{moment,demo,physical:physical?.()||{},controller}))} onReturn={()=>setPractice(false)}/>;
 return <><ModelledExchange {...original}/>{definition&&<button disabled={original.busy} onClick={()=>setPractice(true)}>Try an optional reply with less support</button>}</>;
}
