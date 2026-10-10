import {useSelector} from 'react-redux';
import {IS_DEMO} from '../../services/playMode.js';
import {granadaAvailable} from '../../data/oasis/granada.js';
import {GRANADA_ARRIVAL} from '../../data/oasis/granadaPlaces.js';
// Future travel surface only. It awards no pages, ending, trial or word evidence.
export default function GranadaVisit({onTravel,registered=false}){const root=useSelector(s=>s);if(!registered||!granadaAvailable(root,IS_DEMO))return null;return <button onClick={()=>{if(granadaAvailable(root,IS_DEMO))onTravel?.(structuredClone(GRANADA_ARRIVAL));}}>Visit Granada</button>;}
