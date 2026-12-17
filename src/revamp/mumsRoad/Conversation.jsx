import { games } from './games.js';
import { useState, useLayoutEffect, useRef } from 'react';
import { Arabic, Action, Pair, Passage } from './Line.jsx';
import { script, reply, comparison, route, tiles, plainWords } from './script.js';
import { PageButton } from './Eighth.jsx';
import { indexWords, heard, written, speaker } from './road.js';

export function FormQuestion({
  option,
  choose,
  cancel,
  line = false,
  questionText = 'Give Mum the question',
}) {
  const [typing, type] = useState(false),
    [input, write] = useState(''),
    [row, pick] = useState([]),
    [miss, hint] = useState(-1);
  const model = option[0],
    bank = tiles(model),
    list = plainWords(model);
  const draft = typing ? input : row.map((i) => list[i]).join(' ');
  function submit(e) {
    e.preventDefault();
    const n = comparison(draft, model);
    if (n === -1) choose(draft);
    else hint(n);
  }
  return (
    <form className="mr-inset" onSubmit={submit}>
      <strong>{option[1]}</strong>
      {typing ? (
        <input
          dir="rtl"
          lang="ar"
          autoComplete="off"
          spellCheck={false}
          aria-label={line ? 'Line for Mum' : 'Question for Mum'}
          value={input}
          maxLength={420}
          onChange={(e) => {
            hint(-1);
            write(e.target.value);
          }}
        />
      ) : (
        <>
          {draft && <Arabic instant text={draft} />}
          <div dir="rtl" className="mr-row">
            {bank.map(({ i, word }) => (
              <Action
                key={i}
                data-ask-word={i}
                first={i === bank[0].i}
                disabled={row.includes(i)}
                onClick={() => {
                  hint(-1);
                  pick([...row, i]);
                }}
              >
                <bdi dir="rtl" lang="ar">
                  {word}
                </bdi>
              </Action>
            ))}
          </div>
        </>
      )}
      <small role="status">
        {miss < 0
          ? 'You can leave the marks off when typing.'
          : miss >= list.length
            ? 'Stop at the last word.'
            : 'Check word ' + (miss + 1) + '.'}
      </small>
      <div className="mr-row">
        <Action primary type="submit" disabled={!draft.trim()}>
          {line ? 'Place these words' : questionText}
        </Action>
        {!typing && (
          <Action
            disabled={!row.length}
            onClick={() => {
              hint(-1);
              pick(row.slice(0, -1));
            }}
          >
            Undo word
          </Action>
        )}
        <Action
          onClick={() => {
            hint(-1);
            type(!typing);
          }}
        >
          {typing ? 'Word tiles' : 'Type instead'}
        </Action>
        <Action onClick={cancel}>Look back</Action>
      </div>
    </form>
  );
}

function Exchange({ r, story, dispatch, help, passed, answer, write }) {
  const { at } = r;
  const [edit, rewind] = useState(false),
    [compose, select] = useState(null);
  const options = story.body[at].slice(3, 5);
  const choice = reply(story, at, answer);
  function choose(n) {
    dispatch('answer', n);
    rewind(false);
    select(null);
  }
  const button = useRef(null);
  useLayoutEffect(() => {
    if (!button.current) return;
    const target =
      button.current.querySelector('[data-nav-first]:enabled') ||
      button.current.querySelector('button:enabled');
    target?.focus({ preventScroll: true });
    if (passed && !edit) button.current.scrollIntoView?.({ block: 'nearest' });
  }, [passed, edit, compose]);
  if (!passed || edit) {
    if (compose !== null)
      return (
        <div ref={button}>
          <FormQuestion
            option={options[compose]}
            choose={() => choose(compose)}
            cancel={() => select(null)}
          />
        </div>
      );
    return (
      <div ref={button} className="mr-stack">
        <strong>My turn</strong>
        {options.map((o, i) => (
          <Action
            key={i}
            first={i === 0}
            data-say={i}
            onClick={() => (write ? select(i) : choose(i))}
          >
            <Pair row={o} help={help} />
          </Action>
        ))}
        <div className="mr-row">
          {passed && <Action onClick={() => rewind(false)}>Keep my reply</Action>}
          <Action data-say={2} onClick={() => choose(2)}>
            Just read on
          </Action>
        </div>
      </div>
    );
  }
  return (
    <div ref={button} className="mr-stack">
      {choice && (
        <section className="mr-inset" data-reply={answer}>
          <small>My words</small>
          <Pair row={choice} help={help} />
          <strong>{speaker(story, at)}</strong>
          <Pair row={choice.slice(2)} help={help} />
        </section>
      )}
      <div className="mr-row">
        <Action primary first data-turn={at} onClick={() => dispatch('page', at + 1)}>
          {at === 11 ? 'Keep this evening' : 'Next · ' + story.body[at + 1][0]}
        </Action>
        <Action onClick={() => rewind(true)}>{choice ? 'Ask another way' : 'Let me reply'}</Action>
      </div>
    </div>
  );
}

