import {useSelector} from 'react-redux';
import {IS_DEMO} from '../../services/playMode.js';
import {mountainOfWordsAvailable} from '../../data/oasis/mountainOfWords.js';
import {MOUNTAIN_OF_WORDS_ARRIVAL} from '../../data/oasis/mountainOfWordsPlaces.js';
// Future travel surface only. It awards no pages, ending, trial or word evidence.
export default function MountainOfWordsVisit({onTravel,registered=false}){const root=useSelector(s=>s);if(!registered||!mountainOfWordsAvailable(root,IS_DEMO))return null;return <button onClick={()=>{if(mountainOfWordsAvailable(root,IS_DEMO))onTravel?.(structuredClone(MOUNTAIN_OF_WORDS_ARRIVAL));}}>Visit Mountain of Words</button>;}
