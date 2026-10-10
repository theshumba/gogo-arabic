import React,{useRef} from 'react';
import {useDispatch,useSelector,shallowEqual} from 'react-redux';
import FocusJourneysConnectedMoment from './FocusJourneysConnectedMoment.jsx';
import {focusJourneysPlayer} from '../../data/oasis/focusJourneysStore.js';
import {focusJourneysMoment} from '../../data/oasis/focusJourneysScene.js';
// Unimported screen candidate. Actual interaction ID, motion snapshot and clock are supplied by the player.
export default function FocusJourneysPlayerMoment({moment,demo=false,models,physical,clock,onClose}){
 const dispatch=useDispatch(),root=useSelector(s=>({opening:s.opening,demo:s.demo,focusJourneys:s.focusJourneys,focusJourneysReturns:s.focusJourneysReturns}),shallowEqual),player=focusJourneysPlayer(root,demo),i=focusJourneysMoment(moment),serial=useRef(0),instance=useRef(globalThis.crypto.randomUUID());
 if(!player||!i||!models||typeof physical!=='function'||typeof clock!=='function')return null;
 function send(event,returning=false){const leaf=(returning?player.focusJourneysReturns:player.focusJourneys).paths[i.focusPath];dispatch({type:returning?'focusJourneys/return':'focusJourneys/command',payload:{path:i.focusPath,physical:physical(),event:{...event,target:i.id,revision:leaf.revision,turn:leaf.turn,at:clock(),token:`focus-${demo?'public':'normal'}-${instance.current}-${i.focusPath}-${leaf.revision}-${leaf.turn}-${++serial.current}`}}});}
 return <FocusJourneysConnectedMoment moment={moment} state={player.focusJourneys} returnsState={player.focusJourneysReturns} opening={player.opening} demo={demo} models={models} command={e=>send(e)} returnCommand={e=>send(e,true)} onClose={onClose}/>;
}
