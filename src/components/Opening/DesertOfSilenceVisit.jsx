import {useSelector} from 'react-redux';
import {IS_DEMO} from '../../services/playMode.js';
import {desertOfSilenceAvailable} from '../../data/oasis/desertOfSilence.js';
import {DESERT_OF_SILENCE_ARRIVAL} from '../../data/oasis/desertOfSilencePlaces.js';
// Future travel surface only. It awards no pages, ending, trial or word evidence.
export default function DesertOfSilenceVisit({onTravel,registered=false}){const root=useSelector(s=>s);if(!registered||!desertOfSilenceAvailable(root,IS_DEMO))return null;return <button onClick={()=>{if(desertOfSilenceAvailable(root,IS_DEMO))onTravel?.(structuredClone(DESERT_OF_SILENCE_ARRIVAL));}}>Visit Desert of Silence</button>;}
