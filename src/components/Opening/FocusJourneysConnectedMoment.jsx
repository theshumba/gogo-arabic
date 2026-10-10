import React,{useState} from 'react';
import FocusJourneysMoment from './FocusJourneysMoment.jsx';
import FocusJourneysReturnsMoment from './FocusJourneysReturnsMoment.jsx';
import {focusJourneysMoment} from '../../data/oasis/focusJourneysScene.js';
export default function FocusJourneysConnectedMoment({moment,state,returnsState,command,returnCommand,...props}){
 const i=focusJourneysMoment(moment),[reread,setReread]=useState(false);if(!i)return null;
 const path=i.focusPath,complete=state.paths[path].phase==='complete';
 if(reread&&complete&&returnsState&&returnCommand)return <FocusJourneysReturnsMoment {...props} path={path} state={returnsState} command={returnCommand}/>;
 return <><FocusJourneysMoment {...props} path={path} state={state} command={command}/>{complete&&returnsState&&returnCommand&&<button onClick={()=>{props.models.stop();setReread(true);}}>Revisit the retained readings</button>}</>;
}
