import ReadingGuide from '../study/slips/Slip.jsx';
import { useEffect, useRef, useState } from 'react';
import { WORDS } from '../../data/opening/learning.js';
import { quiet, voiceFor, playWord, stopWord } from '../shell/sound.js';
import { jobs } from './occupations.js';
import { stationNames } from './shops.js';
import { WorkshopRoom, useRoom } from './WorkshopRoom.jsx';
import { requests } from './requests/list.js';
import { earlierRequest, connections } from './requests/remember.js';
import {
  FIND,
  ASK,
  HEAR,
  WRITE,
  SEND,
  DONE,
  RECALL,
  CLOSED,
  requestView,
  matchingRequest,
  statusOf,
  nextRequest,
  freshAtStation,
  between,
  checkMessage,
  entryFor,
  blocks,
  wordsOf,
} from './requests/desk.js';
import { noteSize, paintSlip } from './requestArt.js';
import { displayFor, paintDisplay, shelfSize } from './requests/samples.js';
import './requests.css';

function Slip({ symbol }) {
  const canvas = useRef(null);
  const goods = symbol.stage === 3 && symbol.id ? displayFor(symbol.id, symbol.branch) : null;
  const size = goods ? shelfSize : noteSize;
  useEffect(() => {
    const g = canvas.current?.getContext('2d');
    if (g) {
      if (goods) paintDisplay(g, goods);
      else paintSlip(g, symbol);
    }
  }, [symbol, goods]);
  return (
    <canvas
      ref={canvas}
      width={size[0]}
      height={size[1]}
      className="rq-slip"
      data-shelf={goods ? symbol.id : undefined}
      aria-hidden="true"
    />
  );
}
const nameOf = (r, entry) =>
  r.source && (!entry || entry.step === FIND) ? 'A note at ' + stationNames[r.source] : r.title;

export function Invitation({ state, act, go, station }) {
  const file = state.requests;
  const here = freshAtStation(state, station);
  const r = here || nextRequest(state);
  if (!r) return null;
  const entry = file?.entries[r.id];
  const start = () => {
    act('request', { op: here ? 'discover' : 'start', id: r.id, station });
    go?.('Workshop');
  };
  return (
    <div className="rq-invite">
      <button className="rq-entry" onClick={start} data-request-invite={r.id}>
        <strong>
          {here
            ? 'Open the folded note'
            : entry?.step < CLOSED
              ? 'Resume Arabic at work'
              : 'Arabic at work'}
        </strong>
        <small>
          {nameOf(r, entry)} · {jobs[entry?.step >= RECALL ? r.echo.job : r.job].title}
        </small>
      </button>
      <button
        onClick={() => {
          act('request', { op: 'list' });
          go?.('Workshop');
        }}
      >
        All requests
      </button>
    </div>
  );
}

