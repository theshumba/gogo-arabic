import { useMemo, useState } from 'react';
import SeaOfInkMoment from './SeaOfInkMoment.jsx';
import { freshSeaOfInk, seaOfInkAvailable } from '../../data/oasis/seaOfInk.js';
import { seaOfInkMomentCard, projectSeaOfInkSpace } from '../../data/oasis/seaOfInkProjection.js';
import { seaOfInkBoundAudio, seaOfInkAudioBinding } from '../../data/oasis/seaOfInkAudio.js';
import {
  SEA_OF_INK_WORDS,
  seaOfInkTeachingDefinition,
} from '../../data/oasis/seaOfInkCurriculum.js';
// Controlled connection candidate. Root supplies its actual current store, audio bank and fresh native scene callback.
export default function SeaOfInkConnectedMoment({
  moment,
  snapshot,
  demo = false,
  audio,
  manifest,
  registeredAudio,
  registeredWords,
  NativeWordComponent,
  command,
  readPhysical,
  onClose,
}) {
  const [word, setWord] = useState(null),
    [note, setNote] = useState(''),
    models = useMemo(
      () => seaOfInkBoundAudio(audio, manifest, registeredAudio),
      [audio, manifest, registeredAudio]
    ),
    state = snapshot?.oasisJourney?.seaOfInk || freshSeaOfInk(),
    o = demo ? { ...snapshot?.demo?.opening, profile: snapshot?.demo?.profile } : snapshot?.opening,
    space = projectSeaOfInkSpace(o?.map, state);
  moment = seaOfInkMomentCard(moment, space);
  if (
    !snapshot ||
    !seaOfInkAvailable(snapshot, demo) ||
    !space ||
    moment?.map !== o.map ||
    ![...space.objects, ...space.people].some((p) => p.id === moment.id)
  )
    return (
      <>
        <p>
          The genuinely completed eight-page manuscript ending and this current physical place are
          required.
        </p>
        <button onClick={onClose}>Back to the manuscript</button>
      </>
    );
  if (word) {
    const expected = seaOfInkTeachingDefinition(word),
      actual = registeredWords?.[word],
      bound =
        actual &&
        (!expected || Object.entries(expected).every(([k, v]) => actual[k] === v)) &&
        (!SEA_OF_INK_WORDS[word] || seaOfInkAudioBinding(word, manifest));
    return bound && NativeWordComponent ? (
      <NativeWordComponent
        key={word}
        id={word}
        map={moment.map}
        scope="seaOfInk"
        audio={audio}
        onClose={() => setWord(null)}
      />
    ) : (
      <>
        <p role="status">
          The exact contextual definition and teaching voice are not registered yet. No teaching has
          been recorded.
        </p>
        <button onClick={() => setWord(null)}>Back to the edition</button>
      </>
    );
  }
  const send = (e) => {
    const physical = readPhysical?.();
    if (!physical || typeof command !== 'function') {
      setNote('The current native support is unavailable. Return and try again.');
      return false;
    }
    return command(e, physical, { demo });
  };
  return (
    <>
      <SeaOfInkMoment
        moment={moment}
        state={state}
        opening={o}
        demo={demo}
        audio={models}
        command={send}
        onLearn={setWord}
        onClose={onClose}
      />
      <p role="status">{note}</p>
    </>
  );
}
