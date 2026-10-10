import {useSelector} from 'react-redux';
import {IS_DEMO} from '../../services/playMode.js';
import {samarkandAvailable} from '../../data/oasis/samarkand.js';
import {SAMARKAND_ARRIVAL} from '../../data/oasis/samarkandPlaces.js';
// Future travel surface only. It awards no pages, ending, trial or word evidence.
export default function SamarkandVisit({onTravel,registered=false}){const root=useSelector(s=>s);if(!registered||!samarkandAvailable(root,IS_DEMO))return null;return <button onClick={()=>{if(samarkandAvailable(root,IS_DEMO))onTravel?.(structuredClone(SAMARKAND_ARRIVAL));}}>Visit Samarkand</button>;}
