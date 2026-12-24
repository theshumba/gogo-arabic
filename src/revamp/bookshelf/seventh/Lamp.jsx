import { useLayoutEffect, useRef, useState } from 'react';
import { Ar, Reading } from '../Page.jsx';

const views = [
  {
    label: 'Lamp',
    description: 'A small dark point above the middle stroke catches the light.',
    ar: 'بَابُ النَّخْلِ',
    en: 'Gate of Palms',
  },
  {
    label: 'Window',
    description: 'In the even daylight the space above the middle stroke is clear.',
    ar: 'بَابُ النَّحْلِ',
    en: 'Gate of Bees',
  },
  {
    label: 'Tilt the book',
    description:
      'A gleam appears just above the middle stroke. A fine line leads from it into the fold.',
    ar: 'بَابُ النَّخْلِ',
    en: 'Gate of Palms',
  },
];
const answers = [
  {
    ar: 'بَدَّلَتْ لُبْنَى الْوَرَقَةَ.',
    en: 'Lubna changed the leaf.',
    hint: 'Watch the knot and the picture of the gate. Has this leaf moved out of the book?',
  },
  {
    ar: 'فِي الْوَرَقَةِ شَيْءٌ يَعْكِسُ الضَّوْءَ.',
    en: 'Something on the leaf reflects the light.',
    reply: {
      ar: 'اِتَّبِعِي الْخَطَّ يَا بَسْمَةُ حَتَّى تَبْلُغِيَ الْعُقْدَةَ.',
      en: 'Follow the line, Basma, till you reach the knot.',
    },
  },
  {
    ar: 'لِكُلِّ بَابٍ مِنْهُمَا صَفْحَةٌ.',
    en: 'Each gate has its own page.',
    hint: 'You haven’t turned a page yet. Try bringing the lamp back.',
  },
];
function OnTable({ t }) {
  const canvas = useRef(null);
  const [at, put] = useState(0),
    [seen, keep] = useState(1),
    [finding, pick] = useState(null),
    [help, translate] = useState(false);
  useLayoutEffect(() => {
    const g = canvas.current.getContext('2d');
    if (g) t.inspectLeaf(g, { step: at });
  }, [t, at]);
  return (
    <>
      <p>Read the gate’s name under all three conditions. Does the copy change?</p>
      <canvas ref={canvas} width="156" height="62" role="img" aria-label={views[at].description} />
      <div className="ls-row">
        {views.map((v, i) => (
          <button
            key={v.label}
            data-nav
            aria-pressed={at === i}
            onClick={() => {
              put(i);
              keep((n) => n | (1 << i));
            }}
          >
            {v.label}
          </button>
        ))}
      </div>
      <Reading t={t} key={at} line={views[at]} />
      <small aria-live="polite">{views[at].description}</small>
      {seen === 7 ? (
        <>
          <h3>What can you show Lubna?</h3>
          <button data-nav aria-pressed={help} onClick={() => translate(!help)}>
            {help ? 'Cover meanings' : 'See the three meanings'}
          </button>
          <div className="ls-threads">
            {answers.map((a) => (
              <button key={a.ar} data-nav aria-pressed={finding === a} onClick={() => pick(a)}>
                <Ar>{a.ar}</Ar>
                {help && <span>{a.en}</span>}
              </button>
            ))}
          </div>
          {finding && (
            <div role="status">
              {finding.reply ? <Reading t={t} line={finding.reply} /> : <p>{finding.hint}</p>}
            </div>
          )}
        </>
      ) : (
        <p role="status">
          Still to try ·{' '}
          {views
            .filter((_, i) => !(seen & (1 << i)))
            .map((v) => v.label)
            .join(' · ')}
        </p>
      )}
    </>
  );
}
export default function Lamp({ t }) {
  const [open, peek] = useState(false);
  return (
    <section className="ls-strip" aria-label="Under the lamp">
      <button data-nav aria-expanded={open} onClick={() => peek(!open)}>
        {open ? 'Close the binding table' : 'Put page nine under the lamp'}
      </button>
      {open && <OnTable t={t} />}
    </section>
  );
}
