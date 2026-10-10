import {useSelector} from 'react-redux';
import {IS_DEMO} from '../../services/playMode.js';
import {fezAvailable} from '../../data/oasis/fez.js';
import {FEZ_ARRIVAL} from '../../data/oasis/fezPlaces.js';
// Future travel surface only. It awards no pages, ending, trial or word evidence.
export default function FezVisit({onTravel,registered=false}){const root=useSelector(s=>s);if(!registered||!fezAvailable(root,IS_DEMO))return null;return <button onClick={()=>{if(fezAvailable(root,IS_DEMO))onTravel?.(structuredClone(FEZ_ARRIVAL));}}>Visit Fez</button>;}
