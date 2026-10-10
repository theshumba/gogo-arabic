import {useSelector} from 'react-redux';
import {IS_DEMO} from '../../services/playMode.js';
import {starOasisAvailable} from '../../data/oasis/starOasis.js';
import {STAR_OASIS_ARRIVAL} from '../../data/oasis/starOasisPlaces.js';
// Future travel surface only. It awards no pages, ending, trial or word evidence.
export default function StarOasisVisit({onTravel,registered=false}){const root=useSelector(s=>s);if(!registered||!starOasisAvailable(root,IS_DEMO))return null;return <button onClick={()=>{if(starOasisAvailable(root,IS_DEMO))onTravel?.(structuredClone(STAR_OASIS_ARRIVAL));}}>Visit Star Oasis</button>;}
