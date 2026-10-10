import {useSelector} from 'react-redux';
import {IS_DEMO} from '../../services/playMode.js';
import {merchantsIslandAvailable} from '../../data/oasis/merchantsIsland.js';
import {MERCHANTS_ISLAND_ARRIVAL} from '../../data/oasis/merchantsIslandPlaces.js';
// Future travel surface only. It awards no pages, ending, trial or word evidence.
export default function MerchantsIslandVisit({onTravel,registered=false}){const root=useSelector(s=>s);if(!registered||!merchantsIslandAvailable(root,IS_DEMO))return null;return <button onClick={()=>{if(merchantsIslandAvailable(root,IS_DEMO))onTravel?.(structuredClone(MERCHANTS_ISLAND_ARRIVAL));}}>Visit Merchants’ Island</button>;}
