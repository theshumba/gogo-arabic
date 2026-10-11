import { useEffect, useMemo } from 'react';
import { PLAY_MODE } from '../../services/playMode.js';
import { learnerVoiceModel } from '../../services/learnerVoiceModels.js';
import { learnerVoiceStorage } from '../../services/learnerVoiceStorage.js';
import LearnerVoicePractice from './LearnerVoicePractice.jsx';
// Drop-in OpeningSpeech contract. Exact existing unassessed callbacks are retained only in normal mode.
export default function LearnerVoiceConnected(props) {
  const binding = useMemo(() => { try { return { model: learnerVoiceModel(props.id) }; } catch(e) { return { error: e.message }; } }, [props.id]);
  const storage = useMemo(() => learnerVoiceStorage({ mode: PLAY_MODE, modelFor: learnerVoiceModel }), []);
  useEffect(() => () => { storage.close().catch(() => {}); }, [storage]);
  if (!binding.model) return <><p role="status">{binding.error}</p><button onClick={props.onDone}>Continue</button></>;
  return <LearnerVoicePractice key={PLAY_MODE + ':' + binding.model.binding} {...props} mode={PLAY_MODE} model={binding.model} storage={storage}/>;
}