export function Conversation({
  r,
  story,
  dispatch,
  help,
  explain,
  write,
  setWriting,
  desk,
  track,
  follow,
}) {
  const { at, answers } = r;
  const answer = answers[at];
  const passed = answer !== undefined;
  const page = Math.floor(at / 2);
  return (
    <>
      <div className="mr-row">
        <strong>
          {at + 1} of 12 · {story.body[at][0]}
        </strong>
        {at > 0 && <Action onClick={() => dispatch('page', at - 1)}>One back</Action>}
      </div>
      {at === 0 && <p className="mr-lead">{story.lead}</p>}
      <Passage {...{ story, at, help, explain, track, follow }} />
      <Exchange {...{ r, story, dispatch, help, passed, answer, write }} />
      {passed && at % 2 === 1 && !written(r, page) && (
        <Action onClick={desk}>A new line for my notebook</Action>
      )}
      <div className="mr-row">
        <Action aria-pressed={write} onClick={() => setWriting(!write)}>
          {write ? 'Choose replies directly' : 'Build replies in Arabic'}
        </Action>
        {answers.length > at + 1 && (
          <Action onClick={() => dispatch('page', answers.length)}>Return to where I was</Action>
        )}
      </div>
    </>
  );
}

export function After({ s, witness, bind, r, story, dispatch, desk, play, another, shelf, stage }) {
  const complete = indexWords(r).filter((n) => written(r, n));
  return (
    <>
      <strong>The evening is on your shelf.</strong>
      <PageButton {...{ s, bind }} />
      {witness}
      {story.id === 'MUM-CST-4' && (
        <p>
          When you’re ready, Fadil keeps the register in the record room at the Coast. Lubaba is at
          Hani’s house.
        </p>
      )}
      {story.id === 'MUM-PAL-6' && !bind && (
        <small>
          When all the evenings are together on your shelf, choose eight lines in Mum’s words for
          the place Sakina kept.
        </small>
      )}
      <Action primary first={!bind} data-play-again onClick={play}>
        {story.aim[0]}
      </Action>
      <p>{story.aim[1]}</p>
      {games[story.id] && (
        <Action data-stage onClick={stage}>
          {games[story.id].title}
        </Action>
      )}
      <Action onClick={desk}>
        {complete.length === 6 ? 'Read my six lines' : 'Write or draw this evening'} ·{' '}
        {complete.length} of 6
      </Action>
      <div className="mr-row">
        {another && <Action onClick={another}>Another evening</Action>}
        <Action onClick={shelf}>My shelf</Action>
        <Action onClick={() => dispatch('page', 0)}>Read from the start</Action>
      </div>
      <strong>Find a moment</strong>
      {story.body.map(([title], i) => (
        <Action key={i} onClick={() => dispatch('page', i)}>
          {i + 1}. {title}
        </Action>
      ))}
      {complete.length > 0 && (
        <div className="mr-inset">
          <strong>My notebook</strong>
          {complete.map((i) => (
            <Arabic key={i} text={script(story, i)[0]} />
          ))}
        </div>
      )}
    </>
  );
}

export function Remember({ story, r, help, explain, back, desk, stage }) {
  const [at, go] = useState(0),
    [miss, say] = useState(false);
  const order = route(story);
  const { board, aim } = story;
  if (!heard(r)) return null;
  const done = at === board.length;
  return (
    <>
      <strong>{aim[0]}</strong>
      {done ? (
        <div className="mr-inset">
          <Pair row={aim.slice(2)} help={help} />
          <Action primary first onClick={desk}>
            My notebook
          </Action>
          <Action onClick={() => go(0)}>Try again</Action>
          {games[story.id] && (
            <Action data-stage onClick={stage}>
              {games[story.id].title}
            </Action>
          )}
        </div>
      ) : (
        <>
          <p>{aim[1]}</p>
          <div className="mr-inset">
            <small>
              {at + 1} of {board.length}
            </small>
            <Pair row={board[at]} help={help} />
            {miss && <small role="status">{board[at][4]}</small>}
          </div>
          {order
            .filter((i) => i >= at)
            .map((i) => (
              <Action
                key={i}
                data-match={i}
                onClick={() => {
                  if (at === i) {
                    go(at + 1);
                    say(false);
                  } else say(true);
                }}
              >
                <Pair row={board[i].slice(2)} help={help} />
              </Action>
            ))}
        </>
      )}
      <div className="mr-row">
        <Action onClick={() => explain(!help)}>{help ? 'Fold meaning' : 'Show meaning'}</Action>
        <Action onClick={back}>Back to Mum</Action>
      </div>
      {!!at && (
        <div className="mr-inset">
          {board.slice(0, at).map(([ar, , answer], i) => (
            <div key={i}>
              <Arabic text={ar} />
              <Arabic text={answer} />
            </div>
          ))}
        </div>
      )}
    </>
  );
}
