import {useSelector} from 'react-redux';
import {IS_DEMO} from '../../services/playMode.js';
import {cairoAvailable} from '../../data/oasis/cairo.js';
import {CAIRO_ARRIVAL} from '../../data/oasis/cairoPlaces.js';
// Future travel surface only. It awards no pages, ending, trial or word evidence.
export default function CairoVisit({onTravel,registered=false}){const root=useSelector(s=>s);if(!registered||!cairoAvailable(root,IS_DEMO))return null;return <button onClick={()=>{if(cairoAvailable(root,IS_DEMO))onTravel?.(structuredClone(CAIRO_ARRIVAL));}}>Visit Cairo</button>;}
