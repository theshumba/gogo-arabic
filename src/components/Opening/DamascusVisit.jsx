import {useSelector} from 'react-redux';
import {IS_DEMO} from '../../services/playMode.js';
import {damascusAvailable} from '../../data/oasis/damascus.js';
import {DAMASCUS_ARRIVAL} from '../../data/oasis/damascusPlaces.js';
// Future travel surface only. It awards no pages, ending, trial or word evidence.
export default function DamascusVisit({onTravel,registered=false}){const root=useSelector(s=>s);if(!registered||!damascusAvailable(root,IS_DEMO))return null;return <button onClick={()=>{if(damascusAvailable(root,IS_DEMO))onTravel?.(structuredClone(DAMASCUS_ARRIVAL));}}>Visit Damascus</button>;}
