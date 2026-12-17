import { useEffect, useState, useRef } from 'react';
import { PHRASES } from '../../../experiments/five/shared/data.js';
import { replySpeaker, replyReaders } from './reply.js';
import { quiet, voiceFor, playWord, stopWord } from '../shell/sound.js';
export function Reader({ p, change }) {
  const [missing, setMissing] = useState(false);
  const sample = useRef(0);
  const { ar } = PHRASES.shukran;
  const reader = replySpeaker('shukran', ar, p.reader);
  const available = reader && !quiet() && voiceFor('shukran', ar, reader);
  useEffect(
    () => () => {
      sample.current++;
      stopWord();
    },
    [p.reader]
  );
  return (
    <div className="wc-reader">
      <label>
        Voice for my replies
        <select
          aria-label="Voice for my replies"
          value={p.reader}
          onChange={(e) => {
            setMissing(false);
            change({ ...p, reader: +e.target.value });
          }}
        >
          {replyReaders.map((name, i) => (
            <option key={name} value={i}>
              {name}
            </option>
          ))}
        </select>
      </label>
      {available && (
        <button
          onClick={async () => {
            const id = ++sample.current;
            const ok = await playWord('shukran', ar, reader);
            if (id === sample.current) setMissing(!ok);
          }}
        >
          Hear{' '}
          <bdi lang="ar" dir="rtl">
            {ar}
          </bdi>
        </button>
      )}
      <small>
        {missing
          ? 'No recording available. The words are still here.'
          : quiet()
            ? 'Six replies at home and the bakery. Sound is off.'
            : 'Six replies at home and the bakery. Other voices stay the same.'}
      </small>
    </div>
  );
}
