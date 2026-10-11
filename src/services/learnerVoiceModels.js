import earlier from '../data/opening/audioModels.json' with { type: 'json' };
import healer from '../data/opening/mountainHealerAudioModels.json' with { type: 'json' };
import hearth from '../data/opening/mountainHearthAudioModels.json' with { type: 'json' };
import weather from '../data/opening/mountainWeatherAudioModels.json' with { type: 'json' };
import shelter from '../data/opening/mountainShelterAudioModels.json' with { type: 'json' };
import pass from '../data/opening/mountainPassAudioModels.json' with { type: 'json' };
import arrival from '../data/opening/coastalArrivalAudioModels.json' with { type: 'json' };
// Same registry order and exact familiar-ID reuse as current openingAudio. No new media.
const models = { ...earlier, ...healer, ...hearth, ...weather, ...shelter, ...pass, ...arrival };
export function learnerVoiceModel(id) {
  const modelID = id === 'caUnderstood' ? 'mhUnderstood' : id;
  const row = Object.hasOwn(models, modelID) && models[modelID];
  if (!row || !/^[\w-]+\.(wav|ogg|mp3|m4a)$/.test(row.file) || !row.ar)
    throw Error('This canonical model is not available. Continue without recording.');
  const source = row.source || 'src/data/opening/audioModels.json:' + modelID;
  return Object.freeze({ id: modelID, file: row.file, ar: row.ar, source,
    binding: JSON.stringify([modelID, row.file, row.ar, source, row.sha256 || null]),
    nativeHumanRecording: row.nativeHumanRecording === true, review: row.review });
}
