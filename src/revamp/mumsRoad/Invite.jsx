import { useState } from 'react';
import { Action, Pair } from './Line.jsx';
import { invitation, aboutTheSea, inviteLine } from './invitation.js';

export function Invite({ help, explain, enter, back }) {
  const [compose, type] = useState(true),
    [words, write] = useState(''),
    [choices, put] = useState([-1, -1, -1, -1]);
  const [feedback, tell] = useState(''),
    [reading, show] = useState(false);
  const step = choices.indexOf(-1);
  const ready = compose ? aboutTheSea(words) : step === -1;
  function next() {
    if (!ready) {
      tell(
        compose
          ? 'Mention the sea or the coast in your question. You can also build it from phrases.'
          : 'Choose a phrase for each part of your invitation.'
      );
      return;
    }
    tell('');
    show(true);
  }
  function edit() {
    tell('');
    show(false);
  }
  const label = ['Call to her', 'Give her time', 'Ask a little', 'About the sea'];
  return (
    <>
      <div className="mr-inset">
        {reading ? (
          <strong>Read it back to yourself. Could Mum say no?</strong>
        ) : (
          <>
            <strong>There’s an evening Mum usually skips.</strong>
            <p>
              Ask about the sea in your own words. Give her the choice to leave the letter folded.
            </p>
            <small>Your question stays here only until you leave this page or ask Mum.</small>
          </>
        )}
        {compose ? (
          reading ? (
            <p dir="auto" lang={/[\u0600-\u06FF]/u.test(words) ? 'ar' : 'en'} data-question>
              {words}
            </p>
          ) : (
            <textarea
              dir="auto"
              lang={/[\u0600-\u06FF]/u.test(words) ? 'ar' : 'en'}
              autoComplete="off"
              rows={3}
              spellCheck={false}
              maxLength={280}
              value={words}
              aria-label="My question about the sea"
              placeholder="Arabic or English"
              onChange={(e) => {
                write(e.target.value);
                tell('');
              }}
            />
          )
        ) : (
          <Pair row={[inviteLine(choices, 0), inviteLine(choices, 1)]} help={help} />
        )}
        {reading && <Pair row={invitation.wait} help={help} />}
      </div>
      {reading ? (
        <div className="mr-row">
          <Action primary first data-offer onClick={enter}>
            Ask gently and give her time
          </Action>
          <Action onClick={edit}>Change my question</Action>
        </div>
      ) : (
        <>
          {!compose && (
            <div className="mr-route">
              {step !== -1 && (
                <>
                  <strong>
                    {step + 1} of 4 · {label[step]}
                  </strong>
                  {invitation.parts[step].map((pair, i) => (
                    <Action
                      first={i === 0}
                      data-kind-word={step + '-' + i}
                      key={step + '-' + i}
                      onClick={() => {
                        put(choices.map((k, j) => (j === step ? i : k)));
                        tell('');
                      }}
                    >
                      <Pair row={pair} help={help} />
                    </Action>
                  ))}
                </>
              )}
              <Action
                disabled={step === 0}
                onClick={() => {
                  put(choices.map((k, j) => (j === (step === -1 ? 3 : step - 1) ? -1 : k)));
                  tell('');
                }}
              >
                Undo part
              </Action>
            </div>
          )}
          <div className="mr-row">
            <Action data-review-question primary first={ready} onClick={next}>
              Read it back
            </Action>
            <Action
              data-kind-mode
              first={!ready && compose}
              onClick={() => {
                type(!compose);
                tell('');
              }}
            >
              {compose ? 'Build with Arabic phrases' : 'Type my own'}
            </Action>
          </div>
          {feedback && <p role="status">{feedback}</p>}
        </>
      )}
      <div className="mr-row">
        <Action aria-pressed={help} onClick={() => explain(!help)}>
          {help ? 'Fold meaning' : 'Show meaning'}
        </Action>
        <Action data-quiet onClick={back}>
          Leave the letter for later
        </Action>
      </div>
    </>
  );
}
