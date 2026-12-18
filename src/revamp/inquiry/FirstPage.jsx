import { useRef } from 'react';
import { Button, Quotation } from '../reading/Message.jsx';
import { Line } from '../thread/Reading.jsx';
import { SmallScene } from './Model.jsx';
import { starts, signs, hinge, onPaper } from './fields/beginnings.js';

function keep(sheet) {
  const url = URL.createObjectURL(new Blob([onPaper(sheet)], { type: 'text/plain;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'My-first-page.txt';
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}
function Strips({ label, lines, current, pick }) {
  return (
    <div className="rr-switch" role="group" aria-label={label}>
      {lines.map(({ name }, i) => (
        <Button key={name} flat aria-pressed={current === i} onClick={() => pick(i)}>
          {name}
        </Button>
      ))}
    </div>
  );
}
export default function FirstPage({ sheet, change }) {
  const { start, sign, writing, open, help, turned } = sheet;
  const mark = signs[sign];
  const head = useRef(null);
  const move = (patch) => change({ ...sheet, ...patch });
  const switchSide = (other) => {
    move({ turned: other });
    head.current
      ?.closest('.iq-first')
      ?.querySelector('.iq-task button.primary')
      ?.focus({ preventScroll: true });
    head.current?.scrollIntoView({ block: 'start' });
  };
  return (
    <section className="iq-first">
      <Button flat aria-expanded={open} onClick={() => move({ open: !open })}>
        {open ? 'Fold my beginning' : 'Write Basim a beginning'}
      </Button>
      {open && (
        <>
          <h3 ref={head} tabIndex={-1}>
            {turned ? 'Basim turns the page' : 'Two strips of paper'}
          </h3>
          <p>
            {turned
              ? 'Here’s your opening next to the first line in the book.'
              : 'Choose an opening and a clue. Can you make the little word on page three point to something new?'}
          </p>
          <div className="rr-row">
            <Button flat aria-pressed={help} onClick={() => move({ help: !help })}>
              {help ? 'Hide the meanings' : 'Show the meanings'}
            </Button>
          </div>
          <div className="iq-work">
            <div className="iq-setting">
              {!turned && (
                <Strips
                  lines={starts}
                  label="Opening"
                  current={start}
                  pick={(i) => move({ start: i })}
                />
              )}
              <Quotation key={starts[start].name} row={starts[start]} translate={help} />
              {turned ? (
                writing.trim() && (
                  <p className="kt-ar iq-own" dir="auto" lang="ar">
                    {writing.trim()}
                  </p>
                )
              ) : (
                <label>
                  Add your own line in between, if you like
                  <textarea
                    rows={2}
                    maxLength={960}
                    lang="ar"
                    dir="auto"
                    autoComplete="off"
                    spellCheck="false"
                    value={writing}
                    onChange={(e) => move({ writing: e.target.value })}
                  />
                </label>
              )}
              {!turned && (
                <Strips
                  lines={signs}
                  label="What gives her away?"
                  current={sign}
                  pick={(i) => move({ sign: i })}
                />
              )}
              <Quotation key={mark.name} row={mark} translate={help} />
            </div>
            <article className="iq-task">
              <SmallScene id="INQ-04" part={mark.part} position={mark.position} />
              <span className="rr-by">Hind’s book · Page three</span>
              <Quotation row={hinge} translate={help} />
              {turned ? (
                <div aria-live="polite">
                  <p>
                    <strong>Basim</strong> · I read{' '}
                    <bdi lang="ar" dir="rtl">
                      بِهَا
                    </bdi>{' '}
                    and I thought of <Line ar={mark.word} />
                    {help ? ' (' + mark.clue + ')' : ''}.
                  </p>
                  <Quotation row={{ ar: mark.ask, en: mark.question }} translate={help} />
                </div>
              ) : (
                <p>
                  Where will Basim look when he reads{' '}
                  <bdi lang="ar" dir="rtl">
                    بِهَا
                  </bdi>
                  ?
                </p>
              )}
              <div className="rr-row">
                <Button main onClick={() => switchSide(!turned)}>
                  {turned ? 'Change my beginning' : 'Turn to page three'}
                </Button>
                <Button flat onClick={() => keep(sheet)}>
                  Download my page
                </Button>
              </div>
              <p className="rr-by">
                Your writing stays here until you leave the file. Download the Arabic page to keep
                it.
              </p>
            </article>
          </div>
        </>
      )}
    </section>
  );
}
