import { useState } from 'react';
import { letters } from './ledger.js';
import { returns } from './returns.js';
import { mix, canonical } from '../../study/text.js';
import { correctLetter, nextCustomer } from './dispatch.js';
import { loads } from './orders.js';
import { useSettings, textTiming } from '../../shell/settings.js';

function Slip({ order, change }) {
  const [ar, en, a, b] = returns[order.c][order.recipient];
  const [view, reveal] = useState(true),
    [picks, select] = useState([]),
    [typed, write] = useState(''),
    [error, tell] = useState('');
  const words = ar.split(' ');
  const tiles = mix([...words, a, b], order.seed);
  const settings = useSettings(),
    { wordMs } = textTiming(settings);
  const value = typed || picks.map((i) => tiles[i]).join(' ');
  function save() {
    if (!correctLetter(value, ar)) {
      if (!value.trim()) tell('Pick a word or type the line first.');
      else if (canonical(value, false) === canonical(ar, false))
        tell(
          'All the letters are here. Check the vowel signs you added or enter just the letters.'
        );
      else {
        const entered = canonical(value, false).split(' '),
          model = canonical(ar, false).split(' ');
        const n = model.findIndex((part, i) => part !== entered[i]);
        tell(
          n < 0 ? 'Check for an extra word.' : 'Look again at word ' + (n + 1) + ' from the right.'
        );
      }
      return;
    }
    change({ type: 'basket', act: 'write', recipient: order.recipient, value });
  }
  return (
    <div className="wl-write">
      <p>{en}</p>
      <button className="ex-link" aria-pressed={view} onClick={() => reveal(!view)}>
        {view ? 'Cover the line' : 'Read the line'}
      </button>
      {view && (
        <div dir="rtl" lang="ar" className="wl-ar">
          {words.map((word, i) => (
            <span
              key={i}
              style={
                settings.reducedMotion
                  ? undefined
                  : { animationDelay: wordMs * i + 'ms', animationName: 'wl-word' }
              }
            >
              {i ? ' ' : ''}
              {word}
            </span>
          ))}
        </div>
      )}
      <p>Copy the exact line. Type it or use the slips. Vowel marks are optional.</p>
      <input
        value={value}
        dir="rtl"
        lang="ar"
        aria-label="Message for the driver"
        maxLength={350}
        autoComplete="off"
        spellCheck={false}
        onChange={(e) => {
          tell('');
          select([]);
          write(e.target.value);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
            e.preventDefault();
            save();
          }
        }}
      />
      {!typed && (
        <div dir="rtl" lang="ar" className="wl-tiles">
          {tiles.map((t, j) => (
            <button
              key={j}
              disabled={picks.includes(j)}
              onClick={() => {
                tell('');
                select([...picks, j]);
              }}
            >
              {t}
            </button>
          ))}
        </div>
      )}
      <div className="ex-actions">
        <button className="primary" onClick={save}>
          Send line
        </button>
        {!typed && (
          <button
            disabled={!picks.length}
            onClick={() => {
              tell('');
              select(picks.slice(0, -1));
            }}
          >
            Undo word
          </button>
        )}
        <button
          disabled={!value}
          onClick={() => {
            tell('');
            select([]);
            write('');
          }}
        >
          Clear
        </button>
      </div>
      {error && <p role="status">{error}</p>}
    </div>
  );
}
export function Waybill({ st, crew, order, change }) {
  const marks = letters(st, order.c),
    sent = !!(marks & (1 << order.recipient));
  const [open, set] = useState(false);
  const next = sent ? nextCustomer(st, crew) : null;
  return (
    <div className="wl-return">
      {sent ? (
        <>
          <h4>Message filed</h4>
          <div className="wl-ar" dir="rtl" lang="ar">
            {returns[order.c][order.recipient][0]}
          </div>
        </>
      ) : (
        <button className="primary" aria-expanded={open} onClick={() => set(!open)}>
          {open ? 'Put the slips away' : 'Write to the next driver'}
        </button>
      )}
      {open && !sent && <Slip order={order} change={change} />}
      <ol>
        {loads[order.c].map(([name], i) => (
          <li key={name}>
            {name}
            {marks & (1 << i) ? ' · Filed' : ''}
          </li>
        ))}
      </ol>
      <p>
        {marks === 7
          ? 'Every caravan arriving in this cluster gets six provisions.'
          : 'Send all three messages to earn two more provisions on caravan trips to this cluster.'}
      </p>
      {next && (
        <>
          <p>
            Next stop · {next.who}, {next.site.name} in {next.world.name}
          </p>
          <button
            className="primary"
            onClick={() => change({ type: 'travel', site: next.site.id, mode: 0 })}
          >
            Take the caravan · 2 days · Free
          </button>
        </>
      )}
      {sent && !next && <strong>All 36 messages are home.</strong>}
    </div>
  );
}
