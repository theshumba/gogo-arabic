import {useSelector} from 'react-redux';
import {IS_DEMO} from '../../services/playMode.js';
import {forestOfTalesAvailable} from '../../data/oasis/forestOfTales.js';
import {FOREST_OF_TALES_ARRIVAL} from '../../data/oasis/forestOfTalesPlaces.js';
// Future travel surface only. It awards no pages, ending, trial or word evidence.
export default function ForestOfTalesVisit({onTravel,registered=false}){const root=useSelector(s=>s);if(!registered||!forestOfTalesAvailable(root,IS_DEMO))return null;return <button onClick={()=>{if(forestOfTalesAvailable(root,IS_DEMO))onTravel?.(structuredClone(FOREST_OF_TALES_ARRIVAL));}}>Visit Forest of Tales</button>;}
