import {useSelector} from 'react-redux';
import {IS_DEMO} from '../../services/playMode.js';
import {fortressOfMemoryAvailable} from '../../data/oasis/fortressOfMemory.js';
import {FORTRESS_OF_MEMORY_ARRIVAL} from '../../data/oasis/fortressOfMemoryPlaces.js';
// Future travel surface only. It awards no pages, ending, trial or word evidence.
export default function FortressOfMemoryVisit({onTravel,registered=false}){const root=useSelector(s=>s);if(!registered||!fortressOfMemoryAvailable(root,IS_DEMO))return null;return <button onClick={()=>{if(fortressOfMemoryAvailable(root,IS_DEMO))onTravel?.(structuredClone(FORTRESS_OF_MEMORY_ARRIVAL));}}>Visit Fortress of Secrets</button>;}
