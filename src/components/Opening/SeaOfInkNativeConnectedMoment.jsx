import { useSelector, useDispatch, shallowEqual } from 'react-redux';
import { SEA_OF_INK_MEDIA_BINDINGS } from '../../data/oasis/seaOfInkMediaBindings.js';
import { IS_DEMO } from '../../services/playMode.js';
import NativeWord from './NativeWord.jsx';
import { WORDS } from '../../data/opening/learning.js';
import SeaOfInkConnectedMoment from './SeaOfInkConnectedMoment.jsx';
import { seaOfInkPlayerCommand } from '../../data/oasis/seaOfInkActions.js';
// Current shared NativeWord/WORDS reject missing optional definitions. The exact private rebind is proposed separately.
export default function SeaOfInkNativeConnectedMoment({
  moment,
  audio,
  manifest,
  registeredAudio,
  readPhysical,
  onClose,
}) {
  const dispatch = useDispatch(),
    snapshot = useSelector((s) => ({opening:s.opening,demo:s.demo,oasisJourney:s.oasisJourney,time:s.time}),shallowEqual);
  return (
    <SeaOfInkConnectedMoment
      moment={moment}
      snapshot={snapshot}
      demo={IS_DEMO}
      audio={audio}
      manifest={manifest || SEA_OF_INK_MEDIA_BINDINGS}
      registeredAudio={registeredAudio || audio?.registeredModels?.()}
      registeredWords={WORDS}
      NativeWordComponent={NativeWord}
      command={(event) => dispatch(seaOfInkPlayerCommand(event, readPhysical, { demo: IS_DEMO }))}
      readPhysical={readPhysical}
      onClose={onClose}
    />
  );
}
