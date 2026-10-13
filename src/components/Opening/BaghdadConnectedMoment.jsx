import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { IS_DEMO } from '../../services/playMode.js';
import { baghdadCommand } from '../../data/oasis/baghdadActions.js';
import { freshBaghdad, baghdadAvailable } from '../../data/oasis/baghdad.js';
import NativeWord from './NativeWord.jsx';
import BaghdadMoment from './BaghdadMoment.jsx';
// This bridge imports no private clips. Missing production audio fails closed.
export default function BaghdadConnectedMoment({ moment, audio, readPhysical, onClose }) {
  const dispatch = useDispatch(), normal = useSelector(s => s.opening), demo = useSelector(s => s.demo), journey = useSelector(s => s.oasisJourney);
  const [word, setWord] = useState(null), opening = IS_DEMO ? { ...normal, ...demo.opening, profile: demo.profile } : normal;
  if (!baghdadAvailable({ oasisJourney: journey }, IS_DEMO)) return <><p>Complete the eight-page manuscript story and its ending before visiting Baghdad.</p><button onClick={onClose}>Close</button></>;
  if (word) return <NativeWord key={word} id={word} map={moment.map} scope="baghdad" audio={audio} onClose={() => setWord(null)} />;
  return <BaghdadMoment moment={moment} state={journey.baghdad || freshBaghdad()} opening={opening} audio={audio} demo={IS_DEMO} command={event => dispatch(baghdadCommand(event,readPhysical))} onLearn={setWord} onClose={onClose} />;
}
