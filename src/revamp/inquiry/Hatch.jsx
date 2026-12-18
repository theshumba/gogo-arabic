import { useLayoutEffect, useRef, useState } from 'react';
import { Button, Quotation } from '../reading/Message.jsx';
import { SmallScene } from './Model.jsx';
import { customers, stations, serve, slip } from './fields/hatch.js';

function keep(rows) {
  const text = rows.map((row) => row.ar + '\n' + row.en).join('\n\n') + '\n';
  const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Five-trays.txt';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}
const empty = [-1, -1, -1];
export default function Hatch() {
  const [open, show] = useState(false),
    [round, turn] = useState(0);
  const [items, put] = useState(empty),
    [part, step] = useState(0);
  const [translation, help] = useState(false),
    [result, tell] = useState(null);
  const outer = useRef(null);
  const order = customers[round],
    custom = !order;
  const station = stations[part];
  const selected = items[part];
  const nextPart = items.findIndex((n, i) => i !== part && n < 0);
  const packed = slip(items);
  const done = result?.at === -1;
  const reviewing = !station;
  function next() {
    put(empty);
    step(0);
    tell(null);
    help(false);
    turn((round + 1) % (customers.length + 1));
  }
  function change(i) {
    put(items.map((n, j) => (j === part ? i : n)));
    tell(null);
  }
  function move(i) {
    tell(null);
    step(i);
  }
  function present() {
    const answer = serve(order, items);
    tell(answer);
    if (answer.at >= 0) step(answer.at);
  }
  useLayoutEffect(() => {
    if (!open) return;
    const host = outer.current;
    const key = done
      ? '[data-hatch-next]'
      : reviewing
        ? '[data-hatch-serve]'
        : '[data-dish][aria-pressed=true]';
    (host.querySelector(key) || host.querySelector('[data-dish]'))?.focus({ preventScroll: true });
    host.querySelector('h3')?.scrollIntoView({ block: 'start' });
  }, [round, part, open, done, reviewing]);
  return (
    <section className="iq-first iq-river iq-hatch" ref={outer}>
      <Button flat aria-expanded={open} onClick={() => show(!open)}>
        {open ? 'Close the bread hatch' : 'Run the bread hatch'}
      </Button>
      {open && (
        <>
          <h3>
            {order?.name || 'A tray of your own'}{' '}
            {!custom && (
              <span>
                · {round + 1} / {customers.length}
              </span>
            )}
          </h3>
          <div className="iq-work">
            <div className="iq-setting">
              <SmallScene
                id="INQ-08"
                part={station?.part ?? 0}
                position={Math.max(0, reviewing ? items[2] : selected)}
              />
              {custom ? (
                <p>It’s your turn. Write an order for five trays, then take a copy with you.</p>
              ) : (
                <Quotation row={{ ar: order.ar, en: order.en }} translate={translation} />
              )}
              <Button flat aria-expanded={translation} onClick={() => help(!translation)}>
                {translation ? 'Fold the meanings' : 'Show the meanings'}
              </Button>
            </div>
            <article className="iq-task">
              {!done && (
                <div className="rr-switch iq-hatch-list" role="group" aria-label="Change one part">
                  {stations.map((s, i) => (
                    <Button
                      flat
                      key={s.name}
                      aria-pressed={part === i}
                      disabled={items[i] < 0 && part !== i}
                      onClick={() => move(i)}
                    >
                      {s.name}
                      <small>{s.items[items[i]]?.label || 'Choose'}</small>
                    </Button>
                  ))}
                </div>
              )}
              {station ? (
                <>
                  {result && (
                    <p className="rr-mistake" role="status">
                      {result.feedback}
                    </p>
                  )}
                  <p className="rr-question">{station.question}</p>
                  <div className="rr-switch" role="group" aria-label={station.name}>
                    {station.items.map(({ label }, i) => (
                      <Button
                        key={label}
                        data-dish={i}
                        flat
                        aria-pressed={selected === i}
                        onClick={() => change(i)}
                      >
                        {label}
                      </Button>
                    ))}
                  </div>
                  {selected >= 0 && (
                    <div aria-live="polite">
                      <Quotation row={station.items[selected]} translate={translation} />
                    </div>
                  )}
                  <Button
                    main
                    disabled={selected < 0}
                    onClick={() => move(nextPart < 0 ? 3 : nextPart)}
                  >
                    {nextPart < 0
                      ? 'Check the ticket'
                      : nextPart === 1
                        ? 'Fill the bowl'
                        : 'Fold the bread'}
                  </Button>
                </>
              ) : (
                <>
                  {done && (
                    <div role="status">
                      <strong>All five trays are out.</strong>
                      <p>{result.feedback}</p>
                    </div>
                  )}
                  <div className="rr-row">
                    {custom ? (
                      <Button main data-hatch-serve onClick={() => keep(packed)}>
                        Download my order
                      </Button>
                    ) : (
                      !done && (
                        <Button main data-hatch-serve onClick={present}>
                          Serve the trays
                        </Button>
                      )
                    )}
                    {(done || custom) && (
                      <Button main={!custom} flat={custom} data-hatch-next onClick={next}>
                        {custom
                          ? 'Open for breakfast'
                          : round === customers.length - 1
                            ? 'Write my own order'
                            : 'Next order'}
                      </Button>
                    )}
                  </div>
                  {packed.map((line, i) => (
                    <Quotation key={i} row={line} translate={translation} />
                  ))}
                </>
              )}
              <p className="rr-by">Practice · Leaving the file clears the kitchen.</p>
            </article>
          </div>
        </>
      )}
    </section>
  );
}