function PinnedNote({ r, e, again, reason }) {
  const branch = r.paths[e.choice];
  const [answer, guess] = useState(null);
  const right = again ? r.echo.question : e.choice;
  const cue = again ? r.echo.speech : branch.answer;
  return (
    <details className="rq rq-station">
      <summary>
        {reason
          ? 'Remember ' + r.client + ' in ' + r.world
          : again
            ? 'At the second workshop'
            : r.client}{' '}
        · {r.title}
      </summary>
      <div className="rq-visit cr-stack">
        <Slip symbol={{ id: r.id, kind: r.kind, stage: 3, branch: e.choice }} />
        <small>Draft Arabic · Practice</small>
        {reason && <p className="rq-kept">{reason}</p>}
        <p>{again ? r.echo.situation : branch.kept}</p>
        <Speech line={cue} who={again ? 'At the counter' : r.client} help={false} />
        <strong>{again ? 'What would you ask here?' : 'Which question did this answer?'}</strong>
        {r.paths.map((p, i) => (
          <button className="rq-reply" key={i} onClick={() => guess(i)}>
            <Speech line={p.ask} help={answer === i} />
          </button>
        ))}
        {answer !== null && (
          <p role="status">
            {answer === right
              ? again
                ? r.echo.reason
                : 'That’s the question you asked.'
              : 'Try the other question.'}
          </p>
        )}
        {answer === right && (
          <>
            <Speech line={cue} />
            {reason && <Speech line={branch.write} who="You wrote" />}
            {r.closings?.[e.closing] && <Speech line={r.closings[e.closing]} who="You added" />}
            <button onClick={() => guess(null)}>Read again</button>
          </>
        )}
        <details>
          <summary>Read both questions</summary>
          {r.paths.map((p, i) => (
            <Speech line={p.ask} key={i} />
          ))}
        </details>
      </div>
    </details>
  );
}
export function StationBook({ state, station }) {
  if (station == null || !state.requests?.entries) return null;
  const entries = state.requests.entries;
  const kept = requests.filter((r) => {
    const e = entries[r.id];
    return (
      e?.step >= DONE &&
      ((r.job === state.career && r.paths[e.choice].station === station) ||
        (e.step === CLOSED && r.echo.job === state.career && r.echo.station === station))
    );
  });
  if (!kept.length) return null;
  return (
    <div className="cr-stack">
      <small>Notes at {stationNames[station]} · Practise again</small>
      {kept.map((r) => (
        <PinnedNote key={r.id} r={r} e={entries[r.id]} again={state.career !== r.job} />
      ))}
    </div>
  );
}
function Directory({ state, send, room }) {
  const file = state.requests;
  const entries = file.entries;
  const first = nextRequest(state);
  const [section, change] = useState('All requests'),
    [area, region] = useState('Every place'),
    [page, open] = useState(0),
    [text, edit] = useState('');
  const choices = [
    'All requests',
    'Here',
    'Under way',
    'Folded notes',
    'Answered',
    'Second visits',
    'Hearings',
    'Related work',
    ...new Set(requests.map((r) => r.family)),
  ];
  const places = ['Every place', ...new Set(requests.map((r) => r.world))];
  const hits = new Map();
  const list = requests.filter((q) => {
    const entry = entries[q.id];
    const group =
      {
        'All requests': true,
        Here: q.job === state.career,
        'Under way': !!entry && entry.step < CLOSED,
        'Folded notes': q.source && (!entry || entry.step === FIND),
        Answered: entry?.step >= DONE,
        'Second visits': entry?.step === DONE || entry?.step === RECALL,
        Hearings: !!q.check?.further,
        'Related work':
          (!q.source || entry?.step > FIND) &&
          (!entry || entry.step === ASK) &&
          !!earlierRequest(q.id, entries),
      }[section] || section === q.family;
    if (!group || (area !== places[0] && area !== q.world)) return false;
    const { matches, found } = matchingRequest(q, entry, text);
    if (found) hits.set(q.id, found);
    return matches || nameOf(q, entry).toLowerCase().includes(text.trim().toLowerCase());
  });
  const max = Math.max(1, Math.ceil(list.length / 6));
  const here = freshAtStation(state, room.present?.id);
  const start = (r) => send(here === r ? 'discover' : 'start', undefined, r.id);
  return (
    <div className="cr-stack rq-library" data-work-task>
      <h3>Arabic at work</h3>
      <p>
        Choose a visitor, ask a question and write a short reply. Each route stays in your book.
        {section === 'Hearings'
          ? 'Compare two or three voices and record what each says.'
          : section === 'Related work'
            ? 'Your earlier replies can help with these conversations.'
            : section === 'Second visits'
              ? 'Use a familiar question again in another workshop.'
              : 'Folded notes open at the marked furniture.'}
      </p>
      {here ? (
        <button data-first className="cr-primary" onClick={() => start(here)}>
          Read the note here
        </button>
      ) : (
        <button data-first className="cr-primary" onClick={() => start(first)}>
          {entries[first.id] ? 'Continue' : 'First visit'} · {nameOf(first, entries[first.id])}
        </button>
      )}
      <div className="cr-two">
        <select
          aria-label="Request group"
          value={section}
          onChange={(e) => {
            change(e.target.value);
            open(0);
          }}
        >
          {choices.map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
        <select
          aria-label="Customer location"
          value={area}
          onChange={(e) => {
            region(e.target.value);
            open(0);
          }}
        >
          {places.map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </div>
      <input
        type="search"
        aria-label="Find a request"
        placeholder="Arabic, person, place or job"
        dir="auto"
        autoComplete="off"
        value={text}
        onKeyDown={contain}
        onChange={(e) => {
          edit(e.target.value);
          open(0);
        }}
      />
      <small role="status">
        {list.length} {list.length === 1 ? 'match' : 'matches'} · Search includes phrases you’ve
        met, with or without vowels.
      </small>
      {list.slice(page * 6, page * 6 + 6).map((r) => (
        <button key={r.id} data-brief={r.id} onClick={() => start(r)}>
          <strong>{nameOf(r, entries[r.id])}</strong>
          {section === 'Answered' && (
            <Slip symbol={{ id: r.id, kind: r.kind, stage: 3, branch: entries[r.id].choice }} />
          )}
          {hits.has(r.id) && <Speech line={hits.get(r.id)} help={file.help} />}
          <small>
            {r.world} · {jobs[r.job].title} · {statusOf(r, entries[r.id])}
            {!entries[r.id] && r.check?.further ? ' · Hearing' : ''}
          </small>
        </button>
      ))}
      {list.length === 0 && (
        <button
          onClick={() => {
            change(choices[0]);
            region(places[0]);
            open(0);
            edit('');
          }}
        >
          No matches · Clear filters
        </button>
      )}
      {max > 1 && (
        <div className="cr-row cr-ends">
          <button disabled={page === 0} onClick={() => open(page - 1)}>
            Previous
          </button>
          <small>
            {page + 1} / {max}
          </small>
          <button disabled={page >= max - 1} onClick={() => open(page + 1)}>
            Next
          </button>
        </div>
      )}
    </div>
  );
}
function contain(e) {
  if (e.key !== 'Escape') e.stopPropagation();
}
function Arabic({ text }) {
  return (
    <bdi lang="ar" dir="rtl">
      {text.split(' ').map((word, i) => (
        <span key={i} style={{ '--rq-word': i }}>
          {i ? ' ' : ''}
          {word}
        </span>
      ))}
    </bdi>
  );
}
function Speech({ line, help = true, who }) {
  return (
    <span className="rq-speech">
      {who && <strong>{who}</strong>}
      <Arabic text={line.ar} />
      {help && (
        <>
          <small>{line.tr}</small>
          <span>{line.en}</span>
        </>
      )}
    </span>
  );
}
function Word({ word }) {
  const record = WORDS[word];
  const [failed, report] = useState(false);
  useEffect(() => () => stopWord(), []);
  if (!record) return null;
  const voice = !quiet() && voiceFor(word, record.ar);
  return (
    <div className="cr-row rq-key">
      <Arabic text={record.ar} />
      <small>
        {record.tr} · {record.en}
      </small>
      {voice && voice.file.startsWith('assets/voices/v4/') && !failed && (
        <button
          onClick={async () => {
            if (!(await playWord(word, record.ar))) report(true);
          }}
        >
          Hear word
        </button>
      )}
    </div>
  );
}
function RouteNote({ branch, r }) {
  return (
    <small>
      {branch.benefit === 'share'
        ? 'Shared work · 3 tokens here, 1 XP for the ' + jobs[r.echo.job].title.toLowerCase()
        : 'Independent work · 6 tokens'}
    </small>
  );
}
function Question({ r, help, send }) {
  return (
    <>
      <p>{r.setup}</p>
      <Speech line={r.speech} who={r.client} help={help} />
      <ReadingGuide row={r.speech} />
      <Word word={r.word} />
      <strong>What will you ask?</strong>
      {r.paths.map((p, i) => (
        <button
          key={i}
          data-question={i}
          className="rq-reply"
          data-first={i === 0 ? '' : undefined}
          onClick={() => send('ask', i)}
        >
          <Speech line={p.ask} help={help} />
        </button>
      ))}
      <small>
        Each question opens a different conversation. You can change your mind before sending.
      </small>
    </>
  );
}
function Answer({ r, branch, help, send }) {
  return (
    <>
      <Speech line={branch.ask} who="You" help={help} />
      <Speech line={branch.answer} who={r.client} help={help} />
      <p>Write back · {branch.write.en}</p>
      <RouteNote {...{ branch, r }} />
      {r.check?.route && (
        <small>
          {r.check.further
            ? 'Each witness has a different question.'
            : 'Trace the journey in this room.'}{' '}
          Follow the white marker for each of the {r.check.route.length} stops. Your place saves
          after each one.
        </small>
      )}
      <button className="cr-primary" data-first onClick={() => send('plan')}>
        Prepare at {stationNames[r.check?.station ?? branch.station]}
      </button>
      <button onClick={() => send('another')}>Ask something else</button>
    </>
  );
}
function Minutes({ r, count = r.check?.sequence.length, help = true }) {
  const check = r.check;
  if (!check || !count) return null;
  const first = { who: check.who ?? r.client, speech: check.speech, prompt: check.prompt };
  const cues = [first, ...(check.further || [])].slice(0, count);
  return (
    <details className="rq-review">
      <summary>
        {count < check.sequence.length ? 'Earlier answers' : 'Read the record'} · {check.title}
      </summary>
      {cues.map((cue, index) => {
        const answer = check.options[check.sequence[index]];
        return (
          <div key={index} className="cr-stack">
            <Speech line={cue.speech} help={help} who={cue.who} />
            <small>{cue.prompt}</small>
            {check.further && (
              <Speech
                line={typeof answer === 'string' ? WORDS[answer] : answer}
                help={help}
                who="Your entry"
              />
            )}
          </div>
        );
      })}
      {!check.further &&
        check.sequence.slice(0, count).map((k, i) => {
          const answer = check.options[k];
          return (
            <Speech
              key={i}
              line={typeof answer === 'string' ? WORDS[answer] : answer}
              help={help}
            />
          );
        })}
      {count === check.sequence.length && <p>{check.outcome}</p>}
    </details>
  );
}
function Review({ r, branch }) {
  return (
    <details className="rq-review">
      <summary>Read the conversation</summary>
      <Speech line={r.speech} who={r.client} />
      <Speech line={branch.ask} who="You" />
      <Speech line={branch.answer} who={r.client} />
      <Minutes r={r} />
    </details>
  );
}
function WriteEntry({ rows, choose, help, wrong }) {
  const [draft, setDraft] = useState('');
  const [note, explain] = useState('');
  function file(e) {
    e.preventDefault();
    const hit = entryFor(rows, draft);
    if (hit.status === 'found') {
      explain('');
      choose(hit.index);
      return;
    }
    explain(
      hit.status === 'ambiguous'
        ? 'Two entries use the same letters. Add enough vowel marks to tell them apart.'
        : 'Use the wording from one option below. Open the list to see the Arabic.'
    );
  }
  return (
    <form className="cr-stack" onSubmit={file}>
      <label>
        Enter the Arabic
        <input
          type="text"
          data-first
          autoComplete="off"
          autoCapitalize="off"
          spellCheck="false"
          lang="ar"
          dir="rtl"
          maxLength={180}
          value={draft}
          onKeyDown={contain}
          onChange={(e) => {
            setDraft(e.target.value);
            explain('');
          }}
        />
      </label>
      <small>
        Write the exact Arabic for one meaning. Vowels are optional unless two answers share the
        same letters. Typed words stay here until you leave.
      </small>
      <button className="cr-primary" type="submit" disabled={!draft.trim()}>
        Record entry
      </button>
      {note && <p role="status">{note}</p>}
      {!note && wrong !== null && <p role="status">That says “{rows[wrong].en}” Try again.</p>}
      <ol>
        {rows.map((v, i) => (
          <li key={i}>{v.en}</li>
        ))}
      </ol>
      <details>
        <summary>See the Arabic options</summary>
        {rows.map((v, i) => (
          <Speech key={i} line={v} help={help} />
        ))}
      </details>
    </form>
  );
}
function Document({ r, entry, send, help }) {
  const [typing, type] = useState(false);
  const [wrong, tryAgain] = useState(null);
  const { title, sequence, options, outcome, further } = r.check;
  const index = entry.progress;
  const { prompt, speech, who = r.check.who ?? r.client } = further?.[index - 1] ?? r.check;
  const rows = options.map((o) => (typeof o === 'string' ? WORDS[o] : o));
  const picked = sequence.slice(0, index).map((j) => rows[j]);
  const choose = (i) => {
    if (i !== sequence[index]) {
      tryAgain(i);
      return;
    }
    tryAgain(null);
    send('mark', i);
  };
  return (
    <>
      <strong>{title}</strong>
      {r.check.route && (
        <small>
          {r.check.route.map((k, i) => (
            <span key={i}>
              {i > 0 ? ' · ' : ''}
              {i === index ? <strong>{stationNames[k]}</strong> : stationNames[k]}
            </span>
          ))}
        </small>
      )}
      <div key={'cue-' + index} aria-live="polite" className="cr-stack">
        <Speech line={speech} help={help} who={who} />
        <p>{prompt}</p>
      </div>
      {further && (
        <>
          <small>
            Entry {index + 1} of {sequence.length}
          </small>
          <Minutes r={r} count={index} help={help} />
        </>
      )}
      {!further && sequence.length > 1 && (
        <div className="rq-steps cr-stack" aria-live="polite">
          <small>
            {index} / {sequence.length}{' '}
            {help && picked.length ? ' · ' + picked.map((a) => a.en).join(' · ') : ''}
          </small>
          {!!index && <Arabic text={picked.map((a) => a.ar).join(' ')} />}
        </div>
      )}
      <button
        aria-pressed={typing}
        onClick={() => {
          type(!typing);
          tryAgain(null);
        }}
      >
        {typing ? 'Use the options' : 'Write from memory'}
      </button>
      {typing ? (
        <WriteEntry key={'entry-' + index} rows={rows} choose={choose} help={help} wrong={wrong} />
      ) : (
        rows.map((v, i) => (
          <button
            key={i}
            data-first={i === 0 ? '' : undefined}
            data-stop={i}
            className="rq-reply"
            onClick={() => choose(i)}
          >
            <Speech line={v} help={help} />
          </button>
        ))
      )}
      {!typing && wrong !== null && <p role="status">That says “{rows[wrong].en}” Try again.</p>}
      <details>
        <summary>Read the original request</summary>
        <Speech line={r.speech} who={r.client} />
      </details>
      <details>
        <summary>Help with this stop</summary>
        {(!further || index === sequence.length - 1) && <p>{outcome}</p>}
        {further && <Speech line={speech} who={who} />}
        <Speech line={rows[sequence[index]]} />
      </details>
    </>
  );
}
function Composer({ r, entry, branch, send, help }) {
  const phrase = branch.write,
    tiles = blocks(phrase, r.source + r.job);
  const { cards } = entry,
    words = wordsOf(phrase);
  const readings = phrase.tr.replace(/[.!?,]/g, '').split(' ');
  const [typing, type] = useState(false),
    [draft, write] = useState(''),
    [model, show] = useState(false),
    [hint, mark] = useState(''),
    [next, flash] = useState(-1);
  const check = checkMessage(phrase, typing ? draft : cards);
  const ok = () => {
    mark('');
    flash(-1);
  };
  function submit() {
    if (!check.ok) {
      const n = Math.min(words.length, check.at + 1);
      mark(
        check.at >= words.length
          ? 'There is an extra word at the end.'
          : 'Check word ' + n + ' against the model. You can keep the other words.'
      );
      return;
    }
    send('write', typing ? draft : undefined);
  }
  function suggest() {
    if (check.ok) {
      mark('Your reply is ready to fold.');
      return;
    }
    if (!typing && check.at < cards.length) {
      mark('Lift word ' + (check.at + 1) + ' to change it.');
      flash(-1);
      return;
    }
    if (check.at >= words.length) {
      mark('Read the last word again.');
      return;
    }
    flash(check.at);
    mark('Word ' + (check.at + 1) + ' · ' + readings[check.at]);
  }
  const all = !typing && cards.length === words.length;
  return (
    <>
      {r.check?.further ? (
        <Minutes r={r} help={help} />
      ) : (
        r.check && (
          <details className="rq-review">
            <summary>{r.check.title} · Confirmed</summary>
            <p>{r.check.outcome}</p>
            <Arabic
              text={r.check.sequence
                .map((i) => r.check.options[i])
                .map((o) => (typeof o === 'string' ? WORDS[o] : o).ar)
                .join(' ')}
            />
          </details>
        )
      )}
      <strong>Write this reply</strong>
      <p>{phrase.en}</p>
      {help && <small>{phrase.tr}</small>}
      <div className="cr-row">
        <button aria-pressed={model} onClick={() => show(!model)}>
          {model ? 'Hide model' : 'Show model'}
        </button>
        <button
          onClick={() => {
            type(!typing);
            ok();
          }}
        >
          {typing ? 'Use word tiles' : 'Type in Arabic'}
        </button>
      </div>
      {model && <Speech line={phrase} help={false} />}
      {typing ? (
        <form
          className="cr-stack"
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
        >
          <label>
            Write in Arabic
            <input
              type="text"
              data-first
              autoComplete="off"
              autoCapitalize="off"
              spellCheck="false"
              lang="ar"
              dir="rtl"
              maxLength={160}
              value={draft}
              onKeyDown={contain}
              onChange={(e) => {
                write(e.target.value);
                ok();
              }}
            />
          </label>
          <small>
            Copy the model or write it from memory. Vowel marks are optional. Typed text stays here
            until you leave. Word tiles save automatically.
          </small>
        </form>
      ) : (
        <>
          <div className="rq-page" dir="rtl" role="group" aria-label="Your reply">
            {cards.map((i, k) => (
              <button
                key={i}
                aria-label={'Lift word ' + (k + 1) + ' · ' + words[i]}
                onClick={() => {
                  ok();
                  send('lift', k);
                }}
              >
                <Arabic text={words[i]} />
              </button>
            ))}
            {!cards.length && <small dir="ltr">Start on the right. Tap a tile below.</small>}
          </div>
          <div className="rq-page rq-pool" dir="rtl" role="group" aria-label="Word tiles">
            {tiles.map(({ word, index }, k) => (
              <button
                key={index}
                data-tile={index}
                data-first={k === 0 ? '' : undefined}
                data-hint={next === index}
                disabled={cards.includes(index)}
                onClick={() => {
                  ok();
                  send('tile', index);
                }}
              >
                <Arabic text={word} />
                {help && <small dir="ltr">{readings[index]}</small>}
              </button>
            ))}
          </div>
          <small>
            {cards.length} / {words.length} words · Tap a placed word to lift it.
          </small>
        </>
      )}
      {!!hint && (
        <p role="status">
          {hint}
          {typing && next >= 0 ? <Arabic text={words[next]} /> : null}
        </p>
      )}
      <div className="cr-row">
        <button className="cr-primary" onClick={submit} disabled={typing ? !draft.trim() : !all}>
          Fold reply
        </button>
        <button onClick={suggest}>Word hint</button>
        <button
          onClick={() => {
            if (typing) write('');
            else send('clear');
            ok();
          }}
        >
          Clear
        </button>
      </div>
      <Review {...{ r, branch }} />
      <button onClick={() => send('another')}>Start the conversation again</button>
    </>
  );
}
function Closing({ r, entry, send, help }) {
  const options = r.closings;
  if (!options) return null;
  return (
    <div className="cr-stack">
      <strong>Add a closing line · Optional</strong>
      <small>
        Choose one line or send the letter as it is. You can lift a line before sending.
      </small>
      {options.map((option, index) => (
        <button
          key={index}
          data-closing={index}
          className="rq-reply"
          aria-pressed={entry.closing === index}
          onClick={() => send('closeLine', entry.closing === index ? null : index)}
        >
          {entry.closing === index && <strong>Added · Lift line</strong>}
          <Speech line={option} help={help} />
        </button>
      ))}
    </div>
  );
}
function Dispatch({ r, branch, send, help, entry }) {
  return (
    <>
      <Speech line={branch.write} who={'For ' + r.client} help={help} />
      <Closing {...{ r, entry, send, help }} />
      <RouteNote {...{ branch, r }} />
      <p>Sending keeps this choice and earns 2 career XP. At rank cap, extra XP pays in tokens.</p>
      <button className="cr-primary" data-first onClick={() => send('post')}>
        Send to {r.client}
      </button>
      <button onClick={() => send('edit')}>Edit reply</button>
      <Review {...{ r, branch }} />
    </>
  );
}
function Recall({ r, send, help }) {
  const [wrong, tryAgain] = useState(null);
  const echo = r.echo;
  return (
    <>
      <small>Another use · {jobs[echo.job].title}</small>
      <p>{echo.situation}</p>
      <Speech line={echo.speech} help={help} />
      {r.paths.map((p, i) => (
        <button
          className="rq-reply"
          key={i}
          data-recall={i}
          data-first={i === 0 ? '' : undefined}
          onClick={() => (i === echo.question ? send('recall', i) : tryAgain(p.ask))}
        >
          <Speech line={p.ask} help={false} />
        </button>
      ))}
      {wrong && <p role="status">That asks “{wrong.en}” Try the other question here.</p>}
      <details>
        <summary>Remind me of the questions</summary>
        {r.paths.map((p, i) => (
          <Speech key={i} line={p.ask} />
        ))}
      </details>
    </>
  );
}
function Receipt({ r, branch, step, send, state, entry }) {
  const next = nextRequest(state),
    more = next && next.id !== r.id;
  const closed = step === CLOSED;
  const again = jobs[r.echo.job].title;
  const nearby = connections(r.id, state.requests.entries, true);
  return (
    <>
      {closed && (
        <>
          <strong>{again} · Phrase recalled</strong>
          <Speech line={r.paths[r.echo.question].ask} who="You" />
          <p>{r.echo.reason}</p>
          <small>1 career XP and 2 tokens in this trade. At the cap, 3 tokens.</small>
        </>
      )}
      <Speech line={branch.reply} who={r.client} />
      <p className="rq-kept">{branch.kept}</p>
      {r.closings?.[entry.closing] && (
        <Speech line={r.closings[entry.closing]} who="Your closing line" />
      )}
      <small>
        Find the note again · {jobs[r.job].title} / {stationNames[branch.station]}
        {closed && ' · ' + again + ' / ' + stationNames[r.echo.station]}
      </small>
      {!closed && (
        <>
          <small>Sent · 2 career XP, paid in tokens at the cap.</small>
          <RouteNote {...{ branch, r }} />
          <button className="cr-primary" data-first onClick={() => send('visit')}>
            Visit the {again.toLowerCase()}
          </button>
          <small>
            Someone in another workshop needs one of these questions. You can come back later.
          </small>
        </>
      )}
      {closed && more && (
        <button className="cr-primary" data-first onClick={() => send('start', undefined, next.id)}>
          Next · {nameOf(next, state.requests.entries[next.id])}
        </button>
      )}
      <Review {...{ r, branch }} />
      <details>
        <summary>Your written reply</summary>
        <Speech line={branch.write} />
        {r.closings?.[entry.closing] && <Speech line={r.closings[entry.closing]} />}
      </details>
      {closed && (
        <details>
          <summary>The path you left open</summary>
          <OtherPath branch={r.paths.find((p) => p !== branch)} r={r} />
        </details>
      )}
      {!!nearby.length && (
        <details className="rq-review">
          <summary>Related work · {nearby.length}</summary>
          <p>Carry this reply into another conversation. Open Remember when you arrive.</p>
          {nearby.map(({ request: q }) => (
            <button data-related={q.id} key={q.id} onClick={() => send('start', undefined, q.id)}>
              {q.title} · {q.world}
            </button>
          ))}
        </details>
      )}
      <button onClick={() => send('list')}>Browse requests</button>
    </>
  );
}
function OtherPath({ branch, r }) {
  return (
    <>
      <Speech line={branch.ask} who="You" />
      <Speech line={branch.answer} who={r.client} />
      <Speech line={branch.write} who="You" />
      <Speech line={branch.reply} who={r.client} />
      <p>{branch.kept}</p>
    </>
  );
}

function Visit({ v, state, send, room }) {
  const { request: r, entry, branch, step, symbol } = v;
  const help = state.requests.help;
  const title = nameOf(r, entry);
  const previous =
    room.ready &&
    [ASK, HEAR, DONE, CLOSED].includes(step) &&
    connections(r.id, state.requests.entries);
  const goal = room.target.name;
  const common = { r, branch, entry, step, send, help, state };
  return (
    <div className="cr-stack rq-visit" data-stage={step} data-work-task>
      <div className="cr-row cr-ends">
        <small>
          {step >= RECALL ? 'Follow-up' : r.world} · {statusOf(r, entry)}
        </small>
        <small>Draft Arabic</small>
      </div>
      <h3>{title}</h3>
      <Slip symbol={symbol} />
      {previous &&
        previous.map((x) => (
          <PinnedNote key={x.request.id} r={x.request} e={x.entry} reason={x.reason} />
        ))}
      {!room.ready ? (
        <div className="cr-stack">
          <p>
            {step === FIND
              ? 'A note is tucked beside the ' + room.target.piece.toLowerCase() + '.'
              : step === WRITE
                ? between(r, entry)
                  ? r.check.title + ' · Call at ' + goal + '.'
                  : 'Your reply belongs at ' + goal + '.'
                : step === RECALL
                  ? 'An old question has a new use here.'
                  : 'Visit ' + goal + ' to continue.'}
          </p>
          <button data-first onClick={room.go}>
            {room.walking ? 'Finish walking' : 'Follow the ribbon'}
          </button>
        </div>
      ) : (
        <div className="cr-stack" key={[step, v.station].join('/')}>
          {step === FIND && (
            <>
              <p>There is a folded note at the {room.target.piece.toLowerCase()}.</p>
              <button className="cr-primary" data-first onClick={() => send('find')}>
                Unfold the note
              </button>
            </>
          )}
          {step === ASK && <Question {...common} />}
          {step === HEAR && <Answer {...common} />}
          {step === WRITE &&
            (between(r, entry) ? <Document {...common} /> : <Composer {...common} />)}
          {step === SEND && <Dispatch {...common} />}
          {step === RECALL && <Recall {...common} />}
          {(step === DONE || step === CLOSED) && <Receipt {...common} />}
        </div>
      )}
    </div>
  );
}

export function RequestDesk({ state, b, act, period }) {
  const v = requestView(state),
    file = state.requests;
  const region = useRef(null);
  const d = {
    job: jobs[state.career],
    spec: b.focus,
    r: {},
    step: { station: v.station ?? 0 },
    request: v.symbol,
  };
  const room = useRoom({ d, b, region, period, shelf: state.shelf });
  const op = (name, value, id = v.request?.id) =>
    act('request', { op: name, id, station: room.present?.id, value });
  const last = useRef('');
  useEffect(() => {
    const point = [
      v.request?.id,
      v.step,
      v.station,
      room.ready,
      v.request?.check?.further ? v.entry?.progress : 0,
    ].join('/');
    const prev = last.current;
    last.current = point;
    if (point === prev) return;
    const phone = window.matchMedia?.('(max-width:810px)').matches;
    const target = region.current?.querySelector(
      room.ready || !v.request ? '.ws-paper' : '.ws-picture'
    );
    if (phone) target?.scrollIntoView?.({ block: 'start' });
    if (!phone && prev) region.current?.scrollIntoView?.({ block: 'start' });
  }, [room.ready, v.step, v.request, v.station, v.entry?.progress]);
  return (
    <section className="ws rq cr-stack" data-still={room.reducedMotion}>
      <div className="cr-row cr-ends rq-head">
        <strong>
          Arabic at work · {v.committed}/{requests.length}
        </strong>
        <div className="cr-row">
          {v.request && <button onClick={() => op('list')}>All requests</button>}
          <button aria-pressed={file.help} onClick={() => op('guide')}>
            {file.help ? 'Hide readings' : 'Show readings'}
          </button>
          <button onClick={() => op('close')}>Back to workshop</button>
        </div>
      </div>
      <div className="ws-desk" ref={region}>
        <div className="cr-stack ws-atlas">
          <WorkshopRoom room={room} />
          <small>
            {v.committed} answered · {v.revisits} used in another trade. Requests save between
            visits and leave your shift in place.
          </small>
          {state.career !== file.origin && (
            <button onClick={() => op('here')}>Stay in this workshop</button>
          )}
        </div>
        <div className="cr-stack ws-paper cr-ticket">
          {v.request ? (
            <Visit key={v.request.id} {...{ v, room, state }} send={op} />
          ) : (
            <Directory {...{ state, room }} send={op} />
          )}
        </div>
      </div>
    </section>
  );
}
